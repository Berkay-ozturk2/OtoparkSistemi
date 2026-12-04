"""Doluluk Tahmin Servisi — FastAPI uygulaması (görüntü servisinden ayrı çalışır).

Çalıştırma (forecast-service klasöründe):
    uvicorn app.main:app --port 8100

Uç noktalar (sözleşme: docs/API_SOZLESMESI.md §16):
    GET  /health    servis ve model durumu
    GET  /model     modelin üst verisi: eğitim tarihi, veri kaynağı, test hataları (iki basit yöntemle karşılaştırmalı)
    POST /forecast  son gözlemlerden 0–60 dk sonrası için doluluk tahmini (+ %80 aralık)

Servis durumsuzdur: geçmişi backend her istekte gönderir. Model dosyası yoksa açılışta sentetik veriyle
küçük bir model eğitilir (FORECAST_AUTO_TRAIN=false ile kapatılır); hazır olana kadar basit yöntem kullanılır.
"""
from __future__ import annotations

import logging
import threading
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone
from typing import Optional

import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app import synthetic
from app.config import get_settings
from app.features import regularize
from app.model import ForecastModel, baseline_predict, train
from app.schemas import ForecastRequest, ForecastResponse, HealthResponse, Prediction

settings = get_settings()
logging.basicConfig(level=getattr(logging, settings.log_level.upper(), logging.INFO),
                    format="%(asctime)s %(levelname)-7s %(name)s: %(message)s")
log = logging.getLogger("forecast")


class ModelHolder:
    """Yüklü modeli ve durumunu tutar (iş parçacığı güvenli)."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self.model: Optional[ForecastModel] = None
        self.state = "yok"

    def set(self, model: Optional[ForecastModel], state: str) -> None:
        with self._lock:
            self.model, self.state = model, state

    def get(self) -> tuple[Optional[ForecastModel], str]:
        with self._lock:
            return self.model, self.state


holder = ModelHolder()


def _auto_train() -> None:
    try:
        holder.set(holder.get()[0], "egitiliyor")
        log.info("Model dosyası yok: sentetik veriyle başlangıç modeli eğitiliyor...")
        model = train(synthetic.generate(), data_source="sentetik (otomatik başlangıç modeli)")
        try:
            model.save(settings.model_dir)
        except OSError as exc:  # salt okunur dizin vb.
            log.warning("Model kaydedilemedi (%s); yalnızca bellekte kullanılacak.", exc)
        holder.set(model, "hazir")
        log.info("Başlangıç modeli hazır. Gerçek veriyle eğitmek için: python analytics/egit_tahmin.py")
    except Exception:  # pragma: no cover - beklenmeyen hata servisi düşürmesin
        log.exception("Otomatik eğitim başarısız; basit yöntem kullanılacak.")
        holder.set(None, "hata")


def load_model() -> None:
    try:
        model = ForecastModel.load(settings.model_dir)
    except Exception:
        log.exception("Model yüklenemedi: %s", settings.model_dir)
        model = None
    if model is not None:
        holder.set(model, "hazir")
        log.info("Model yüklendi: %s (%s)", model.meta.get("version"), model.meta.get("dataSource"))
    elif settings.auto_train:
        threading.Thread(target=_auto_train, name="auto-train", daemon=True).start()
    else:
        holder.set(None, "yok")
        log.warning("Model yok ve otomatik eğitim kapalı: basit yöntem kullanılacak.")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    load_model()
    yield


app = FastAPI(title="SharkPark Doluluk Tahmin Servisi", version="1.0", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=list(settings.cors_origins), allow_methods=["GET", "POST"],
                   allow_headers=["*"])


def _as_utc(dt: datetime) -> datetime:
    return dt.replace(tzinfo=timezone.utc) if dt.tzinfo is None else dt.astimezone(timezone.utc)


@app.get("/health", response_model=HealthResponse, response_model_by_alias=True)
def health() -> HealthResponse:
    model, state = holder.get()
    return HealthResponse(status="ok", model_loaded=model is not None, model_state=state,
                          data_source=model.meta.get("dataSource") if model else None,
                          model_version=model.meta.get("version") if model else None)


@app.get("/model")
def model_info() -> dict:
    model, state = holder.get()
    if model is None:
        return {"available": False, "state": state}
    return {"available": True, "state": state, **model.meta}


@app.post("/forecast", response_model=ForecastResponse, response_model_by_alias=True)
def forecast(req: ForecastRequest) -> ForecastResponse:
    offset = timedelta(minutes=req.utc_offset_minutes if req.utc_offset_minutes is not None else settings.utc_offset_minutes)
    # Yerel saate çevir (özellikler yerel saat ve günle hesaplanır), saat dilimi bilgisini at
    times_local = [(_as_utc(o.time) + offset).replace(tzinfo=None) for o in req.history]
    rates = [min(max(o.occupied / req.capacity, 0.0), 1.0) for o in req.history]
    series = regularize(times_local, rates)
    if series.dropna().empty:
        raise HTTPException(status_code=422, detail="Geçmişte kullanılabilir gözlem yok.")
    now_utc = _as_utc(req.now) if req.now else _as_utc(max(o.time for o in req.history))
    now_local = pd.Timestamp((now_utc + offset).replace(tzinfo=None))

    model, _state = holder.get()
    try:
        if model is not None:
            preds, method = model.predict(series, req.capacity, now_local, req.minutes), "model"
        else:
            preds, method = baseline_predict(series, req.capacity, now_local, req.minutes)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    return ForecastResponse(
        lot_code=req.lot_code,
        method=method,
        model_version=model.meta.get("version") if model else None,
        data_source=model.meta.get("dataSource") if model else None,
        is_synthetic_model=bool(model.meta.get("isSynthetic")) if model else False,
        generated_at=datetime.now(timezone.utc),
        predictions=[
            Prediction(
                minutes=p["minutes"],
                time=now_utc + timedelta(minutes=p["minutes"]),
                occupancy_rate=round(p["rate"], 4),
                occupied=int(round(p["rate"] * req.capacity)),
                lower_rate=round(p["lower"], 4),
                upper_rate=round(p["upper"], 4),
                extrapolated=p["extrapolated"],
            )
            for p in preds
        ],
    )
