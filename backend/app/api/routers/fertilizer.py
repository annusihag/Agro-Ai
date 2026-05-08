from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_db
from app.models.user import User
from app.schemas.fertilizer import FertilizerRecommendationRequest, FertilizerRecommendationResponse
from app.services.fertilizer_service import generate_recommendation

router = APIRouter(prefix="/api/fertilizer", tags=["fertilizer"])


@router.post("/recommend", response_model=FertilizerRecommendationResponse)
def recommend_fertilizer_route(
    payload: FertilizerRecommendationRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return generate_recommendation(db, current_user=current_user, payload=payload)
