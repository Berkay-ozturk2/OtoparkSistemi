"""Doluluk tahmin modeli: eğitim, zamana göre değerlendirme, kaydetme/yükleme ve tahmin.

Model: her ufuk (15, 30, 60 dk) için ayrı gradyan artırmalı ağaç (HistGradientBoostingRegressor).
Hedef: ufuk sonundaki doluluk oranı. Eksik "geçen hafta" değerini model kendisi işler.

Değerlendirme kuralı (taslak, "Dikkat edilecekler"): test verisi HER ZAMAN eğitim verisinden sonraki
tarihlerden seçilir; rastgele bölme yapılmaz. Model iki basit yöntemle karşılaştırılır:
"son değer" ve "geçen haftanın aynı saati".
"""
from __future__ import annotations

import json
import logging
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Mapping, Optional, Tuple

import joblib
import numpy as np
import pandas as pd
import sklearn
from sklearn.ensemble import HistGradientBoostingRegressor

from app.features import (FEATURES, HORIZONS, STEP_MINUTES, baseline_last, baseline_last_week,
                          build_training_frame, features_for_now)

log = logging.getLogger("forecast.model")

MODEL_FILE = "tahmin_modeli.joblib"
META_FILE = "tahmin_modeli.json"
MODEL_VERSION = "hgb-1"
INTERVAL_QUANTILE = 0.8   # tahmin aralığı: doğrulama mutlak hatasının %80'lik dilimi

Series = Mapping[str, Tuple[pd.Series, float]]


def _new_regressor() -> HistGradientBoostingRegressor:
    return HistGradientBoostingRegressor(
        max_iter=250, learning_rate=0.06, max_leaf_nodes=31, min_samples_leaf=40,
        l2_regularization=0.1, random_state=0,
    )


def _frames(series: Series, horizon_minutes: int) -> pd.DataFrame:
    steps = horizon_minutes // STEP_MINUTES
    parts = []
    for code, (rate, capacity) in series.items():
        df = build_training_frame(rate, capacity, steps)
        if len(df):
            df["lot"] = code
            df["capacity"] = float(capacity)
            parts.append(df)
    return pd.concat(parts, ignore_index=True) if parts else pd.DataFrame()


def _mae(pred: np.ndarray, y: np.ndarray) -> float:
    return float(np.mean(np.abs(pred - y))) if len(y) else float("nan")


@dataclass
class ForecastModel:
    models: Dict[int, HistGradientBoostingRegressor]
    meta: dict = field(default_factory=dict)

    # ------------------------------------------------------------------ tahmin
    def predict(self, rate: pd.Series, capacity: float, now: pd.Timestamp,
                minutes: List[int]) -> List[dict]:
        """Her istenen dakika için {minutes, rate, lower, upper, extrapolated}.

        15/30/60 dk modelleri çalıştırılır; aradaki dakikalar (0 = şimdiki değer) doğrusal ara
        değerlemeyle bulunur. 60 dakikayı aşan istekler 60 dk tahminiyle verilir (extrapolated=True).
        """
        base_row = features_for_now(rate, capacity, now, HORIZONS[0])
        current = float(base_row["rate_now"].iloc[0])
        if np.isnan(current):
            raise ValueError("Şimdiki doluluk bilinmiyor.")
        knots_m = [0]
        knots_v = [current]
        knots_q = [0.0]
        for h in HORIZONS:
            row = features_for_now(rate, capacity, now, h)
            v = float(np.clip(self.models[h].predict(row[FEATURES])[0], 0.0, 1.0))
            knots_m.append(h)
            knots_v.append(v)
            knots_q.append(float(self.meta.get("intervals", {}).get(str(h), 0.08)))
        out = []
        for m in minutes:
            mm = min(max(int(m), 0), HORIZONS[-1])
            v = float(np.interp(mm, knots_m, knots_v))
            q = float(np.interp(mm, knots_m, knots_q))
            out.append({
                "minutes": int(m),
                "rate": v,
                "lower": max(0.0, v - q),
                "upper": min(1.0, v + q),
                "extrapolated": int(m) > HORIZONS[-1],
            })
        return out

    # ------------------------------------------------------------------ kayıt
    def save(self, directory: Path) -> None:
        directory.mkdir(parents=True, exist_ok=True)
        joblib.dump({"models": self.models, "version": MODEL_VERSION}, directory / MODEL_FILE)
        (directory / META_FILE).write_text(json.dumps(self.meta, ensure_ascii=False, indent=2), encoding="utf-8")

    @staticmethod
    def load(directory: Path) -> Optional["ForecastModel"]:
        path = directory / MODEL_FILE
        if not path.exists():
            return None
        meta_path = directory / META_FILE
        meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.exists() else {}
        if meta.get("sklearnVersion") and meta["sklearnVersion"] != sklearn.__version__:
            log.warning("Model scikit-learn %s ile eğitilmiş, yüklü sürüm %s. Yeniden eğitim önerilir.",
                        meta["sklearnVersion"], sklearn.__version__)
        blob = joblib.load(path)
        return ForecastModel(models={int(k): v for k, v in blob["models"].items()}, meta=meta)


# ---------------------------------------------------------------------- eğitim
def train(series: Series, data_source: str, test_fraction: float = 0.2,
          calibration_fraction: float = 0.15) -> ForecastModel:
    """Seriler üzerinde ufuk başına model eğitir ve zamana göre ayrılmış test kümesinde ölçer.

    Bölme: tüm zaman çizgisinin son `test_fraction` kadarı test. Eğitim kısmının son
    `calibration_fraction` kadarı tahmin aralığını ayarlamak için kullanılır, sonra model eğitim
    kısmının tamamıyla yeniden eğitilir. Test kümesi hiçbir aşamada eğitime girmez.
    """
    if not series:
        raise ValueError("Eğitim için seri yok.")
    all_times = pd.DatetimeIndex(sorted(set().union(*[set(s.index) for s, _ in series.values()])))
    cutoff = all_times[int(len(all_times) * (1 - test_fraction))]

    models: Dict[int, HistGradientBoostingRegressor] = {}
    metrics: Dict[str, dict] = {}
    intervals: Dict[str, float] = {}
    rows_total = 0
    for h in HORIZONS:
        df = _frames(series, h)
        if df.empty:
            raise ValueError(f"{h} dk ufku için yeterli veri yok.")
        # Hedef zamanı da kesimden önce olmalı: test dönemine sızıntı olmaz
        train_df = df[df["target_time"] < cutoff]
        test_df = df[df["time"] >= cutoff]
        if len(train_df) < 200 or len(test_df) < 50:
            raise ValueError(f"{h} dk: eğitim ({len(train_df)}) veya test ({len(test_df)}) satırı çok az.")

        cal_cut = train_df["time"].quantile(1 - calibration_fraction)
        fit_df = train_df[train_df["target_time"] < cal_cut]
        cal_df = train_df[train_df["time"] >= cal_cut]
        reg = _new_regressor().fit(fit_df[FEATURES], fit_df["target"])
        cal_err = np.abs(np.clip(reg.predict(cal_df[FEATURES]), 0, 1) - cal_df["target"].to_numpy())
        intervals[str(h)] = float(np.quantile(cal_err, INTERVAL_QUANTILE)) if len(cal_err) else 0.08

        reg = _new_regressor().fit(train_df[FEATURES], train_df["target"])
        models[h] = reg

        y = test_df["target"].to_numpy(dtype=float)
        cap = test_df["capacity"].to_numpy(dtype=float)
        p_model = np.clip(reg.predict(test_df[FEATURES]), 0, 1)
        p_last = baseline_last(test_df)
        p_week = baseline_last_week(test_df)
        m = {
            "testRows": int(len(test_df)),
            "trainRows": int(len(train_df)),
            "maeModel": _mae(p_model, y),
            "maeLastValue": _mae(p_last, y),
            "maeLastWeek": _mae(p_week, y),
            "maeModelVehicles": _mae(p_model * cap, y * cap),
            "maeLastValueVehicles": _mae(p_last * cap, y * cap),
            "maeLastWeekVehicles": _mae(p_week * cap, y * cap),
            "intervalCoverage": float(np.mean(np.abs(p_model - y) <= intervals[str(h)])),
        }
        m["beatsBothBaselines"] = bool(m["maeModel"] < m["maeLastValue"] and m["maeModel"] < m["maeLastWeek"])
        metrics[str(h)] = m
        rows_total += len(df)

    meta = {
        "version": MODEL_VERSION,
        "trainedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "dataSource": data_source,
        "isSynthetic": data_source.startswith("sentetik"),
        "lots": sorted(series.keys()),
        "rows": int(rows_total),
        "trainUntil": str(cutoff),
        "testFrom": str(cutoff),
        "testTo": str(all_times[-1]),
        "horizons": list(HORIZONS),
        "features": FEATURES,
        "intervals": intervals,
        "intervalQuantile": INTERVAL_QUANTILE,
        "metrics": metrics,
        "sklearnVersion": sklearn.__version__,
        "split": "zaman (son %{:.0f} test)".format(test_fraction * 100),
    }
    return ForecastModel(models=models, meta=meta)


# ---------------------------------------------------------------------- yedek yöntem
def baseline_predict(rate: pd.Series, capacity: float, now: pd.Timestamp, minutes: List[int]) -> Tuple[List[dict], str]:
    """Model yokken: geçen haftanın aynı saati varsa o, yoksa son değer."""
    out = []
    method = "son-deger"
    for m in minutes:
        row = features_for_now(rate, capacity, now, min(max(int(m), 0), 24 * 60))
        current = float(row["rate_now"].iloc[0])
        week = float(row["rate_week"].iloc[0])
        if not np.isnan(week) and m > 0:
            v, method = week, "gecen-hafta"
        else:
            v = current
        out.append({"minutes": int(m), "rate": float(np.clip(v, 0, 1)),
                    "lower": float(np.clip(v - 0.15, 0, 1)), "upper": float(np.clip(v + 0.15, 0, 1)),
                    "extrapolated": False})
    return out, method
