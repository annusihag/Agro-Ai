import shutil
from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.models.disease_scan import DiseaseScan
from app.models.user import User
from app.schemas.disease import DiseasePredictionResponse
from app.services.ml_runtime import ModelArtifactNotReadyError, predict_disease


def _save_upload(file: UploadFile) -> tuple[Path, str]:
    settings = get_settings()
    settings.uploads_dir.mkdir(parents=True, exist_ok=True)

    suffix = Path(file.filename or "scan.jpg").suffix or ".jpg"
    file_name = f"{uuid4().hex}{suffix}"
    destination = settings.uploads_dir / file_name

    with destination.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return destination, f"/uploads/{file_name}"


def analyze_crop_image(db: Session, *, current_user: User, crop_name: str | None, file: UploadFile) -> DiseasePredictionResponse:
    stored_path, public_path = _save_upload(file)

    try:
        prediction = predict_disease(stored_path)
        model_ready = True
        message = prediction.get("message", "Disease analysis completed successfully.")
    except ModelArtifactNotReadyError as exc:
        prediction = {
            "detected_plant": None,
            "predicted_disease": None,
            "health_status": None,
            "confidence": None,
            "severity": None,
            "treatment_steps": [],
            "summary": None,
            "fertilizer_summary": None,
            "fertilizer_tips": [],
        }
        model_ready = False
        message = str(exc)

    submitted_crop = (crop_name or "").strip()
    resolved_crop_name = submitted_crop or str(prediction.get("detected_plant") or "Unknown crop")

    scan = DiseaseScan(
        user_id=current_user.id,
        image_path=public_path,
        crop_name=resolved_crop_name,
        predicted_disease=prediction.get("predicted_disease"),
        confidence=prediction.get("confidence"),
        severity=prediction.get("severity"),
        treatment_steps=prediction.get("treatment_steps", []),
    )
    db.add(scan)
    db.commit()
    db.refresh(scan)

    return DiseasePredictionResponse(
        id=scan.id,
        crop_name=scan.crop_name,
        detected_plant=prediction.get("detected_plant"),
        predicted_disease=scan.predicted_disease,
        health_status=prediction.get("health_status"),
        confidence=scan.confidence,
        severity=scan.severity,
        treatment_steps=scan.treatment_steps or [],
        summary=prediction.get("summary"),
        fertilizer_summary=prediction.get("fertilizer_summary"),
        fertilizer_tips=prediction.get("fertilizer_tips", []),
        image_path=scan.image_path,
        message=message,
        model_ready=model_ready,
        created_at=scan.created_at,
    )
