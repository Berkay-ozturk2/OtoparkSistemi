"""Kamera paylaşımı, fotoğraf kaynağı ve giriş/çıkış geçişi testleri (gerçek kamera gerekmez)."""
import tempfile
import threading
import time
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

import cv2
import numpy as np

from app.agents import shared_camera
from app.agents.gate_agent import GateAgent
from app.agents.manager import AgentManager
from app.agents.occupancy_agent import OccupancyAgent
from app.agents.shared_camera import SharedWebcam, SharedWebcamReader, StillImageCapture, probe_webcams
from app.agents.voting import PlateTracker


class FakeCap:
    """Her read'de artan değerli küçük kare döndüren sahte webcam."""
    opened = 0

    def __init__(self):
        FakeCap.opened += 1
        self.n = 0
        self.released = False

    def read(self):
        time.sleep(0.01)
        self.n += 1
        return True, np.full((24, 32, 3), self.n % 255, np.uint8)

    def release(self):
        self.released = True


def wait_for(cond, timeout=3.0):
    end = time.time() + timeout
    while time.time() < end:
        if cond():
            return True
        time.sleep(0.02)
    return False


class SharedWebcamTests(unittest.TestCase):
    def setUp(self):
        FakeCap.opened = 0
        self.patch = mock.patch.object(shared_camera, "open_webcam", lambda *a, **k: FakeCap())
        self.patch.start()

    def tearDown(self):
        self.patch.stop()
        SharedWebcam._registry.clear()

    def test_two_readers_share_one_camera(self):
        r1, r2 = SharedWebcamReader(7), SharedWebcamReader(7)
        ok1, f1 = r1.read()
        ok2, f2 = r2.read()
        self.assertTrue(ok1 and ok2)
        self.assertEqual(f1.shape, (24, 32, 3))
        self.assertEqual(FakeCap.opened, 1)              # kamera yalnızca BİR kez açıldı
        self.assertIs(r1.cam, r2.cam)
        r1.release()
        self.assertIn(7, SharedWebcam._registry)          # bir okuyucu hâlâ kullanıyor
        r2.release()
        self.assertNotIn(7, SharedWebcam._registry)       # son okuyucu bırakınca kapandı

    def test_error_when_camera_missing(self):
        with mock.patch.object(shared_camera, "open_webcam", lambda *a, **k: None):
            r = SharedWebcamReader(9, first_frame_timeout=0.5)
            ok, frame = r.read()
            self.assertFalse(ok)
            self.assertTrue(wait_for(lambda: r.error is not None))
            self.assertIn("Webcam 9", r.error)
            r.release()


class StillImageTests(unittest.TestCase):
    def test_still_image_repeats_frame(self):
        with tempfile.TemporaryDirectory() as d:
            p = str(Path(d) / "otopark.jpg")
            cv2.imwrite(p, np.full((40, 60, 3), 128, np.uint8))
            cap = StillImageCapture(p)
            self.assertTrue(cap.isOpened())
            for _ in range(3):
                ok, frame = cap.read()
                self.assertTrue(ok)
                self.assertEqual(frame.shape, (40, 60, 3))


class ProbeWebcamsTests(unittest.TestCase):
    def tearDown(self):
        SharedWebcam._registry.clear()

    def test_reports_available_and_missing_cameras(self):
        # 0: kamera yok, 1: telefon kamerası (Iriun) görüntü veriyor
        def fake_open(index, *a, **k):
            return FakeCap() if index == 1 else None
        with mock.patch.object(shared_camera, "open_webcam", fake_open):
            items = probe_webcams(2)
        self.assertEqual([i["index"] for i in items], [0, 1])
        self.assertFalse(items[0]["available"])
        self.assertIsNone(items[0]["previewBase64"])
        self.assertTrue(items[1]["available"])
        self.assertEqual((items[1]["width"], items[1]["height"]), (32, 24))
        self.assertTrue(items[1]["previewBase64"])           # küçük JPEG önizleme
        self.assertFalse(items[1]["inUse"])

    def test_camera_in_use_is_not_reopened(self):
        with mock.patch("app.agents.camera_devices.list_video_devices", return_value=["Test kamera"]), \
                mock.patch.object(shared_camera, "open_webcam", lambda *a, **k: FakeCap()):
            reader = SharedWebcamReader(0)
            self.assertTrue(reader.read()[0])
            opened_before = FakeCap.opened
            items = probe_webcams(1)
            self.assertEqual(FakeCap.opened, opened_before)  # ajanın kamerası yeniden açılmadı
            self.assertTrue(items[0]["inUse"])
            self.assertTrue(items[0]["available"])
            reader.release()


class SetWebcamTests(unittest.TestCase):
    def test_set_webcam_restarts_running_agent_on_new_camera(self):
        mgr = AgentManager.__new__(AgentManager)
        mgr.agents = {}
        registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=False), unavailable_reason=lambda n: "x")
        agent = GateAgent("giris-1", "0", gate="Entry", registry=registry, backend=None, voter=PlateTracker())
        mgr.agents[agent.id] = agent
        agent._thread = SimpleNamespace(is_alive=lambda: True)  # çalışıyor gibi
        agent.stop = mock.MagicMock(side_effect=lambda *a, **k: setattr(agent, "_thread", None))
        agent.start = mock.MagicMock()
        mgr.set_webcam("giris-1", 1)
        self.assertEqual((agent.source, agent.source_raw), (1, "1"))
        self.assertEqual(agent.info()["source"], "1")
        agent.stop.assert_called_once()
        agent.start.assert_called_once()
        self.assertIsNone(mgr.set_webcam("yok", 1))
        with self.assertRaises(ValueError):
            mgr.set_webcam("giris-1", -1)

    def test_set_webcam_keeps_stopped_agent_stopped(self):
        mgr = AgentManager.__new__(AgentManager)
        mgr.agents = {}
        registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=False), unavailable_reason=lambda n: "x")
        agent = GateAgent("cikis-1", "0", gate="Exit", registry=registry, backend=None, voter=PlateTracker())
        mgr.agents[agent.id] = agent
        agent.start = mock.MagicMock()
        mgr.set_webcam("cikis-1", 2)
        self.assertEqual(agent.source, 2)
        agent.start.assert_not_called()
        self.assertEqual(mgr.webcam_users(2), [])


class NamedCameraTests(unittest.TestCase):
    def tearDown(self):
        SharedWebcam._registry.clear()

    def test_probe_adds_device_names_and_opens_with_directshow(self):
        calls = []

        def fake_open(index, *a, **k):
            calls.append(k.get("dshow_only"))
            return FakeCap() if index == 1 else None
        with mock.patch("app.agents.camera_devices.list_video_devices", return_value=["Integrated Camera", "Iriun Webcam"]), \
                mock.patch.object(shared_camera, "open_webcam", fake_open):
            items = probe_webcams(2)
        self.assertEqual([i["name"] for i in items], ["Integrated Camera", "Iriun Webcam"])
        self.assertTrue(items[1]["available"])
        self.assertTrue(all(calls))  # adlar biliniyorsa numara DirectShow sırasıyla eşleşsin

    def test_set_named_camera_switches_to_iriun_and_rejects_paths(self):
        mgr = AgentManager.__new__(AgentManager)
        mgr.agents = {}
        registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=False), unavailable_reason=lambda n: "x")
        agent = GateAgent("giris-1", "1", gate="Entry", registry=registry, backend=None, voter=PlateTracker())
        mgr.agents[agent.id] = agent
        agent.start = mock.MagicMock()
        mgr.set_named_camera("giris-1", "iriun")
        self.assertEqual(agent.info()["source"], "iriun")
        self.assertEqual(str(agent.source), "Iriun")
        agent.start.assert_not_called()
        with self.assertRaises(ValueError):
            mgr.set_named_camera("giris-1", "C:/gizli/video.mp4")
        self.assertIsNone(mgr.set_named_camera("yok", "iriun"))

        agent._thread = SimpleNamespace(is_alive=lambda: True)
        agent.resolved_index = 1
        self.assertEqual(mgr.webcam_users(1), ["giris-1"])  # adıyla açılan kamera da bulunduğu numarayla


class GateSwitchTests(unittest.TestCase):
    def test_starting_exit_stops_entry_on_same_webcam(self):
        mgr = AgentManager.__new__(AgentManager)  # ayar/yükleme olmadan
        mgr.agents = {}
        registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=False), unavailable_reason=lambda n: "x")
        entry = GateAgent("giris-1", "0", gate="Entry", registry=registry, backend=None, voter=PlateTracker())
        exit_ = GateAgent("cikis-1", "0", gate="Exit", registry=registry, backend=None, voter=PlateTracker())
        other = GateAgent("cikis-2", "1", gate="Exit", registry=registry, backend=None, voter=PlateTracker())
        for a in (entry, exit_, other):
            mgr.agents[a.id] = a
            a.start = mock.MagicMock()
            a.stop = mock.MagicMock()
        entry._thread = SimpleNamespace(is_alive=lambda: True)   # giriş çalışıyor gibi
        other._thread = SimpleNamespace(is_alive=lambda: True)
        mgr.start("cikis-1")
        entry.stop.assert_called_once()        # aynı webcam -> giriş durduruldu
        other.stop.assert_not_called()         # farklı webcam -> dokunulmadı
        exit_.start.assert_called_once()


if __name__ == "__main__":
    unittest.main()
