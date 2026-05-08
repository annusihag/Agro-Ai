import argparse
import tempfile
import zipfile
from contextlib import contextmanager
from pathlib import Path


IGNORED_DIRECTORY_NAMES = {"__MACOSX"}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Train a crop disease TensorFlow model from an image dataset.")
    parser.add_argument(
        "--dataset",
        type=Path,
        required=True,
        help=(
            "Path to a dataset directory or zip archive. Supported layouts are "
            "'dataset/class_name/images' and 'dataset/train|valid|test/class_name/images'."
        ),
    )
    parser.add_argument("--output", type=Path, default=Path("ml/artifacts/disease_model.keras"), help="Path to save trained Keras model.")
    parser.add_argument("--labels-output", type=Path, default=Path("ml/artifacts/disease_labels.txt"), help="Path to save class labels.")
    parser.add_argument(
        "--extract-dir",
        type=Path,
        default=None,
        help="Optional directory to extract a dataset zip into before training.",
    )
    parser.add_argument("--epochs", type=int, default=10)
    parser.add_argument("--batch-size", type=int, default=32)
    parser.add_argument("--image-size", type=int, default=224)
    return parser.parse_args()


def _is_visible_directory(path: Path) -> bool:
    return path.is_dir() and not path.name.startswith(".") and path.name not in IGNORED_DIRECTORY_NAMES


def _visible_subdirectories(path: Path) -> list[Path]:
    return [child for child in path.iterdir() if _is_visible_directory(child)]


def _looks_like_class_layout(path: Path) -> bool:
    directories = _visible_subdirectories(path)
    if not directories:
        return False

    reserved_split_names = {"train", "valid", "val", "test"}
    return not all(child.name.lower() in reserved_split_names for child in directories)


def _find_dataset_layout(dataset_root: Path) -> tuple[Path, Path | None, Path | None]:
    candidates = [dataset_root, *_visible_subdirectories(dataset_root)]
    for candidate in candidates:
        train_dir = candidate / "train"
        valid_dir = candidate / "valid"
        val_dir = candidate / "val"
        test_dir = candidate / "test"

        if train_dir.is_dir() and valid_dir.is_dir():
            return train_dir, valid_dir, test_dir if test_dir.is_dir() else None

        if train_dir.is_dir() and val_dir.is_dir():
            return train_dir, val_dir, test_dir if test_dir.is_dir() else None

    for candidate in candidates:
        if _looks_like_class_layout(candidate):
            return candidate, None, None

    raise SystemExit(
        "Unsupported dataset layout. Provide either class folders directly under the dataset root "
        "or train/valid(/test) folders containing the class folders."
    )


@contextmanager
def _prepared_dataset_path(dataset_path: Path, extract_dir: Path | None):
    if dataset_path.is_dir():
        yield dataset_path
        return

    if dataset_path.is_file() and dataset_path.suffix.lower() == ".zip":
        if extract_dir is not None:
            resolved_extract_dir = extract_dir.resolve()
            resolved_extract_dir.mkdir(parents=True, exist_ok=True)
            with zipfile.ZipFile(dataset_path, "r") as archive:
                archive.extractall(resolved_extract_dir)
            yield resolved_extract_dir
            return

        with tempfile.TemporaryDirectory(prefix="smart-agro-disease-dataset-") as temp_dir:
            extracted_root = Path(temp_dir)
            with zipfile.ZipFile(dataset_path, "r") as archive:
                archive.extractall(extracted_root)
            yield extracted_root
            return

    raise SystemExit("Dataset must be a directory or a .zip archive.")


def main() -> None:
    args = parse_args()

    try:
        import tensorflow as tf  # type: ignore
    except ModuleNotFoundError as exc:
        raise SystemExit("TensorFlow must be installed to train the disease model.") from exc

    dataset_path = args.dataset.resolve()
    if not dataset_path.exists():
        raise SystemExit(f"Dataset path does not exist: {dataset_path}")

    with _prepared_dataset_path(dataset_path, args.extract_dir) as prepared_dataset_path:
        train_root, validation_root, test_root = _find_dataset_layout(prepared_dataset_path)

        if validation_root is None:
            train_ds = tf.keras.utils.image_dataset_from_directory(
                train_root,
                validation_split=0.2,
                subset="training",
                seed=42,
                image_size=(args.image_size, args.image_size),
                batch_size=args.batch_size,
            )
            val_ds = tf.keras.utils.image_dataset_from_directory(
                train_root,
                validation_split=0.2,
                subset="validation",
                seed=42,
                image_size=(args.image_size, args.image_size),
                batch_size=args.batch_size,
            )
        else:
            train_ds = tf.keras.utils.image_dataset_from_directory(
                train_root,
                seed=42,
                image_size=(args.image_size, args.image_size),
                batch_size=args.batch_size,
            )
            val_ds = tf.keras.utils.image_dataset_from_directory(
                validation_root,
                seed=42,
                image_size=(args.image_size, args.image_size),
                batch_size=args.batch_size,
                shuffle=False,
            )

        class_names = train_ds.class_names
        autotune = tf.data.AUTOTUNE
        train_ds = train_ds.prefetch(autotune)
        val_ds = val_ds.prefetch(autotune)

        model = tf.keras.Sequential(
            [
                tf.keras.layers.Input(shape=(args.image_size, args.image_size, 3)),
                tf.keras.layers.Rescaling(1.0 / 255),
                tf.keras.layers.RandomFlip("horizontal"),
                tf.keras.layers.RandomRotation(0.05),
                tf.keras.layers.Conv2D(32, 3, activation="relu"),
                tf.keras.layers.MaxPooling2D(),
                tf.keras.layers.Conv2D(64, 3, activation="relu"),
                tf.keras.layers.MaxPooling2D(),
                tf.keras.layers.Conv2D(128, 3, activation="relu"),
                tf.keras.layers.GlobalAveragePooling2D(),
                tf.keras.layers.Dense(128, activation="relu"),
                tf.keras.layers.Dropout(0.2),
                tf.keras.layers.Dense(len(class_names), activation="softmax"),
            ]
        )
        model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
        model.fit(train_ds, validation_data=val_ds, epochs=args.epochs)

        if test_root is not None:
            test_ds = tf.keras.utils.image_dataset_from_directory(
                test_root,
                seed=42,
                image_size=(args.image_size, args.image_size),
                batch_size=args.batch_size,
                shuffle=False,
            ).prefetch(autotune)
            model.evaluate(test_ds, verbose=1)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.labels_output.parent.mkdir(parents=True, exist_ok=True)
    model.save(args.output)
    args.labels_output.write_text("\n".join(class_names), encoding="utf-8")


if __name__ == "__main__":
    main()
