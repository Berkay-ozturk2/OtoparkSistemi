"""Servis ayarları.

Değerler şu sırayla okunur (sonraki öncekini ezer):
  1) aşağıdaki varsayılanlar
  2) vision-service/.env dosyası (ANAHTAR=DEĞER satırları)
  3) ortam değişkenleri

Ek bağımlılık gerektirmemesi için standart kütüphane ile yazılmıştır.
"""
from __future__ import annotations

import os
from dataclasses import dataclass, fields
from pathlib import Path
from typing import Dict, List, Optional

BASE_DIR = Path(__file__).resolve().parents[1]  # vision-service/


def _read_env_file(path: Path) -> Dict[str, str]:
    values: Dict[str, str] = {}
    if not path.exists():
        return values
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, val = line.partition("=")
        key = key.strip()
        if key.startswith("export "):
            key = key[7:].strip()
        val = val.strip()
        if len(val) >= 2 and val[0] == val[-1] and val[0] in ("'", '"'):
            val = val[1:-1]
        elif " #" in val:
            val = val.split(" #", 1)[0].rstrip()
        values[key] = val
    return values


def _to_bool(v: str) -> bool:
    return str(v).strip().lower() in ("1", "true", "yes", "on", "evet", "e")


@dataclass
class Settings:
    # Backend bağlantısı
    BACKEND_URL: str = "http://localhost:5080"
    VISION_API_KEY: str = "dev-vision-key"
    BACKEND_TIMEOUT: float = 5.0
    BACKEND_RETRIES: int = 3

    # Modeller (PlakaTanimaSistemi'nde eğitilen YOLOv8s modelleri)
    MODELS_DIR: str = "models"
    PLATE_MODEL: str = "plaka_bulucu.pt"        # plaka bulucu (1 sınıf)
    CHAR_MODEL: str = "karakter_modeli.pt"      # karakter okuyucu (33 sınıf)
    VEHICLE_MODEL: str = "yolov8n.pt"           # doluluk için araç tespiti (COCO)
    PREFER_ONNX: bool = False           # araç dedektörü: .onnx dosyası varsa onu kullan (CPU'da hızlı)
    DEVICE: str = ""                    # "" otomatik (NVIDIA GPU varsa 0), "cpu", "0" (ilk GPU)
    CPU_THREADS: int = 0                # işlemcide torch iş parçacığı; 0 = çekirdeklerin yarısı (bilgisayar kasmasın)
    LOAD_VEHICLE_DETECTOR: bool = True
    ALLOW_MODEL_DOWNLOAD: bool = True   # yolov8n.pt yoksa ultralytics indirsin

    # Plaka okuma (değerler eğitim projesindeki live_camera.py ile aynı)
    PLATE_IMGSZ: int = 640              # modeller 640 ile eğitildi
    PLATE_CONFIDENCE: float = 0.25      # plaka bulucu güven eşiği
    CHAR_CONFIDENCE: float = 0.30       # karakter tespit eşiği (oylama olduğu için düşük tutulabilir)
    ENHANCE_MODE: str = "auto"          # gece iyileştirmesi: auto (yalnızca karanlıkta) | on | off

    # Eşikler
    VEHICLE_CONFIDENCE: float = 0.35
    VEHICLE_CLASSES: str = "2,3,5,7"    # COCO: car, motorcycle, bus, truck (özel modelde ör. "0")
    OCCUPANCY_THRESHOLD: float = 0.35   # cep alanının en az bu oranı araçla kaplıysa dolu
    OCCUPANCY_FOOTPRINT: float = 1.0    # araç kutusunun alttan ne kadarı dikkate alınsın (eğik kamera için 0.5)
    OCCUPANCY_SMOOTHING: int = 5        # son N karede çoğunluk
    OCCUPANCY_FULL_REPORT_SECONDS: float = 60.0

    # Giriş/çıkış ajanı oylama (PlakaTakipci)
    PLATE_MIN_READS: int = 4            # onay için gereken en az geçerli okuma
    PLATE_MIN_AGREEMENT: float = 0.75   # her karakter konumunda gereken oy oranı
    PLATE_TRACK_TIMEOUT: float = 4.0    # bu kadar sn görünmeyen plaka izi kapanır
    PLATE_COOLDOWN_SECONDS: float = 30.0      # aynı plaka bu süre içinde tekrar gönderilmez
    SIMILAR_PLATE_SECONDS: float = 30.0       # 1 karakter farklı okuma bu süre içinde ayrı araç sayılmaz
    SEND_PLATE_CROP: bool = True        # KVKK: yalnızca plaka kırpıntısı gönderilir

    # Telefon kamerası (Iriun Webcam) — cameras.yaml'da source: "iriun"
    IRIUN_AUTOSTART: bool = True        # Iriun Webcam masaüstü uygulaması kapalıysa ajan açılırken başlat
    IRIUN_PATH: str = ""                # boşsa Program Files altında aranır (IriunWebcam.exe)
    CAMERA_WIDTH: int = 1280            # ada göre açılan kameralarda (iriun) istenen çözünürlük. 1280x720:
    CAMERA_HEIGHT: int = 720            # RTX 4070'te kare ~37 ms (1920x1080'de ~65 ms); 1-3 m'deki plaka yeterince büyük

    # Dosyalar
    CAMERAS_FILE: str = "config/cameras.yaml"
    SLOTS_FILE: str = "config/slots.json"
    SLOTS_DIR: str = "config/slots"         # diğer otoparkların / katların cep yerleşimleri

    # Diğer
    HEARTBEAT_INTERVAL: float = 10.0
    AUTOSTART_AGENTS: bool = True       # cameras.yaml'da enabled: true olanları açılışta başlat
    CORS_ORIGINS: str = "http://localhost:5173,http://127.0.0.1:5173,tauri://localhost,http://tauri.localhost,https://tauri.localhost"  # web (Vite) + masaüstü (Tauri) kökenleri
    LOCAL_ONLY: bool = True             # yalnızca bu bilgisayardan erişim (kamera ve bariyer olayı kimliksiz açılmasın)
    LOG_LEVEL: str = "INFO"
    MAX_UPLOAD_MB: float = 15.0

    # ------------------------------------------------------------------
    @classmethod
    def load(cls, env_file: Optional[Path] = None, environ: Optional[Dict[str, str]] = None) -> "Settings":
        env_file = env_file or (BASE_DIR / ".env")
        merged = _read_env_file(env_file)
        environ = dict(os.environ) if environ is None else environ
        s = cls()
        for f in fields(cls):
            raw = environ.get(f.name, merged.get(f.name))
            if raw is None:
                continue
            default = getattr(s, f.name)
            try:
                if isinstance(default, bool):
                    val = _to_bool(raw)
                elif isinstance(default, int):
                    val = int(float(raw))
                elif isinstance(default, float):
                    val = float(raw)
                else:
                    val = str(raw)
            except ValueError:
                continue  # hatalı değer: varsayılan kalsın
            setattr(s, f.name, val)
        s.BACKEND_URL = s.BACKEND_URL.rstrip("/")
        # Eski .env dosyalarındaki kaldırılan modeller yerine yenileri kullanılır
        if Path(s.PLATE_MODEL).stem.lower() == "plate_detector_tr":
            s.PLATE_MODEL = cls.PLATE_MODEL
        if Path(s.CHAR_MODEL).stem.lower() == "char_reader":
            s.CHAR_MODEL = cls.CHAR_MODEL
        return s

    # ------------------------------------------------------------------
    def path(self, value: str) -> Path:
        p = Path(value)
        return p if p.is_absolute() else (BASE_DIR / p)

    @property
    def models_dir(self) -> Path:
        return self.path(self.MODELS_DIR)

    def model_path(self, name: str) -> Path:
        p = Path(name)
        return p if p.is_absolute() else self.models_dir / p

    @property
    def cameras_file(self) -> Path:
        return self.path(self.CAMERAS_FILE)

    @property
    def slots_file(self) -> Path:
        return self.path(self.SLOTS_FILE)

    @property
    def slots_dir(self) -> Path:
        return self.path(self.SLOTS_DIR)

    @property
    def cors_origins(self) -> List[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]

    @property
    def vehicle_class_ids(self) -> List[int]:
        out = []
        for v in self.VEHICLE_CLASSES.split(","):
            v = v.strip()
            if v.isdigit():
                out.append(int(v))
        return out or [2, 3, 5, 7]

    @property
    def device(self) -> Optional[str]:
        return self.DEVICE.strip() or None


_settings: Optional[Settings] = None


def get_settings() -> Settings:
    global _settings
    if _settings is None:
        _settings = Settings.load()
    return _settings
