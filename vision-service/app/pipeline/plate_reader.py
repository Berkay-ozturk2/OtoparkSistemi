"""Plaka okuyucu: PlakaTanimaSistemi'nde eğitilen iki YOLOv8 modeliyle uçtan uca plaka tanıma.

Hat (app/pipeline/plaka_okuyucu.py):
  1) plaka_bulucu.pt      -> sahnedeki plaka kutuları (1 sınıf, test mAP50 0.987)
  2) plaka kırpımı (+pay) -> karakter_modeli.pt ile karakter tespiti (33 sınıf, mAP50 0.9995)
  3) karakterler satırlara gruplanır (tek satır / iki satırlı kare plaka)
  4) Türk plaka biçimine "en az değişiklik + karakter güveni" ile düzeltme
  5) karanlık karelerde (gece, kapalı otopark) otomatik CLAHE + gama iyileştirmesi
Tüm kare de bir kez okunur (kameraya çok yakın plaka için); çakışan adaylardan en iyisi kalır.

Bu sınıf servisin geri kalanına eski tanıyıcıyla aynı arayüzü sunar:
  recognize(image, fast=False) -> List[PlateResult]   (/recognize, kamera ajanları, test aracı)
Çok kareli oylama kamera ajanında yapılır (app/agents/voting.py -> PlakaTakipci).
"""
from __future__ import annotations

import logging
import os
import shutil
import threading
from pathlib import Path
from typing import List, Optional, Tuple

import numpy as np

from app.pipeline import plaka_okuyucu as po
from app.pipeline.recognizer import PlateResult, crop_plate

log = logging.getLogger(__name__)

ENGINE_NAME = "yolo-char"   # /health -> models.ocr (sözleşme bölüm 9: easyocr | yolo-char | none)


def limit_cpu_threads(requested: int = 0) -> int:
    """İşlemcide çalışırken torch'un tüm çekirdekleri doldurmasını önler.
    Aksi hâlde kamera okuma, canlı önizleme ve Iriun/tarayıcı takılır (bilgisayar "kasar").
    requested <= 0: çekirdeklerin yarısı (en az 2)."""
    try:
        import torch
        n = requested if requested > 0 else max(2, (os.cpu_count() or 4) // 2)
        torch.set_num_threads(n)
        return n
    except Exception:
        return 0


def nvidia_gpu_present() -> bool:
    """Bilgisayarda NVIDIA sürücüsü (nvidia-smi) var mı — torch CPU sürümüyse uyarı vermek için."""
    return shutil.which("nvidia-smi") is not None


def auto_device(configured: Optional[str]):
    """'' -> NVIDIA GPU varsa 0, yoksa 'cpu' (eğitim projesindeki live_camera.py ile aynı)."""
    if configured:
        return int(configured) if str(configured).isdigit() else configured
    try:
        import torch  # tembel import
        return 0 if torch.cuda.is_available() else "cpu"
    except Exception:
        return "cpu"


class PlateReader:
    name = ENGINE_NAME

    def __init__(self, plate_model: Path, char_model: Path, device: Optional[str] = None, imgsz: int = 640,
                 plate_conf: float = 0.25, char_conf: float = 0.30, enhance: str = "auto", max_plates: int = 5,
                 cpu_threads: int = 0):
        self.plate_model_path = Path(plate_model)
        self.char_model_path = Path(char_model)
        self.configured_device = device
        self.device = None
        self.imgsz = int(imgsz)
        self.plate_conf = float(plate_conf)
        self.char_conf = float(char_conf)
        self.enhance = enhance if enhance in ("auto", "on", "off") else "auto"
        self.max_plates = max_plates
        self.cpu_threads = cpu_threads
        self.device_name: Optional[str] = None   # ör. "NVIDIA GeForce RTX 4070" ya da "CPU (8 iş parçacığı)"
        self._plate_model = None
        self._char_model = None
        self.error: Optional[str] = None
        self.last_enhanced = False          # son karede gece iyileştirmesi uygulandı mı
        self._lock = threading.Lock()       # ultralytics tahmincisi iş parçacığı güvenli değil

    # ------------------------------------------------------------------
    @property
    def plate_ready(self) -> bool:
        return self._plate_model is not None

    @property
    def char_ready(self) -> bool:
        return self._char_model is not None

    @property
    def ready(self) -> bool:
        return self.plate_ready and self.char_ready

    @property
    def backend(self) -> Optional[str]:
        return "ultralytics" if self.ready else None

    def load(self) -> bool:
        errors = []
        try:
            from ultralytics import YOLO  # tembel import (torch gerektirir)
        except Exception as exc:
            self.error = f"ultralytics içe aktarılamadı ({exc.__class__.__name__}: {exc})"
            log.warning(self.error)
            return False
        self.device = auto_device(self.configured_device)
        self.device_name = self._describe_device()
        for attr, path, label in (("_plate_model", self.plate_model_path, "plaka bulucu"),
                                  ("_char_model", self.char_model_path, "karakter modeli")):
            if not path.exists():
                errors.append(f"{label} dosyası yok: {path}")
                continue
            try:
                setattr(self, attr, YOLO(str(path)))
            except Exception as exc:
                errors.append(f"{label} yüklenemedi ({exc.__class__.__name__}: {exc})")
        if self.ready:
            try:  # ilk çağrıdaki CUDA/başlatma gecikmesi kamera açılmadan önce ödensin
                self._run(np.zeros((480, 640, 3), np.uint8))
            except Exception as exc:
                errors.append(f"deneme çalıştırması başarısız ({exc.__class__.__name__}: {exc})")
                self._plate_model = self._char_model = None
        self.error = "; ".join(errors) or None
        if self.ready:
            log.info("Plaka okuyucu hazır (cihaz: %s): %s + %s | karakter sınıfı: %d", self.device_name,
                     self.plate_model_path.name, self.char_model_path.name, len(self._char_model.names))
            if self.device == "cpu" and nvidia_gpu_present():
                log.warning("NVIDIA ekran kartı var ama PyTorch'un CPU sürümü kurulu: plaka okuma saniyede birkaç "
                            "kareyle sınırlı kalır. GPU için scripts\\gpu_kur.bat çalıştırın.")
        else:
            log.warning("Plaka okuyucu yüklenemedi: %s", self.error)
        return self.ready

    def _describe_device(self) -> str:
        if self.device != "cpu":
            try:
                import torch
                return torch.cuda.get_device_name(self.device if isinstance(self.device, int) else 0)
            except Exception:
                return f"GPU {self.device}"
        return f"CPU ({limit_cpu_threads(self.cpu_threads)} iş parçacığı)"

    # ------------------------------------------------------------------
    def _run(self, image: np.ndarray, roi=None) -> Tuple[list, bool]:
        with self._lock:
            return po.kareden_plakalari_oku(
                self._char_model, image, imgsz=self.imgsz, conf=self.char_conf, iyilestirme=self.enhance,
                roi=roi, device=self.device, plaka_model=self._plate_model, plaka_conf=self.plate_conf)

    def read(self, image: np.ndarray, roi=None) -> Tuple[list, bool]:
        """Ham çıktı: ([{'metin', 'ham', 'guvenler', 'kutu', 'eksik_suphe', 'plaka_kutu', 'tespit_guveni'}], gece)."""
        if not self.ready:
            raise RuntimeError("Plaka okuyucu yüklü değil")
        if image is None or image.size == 0:
            return [], False
        return self._run(image, roi)

    def recognize(self, image: np.ndarray, fast: bool = False) -> List[PlateResult]:
        """Görüntüdeki plakaları okur; önce geçerli biçim, sonra güvene göre sıralı döner.
        `fast` eski arayüzle uyum için vardır; yeni hat her karede aynı işi yapar."""
        plakalar, gece = self.read(image)
        self.last_enhanced = bool(gece)
        results = [to_plate_result(image, g) for g in plakalar]
        results.sort(key=lambda r: (r.format_valid, r.confidence), reverse=True)
        return results[: self.max_plates]


def to_plate_result(image: np.ndarray, g: dict) -> PlateResult:
    """plaka_okuyucu grubunu servis sonucuna çevirir.
    confidence = tespit güveni × ortalama karakter güveni (tüm kare okumasında tespit güveni yoksa yalnızca karakter)."""
    guvenler = [float(x) for x in g.get("guvenler") or []]
    ocr_conf = float(np.mean(guvenler)) if guvenler else 0.0
    det_conf = g.get("tespit_guveni")
    ham = str(g.get("ham") or "").upper()
    metin = g.get("metin")
    valid = metin is not None
    kutu = g.get("plaka_kutu") or g["kutu"]
    bbox = [int(round(v)) for v in kutu]
    conf = ocr_conf * (float(det_conf) if det_conf is not None else 1.0)
    return PlateResult(
        plate=metin if valid else "".join(c for c in ham if c.isalnum()),
        raw_text=ham, confidence=float(min(1.0, conf)), format_valid=valid, bbox=bbox,
        detection_confidence=float(det_conf) if det_conf is not None else None,
        ocr_confidence=ocr_conf, ocr_engine=ENGINE_NAME, crop=crop_plate(image, bbox),
        char_confidences=guvenler, suspect_truncated=bool(g.get("eksik_suphe")),
        track_bbox=[int(round(v)) for v in g["kutu"]],
    )
