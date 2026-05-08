# Backend

FastAPI backend with JWT auth, SQLite persistence, upload handling, dashboard APIs, and ML runtime hooks.

## Main Folders

- `app/api/routers/` API route files
- `app/core/` config and security
- `app/db/` database base and session setup
- `app/models/` SQLAlchemy models
- `app/schemas/` request and response schemas
- `app/services/` business logic and ML bridge functions
- `data/` SQLite database files
- `tests/` backend API tests

## Main Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard/summary`
- `GET /api/admin/summary`
- `POST /api/disease/predict`
- `POST /api/fertilizer/recommend`

## Run

```powershell
cd backend
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
