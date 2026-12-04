"""Sentetik doluluk serisi üreticisi.

Gerçek geçmiş birikene kadar servisin çalışabilmesi ve testler için kullanılır. Örüntü, backend'deki
DemoDataService ile uyumludur: sabah (08-10) ve akşam (17-19) pikleri, hafta sonu düşüşü, tatil etkisi,
otoparka özgü ölçek ve AR(1) gürültü. Bu veriyle eğitilen model "sentetik" olarak işaretlenir.
"""
from __future__ import annotations

from typing import Dict, List, Tuple

import numpy as np
import pandas as pd

from app.features import HOLIDAYS, STEP_MINUTES

# Saatlik temel doluluk profili (iş günü, 0..1)
_WEEKDAY = np.array([0.10, 0.08, 0.07, 0.07, 0.07, 0.10, 0.18, 0.35, 0.62, 0.78, 0.82, 0.80,
                     0.78, 0.80, 0.82, 0.80, 0.76, 0.74, 0.70, 0.58, 0.42, 0.30, 0.20, 0.14])
_WEEKEND = np.array([0.12, 0.10, 0.08, 0.08, 0.08, 0.09, 0.12, 0.18, 0.28, 0.40, 0.52, 0.60,
                     0.64, 0.66, 0.64, 0.60, 0.56, 0.52, 0.48, 0.42, 0.34, 0.26, 0.20, 0.15])

DEFAULT_LOTS: List[Tuple[str, int, float]] = [
    # kod, kapasite, yoğunluk çarpanı
    ("GAZI", 28, 1.00),
    ("MERKEZ", 60, 1.08),
    ("AVM", 80, 0.92),
    ("HASTANE", 45, 1.05),
    ("SENTETIK-A", 120, 0.85),
    ("SENTETIK-B", 35, 1.12),
]


def _profile(ts: pd.DatetimeIndex) -> np.ndarray:
    frac = ts.hour + ts.minute / 60.0
    lo = np.floor(frac).astype(int) % 24
    hi = (lo + 1) % 24
    w = frac - np.floor(frac)
    weekend = ts.dayofweek >= 5
    holiday = np.array([d in HOLIDAYS for d in ts.date])
    base_wd = _WEEKDAY[lo] * (1 - w) + _WEEKDAY[hi] * w
    base_we = _WEEKEND[lo] * (1 - w) + _WEEKEND[hi] * w
    return np.where(weekend | holiday, base_we, base_wd)


def generate(weeks: int = 10, start: str = "2026-09-07", seed: int = 7,
             lots: List[Tuple[str, int, float]] | None = None) -> Dict[str, Tuple[pd.Series, int]]:
    """{kod: (oran serisi, kapasite)} döndürür. Seri 15 dk ızgarada, yerel saat."""
    rng = np.random.default_rng(seed)
    idx = pd.date_range(start, periods=weeks * 7 * 24 * 60 // STEP_MINUTES, freq=f"{STEP_MINUTES}min")
    base = _profile(idx)
    out: Dict[str, Tuple[pd.Series, int]] = {}
    for code, capacity, scale in (lots or DEFAULT_LOTS):
        # Gün düzeyinde yoğunluk dalgalanması + AR(1) kısa dönem gürültü
        day_level = rng.normal(1.0, 0.07, size=len(idx) // (24 * 60 // STEP_MINUTES) + 1)
        day_factor = day_level[np.arange(len(idx)) // (24 * 60 // STEP_MINUTES)]
        noise = np.zeros(len(idx))
        eps = rng.normal(0, 0.035, size=len(idx))
        for i in range(1, len(idx)):
            noise[i] = 0.85 * noise[i - 1] + eps[i]
        rate = np.clip(base * scale * day_factor + noise, 0.0, 1.0)
        # Doluluk tamsayı araç sayısıdır
        occupied = np.round(rate * capacity)
        out[code] = (pd.Series(occupied / capacity, index=idx), capacity)
    return out
