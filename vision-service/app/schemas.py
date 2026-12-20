"""Pydantic modelleri (JSON alan adları camelCase — sözleşme bölüm 1)."""
from __future__ import annotations

from typing import Any, List, Literal, Optional

from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class ErrorResponse(CamelModel):
    message: str


class ModelsHealth(CamelModel):
    plate_detector: bool
    vehicle_detector: bool
    ocr: Literal["easyocr", "yolo-char", "none"]


class HealthResponse(CamelModel):
    status: str = "ok"
    models: ModelsHealth
    # Sözleşme dışı ek bilgiler (arayüz yok sayabilir)
    details: Optional[dict] = None
    agents: int = 0


class AgentInfo(CamelModel):
    id: str
    type: Literal["Gate", "Occupancy"]
    gate: Optional[Literal["Entry", "Exit"]] = None
    source: str
    enabled: bool
    status: Literal["Stopped", "Running", "Error"]
    fps: float = 0.0
    camera_fps: float = 0.0
    lot_code: Optional[str] = None
    layout: Optional[str] = None          # doluluk ajanının izlediği cep yerleşimi (kroki/kat)
    name: Optional[str] = None            # cameras.yaml'daki görünen ad
    frames_processed: int = 0
    occupied_count: Optional[int] = None  # doluluk ajanı: son durumda dolu cep sayısı
    slot_count: Optional[int] = None
    last_plate: Optional[str] = None
    last_plate_at: Optional[str] = None
    plates_decided: int = 0
    last_error: Optional[str] = None


class WebcamProbe(CamelModel):
    """GET /cameras/webcams: bilgisayardaki bir webcam numarasının durumu."""
    index: int
    name: Optional[str] = None   # Windows'ta aygıt adı (ör. "Iriun Webcam")
    available: bool
    in_use: bool = False
    used_by: List[str] = []
    width: Optional[int] = None
    height: Optional[int] = None
    dark: bool = False
    preview_base64: Optional[str] = None
    error: Optional[str] = None


class PlateItem(CamelModel):
    plate: str
    raw_text: str
    confidence: float = Field(ge=0, le=1)
    format_valid: bool
    bbox: List[int]
    detection_confidence: Optional[float] = None
    ocr_confidence: Optional[float] = None


class RecognizeResponse(CamelModel):
    plates: List[PlateItem]
    backend_response: Optional[Any] = None
    elapsed_ms: float
    annotated_image_base64: Optional[str] = None
    ocr: Optional[str] = None
    message: Optional[str] = None


class SlotState(CamelModel):
    code: str
    occupied: bool
    confidence: float = Field(ge=0, le=1)


class OccupancyAnalyzeResponse(CamelModel):
    slots: List[SlotState]
    vehicles: int
    layout: Optional[str] = None
    lot_code: Optional[str] = None
    detector: Optional[str] = None
    annotated_image_base64: Optional[str] = None
    elapsed_ms: float
    backend_response: Optional[Any] = None


class LayoutSummary(CamelModel):
    id: str
    lot_code: str
    floor: int = 0
    name: str
    slot_count: int
    image_width: int
    image_height: int
    file: Optional[str] = None


class PlateEventPayload(CamelModel):
    """Backend'e gönderilen plaka olayı (sözleşme bölüm 3)."""
    camera_id: str
    gate: Literal["Entry", "Exit"]
    plate: str
    confidence: float = Field(ge=0, le=1)
    format_valid: bool
    timestamp: str
    image_base64: Optional[str] = None


class OccupancyPayload(CamelModel):
    camera_id: str
    timestamp: str
    slots: List[SlotState]
