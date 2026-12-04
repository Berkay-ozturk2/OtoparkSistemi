"""Doluluk tahmini için ortak özellik çıkarımı (eğitim ve servis aynı kodu kullanır).

Seri: bir otoparkın 15 dakikalık düzenli zaman ızgarasındaki doluluk ORANI (0..1), yerel saat.
Bir "an" (i) ve ufuk (h adım = h*15 dk) için özellikler:

    hedef zamanı : saat (sin/cos), haftanın günü, hafta sonu, resmî tatil
    kapasite     : log(1 + kapasite)
    gecikmeler   : şimdiki oran, 15 dk önce, 60 dk önce, son 15 dk değişimi
    mevsimsel    : hedef zamanın geçen haftaki değeri (yoksa NaN; model eksik değeri kendisi işler)

İki basit karşılaştırma yöntemi de buradan gelir:
    son değer          -> tahmin = şimdiki oran
    geçen haftanın aynı saati -> tahmin = geçen haftaki değer (yoksa şimdiki oran)
"""
from __future__ import annotations

from datetime import date, datetime
from typing import Dict, Iterable, List, Sequence

import numpy as np
import pandas as pd

STEP_MINUTES = 15
STEPS_PER_DAY = 24 * 60 // STEP_MINUTES          # 96
STEPS_PER_WEEK = 7 * STEPS_PER_DAY               # 672
HORIZONS = (15, 30, 60)                          # dakika

FEATURES: List[str] = [
    "hour_sin", "hour_cos", "dow", "weekend", "holiday",
    "log_capacity", "rate_now", "rate_15", "rate_60", "delta_15", "rate_week",
]

# Türkiye resmî tatilleri (tam gün). Dinî bayram tarihleri Diyanet takviminden alınmıştır;
# 2027 tarihleri yayımlanınca yeniden kontrol edilmelidir.
_FIXED = [(1, 1), (4, 23), (5, 1), (5, 19), (7, 15), (8, 30), (10, 29)]
_RELIGIOUS: Dict[int, List[str]] = {
    2024: ["2024-04-10", "2024-04-11", "2024-04-12", "2024-06-16", "2024-06-17", "2024-06-18", "2024-06-19"],
    2025: ["2025-03-30", "2025-03-31", "2025-04-01", "2025-06-06", "2025-06-07", "2025-06-08", "2025-06-09"],
    2026: ["2026-03-20", "2026-03-21", "2026-03-22", "2026-05-27", "2026-05-28", "2026-05-29", "2026-05-30"],
    2027: ["2027-03-09", "2027-03-10", "2027-03-11", "2027-05-16", "2027-05-17", "2027-05-18", "2027-05-19"],
}


def _holiday_set() -> set:
    out = set()
    for year in range(2015, 2031):
        for m, d in _FIXED:
            out.add(date(year, m, d))
    for days in _RELIGIOUS.values():
        out.update(date.fromisoformat(d) for d in days)
    return out


HOLIDAYS = _holiday_set()


def is_holiday(d: date) -> bool:
    return d in HOLIDAYS


def time_features(ts: pd.DatetimeIndex | Sequence[datetime]) -> pd.DataFrame:
    """Hedef zamanı için takvim özellikleri (yerel saat)."""
    idx = pd.DatetimeIndex(ts)
    frac = idx.hour + idx.minute / 60.0
    return pd.DataFrame({
        "hour_sin": np.sin(2 * np.pi * frac / 24.0),
        "hour_cos": np.cos(2 * np.pi * frac / 24.0),
        "dow": idx.dayofweek.astype(float),
        "weekend": (idx.dayofweek >= 5).astype(float),
        "holiday": np.array([1.0 if d in HOLIDAYS else 0.0 for d in idx.date]),
    }, index=range(len(idx)))


def regularize(times: Iterable, values: Iterable[float], max_gap_steps: int = 2) -> pd.Series:
    """Düzensiz gözlemleri 15 dk ızgaraya oturtur: kovadaki son değer, en çok `max_gap_steps` kova ileri doldurma."""
    s = pd.Series(list(values), index=pd.DatetimeIndex(list(times)), dtype=float).sort_index()
    s = s[~s.index.duplicated(keep="last")]
    if s.empty:
        return s
    floored = s.groupby(s.index.floor(f"{STEP_MINUTES}min")).last()
    grid = pd.date_range(floored.index.min(), floored.index.max(), freq=f"{STEP_MINUTES}min")
    return floored.reindex(grid).ffill(limit=max_gap_steps)


def build_training_frame(rate: pd.Series, capacity: float, horizon_steps: int) -> pd.DataFrame:
    """Düzenli bir oran serisinden (index: yerel zaman) tek ufuk için eğitim satırları üretir."""
    r = rate.to_numpy(dtype=float)
    n = len(r)
    h = horizon_steps
    if n <= h + 4:
        return pd.DataFrame(columns=FEATURES + ["target", "time", "target_time"])
    i = np.arange(4, n - h)
    target = r[i + h]
    week_idx = i + h - STEPS_PER_WEEK
    rate_week = np.where(week_idx >= 0, r[np.clip(week_idx, 0, n - 1)], np.nan)
    target_times = rate.index[i + h]
    tf = time_features(target_times)
    df = pd.DataFrame({
        "rate_now": r[i],
        "rate_15": r[i - 1],
        "rate_60": r[i - 4],
        "rate_week": rate_week,
    })
    df["delta_15"] = df["rate_now"] - df["rate_15"]
    df["log_capacity"] = float(np.log1p(capacity))
    df = pd.concat([tf, df], axis=1)
    df["target"] = target
    df["time"] = rate.index[i]
    df["target_time"] = target_times
    # Şimdiki değeri ya da hedefi eksik satırlar öğrenmeye katılmaz
    return df.dropna(subset=["rate_now", "rate_15", "rate_60", "target"]).reset_index(drop=True)


def features_for_now(rate: pd.Series, capacity: float, now: pd.Timestamp, horizon_minutes: int) -> pd.DataFrame:
    """Servis: son gözlemlerden (düzenli seri, yerel saat) tek satırlık özellik tablosu."""
    step = pd.Timedelta(minutes=STEP_MINUTES)
    now = now.floor(f"{STEP_MINUTES}min")

    def at(t: pd.Timestamp) -> float:
        v = rate.get(t, np.nan)
        return float(v) if v is not None and not pd.isna(v) else np.nan

    rate_now = at(now)
    if np.isnan(rate_now):
        prior = rate[rate.index <= now].dropna()
        rate_now = float(prior.iloc[-1]) if len(prior) else np.nan
    rate_15 = at(now - step)
    rate_60 = at(now - 4 * step)
    rate_15 = rate_now if np.isnan(rate_15) else rate_15
    rate_60 = rate_15 if np.isnan(rate_60) else rate_60
    target_time = now + pd.Timedelta(minutes=horizon_minutes)
    rate_week = at(target_time - pd.Timedelta(days=7))
    tf = time_features([target_time])
    row = tf.assign(
        log_capacity=float(np.log1p(capacity)),
        rate_now=rate_now,
        rate_15=rate_15,
        rate_60=rate_60,
        delta_15=rate_now - rate_15,
        rate_week=rate_week,
    )
    return row[FEATURES]


def baseline_last(df: pd.DataFrame) -> np.ndarray:
    """Son değer yöntemi."""
    return df["rate_now"].to_numpy(dtype=float)


def baseline_last_week(df: pd.DataFrame) -> np.ndarray:
    """Geçen haftanın aynı saati (yoksa son değer)."""
    week = df["rate_week"].to_numpy(dtype=float)
    return np.where(np.isnan(week), df["rate_now"].to_numpy(dtype=float), week)
