"""Giriş/Çıkış kamerası ajanı.

Her karede PlakaTanimaSistemi modelleriyle plaka okunur (plaka bulucu + karakter modeli);
aynı aracın kareleri PlateTracker (PlakaTakipci) ile karakter bazında oylanır, plaka onaylanınca
backend'e POST /api/vision/plate-events gönderilir.
Gönderilen görüntü YALNIZCA plaka kırpıntısıdır (KVKK); tam kare hiçbir yere kaydedilmez.
"""
from __future__ import annotations

import logging
import time
from typing import Any, Dict, Optional

import cv2
import numpy as np

from app.agents.base_agent import BaseCameraAgent
from app.agents.voting import PlateTracker, VoteResult
from app.backend_client import BackendClient, utc_now_iso
from app.model_registry import ModelRegistry
from app.pipeline import tr_plate
from app.pipeline.recognizer import to_base64_jpeg

log = logging.getLogger(__name__)


class GateAgent(BaseCameraAgent):
    agent_type = "Gate"

    def __init__(self, agent_id: str, source, gate: str, registry: ModelRegistry,
                 backend: Optional[BackendClient], voter: PlateTracker, send_crop: bool = True,
                 roi: Optional[list] = None, **kw):
        super().__init__(agent_id, source, **kw)
        gate = (gate or "Entry").capitalize()
        if gate not in ("Entry", "Exit"):
            raise ValueError(f"Geçersiz gate değeri: {gate} (Entry | Exit olmalı)")
        self.gate = gate
        self.registry = registry
        self.backend = backend
        self.voter = voter
        self.send_crop = send_crop
        self.roi = roi  # [x1, y1, x2, y2] — yalnızca bu bölgede plaka ara (isteğe bağlı)
        self._voting_lot = self.lot_code  # toplanan oyların ait olduğu otopark
        self.last_plate: Optional[str] = None
        self.last_plate_at: Optional[str] = None   # son kararın zamanı (UTC ISO) — Ajan Ofisi'nde gösterilir
        self.plates_decided = 0
        self.last_decision: Optional[Dict[str, Any]] = None
        self._overlay_text: Optional[str] = None
        self._overlay_until = 0.0
        # Canlı önizleme: kamera tam hızda gösterilir, son tespitler üzerine çizilir
        self.live_preview = True
        self._last_tracks: list = []        # [(kutu, etiket, renk)] son işlenen karedeki plaka izleri
        self._last_results_time = 0.0
        self._night = False

    def heartbeat_info(self) -> Dict[str, Any]:
        return {**super().heartbeat_info(), "gate": self.gate}  # backend giriş/çıkış kamerasını ayırt etsin

    def info(self) -> Dict[str, Any]:
        d = super().info()
        d["gate"] = self.gate
        d["lastPlate"] = self.last_plate
        d["lastPlateAt"] = self.last_plate_at
        d["platesDecided"] = self.plates_decided
        return d

    # ------------------------------------------------------------------
    def process_frame(self, frame: np.ndarray, now: float) -> Optional[np.ndarray]:
        if not self.registry.plate_detector.ready:
            reason = self.registry.unavailable_reason(["plate"]) or "Plaka modeli hazır değil"
            self._model_waiting(reason)
            return _banner(frame, "Model bekleniyor...", (0, 140, 255))
        self._model_ready()

        # Kamera çalışırken başka otoparka geçebilir: eski otoparkta toplanan oylar yenisine taşınmaz
        lot = self.lot_code
        if lot != self._voting_lot:
            self.voter.reset()
            self._voting_lot = lot

        work = frame
        ox, oy = 0, 0
        if self.roi:
            x1, y1, x2, y2 = [int(v) for v in self.roi]
            work = frame[max(0, y1):y2, max(0, x1):x2]
            ox, oy = max(0, x1), max(0, y1)

        recognizer = self.registry.recognizer
        results = recognizer.recognize(work, fast=True)
        for r in results:
            r.bbox = _shift(r.bbox, ox, oy)
            if r.track_bbox:
                r.track_bbox = _shift(r.track_bbox, ox, oy)

        for decision in self.voter.update(results, now):
            self._emit(decision, lot)

        self._last_tracks = self._track_labels(now)
        self._night = bool(getattr(recognizer, "last_enhanced", False))
        self._last_results_time = time.time()
        return None  # çizim canlı önizlemede (draw_overlay) yapılır

    def _track_labels(self, now: float) -> list:
        """Bu karede görülen plaka izleri: onaylandı (yeşil) ya da okunuyor (turuncu, oy/gereken)."""
        out = []
        for iz in self.voter.tracks:
            if iz.son_gorulme != now:
                continue
            if iz.kaydedildi and iz.sonuc:
                label, color = f"{tr_plate.format_display(iz.sonuc[0])}  OK", (0, 200, 0)
            elif iz.sonuc:
                label = f"{tr_plate.format_display(iz.sonuc[0])}  {iz.sonuc[2]}/{self.voter.min_reads}"
                color = (0, 165, 255)
            else:
                label, color = "Okunuyor...", (0, 165, 255)
            out.append(([int(v) for v in iz.kutu], label, color))
        return out

    def draw_overlay(self, frame: np.ndarray) -> Optional[np.ndarray]:
        if not self.registry.plate_detector.ready:
            return _banner(frame, "Model bekleniyor...", (0, 140, 255))
        # Son tespit 1 sn'den eskiyse kutuyu çizme (araç gitmiş olabilir)
        tracks = self._last_tracks if time.time() - self._last_results_time < 1.0 else []
        annotated = _draw_tracks(frame, tracks)
        if self.roi:
            x1, y1, x2, y2 = [int(v) for v in self.roi]
            cv2.rectangle(annotated, (x1, y1), (x2, y2), (255, 200, 0), 1)
        label = "GIRIS" if self.gate == "Entry" else "CIKIS"
        status = (f"{self.id} [{label}]  Kamera {self.camera_fps:.0f} FPS | "
                  f"Tespit {self.fps:.1f} FPS  oy: {self.voter.pending}/{self.voter.min_reads}"
                  f"{'  GECE modu' if self._night else ''}")
        annotated = _banner(annotated, status, (40, 40, 40))
        if self._overlay_text and time.time() < self._overlay_until:
            cv2.putText(annotated, self._overlay_text, (10, annotated.shape[0] - 15), cv2.FONT_HERSHEY_SIMPLEX,
                        0.8, (0, 255, 255), 2, cv2.LINE_AA)
        return annotated

    # ------------------------------------------------------------------
    def _emit(self, decision: VoteResult, lot: str) -> None:
        self.last_plate = decision.plate
        self.last_plate_at = utc_now_iso()
        self.plates_decided += 1
        image_b64 = to_base64_jpeg(decision.crop, quality=85, max_width=400) if self.send_crop else None
        log.info("[%s] karar: %s (geçerli=%s, güven=%.2f, oy %d/%d)", self.id, tr_plate.mask(decision.plate), decision.valid,
                 decision.confidence, decision.votes, decision.total)
        self._overlay_text = f"{tr_plate.format_display(decision.plate)} -> gonderiliyor"
        self._overlay_until = time.time() + 4
        if self.backend is None:
            return
        ts = utc_now_iso()
        # Otopark karar anında sabitlenir: gönderim beklerken kamera başka otoparka geçse de araç doğru yere yazılır
        self.backend.submit(self._send, decision, image_b64, ts, lot)

    def _send(self, decision: VoteResult, image_b64: Optional[str], ts: str, lot: str) -> None:
        ok, body = self.backend.send_plate_event(
            self.id, self.gate, decision.plate, decision.confidence, decision.valid, image_b64, ts,
            lot_code=lot)
        if ok and isinstance(body, dict):
            self.last_decision = body
            self._overlay_text = f"{tr_plate.format_display(decision.plate)}: {body.get('decision')}"
            self._overlay_until = time.time() + 5
        elif not ok:
            self._overlay_text = f"{tr_plate.format_display(decision.plate)}: backend'e ulasilamadi"
            self._overlay_until = time.time() + 5


def _shift(box, ox: int, oy: int) -> list:
    return [box[0] + ox, box[1] + oy, box[2] + ox, box[3] + oy]


def _draw_tracks(frame: np.ndarray, tracks: list) -> np.ndarray:
    out = frame.copy()
    for (x1, y1, x2, y2), label, color in tracks:
        cv2.rectangle(out, (x1, y1), (x2, y2), color, 3)
        scale = max(0.6, min(1.2, (x2 - x1) / 200.0))
        (tw, th), base = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, scale, 2)
        ty = y1 - 8 if y1 - th - 14 > 30 else y2 + th + 8
        cv2.rectangle(out, (x1, ty - th - 6), (x1 + tw + 12, ty + base), color, -1)
        cv2.putText(out, label, (x1 + 6, ty - 2), cv2.FONT_HERSHEY_SIMPLEX, scale, (255, 255, 255), 2, cv2.LINE_AA)
    return out


def _banner(frame: np.ndarray, text: str, color) -> np.ndarray:
    out = frame.copy()
    cv2.rectangle(out, (0, 0), (out.shape[1], 30), color, -1)
    cv2.putText(out, text, (8, 21), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1, cv2.LINE_AA)
    return out
