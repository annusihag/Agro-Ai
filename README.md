# Smart Agro Care

Smart Agro Care is a crop disease analysis and fertilizer recommendation system with:

- `frontend/` for the React + TypeScript user interface
- `backend/` for the FastAPI + SQLite API
- `ml/` for Python model training and inference helpers using TensorFlow and OpenCV

The current UI and UX stay the same, but the active frontend source now lives in `frontend/src` and the app is wired to use protected routes, backend APIs, SQLite storage, and training-ready Python modules.

## Project Structure

```text
smart-agro-care-main/
|-- frontend/
|   |-- src/
|   |   |-- app/
|   |   |-- components/
|   |   |-- config/
|   |   |-- features/
|   |   |-- routes/
|   |   |-- services/
|   |   |-- test/
|-- backend/
|   |-- app/
|   |   |-- api/
|   |   |-- core/
|   |   |-- db/
|   |   |-- models/
|   |   |-- schemas/
|   |   |-- services/
|   |-- data/
|   |-- tests/
|   |-- uploads/
|-- ml/
|   |-- artifacts/
|   |-- datasets/
|   |-- inference/
|   |-- notebooks/
|   |-- training/
|-- scripts/
```

## What Is Working

- Login and signup are connected to the FastAPI backend.
- The dashboard, disease detection page, and fertilizer page are protected.
- Users cannot access protected routes without logging in.
- Admin-only routes are blocked for normal users.
- Disease scan requests and fertilizer requests are stored in SQLite.
- The ML layer is ready to load trained artifacts from `ml/artifacts`.

## Quick Start

### 1. Frontend dependencies

From the project root:

```powershell
npm install
```

### 2. Backend dependencies

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

### 3. ML dependencies

```powershell
cd ml
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Run the full app

From the project root:

```powershell
npm run dev
```

Frontend:

- `http://127.0.0.1:8080`

Backend:

- `http://127.0.0.1:8000`

Default admin login:

- Email: `admin@smartagro.local`
- Password: `Admin@123`

## Database

- Database engine: SQLite
- Active file: `backend/data/smart_agro.db`
- Tables include users, disease scans, and fertilizer recommendations

## Model Training

Disease model:

```powershell
python ml\training\train_disease_model.py --dataset ml\datasets\crop_disease_images
```

Expected dataset format:

- Either one folder per disease class
- Or explicit `train/`, `valid/` or `val/`, and optional `test/` folders with one folder per disease class inside each split
- Example direct layout: `ml/datasets/crop_disease_images/Tomato_Early_Blight`
- Example split layout: `ml/datasets/Plant_Disease_Dataset/train/Tomato___Early_blight`

The trainer also accepts a zip archive directly:

```powershell
python ml\training\train_disease_model.py --dataset ml\datasets\Plant_Disease_Dataset.zip
```

Fertilizer model:

```powershell
python ml\training\train_fertilizer_model.py --dataset ml\datasets\fertilizer_data.csv
```

Expected fertilizer CSV:

- Numeric soil and weather features
- One label column, default name `label`

Training outputs are saved in `ml/artifacts/` and are picked up by the backend inference bridge.

## Notes

- The active Vite entry now points directly to `frontend/src/main.tsx`.
- A legacy root `src/` folder still exists on disk because OneDrive is currently denying deletion, but it is no longer part of the active app flow.
