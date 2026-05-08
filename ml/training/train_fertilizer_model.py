import argparse
import json
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Train a fertilizer recommendation TensorFlow model from tabular data.")
    parser.add_argument("--dataset", type=Path, required=True, help="CSV file with numeric features and fertilizer label column.")
    parser.add_argument("--label-column", type=str, default="label", help="Target column name in the CSV file.")
    parser.add_argument("--output", type=Path, default=Path("ml/artifacts/fertilizer_model.keras"), help="Path to save trained Keras model.")
    parser.add_argument(
        "--metadata-output",
        type=Path,
        default=Path("ml/artifacts/fertilizer_metadata.json"),
        help="Path to save feature ordering and label metadata.",
    )
    parser.add_argument("--epochs", type=int, default=25)
    return parser.parse_args()


def main() -> None:
    args = parse_args()

    try:
        import numpy as np  # type: ignore
        import pandas as pd  # type: ignore
        import tensorflow as tf  # type: ignore
    except ModuleNotFoundError as exc:
        raise SystemExit("TensorFlow, NumPy, and pandas must be installed to train the fertilizer model.") from exc

    dataset_path = args.dataset.resolve()
    if not dataset_path.exists():
        raise SystemExit(f"Dataset file does not exist: {dataset_path}")

    data_frame = pd.read_csv(dataset_path)
    if args.label_column not in data_frame.columns:
        raise SystemExit(f"Label column '{args.label_column}' was not found in {dataset_path}")

    labels = sorted(data_frame[args.label_column].dropna().astype(str).unique().tolist())
    feature_columns = [column for column in data_frame.columns if column != args.label_column]
    features = data_frame[feature_columns].astype("float32").to_numpy()
    label_indices = np.array([labels.index(value) for value in data_frame[args.label_column].astype(str).tolist()])

    means = features.mean(axis=0)
    stds = features.std(axis=0)
    normalized = (features - means) / np.maximum(stds, 1e-6)

    model = tf.keras.Sequential(
        [
            tf.keras.layers.Input(shape=(normalized.shape[1],)),
            tf.keras.layers.Dense(64, activation="relu"),
            tf.keras.layers.Dense(32, activation="relu"),
            tf.keras.layers.Dense(len(labels), activation="softmax"),
        ]
    )
    model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
    model.fit(normalized, label_indices, epochs=args.epochs, validation_split=0.2, verbose=1)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.metadata_output.parent.mkdir(parents=True, exist_ok=True)
    model.save(args.output)
    args.metadata_output.write_text(
        json.dumps(
            {
                "feature_order": feature_columns,
                "labels": labels,
                "means": means.tolist(),
                "stds": stds.tolist(),
                "npk_ratio_map": {},
                "application_map": {},
                "schedule_map": {},
                "tip_map": {},
            },
            indent=2,
        ),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
