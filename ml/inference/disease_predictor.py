from dataclasses import dataclass
from pathlib import Path

from ml.inference.agronomy_knowledge import build_disease_management, parse_disease_label
from ml.inference.exceptions import ModelArtifactNotReadyError


@dataclass
class DiseasePredictor:
    model_path: Path | None = None
    labels_path: Path | None = None
    image_size: tuple[int, int] = (224, 224)

    def __post_init__(self) -> None:
        root = Path(__file__).resolve().parents[1]
        self.model_path = self.model_path or root / "artifacts" / "disease_model.keras"
        self.labels_path = self.labels_path or root / "artifacts" / "disease_labels.txt"

    def _load_dependencies(self):
        try:
            import cv2  # type: ignore
            import numpy as np  # type: ignore
            import tensorflow as tf  # type: ignore
        except ModuleNotFoundError as exc:
            raise ModelArtifactNotReadyError(
                "TensorFlow and OpenCV must be installed before disease inference can run."
            ) from exc

        return cv2, np, tf

    def _load_artifacts(self):
        _, _, tf = self._load_dependencies()

        if not self.model_path or not self.model_path.exists():
            raise ModelArtifactNotReadyError(
                f"Disease model artifact not found at {self.model_path}. Train the model first."
            )

        if not self.labels_path or not self.labels_path.exists():
            raise ModelArtifactNotReadyError(
                f"Disease label file not found at {self.labels_path}. Train the model first."
            )

        labels = [line.strip() for line in self.labels_path.read_text(encoding="utf-8").splitlines() if line.strip()]
        model = tf.keras.models.load_model(self.model_path)
        return model, labels

    def predict(self, image_path: str | Path) -> dict[str, object]:
        cv2, np, _ = self._load_dependencies()
        model, labels = self._load_artifacts()

        image = cv2.imread(str(image_path))
        if image is None:
            raise ValueError(f"Unable to read image: {image_path}")

        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        image = cv2.resize(image, self.image_size)
        image = image.astype("float32") / 255.0
        batch = np.expand_dims(image, axis=0)

        probabilities = model.predict(batch, verbose=0)[0]
        class_index = int(np.argmax(probabilities))
        confidence = float(probabilities[class_index] * 100)
        raw_label = labels[class_index] if class_index < len(labels) else f"class_{class_index}"
        parsed_label = parse_disease_label(raw_label)
        management = build_disease_management(parsed_label["plant_name"], parsed_label["disease_name"], confidence)

        return {
            "predicted_disease": parsed_label["disease_name"],
            "detected_plant": parsed_label["plant_name"],
            "health_status": parsed_label["health_status"],
            "confidence": confidence,
            "severity": self._infer_severity(confidence, parsed_label["health_status"]),
            "treatment_steps": management["treatment_steps"],
            "summary": management["summary"],
            "fertilizer_summary": management["fertilizer_summary"],
            "fertilizer_tips": management["fertilizer_tips"],
            "message": "Prediction generated from the trained disease model artifact.",
        }

    @staticmethod
    def _infer_severity(confidence: float, health_status: str) -> str:
        if health_status == "Healthy":
            return "Healthy"
        if confidence >= 90:
            return "High"
        if confidence >= 75:
            return "Moderate"
        if confidence >= 60:
            return "Low"
        return "None"
