"""Plaka tanıma sonuç tipi ve yardımcıları (çizim, kırpma, JPEG/base64).

Tanıma hattının kendisi app/pipeline/plate_reader.py içindedir (PlakaTanimaSistemi modelleri).
confidence = tespit_güveni × ortalama karakter güveni (0..1)
"""
from __future__ import annotations

import base64
from dataclasses import dataclass, field
from typing import List, Optional

import cv2
import numpy as np

from app.pipeline import tr_plate


@dataclass
class PlateResult:
    plate: str               # normalize edilmiş (geçerliyse düzeltilmiş) plaka
    raw_text: str            # karakter modelinin ham okuması
    confidence: float        # tespit × karakter güveni
    format_valid: bool
    bbox: List[int]          # plaka kutusu (x1, y1, x2, y2)
    detection_confidence: Optional[float]
    ocr_confidence: float
    ocr_engine: str
    crop: Optional[np.ndarray] = field(default=None, repr=False)
    char_confidences: List[float] = field(default_factory=list, repr=False)  # karakter başına güven (oylama)
    suspect_truncated: bool = False   # plaka kutusunda boşluk kaldı: kenardaki karakter düşmüş olabilir
    track_bbox: Optional[List[int]] = None  # kareler arası eşleştirmede kullanılan karakter kutusu

    def to_api(self) -> dict:
        return {
            "plate": self.plate,
            "rawText": self.raw_text,
            "confidence": round(self.confidence, 4),
            "formatValid": self.format_valid,
            "bbox": [int(v) for v in self.bbox],
            "detectionConfidence": None if self.detection_confidence is None else round(self.detection_confidence, 4),
            "ocrConfidence": round(self.ocr_confidence, 4),
        }


def crop_plate(image: np.ndarray, bbox: List[int], pad_ratio: float = 0.06) -> np.ndarray:
    """Plaka bölgesini kenarlardan biraz pay bırakarak kırpar (KVKK: yalnızca plaka bölgesi)."""
    h, w = image.shape[:2]
    x1, y1, x2, y2 = [int(v) for v in bbox]
    px = int((x2 - x1) * pad_ratio)
    py = int((y2 - y1) * pad_ratio)
    x1, y1 = max(0, x1 - px), max(0, y1 - py)
    x2, y2 = min(w, x2 + px), min(h, y2 + py)
    return image[y1:y2, x1:x2].copy()


def best_result(results: List[PlateResult]) -> Optional[PlateResult]:
    """Backend'e gönderilecek en iyi sonuç: önce geçerli biçim, sonra güven."""
    candidates = [r for r in results if r.plate]
    if not candidates:
        return None
    return max(candidates, key=lambda r: (r.format_valid, r.confidence))


def annotate_plates(image: np.ndarray, results: List[PlateResult]) -> np.ndarray:
    """Plaka kutularını ve okunan metni çizer (geçerli: yeşil, geçersiz: turuncu)."""
    out = image.copy()
    for r in results:
        x1, y1, x2, y2 = r.bbox
        color = (0, 200, 0) if r.format_valid else (0, 140, 255)
        cv2.rectangle(out, (x1, y1), (x2, y2), color, 2)
        if r.plate:
            label = f"{tr_plate.format_display(r.plate)}  {r.confidence:.2f}"
        else:
            label = f"plaka (okunamadi) {(r.detection_confidence or 0.0):.2f}"
        scale = max(0.5, min(1.2, (x2 - x1) / 220.0))
        (tw, th), base = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, scale, 2)
        ty = y1 - 6 if y1 - th - 10 > 0 else y2 + th + 6
        cv2.rectangle(out, (x1, ty - th - 4), (x1 + tw + 6, ty + base), color, -1)
        cv2.putText(out, label, (x1 + 3, ty - 2), cv2.FONT_HERSHEY_SIMPLEX, scale, (0, 0, 0), 2, cv2.LINE_AA)
    return out


def encode_jpeg(image: np.ndarray, quality: int = 85) -> bytes:
    ok, buf = cv2.imencode(".jpg", image, [int(cv2.IMWRITE_JPEG_QUALITY), int(quality)])
    if not ok:
        raise ValueError("JPEG kodlanamadı")
    return buf.tobytes()


def to_base64_jpeg(image: Optional[np.ndarray], quality: int = 85, max_width: Optional[int] = None) -> Optional[str]:
    """Görüntüyü base64 JPEG metnine çevirir (önek yok: 'data:image/jpeg;base64,' eklenmez)."""
    if image is None or image.size == 0:
        return None
    if max_width and image.shape[1] > max_width:
        s = max_width / image.shape[1]
        image = cv2.resize(image, (max_width, max(1, int(image.shape[0] * s))), interpolation=cv2.INTER_AREA)
    return base64.b64encode(encode_jpeg(image, quality)).decode("ascii")


def decode_image(data: bytes) -> Optional[np.ndarray]:
    """Yüklenen dosya baytlarını BGR görüntüye çevirir; çözülemezse None."""
    if not data:
        return None
    arr = np.frombuffer(data, dtype=np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    return img
