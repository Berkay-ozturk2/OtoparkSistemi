"""Ajan mantığı testleri: sahte tanıyıcı/araç dedektörü ile (model gerektirmez)."""
import json
import tempfile
import time
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

import cv2
import numpy as np

from app.agents.base_agent import mask_source, parse_source
from app.agents.gate_agent import GateAgent
from app.agents.manager import AgentManager
from app.agents.occupancy_agent import OccupancyAgent
from app.agents.voting import PlateTracker
from app.backend_client import BackendClient
from app.config import Settings
from app.pipeline.recognizer import PlateResult
from app.pipeline.vehicle_detector import VehicleDetection
from tests.mock_backend import MockBackend


class FakeRecognizer:
    def __init__(self, texts):
        self.texts = list(texts)

    def recognize(self, image, fast=False):
        text = self.texts.pop(0) if self.texts else ""
        if not text:
            return []
        return [PlateResult(text, text, 0.85, True, [10, 10, 60, 30], 0.9, 0.94, "fake",
                            crop=np.full((20, 50, 3), 200, np.uint8))]


class FakeVehicles:
    ready = True

    def __init__(self, boxes):
        self.boxes = boxes

    def detect(self, image, conf=0.35):
        return [VehicleDetection(b, 0.9, 2) for b in self.boxes]


def wait_for(cond, timeout=3.0):
    t0 = time.time()
    while time.time() - t0 < timeout:
        if cond():
            return True
        time.sleep(0.02)
    return False


class GateAgentTests(unittest.TestCase):
    def test_votes_then_posts_once(self):
        with MockBackend() as mb:
            backend = BackendClient(mb.url, "dev-vision-key", timeout=2, retries=1)
            registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=True),
                                       recognizer=FakeRecognizer(["34ABC123"] * 6),
                                       unavailable_reason=lambda need: None)
            agent = GateAgent("giris-1", "0", gate="Entry", registry=registry, backend=backend,
                              voter=PlateTracker(min_reads=3, cooldown_seconds=30))
            frame = np.zeros((120, 160, 3), np.uint8)
            for i in range(6):
                agent.process_frame(frame, 100.0 + i * 0.2)
                out = agent.draw_overlay(frame)               # canlı önizleme çizimi
                self.assertEqual(out.shape, frame.shape)
            self.assertTrue(wait_for(lambda: len(mb.requests) >= 1))
            time.sleep(0.2)
            self.assertEqual(len(mb.requests), 1)           # cooldown: yalnızca bir kez
            body = mb.requests[0][1]
            self.assertEqual((body["cameraId"], body["gate"], body["plate"], body["formatValid"]),
                             ("giris-1", "Entry", "34ABC123", True))
            self.assertAlmostEqual(body["confidence"], 0.97)      # 0.5 × uzlaşma (1.0) + 0.5 × karakter güveni (0.94)
            self.assertTrue(body["imageBase64"])            # plaka kırpıntısı
            self.assertEqual(agent.info()["lastPlate"], "34ABC123")
            backend.close()

    def test_plate_goes_to_lot_active_at_decision(self):
        jobs, sent = [], []
        backend = SimpleNamespace(
            submit=lambda fn, *args: jobs.append(lambda: fn(*args)),
            send_plate_event=lambda *args, lot_code=None: (sent.append((args[2], lot_code)), (True, {}))[1])
        registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=True),
                                   recognizer=FakeRecognizer(["34ABC123"] * 3 + ["06XYZ789"] * 2 + ["34ABC123"] * 3),
                                   unavailable_reason=lambda need: None)
        mgr = AgentManager(Settings.load(environ={}), registry=registry, backend=None)
        agent = GateAgent("giris-1", "0", gate="Entry", registry=registry, backend=backend,
                          voter=PlateTracker(min_reads=3, cooldown_seconds=30))
        mgr.agents[agent.id] = agent
        frame = np.zeros((120, 160, 3), np.uint8)

        def frames(n, start):
            for i in range(n):
                agent.process_frame(frame, start + i * 0.2)

        frames(3, 100.0)
        mgr.assign("giris-1", "AVM")            # gönderim daha beklerken otopark değişti
        jobs.pop()()
        self.assertEqual(sent, [("34ABC123", "GAZI")])
        frames(2, 101.0)                        # AVM'de onaya bir okuma kala
        mgr.assign("giris-1", "HASTANE")        # yarım oylar yeni otoparka taşınmaz
        frames(3, 102.0)                        # aynı araç yeni otoparkta hemen yeniden okunabilir
        self.assertEqual(len(jobs), 1)
        jobs.pop()()
        self.assertEqual(sent[-1], ("34ABC123", "HASTANE"))

    def test_running_gate_camera_switches_without_restart(self):
        beats = []
        backend = SimpleNamespace(send_heartbeat=lambda agents: beats.append(agents[0]["lotCode"]))
        settings = Settings.load(environ={"HEARTBEAT_INTERVAL": "60"})
        mgr = AgentManager(settings, registry=SimpleNamespace(), backend=backend)
        agent = mgr.build_agent({"id": "giris-1", "type": "Gate", "gate": "Entry", "source": "0"})
        mgr.agents[agent.id] = agent
        with mock.patch.object(type(agent), "running", True), mock.patch.object(agent, "stop") as stop, \
                mock.patch.object(agent, "start") as start:
            mgr.start_heartbeat()
            try:
                self.assertTrue(wait_for(lambda: beats == ["GAZI"]))
                mgr.assign("giris-1", "AVM")
                self.assertTrue(wait_for(lambda: beats == ["GAZI", "AVM"]))  # 60 sn beklenmez
                stop.assert_not_called()
                start.assert_not_called()
            finally:
                mgr._hb_stop.set()
                mgr._hb_wake.set()

    def test_model_not_ready(self):
        registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=False),
                                   unavailable_reason=lambda need: "Modeller hâlâ yükleniyor")
        agent = GateAgent("cikis-1", "0", gate="Exit", registry=registry, backend=None, voter=PlateTracker())
        agent.process_frame(np.zeros((50, 50, 3), np.uint8), 0.0)
        self.assertIn("yükleniyor", agent.last_error)

        # Model hazır olunca uyarı kalkar; araya giren başka bir hata silinmez
        registry.plate_detector.ready = True
        registry.recognizer = SimpleNamespace(recognize=lambda frame, fast=True: [], last_enhanced=False)
        agent.process_frame(np.zeros((50, 50, 3), np.uint8), 1.0)
        self.assertIsNone(agent.last_error)
        agent.last_error = "Kamera koptu"
        agent.process_frame(np.zeros((50, 50, 3), np.uint8), 2.0)
        self.assertEqual(agent.last_error, "Kamera koptu")

    def test_invalid_gate(self):
        with self.assertRaises(ValueError):
            GateAgent("x", "0", gate="Side", registry=None, backend=None, voter=PlateTracker())


class OccupancyAgentTests(unittest.TestCase):
    def test_changes_and_full_report(self):
        with tempfile.TemporaryDirectory() as d, MockBackend() as mb:
            slots = Path(d) / "slots.json"
            slots.write_text(json.dumps({"imageWidth": 200, "imageHeight": 100, "slots": [
                {"code": "A01", "polygon": [[0, 0], [100, 0], [100, 100], [0, 100]]},
                {"code": "A02", "polygon": [[100, 0], [200, 0], [200, 100], [100, 100]]}]}))
            backend = BackendClient(mb.url, "dev-vision-key", timeout=2, retries=1)
            vehicles = FakeVehicles([[0, 0, 100, 100]])
            registry = SimpleNamespace(vehicle_detector=vehicles, unavailable_reason=lambda need: None)
            agent = OccupancyAgent("doluluk-1", "x.mp4", registry=registry, backend=backend, slots_file=slots,
                                   smoothing=3, full_report_seconds=3600)
            frame = np.zeros((200, 400, 3), np.uint8)   # slots.json'dan 2 kat büyük: poligonlar ölçeklenir
            vehicles.boxes = [[0, 0, 200, 200]]
            agent.process_frame(frame, 0)               # ilk kare: tam rapor
            for _ in range(3):
                agent.process_frame(frame, 0)            # değişiklik yok -> gönderim yok
            vehicles.boxes = [[0, 0, 200, 200], [200, 0, 400, 200]]
            for _ in range(3):
                agent.process_frame(frame, 0)            # A02 doldu -> 1 değişiklik
            self.assertTrue(wait_for(lambda: len(mb.requests) >= 2))
            time.sleep(0.2)
            self.assertEqual(len(mb.requests), 2)
            first, second = mb.requests[0][1], mb.requests[1][1]
            self.assertEqual({s["code"]: s["occupied"] for s in first["slots"]}, {"A01": True, "A02": False})
            self.assertEqual([(s["code"], s["occupied"]) for s in second["slots"]], [("A02", True)])
            self.assertEqual(agent.occupied_count, 2)
            backend.close()


class ManagerTests(unittest.TestCase):
    def test_builds_agents_from_yaml(self):
        s = Settings.load(environ={})
        mgr = AgentManager(s, registry=SimpleNamespace(), backend=None)
        mgr.load()
        info = {a["id"]: a for a in mgr.list_info()}
        self.assertEqual(set(info), {"giris-1", "cikis-1", "doluluk-1"})
        self.assertEqual((info["giris-1"]["type"], info["giris-1"]["gate"]), ("Gate", "Entry"))
        self.assertEqual((info["cikis-1"]["gate"]), "Exit")
        self.assertEqual(info["doluluk-1"]["type"], "Occupancy")
        self.assertTrue(all(a["status"] == "Stopped" and not a["enabled"] for a in info.values()))
        hb = mgr.heartbeat_payload()
        self.assertEqual(set(hb[0]), {"id", "type", "lotCode", "status", "fps", "lastError", "gate"})


class VideoLoopTests(unittest.TestCase):
    def test_file_source_runs_and_loops(self):
        """Kısa bir video dosyası üretip ajanın okuyup başa sardığını ve anlık görüntü ürettiğini doğrular."""
        with tempfile.TemporaryDirectory() as d:
            path = str(Path(d) / "kisa.avi")
            vw = cv2.VideoWriter(path, cv2.VideoWriter_fourcc(*"MJPG"), 10, (64, 48))
            if not vw.isOpened():
                self.skipTest("VideoWriter bu ortamda desteklenmiyor")
            for i in range(5):
                vw.write(np.full((48, 64, 3), i * 40, np.uint8))
            vw.release()
            registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=True),
                                       recognizer=FakeRecognizer([]), unavailable_reason=lambda n: None)
            agent = GateAgent("giris-1", path, gate="Entry", registry=registry, backend=None,
                              voter=PlateTracker(), target_fps=50)
            agent.start()
            try:
                self.assertTrue(wait_for(lambda: agent.frames_processed >= 12, 5))  # 5 karelik video -> sarmış olmalı
                self.assertEqual(agent.status, "Running")
                self.assertTrue(agent.snapshot().startswith(b"\xff\xd8"))
            finally:
                agent.stop()
            self.assertEqual(agent.status, "Stopped")

    def test_missing_file_sets_error(self):
        registry = SimpleNamespace(plate_detector=SimpleNamespace(ready=True), recognizer=FakeRecognizer([]),
                                   unavailable_reason=lambda n: None)
        agent = GateAgent("g", "samples/yok.mp4", gate="Entry", registry=registry, backend=None, voter=PlateTracker())
        agent.start()
        try:
            self.assertTrue(wait_for(lambda: agent.status == "Error"))
            self.assertIn("bulunamadı", agent.last_error)
        finally:
            agent.stop()


class SourceTests(unittest.TestCase):
    def test_parse_and_mask(self):
        self.assertEqual(parse_source("0"), 0)
        self.assertEqual(parse_source("rtsp://a:b@h/s"), "rtsp://a:b@h/s")
        self.assertTrue(Path(parse_source("samples/x.mp4")).as_posix().endswith("samples/x.mp4"))
        self.assertEqual(mask_source("rtsp://admin:gizli@10.0.0.5:554/s"), "rtsp://***@10.0.0.5:554/s")


class SettingsTests(unittest.TestCase):
    def test_env_override(self):
        s = Settings.load(environ={"BACKEND_URL": "http://x:1/", "PLATE_CONFIDENCE": "0.6", "PREFER_ONNX": "true",
                                   "PLATE_MIN_READS": "5"})
        self.assertEqual((s.BACKEND_URL, s.PLATE_CONFIDENCE, s.PREFER_ONNX, s.PLATE_MIN_READS), ("http://x:1", 0.6, True, 5))

    def test_defaults_use_trained_models(self):
        s = Settings.load(env_file=Path("/yok/.env"), environ={})
        self.assertEqual((s.PLATE_MODEL, s.CHAR_MODEL), ("plaka_bulucu.pt", "karakter_modeli.pt"))
        self.assertEqual((s.PLATE_MIN_READS, s.PLATE_MIN_AGREEMENT, s.CHAR_CONFIDENCE), (4, 0.75, 0.30))

    def test_old_env_model_names_are_replaced(self):
        """Eski .env dosyalarında kalan kaldırılmış model adları yeni modellere yönlenir."""
        s = Settings.load(env_file=Path("/yok/.env"),
                          environ={"PLATE_MODEL": "plate_detector_tr.pt", "CHAR_MODEL": "char_reader.pt"})
        self.assertEqual((s.PLATE_MODEL, s.CHAR_MODEL), ("plaka_bulucu.pt", "karakter_modeli.pt"))

    def test_env_file(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / ".env"
            p.write_text('# yorum\nVISION_API_KEY="gizli"\nCORS_ORIGINS=http://a,http://b  # not\n', encoding="utf-8")
            s = Settings.load(env_file=p, environ={})
            self.assertEqual(s.VISION_API_KEY, "gizli")
            self.assertEqual(s.cors_origins, ["http://a", "http://b"])


if __name__ == "__main__":
    unittest.main()
