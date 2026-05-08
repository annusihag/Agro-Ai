from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Smart Agro Care API"
    secret_key: str = "change-this-secret-key"
    access_token_expire_minutes: int = 60 * 24
    database_url: str = "sqlite:///./data/smart_agro.db"
    default_admin_email: str = "admin@smartagro.local"
    default_admin_password: str = "Admin@123"
    default_admin_name: str = "Smart Agro Admin"
    cors_origins: list[str] = [
        "http://localhost:8080",
        "http://127.0.0.1:8080",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
    ]

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", case_sensitive=False)

    @property
    def backend_root(self) -> Path:
        return Path(__file__).resolve().parents[2]

    @property
    def project_root(self) -> Path:
        return self.backend_root.parent

    @property
    def uploads_dir(self) -> Path:
        return self.backend_root / "uploads"

    @property
    def database_path(self) -> Path:
        return self.backend_root / "data" / "smart_agro.db"

    @property
    def ml_artifacts_dir(self) -> Path:
        return self.project_root / "ml" / "artifacts"

    @property
    def frontend_dist_dir(self) -> Path:
        return self.project_root / "dist"


@lru_cache
def get_settings() -> Settings:
    return Settings()
