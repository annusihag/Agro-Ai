# ML Workspace

This folder contains the Python machine learning side of Smart Agro Care.

## Libraries

- TensorFlow for model training and loading
- OpenCV for image preprocessing
- NumPy and pandas for data handling

## Folders

- `datasets/` input training data
- `training/` training scripts
- `inference/` runtime predictors used by the backend
- `artifacts/` saved trained model files
- `notebooks/` optional experiments

## Training Commands

Disease model:

```powershell
python training\train_disease_model.py --dataset datasets\crop_disease_images
```

The disease trainer also supports:

- A zip archive passed directly, for example `datasets\Plant_Disease_Dataset.zip`
- Split image folders such as `train\`, `valid\` or `val\`, and optional `test\`

Fertilizer model:

```powershell
python training\train_fertilizer_model.py --dataset datasets\fertilizer_data.csv
```

## Result

After training, save artifacts in `artifacts/`. The backend service reads from this folder when handling prediction requests.
