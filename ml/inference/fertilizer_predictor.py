import json
from dataclasses import dataclass
from pathlib import Path

from ml.inference.agronomy_knowledge import build_fertilizer_advice
from ml.inference.exceptions import ModelArtifactNotReadyError


@dataclass
class FertilizerPredictor:
    model_path: Path | None = None
    metadata_path: Path | None = None

    def __post_init__(self) -> None:
        root = Path(__file__).resolve().parents[1]
        self.model_path = self.model_path or root / "artifacts" / "fertilizer_model.keras"
        self.metadata_path = self.metadata_path or root / "artifacts" / "fertilizer_metadata.json"

    def _load_dependencies(self):
        try:
            import numpy as np  # type: ignore
            import tensorflow as tf  # type: ignore
        except ModuleNotFoundError as exc:
            raise ModelArtifactNotReadyError(
                "TensorFlow must be installed before fertilizer inference can run."
            ) from exc

        return np, tf

    def predict(self, features: dict[str, object]) -> dict[str, object]:
        predicted_fertilizer_name: str | None = None
        used_trained_model = False

        if self.model_path and self.model_path.exists() and self.metadata_path and self.metadata_path.exists():
            np, tf = self._load_dependencies()
            metadata = json.loads(self.metadata_path.read_text(encoding="utf-8"))
            model = tf.keras.models.load_model(self.model_path)
            feature_order = metadata["feature_order"]
            labels = metadata["labels"]
            means = metadata["means"]
            stds = metadata["stds"]

            values = np.array([[float(features[name]) for name in feature_order]], dtype="float32")
            normalized = (values - np.array(means, dtype="float32")) / np.maximum(np.array(stds, dtype="float32"), 1e-6)
            probabilities = model.predict(normalized, verbose=0)[0]
            label_index = int(np.argmax(probabilities))
            predicted_fertilizer_name = str(labels[label_index])
            used_trained_model = True

        advice = build_fertilizer_advice(features, predicted_fertilizer_name=predicted_fertilizer_name)
        advice["message"] = (
            "Recommendation generated from the trained fertilizer model and agronomy advisory layer."
            if used_trained_model
            else "Recommendation generated from the built-in agronomy advisory layer. Add a fertilizer dataset later if you want a separate trainable fertilizer classifier."
        )
        return advice
