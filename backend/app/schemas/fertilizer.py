from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class FertilizerRecommendationRequest(BaseModel):
    crop_name: str = Field(min_length=2, max_length=120)
    soil_type: str = Field(min_length=2, max_length=120)
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    ph: float


class FertilizerRecommendationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    crop_name: str
    soil_type: str
    recommended_fertilizer: str | None
    npk_ratio: str | None
    application_method: str | None
    schedule: str | None
    tips: list[str] = Field(default_factory=list)
    nutrient_status: list[str] = Field(default_factory=list)
    soil_advice: str | None = None
    recovery_plan: str | None = None
    alternative_fertilizers: list[str] = Field(default_factory=list)
    message: str
    model_ready: bool
    created_at: datetime
