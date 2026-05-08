from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.api.routers import admin, auth, dashboard, disease, fertilizer
from app.core.config import get_settings
from app.db.base import Base
from app.db.session import SessionLocal, engine
from app import models  # noqa: F401
from app.services.auth_service import ensure_default_admin

settings = get_settings()
frontend_dist_dir = settings.frontend_dist_dir
frontend_assets_dir = frontend_dist_dir / "assets"
frontend_index_file = frontend_dist_dir / "index.html"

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

if frontend_assets_dir.exists():
    app.mount("/assets", StaticFiles(directory=frontend_assets_dir), name="assets")

app.include_router(auth.router)
app.include_router(disease.router)
app.include_router(fertilizer.router)
app.include_router(dashboard.router)
app.include_router(admin.router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/", include_in_schema=False)
def serve_frontend_root():
    if frontend_index_file.exists():
        return FileResponse(frontend_index_file)
    raise HTTPException(status_code=404, detail="Frontend build not found")


@app.get("/{full_path:path}", include_in_schema=False)
def serve_frontend_app(full_path: str):
    if full_path.startswith("api/") or full_path.startswith("uploads/") or full_path.startswith("assets/"):
        raise HTTPException(status_code=404, detail="Not found")

    candidate = frontend_dist_dir / full_path
    if candidate.is_file():
        return FileResponse(candidate)

    if frontend_index_file.exists():
        return FileResponse(frontend_index_file)

    raise HTTPException(status_code=404, detail="Frontend build not found")
