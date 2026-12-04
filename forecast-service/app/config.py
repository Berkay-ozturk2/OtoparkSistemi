"""Tahmin servisi ayarları (ortam değişkenleri ya da .env)."""
from __future__ import annotations

import os
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def _load_dotenv() -> None:
    env = BASE_DIR / ".env"
    if not env.exists():
        return
    for line in env.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip())


@dataclass(frozen=True)
class Settings:
    model_dir: Path
    auto_train: bool
    utc_offset_minutes: int
    log_level: str
    cors_origins: tuple


@lru_cache
def get_settings() -> Settings:
    _load_dotenv()
    model_dir = Path(os.environ.get("FORECAST_MODEL_DIR", str(BASE_DIR / "models")))
    if not model_dir.is_absolute():
        model_dir = BASE_DIR / model_dir
    return Settings(
        model_dir=model_dir,
        # Model dosyası yoksa açılışta sentetik veriyle küçük bir model eğitilir (birkaç saniye)
        auto_train=os.environ.get("FORECAST_AUTO_TRAIN", "true").lower() in ("1", "true", "yes", "evet"),
        utc_offset_minutes=int(os.environ.get("FORECAST_UTC_OFFSET_MINUTES", "180")),
        log_level=os.environ.get("LOG_LEVEL", "INFO"),
        cors_origins=tuple(o.strip() for o in os.environ.get("CORS_ORIGINS", "http://localhost:5173").split(",") if o.strip()),
    )
