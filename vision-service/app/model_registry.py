"""Modellerin arka planda yüklenmesi ve durumunun tutulması.

Servis açılışta hemen yanıt verebilsin diye modeller ayrı bir iş parçacığında yüklenir.
/health uç noktası buradaki durumu gösterir.

Plaka tanıma: PlakaTanimaSistemi'nde eğitilen iki YOLOv8s modeli (app/pipeline/plate_reader.py)
  models/plaka_bulucu.pt + models/karakter_modeli.pt
Doluluk: COCO yolov8n araç dedektörü (değişmedi).
"""
from __future__ import annotations

import logging
import threading
import time
from typing import Dict, List, Optional

from app.config import Settings
from app.pipeline.plate_reader import PlateReader
from app.pipeline.vehicle_detector import VehicleDetector

log = logging.getLogger(__name__)


class ModelRegistry:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.plate_reader = PlateReader(
            settings.model_path(settings.PLATE_MODEL), settings.model_path(settings.CHAR_MODEL),
            device=settings.device, imgsz=settings.PLATE_IMGSZ, plate_conf=settings.PLATE_CONFIDENCE,
            char_conf=settings.CHAR_CONFIDENCE, enhance=settings.ENHANCE_MODE, cpu_threads=settings.CPU_THREADS)
        # Ajanlar ve uç noktalar için ortak adlar: hazır mı? (plate_detector) / oku (recognizer)
        self.plate_detector = self.plate_reader
        self.recognizer = self.plate_reader
        self.vehicle_detector = VehicleDetector(
            settings.model_path(settings.VEHICLE_MODEL), prefer_onnx=settings.PREFER_ONNX, device=settings.device,
            allow_download=settings.ALLOW_MODEL_DOWNLOAD, class_ids=settings.vehicle_class_ids)
        self.loading = False
        self.loaded = False
        self.errors: Dict[str, str] = {}
        self.load_seconds: Optional[float] = None
        self._thread: Optional[threading.Thread] = None
        self._ready_event = threading.Event()

    # ------------------------------------------------------------------
    @property
    def ocr_name(self) -> str:
        return self.plate_reader.name if self.plate_reader.char_ready else "none"

    def start_background_load(self) -> None:
        if self._thread and self._thread.is_alive():
            return
        self.loading = True
        self._thread = threading.Thread(target=self.load_all, name="model-loader", daemon=True)
        self._thread.start()

    def wait_until_loaded(self, timeout: Optional[float] = None) -> bool:
        return self._ready_event.wait(timeout)

    def load_all(self) -> None:
        t0 = time.perf_counter()
        self.loading = True
        s = self.settings
        log.info("Modeller yükleniyor (cihaz: %s)...", s.device or "otomatik")
        try:
            if not self.plate_reader.load():
                self.errors["plateDetector"] = self.plate_reader.error or "bilinmeyen hata"
            if s.LOAD_VEHICLE_DETECTOR:
                if not self.vehicle_detector.load():
                    self.errors["vehicleDetector"] = self.vehicle_detector.error or "bilinmeyen hata"
            else:
                self.errors["vehicleDetector"] = "LOAD_VEHICLE_DETECTOR=false ile kapatıldı"
        except Exception as exc:  # hiçbir durumda servis çökmesin
            log.exception("Model yükleme sırasında beklenmeyen hata: %s", exc)
            self.errors["general"] = str(exc)
        finally:
            self.loading = False
            self.loaded = True
            self.load_seconds = round(time.perf_counter() - t0, 2)
            self._ready_event.set()
            log.info("Model yükleme bitti (%.1f sn): plaka=%s, araç=%s, karakter=%s",
                     self.load_seconds, self.plate_reader.plate_ready, self.vehicle_detector.ready,
                     self.plate_reader.char_ready)

    # ------------------------------------------------------------------
    def health(self) -> dict:
        return {
            "plateDetector": self.plate_reader.plate_ready,
            "vehicleDetector": self.vehicle_detector.ready,
            "ocr": self.ocr_name,
        }

    def details(self) -> dict:
        return {
            "loading": self.loading,
            "loadSeconds": self.load_seconds,
            "plateDetectorBackend": self.plate_reader.backend,
            "plateModels": [self.plate_reader.plate_model_path.name, self.plate_reader.char_model_path.name],
            "plateDevice": None if self.plate_reader.device is None else str(self.plate_reader.device),
            "plateDeviceName": self.plate_reader.device_name,
            "vehicleDetectorBackend": self.vehicle_detector.model.backend,
            "errors": dict(self.errors),
        }

    def unavailable_reason(self, need: List[str]) -> Optional[str]:
        """İstek için gereken model hazır değilse Türkçe açıklama döndürür."""
        if self.loading or not self.loaded:
            return "Modeller hâlâ yükleniyor, lütfen birkaç saniye sonra tekrar deneyin."
        if "plate" in need and not self.plate_reader.ready:
            return ("Plaka tanıma modelleri yüklenemedi: "
                    f"{self.errors.get('plateDetector', 'models/plaka_bulucu.pt ya da models/karakter_modeli.pt bulunamadı')}. "
                    "ultralytics kurulu olduğundan ve iki model dosyasının vision-service/models/ klasöründe "
                    "bulunduğundan emin olun.")
        if "vehicle" in need and not self.vehicle_detector.ready:
            return ("Araç tespit modeli (yolov8n) yüklenemedi: "
                    f"{self.errors.get('vehicleDetector', 'bilinmeyen hata')}. İlk çalıştırmada internet bağlantısı "
                    "gerekir ya da models/yolov8n.pt dosyasını elle kopyalayın.")
        return None
