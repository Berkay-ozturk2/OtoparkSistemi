"""Ajan yöneticisi: config/cameras.yaml'dan ajanları oluşturur, başlatır/durdurur ve
her HEARTBEAT_INTERVAL saniyede bir backend'e heartbeat gönderir."""
from __future__ import annotations

import logging
import threading
from pathlib import Path
from typing import Any, Dict, List, Optional

from app.agents.base_agent import BaseCameraAgent, is_camera_source, parse_source
from app.agents.camera_devices import NamedCamera
from app.agents.gate_agent import GateAgent
from app.agents.occupancy_agent import OccupancyAgent
from app.agents.voting import PlateTracker
from app.backend_client import BackendClient
from app.config import Settings
from app.model_registry import ModelRegistry

log = logging.getLogger(__name__)


def load_camera_config(path: Path) -> List[Dict[str, Any]]:
    """cameras.yaml dosyasını okur; dosya yoksa ya da hatalıysa boş liste döner."""
    if not path.exists():
        log.warning("Kamera yapılandırması bulunamadı: %s (ajan oluşturulmadı)", path)
        return []
    try:
        import yaml  # tembel import
    except ImportError:
        log.error("pyyaml kurulu değil; kameralar yüklenemedi (pip install pyyaml)")
        return []
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = yaml.safe_load(f) or {}
    except Exception as exc:
        log.error("cameras.yaml okunamadı: %s", exc)
        return []
    cams = data.get("cameras", []) if isinstance(data, dict) else data
    return [c for c in (cams or []) if isinstance(c, dict) and c.get("id")]


class AgentManager:
    def __init__(self, settings: Settings, registry: ModelRegistry, backend: Optional[BackendClient]):
        self.settings = settings
        self.registry = registry
        self.backend = backend
        self.agents: Dict[str, BaseCameraAgent] = {}
        self._hb_stop = threading.Event()
        self._hb_wake = threading.Event()  # sıradaki heartbeat'i beklemeden gönder
        self._hb_thread: Optional[threading.Thread] = None

    # ------------------------------------------------------------------
    def build_agent(self, cfg: Dict[str, Any]) -> BaseCameraAgent:
        s = self.settings
        agent_type = str(cfg.get("type", "Gate")).capitalize()
        common = dict(
            source=cfg.get("source", "0"),
            enabled=bool(cfg.get("enabled", False)),
            name=cfg.get("name"),
            lot_code=str(cfg.get("lotCode", "GAZI")),
            camera_width=int(cfg.get("width", s.CAMERA_WIDTH) or 0) or None,
            camera_height=int(cfg.get("height", s.CAMERA_HEIGHT) or 0) or None,
            iriun_autostart=s.IRIUN_AUTOSTART,
            iriun_path=s.IRIUN_PATH,
        )
        if agent_type == "Gate":
            voter = PlateTracker(
                min_reads=int(cfg.get("minReads", s.PLATE_MIN_READS)),
                min_agreement=float(cfg.get("minAgreement", s.PLATE_MIN_AGREEMENT)),
                track_timeout=float(cfg.get("trackTimeoutSeconds", s.PLATE_TRACK_TIMEOUT)),
                cooldown_seconds=float(cfg.get("cooldownSeconds", s.PLATE_COOLDOWN_SECONDS)),
                similar_cooldown_seconds=float(cfg.get("similarCooldownSeconds", s.SIMILAR_PLATE_SECONDS)),
            )
            return GateAgent(
                str(cfg["id"]), gate=str(cfg.get("gate", "Entry")), registry=self.registry, backend=self.backend,
                voter=voter, send_crop=bool(cfg.get("sendCrop", s.SEND_PLATE_CROP)), roi=cfg.get("roi"),
                target_fps=float(cfg.get("fps", 5)), **common)
        if agent_type == "Occupancy":
            slots_file = cfg.get("slotsFile")
            return OccupancyAgent(
                str(cfg["id"]), registry=self.registry, backend=self.backend,
                slots_file=s.path(slots_file) if slots_file else s.slots_file,
                threshold=float(cfg.get("threshold", s.OCCUPANCY_THRESHOLD)),
                smoothing=int(cfg.get("smoothing", s.OCCUPANCY_SMOOTHING)),
                full_report_seconds=float(cfg.get("fullReportSeconds", s.OCCUPANCY_FULL_REPORT_SECONDS)),
                vehicle_conf=float(cfg.get("vehicleConfidence", s.VEHICLE_CONFIDENCE)),
                footprint=float(cfg.get("footprint", s.OCCUPANCY_FOOTPRINT)),
                detector=str(cfg.get("detector", "yolo")),
                target_fps=float(cfg.get("fps", 1)), **common)
        raise ValueError(f"Bilinmeyen ajan türü: {cfg.get('type')} (Gate | Occupancy)")

    def load(self) -> None:
        log.info("Kamera yapılandırması: %s", self.settings.cameras_file)
        for cfg in load_camera_config(self.settings.cameras_file):
            try:
                agent = self.build_agent(cfg)
            except Exception as exc:
                log.error("Ajan oluşturulamadı (%s): %s", cfg.get("id"), exc)
                continue
            if agent.id in self.agents:
                log.error("Yinelenen ajan kimliği atlandı: %s", agent.id)
                continue
            self.agents[agent.id] = agent
        log.info("%d ajan tanımlandı: %s", len(self.agents), ", ".join(self.agents) or "-")

    # ------------------------------------------------------------------
    def start_enabled(self) -> None:
        started_webcam_gates = set()
        for agent in self.agents.values():
            if not agent.enabled:
                continue
            if agent.agent_type == "Gate" and is_camera_source(agent.source):
                if agent.source in started_webcam_gates:
                    log.warning("[%s] aynı webcam'i (%s) kullanan başka bir giriş/çıkış ajanı zaten açık; "
                                "bu ajan otomatik başlatılmadı (Kamera Testi'nden geçiş yapın)", agent.id, agent.source)
                    continue
                started_webcam_gates.add(agent.source)
            agent.start()

    def start_heartbeat(self) -> None:
        if self.backend is None or (self._hb_thread and self._hb_thread.is_alive()):
            return
        self._hb_stop.clear()
        self._hb_thread = threading.Thread(target=self._heartbeat_loop, name="heartbeat", daemon=True)
        self._hb_thread.start()

    def _heartbeat_loop(self) -> None:
        while not self._hb_stop.is_set():
            self._hb_wake.clear()
            try:
                self.backend.send_heartbeat(self.heartbeat_payload())
            except Exception as exc:  # heartbeat asla servisi düşürmesin
                log.debug("Heartbeat hatası: %s", exc)
            self._hb_wake.wait(self.settings.HEARTBEAT_INTERVAL)

    def heartbeat_payload(self) -> List[Dict[str, Any]]:
        return [a.heartbeat_info() for a in self.agents.values()]

    def get(self, agent_id: str) -> Optional[BaseCameraAgent]:
        return self.agents.get(agent_id)

    def list_info(self) -> List[Dict[str, Any]]:
        return [a.info() for a in self.agents.values()]

    def start(self, agent_id: str) -> Optional[BaseCameraAgent]:
        agent = self.agents.get(agent_id)
        if agent:
            self._stop_conflicting_gates(agent)
            agent.start()
        return agent

    def _stop_conflicting_gates(self, agent: BaseCameraAgent) -> None:
        """Aynı webcam'i kullanan giriş ve çıkış ajanı aynı anda çalışırsa her plaka hem giriş hem çıkış
        sayılır. Bu yüzden tek kamerayla test ederken birini başlatmak diğerini durdurur."""
        if agent.agent_type != "Gate" or not is_camera_source(agent.source):
            return
        for other in self.agents.values():
            if other is agent or other.agent_type != "Gate" or other.source != agent.source:
                continue
            if other.running:
                log.info("[%s] aynı kamerayı (%s) kullandığı için durduruldu; şimdi %s çalışıyor",
                         other.id, agent.source, agent.id)
                other.stop()

    def assign(self, agent_id: str, lot_code: str, layout=None) -> Optional[BaseCameraAgent]:
        """Ajanı başka bir otoparka (doluluk ajanında: başka bir krokiye/kata) bağlar.
        Giriş/çıkış kamerası görüntü kesilmeden geçer; çalışan doluluk ajanı yeni krokiyle yeniden
        başlatılır. Değişiklik servis yeniden başlayana kadar geçerlidir (kalıcı ayar için cameras.yaml)."""
        agent = self.agents.get(agent_id)
        if agent is None:
            return None
        if isinstance(agent, OccupancyAgent):
            if layout is None:
                raise ValueError("Doluluk ajanı için cep yerleşimi (layout) gerekli")
            was_running = agent.running
            if was_running:
                agent.stop()
            agent.set_layout(layout.path, layout.id, layout.lot_code)
            if was_running:
                self.start(agent.id)
        else:
            agent.lot_code = (lot_code or "GAZI").upper()
        log.info("[%s] otopark ataması: %s%s", agent.id, agent.lot_code,
                 f" / {layout.id}" if layout is not None and isinstance(agent, OccupancyAgent) else "")
        self._hb_wake.set()  # arayüz yeni otoparkı bir sonraki heartbeat'i beklemeden görsün
        return agent

    def set_webcam(self, agent_id: str, index: int) -> Optional[BaseCameraAgent]:
        """Ajanın görüntü kaynağını bilgisayara bağlı bir webcam numarasına çevirir (ör. telefonla
        kullanılan Iriun Webcam "1"). Çalışan ajan yeni kamerayla yeniden başlatılır. Değişiklik servis
        yeniden başlayana kadar geçerlidir (kalıcı ayar için cameras.yaml: source)."""
        agent = self.agents.get(agent_id)
        if agent is None:
            return None
        index = int(index)
        if index < 0:
            raise ValueError("Webcam numarası 0 ya da daha büyük olmalı")
        was_running = agent.running
        if was_running:
            agent.stop()
        agent.source_raw = str(index)
        agent.source = index
        agent.resolved_index = None
        agent.last_error = None
        log.info("[%s] kamera kaynağı: webcam %d", agent.id, index)
        if was_running:
            self.start(agent.id)
        return agent

    def set_named_camera(self, agent_id: str, source: str = "iriun") -> Optional[BaseCameraAgent]:
        """Ajanın kaynağını adıyla bulunan kameraya çevirir ("iriun" = Iriun Webcam telefon kamerası).
        Numara kaysa da doğru kamera açılır. Yalnızca adlandırılmış kamera kabul edilir (dosya/URL değil)."""
        agent = self.agents.get(agent_id)
        if agent is None:
            return None
        parsed = parse_source(source)
        if not isinstance(parsed, NamedCamera):
            raise ValueError("Adıyla kamera bekleniyor (ör. iriun)")
        was_running = agent.running
        if was_running:
            agent.stop()
        agent.source_raw = str(source)
        agent.source = parsed
        agent.resolved_index = None
        agent.last_error = None
        log.info("[%s] kamera kaynağı: %s (adıyla)", agent.id, parsed)
        if was_running:
            self.start(agent.id)
        return agent

    def webcam_users(self, index: int) -> List[str]:
        """Bu webcam numarasını kullanan ve çalışan ajanlar (adıyla açılan kamera da bulunduğu numarayla)."""
        return [a.id for a in self.agents.values()
                if a.running and (a.source == index or getattr(a, "resolved_index", None) == index)]

    def stop(self, agent_id: str) -> Optional[BaseCameraAgent]:
        agent = self.agents.get(agent_id)
        if agent:
            agent.stop()
        return agent

    def shutdown(self) -> None:
        self._hb_stop.set()
        self._hb_wake.set()
        for agent in self.agents.values():
            try:
                agent.stop(timeout=3)
            except Exception:
                pass
