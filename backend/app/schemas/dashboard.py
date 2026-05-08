from pydantic import BaseModel, ConfigDict, Field


class DashboardStatSummary(BaseModel):
    total_scans: int
    healthy_ratio: float
    active_alerts: int
    yield_forecast: float


class DiseaseTrendPoint(BaseModel):
    month: str
    detected: int
    resolved: int


class HealthOverviewPoint(BaseModel):
    name: str
    value: float
    color: str


class YieldTrendPoint(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    week: str
    yield_value: float = Field(alias="yield")


class RecentScanItem(BaseModel):
    crop: str
    disease: str
    severity: str
    date_label: str


class UserDashboardResponse(BaseModel):
    stats: DashboardStatSummary
    disease_trends: list[DiseaseTrendPoint] = Field(default_factory=list)
    health_overview: list[HealthOverviewPoint] = Field(default_factory=list)
    yield_forecast_trend: list[YieldTrendPoint] = Field(default_factory=list)
    recent_scans: list[RecentScanItem] = Field(default_factory=list)
    weather_advisory: str


class AdminStatSummary(BaseModel):
    total_users: int
    total_scans: int
    api_uptime: str
    model_accuracy: float


class UsagePoint(BaseModel):
    day: str
    scans: int
    users: int


class TopDiseaseItem(BaseModel):
    name: str
    count: int
    trend: str


class AdminUserItem(BaseModel):
    name: str
    email: str
    scans: int
    status: str
    joined: str


class AdminDashboardResponse(BaseModel):
    stats: AdminStatSummary
    usage_data: list[UsagePoint] = Field(default_factory=list)
    top_diseases: list[TopDiseaseItem] = Field(default_factory=list)
    users: list[AdminUserItem] = Field(default_factory=list)
