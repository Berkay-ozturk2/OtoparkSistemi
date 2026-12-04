"""İstek/yanıt şemaları (JSON camelCase; backend ForecastService ile aynı sözleşme)."""
from __future__ import annotations

from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, Field, field_validator


def _camel(name: str) -> str:
    head, *rest = name.split("_")
    return head + "".join(p.title() for p in rest)


class _Model(BaseModel):
    model_config = ConfigDict(alias_generator=_camel, populate_by_name=True)


class Observation(_Model):
    time: datetime                     # UTC (saat dilimi belirtilmemişse UTC kabul edilir)
    occupied: float = Field(ge=0)


class ForecastRequest(_Model):
    lot_code: str = Field(min_length=1, max_length=40)
    capacity: float = Field(gt=0, le=100000)
    now: Optional[datetime] = None     # verilmezse son gözlemin zamanı
    utc_offset_minutes: Optional[int] = Field(default=None, ge=-720, le=840)
    minutes: List[int] = Field(default_factory=lambda: [15, 30, 60], min_length=1, max_length=24)
    history: List[Observation] = Field(min_length=1, max_length=5000)

    @field_validator("minutes")
    @classmethod
    def _check_minutes(cls, v: List[int]) -> List[int]:
        if any(m < 0 or m > 24 * 60 for m in v):
            raise ValueError("minutes 0 ile 1440 arasında olmalıdır.")
        return v


class Prediction(_Model):
    minutes: int
    time: datetime
    occupancy_rate: float
    occupied: int
    lower_rate: float
    upper_rate: float
    extrapolated: bool


class ForecastResponse(_Model):
    lot_code: str
    method: str                        # model | gecen-hafta | son-deger
    model_version: Optional[str] = None
    data_source: Optional[str] = None
    is_synthetic_model: bool = False
    generated_at: datetime
    predictions: List[Prediction]


class HealthResponse(_Model):
    status: str
    model_loaded: bool
    model_state: str                   # hazir | egitiliyor | yok | hata
    data_source: Optional[str] = None
    model_version: Optional[str] = None
