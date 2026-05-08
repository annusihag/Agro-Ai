from sqlalchemy.orm import Session

from app.models.fertilizer_recommendation import FertilizerRecommendation
from app.models.user import User
from app.schemas.fertilizer import FertilizerRecommendationRequest, FertilizerRecommendationResponse
from app.services.ml_runtime import ModelArtifactNotReadyError, recommend_fertilizer


def generate_recommendation(
    db: Session,
    *,
    current_user: User,
    payload: FertilizerRecommendationRequest,
) -> FertilizerRecommendationResponse:
    try:
        prediction = recommend_fertilizer(payload.model_dump())
        model_ready = True
        message = prediction.get("message", "Fertilizer recommendation generated successfully.")
    except ModelArtifactNotReadyError as exc:
        prediction = {
            "recommended_fertilizer": None,
            "npk_ratio": None,
            "application_method": None,
            "schedule": None,
            "tips": [],
            "nutrient_status": [],
            "soil_advice": None,
            "recovery_plan": None,
            "alternative_fertilizers": [],
        }
        model_ready = False
        message = str(exc)

    recommendation = FertilizerRecommendation(
        user_id=current_user.id,
        crop_name=payload.crop_name,
        soil_type=payload.soil_type,
        nitrogen=payload.nitrogen,
        phosphorus=payload.phosphorus,
        potassium=payload.potassium,
        temperature=payload.temperature,
        humidity=payload.humidity,
        ph=payload.ph,
        recommended_fertilizer=prediction.get("recommended_fertilizer"),
        npk_ratio=prediction.get("npk_ratio"),
        application_method=prediction.get("application_method"),
        schedule=prediction.get("schedule"),
        tips=prediction.get("tips", []),
    )
    db.add(recommendation)
    db.commit()
    db.refresh(recommendation)

    return FertilizerRecommendationResponse(
        id=recommendation.id,
        crop_name=recommendation.crop_name,
        soil_type=recommendation.soil_type,
        recommended_fertilizer=recommendation.recommended_fertilizer,
        npk_ratio=recommendation.npk_ratio,
        application_method=recommendation.application_method,
        schedule=recommendation.schedule,
        tips=recommendation.tips or [],
        nutrient_status=prediction.get("nutrient_status", []),
        soil_advice=prediction.get("soil_advice"),
        recovery_plan=prediction.get("recovery_plan"),
        alternative_fertilizers=prediction.get("alternative_fertilizers", []),
        message=message,
        model_ready=model_ready,
        created_at=recommendation.created_at,
    )
