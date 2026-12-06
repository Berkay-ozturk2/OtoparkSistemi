"""Kamerayı adıyla bulma (telefon / Iriun Webcam) testleri — gerçek kamera gerekmez."""
import unittest
from types import SimpleNamespace
from unittest import mock

from app.agents import base_agent, camera_devices
from app.agents.base_agent import is_camera_source, is_file_source, parse_source
from app.agents.camera_devices import NamedCamera, parse_named_source, resolve_index
from app.agents.gate_agent import GateAgent
from app.agents.manager import AgentManager
from app.agents.voting import PlateTracker

DEVICES = ["Integrated Camera", "Iriun Webcam", "OBS Virtual Camera", "Iriun Webcam #2"]


class ParseTests(unittest.TestCase):
    def test_parse(self):
        self.assertEqual(parse_named_source("iriun"), NamedCamera("Iriun", 1))
        self.assertEqual(parse_named_source("IRIUN:2"), NamedCamera("Iriun", 2))
        self.assertEqual(parse_named_source("name:OBS Virtual Camera"), NamedCamera("OBS Virtual Camera", 1))
        self.assertEqual(parse_named_source("name:USB Cam:3"), NamedCamera("USB Cam", 3))
        self.assertIsNone(parse_named_source("0"))
        self.assertIsNone(parse_named_source("samples/giris.mp4"))

    def test_parse_source_keeps_other_kinds(self):
        src = parse_source("iriun")
        self.assertIsInstance(src, NamedCamera)
        self.assertTrue(is_camera_source(src) and not is_file_source(src))
        self.assertEqual(parse_source("1"), 1)
        self.assertTrue(is_camera_source(1))

    def test_resolve_index(self):
        self.assertEqual(resolve_index(NamedCamera("Iriun"), DEVICES), 1)
        self.assertEqual(resolve_index(NamedCamera("Iriun", 2), DEVICES), 3)
        self.assertEqual(resolve_index(NamedCamera("obs virtual"), DEVICES), 2)
        self.assertIsNone(resolve_index(NamedCamera("Iriun", 3), DEVICES))
        self.assertIsNone(resolve_index(NamedCamera("Iriun"), []))


class OpenNamedTests(unittest.TestCase):
    def _agent(self):
        reg = SimpleNamespace(plate_detector=SimpleNamespace(ready=False), unavailable_reason=lambda n: "x")
        return GateAgent("giris-1", "iriun", gate="Entry", registry=reg, backend=None, voter=PlateTracker(),
                         camera_width=1920, camera_height=1080, iriun_autostart=False)

    def test_opens_resolved_dshow_index(self):
        agent = self._agent()
        with mock.patch.object(base_agent, "list_video_devices", lambda: DEVICES), \
                mock.patch.object(base_agent, "SharedWebcamReader") as reader:
            self.assertTrue(agent._open())
        reader.assert_called_once_with(1, dshow_only=True, width=1920, height=1080, label="Iriun")
        self.assertEqual(agent.resolved_index, 1)

    def test_missing_device_sets_error(self):
        agent = self._agent()
        with mock.patch.object(base_agent, "list_video_devices", lambda: ["Integrated Camera"]):
            self.assertFalse(agent._open())
        self.assertEqual(agent.status, "Error")
        self.assertIn("Iriun", agent.last_error)
        self.assertIn("Integrated Camera", agent.last_error)

    def test_autostart_problem_reported(self):
        agent = self._agent()
        agent.iriun_autostart = True
        with mock.patch.object(base_agent, "ensure_iriun_running", lambda path: "Iriun Webcam uygulaması bulunamadı"):
            self.assertFalse(agent._open())
        self.assertIn("bulunamadı", agent.last_error)

    def test_not_windows_has_no_devices(self):
        with mock.patch.object(camera_devices.sys, "platform", "linux"):
            self.assertEqual(camera_devices.list_video_devices(), [])
            self.assertIsNone(camera_devices.iriun_running())


class SwitchTests(unittest.TestCase):
    def test_entry_and_exit_on_same_phone_do_not_run_together(self):
        mgr = AgentManager.__new__(AgentManager)
        mgr.agents = {}
        reg = SimpleNamespace(plate_detector=SimpleNamespace(ready=False), unavailable_reason=lambda n: "x")
        entry = GateAgent("giris-1", "iriun", gate="Entry", registry=reg, backend=None, voter=PlateTracker())
        exit_ = GateAgent("cikis-1", "iriun", gate="Exit", registry=reg, backend=None, voter=PlateTracker())
        for a in (entry, exit_):
            mgr.agents[a.id] = a
            a.start = mock.MagicMock()
            a.stop = mock.MagicMock()
        entry._thread = SimpleNamespace(is_alive=lambda: True)
        mgr.start("cikis-1")
        entry.stop.assert_called_once()
        exit_.start.assert_called_once()


if __name__ == "__main__":
    unittest.main()
