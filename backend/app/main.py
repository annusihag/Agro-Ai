from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.api.routers import admin, auth, dashboard, disease, fertilizer
from app.core.config import get_settings
from app.db.base import Base
from app.db.session import engine, SessionLocal
from app import models  # noqa: F401
from app.services.auth_service import ensure_default_admin

settings = get_settings()

app = FastAPI(title=settings.app_name)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup() -> None:
    settings.uploads_dir.mkdir(parents=True, exist_ok=True)
    settings.database_path.parent.mkdir(parents=True, exist_ok=True)
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as db:
        ensure_default_admin(db)


app.mount("/uploads", StaticFiles(directory=settings.uploads_dir), name="uploads")
app.include_router(auth.router)
app.include_router(disease.router)
app.include_router(fertilizer.router)
app.include_router(dashboard.router)
app.include_router(admin.router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
