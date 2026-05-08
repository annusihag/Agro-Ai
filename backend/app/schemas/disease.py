from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class DiseasePredictionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    crop_name: str
    detected_plant: str | None
    predicted_disease: str | None
    health_status: str | None
    confidence: float | None
    severity: str | None
    treatment_steps: list[str] = Field(default_factory=list)
    summary: str | None = None
    fertilizer_summary: str | None = None
    fertilizer_tips: list[str] = Field(default_factory=list)
    image_path: str
    message: str
    model_ready: bool
    created_at: datetime
