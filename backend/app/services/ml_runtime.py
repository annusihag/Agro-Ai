import sys
from pathlib import Path
from typing import Any

PROJECT_ROOT = Path(__file__).resolve().parents[3]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.append(str(PROJECT_ROOT))


class ModelArtifactNotReadyError(RuntimeError):
    """Raised when a trained artifact or ML dependency is unavailable."""


def predict_disease(image_path: Path) -> dict[str, Any]:
    try:
        from ml.inference.disease_predictor import DiseasePredictor
        from ml.inference.exceptions import ModelArtifactNotReadyError as PredictorNotReady
    except ModuleNotFoundError as exc:
        raise ModelArtifactNotReadyError("Disease inference modules are not available yet.") from exc

    try:
        predictor = DiseasePredictor()
        return predictor.predict(image_path)
    except PredictorNotReady as exc:
        raise ModelArtifactNotReadyError(str(exc)) from exc


def recommend_fertilizer(features: dict[str, Any]) -> dict[str, Any]:
    try:
        from ml.inference.exceptions import ModelArtifactNotReadyError as PredictorNotReady
        from ml.inference.fertilizer_predictor import FertilizerPredictor
    except ModuleNotFoundError as exc:
        raise ModelArtifactNotReadyError("Fertilizer inference modules are not available yet.") from exc

    try:
        predictor = FertilizerPredictor()
        return predictor.predict(features)
    except PredictorNotReady as exc:
        raise ModelArtifactNotReadyError(str(exc)) from exc
