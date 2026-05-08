from fastapi import APIRouter, Depends, File, Form, UploadFile
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.disease import DiseasePredictionResponse
from app.services.disease_service import analyze_crop_image

router = APIRouter(prefix="/api/disease", tags=["disease"])


@router.post("/predict", response_model=DiseasePredictionResponse)
def predict_disease_route(
    crop_name: str | None = Form(None),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return analyze_crop_image(db, current_user=current_user, crop_name=crop_name, file=file)
