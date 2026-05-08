from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_admin_user, get_db
from app.schemas.dashboard import AdminDashboardResponse
from app.services.dashboard_service import get_admin_dashboard

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/summary", response_model=AdminDashboardResponse)
def admin_summary(db: Session = Depends(get_db), _: object = Depends(get_admin_user)):
    return get_admin_dashboard(db)
