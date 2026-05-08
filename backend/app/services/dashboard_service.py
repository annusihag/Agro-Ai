from collections import Counter
from datetime import UTC, datetime, timedelta

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.disease_scan import DiseaseScan
from app.models.fertilizer_recommendation import FertilizerRecommendation
from app.models.user import User
from app.schemas.dashboard import AdminDashboardResponse, UserDashboardResponse


def _relative_label(value: datetime) -> str:
    now = datetime.now(UTC).replace(tzinfo=None)
    delta = now - value

    if delta < timedelta(hours=1):
        return f"{max(1, delta.seconds // 60)} minutes ago"
    if delta < timedelta(days=1):
        return f"{max(1, delta.seconds // 3600)} hours ago"
    return f"{delta.days} days ago"


def get_user_dashboard(db: Session, current_user: User) -> UserDashboardResponse:
    scans = list(
        db.scalars(
            select(DiseaseScan)
            .where(DiseaseScan.user_id == current_user.id)
            .order_by(DiseaseScan.created_at.desc())
        )
    )
    recommendations = list(
        db.scalars(
            select(FertilizerRecommendation)
            .where(FertilizerRecommendation.user_id == current_user.id)
            .order_by(FertilizerRecommendation.created_at.desc())
        )
    )

    healthy_count = sum(1 for scan in scans if (scan.severity or "").lower() in {"none", "low"})
    alert_count = sum(1 for scan in scans if (scan.severity or "").lower() in {"moderate", "high"})
    healthy_ratio = round((healthy_count / len(scans)) * 100, 2) if scans else 0.0
    yield_forecast = round(min(100.0, 55 + len(recommendations) * 4 + healthy_ratio * 0.25), 2) if scans or recommendations else 0.0

    current_month = datetime.utcnow().replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    disease_trends = []
    for offset in range(5, -1, -1):
        month_start = (current_month - timedelta(days=offset * 30)).replace(day=1)
        month_end = (month_start + timedelta(days=32)).replace(day=1)
        month_scans = [scan for scan in scans if month_start <= scan.created_at < month_end]
        disease_trends.append(
            {
                "month": month_start.strftime("%b"),
                "detected": sum(1 for scan in month_scans if scan.predicted_disease),
                "resolved": sum(1 for scan in month_scans if (scan.severity or "").lower() in {"none", "low"}),
            }
        )

    diseased = sum(1 for scan in scans if (scan.severity or "").lower() == "high")
    at_risk = sum(1 for scan in scans if (scan.severity or "").lower() == "moderate")
    health_overview = [
        {"name": "Healthy", "value": healthy_count, "color": "hsl(152 60% 36%)"},
        {"name": "At Risk", "value": at_risk, "color": "hsl(45 80% 55%)"},
        {"name": "Diseased", "value": diseased, "color": "hsl(0 72% 51%)"},
    ]

    start_week = datetime.utcnow().date() - timedelta(days=35)
    yield_trend = []
    for index in range(6):
        week_start = start_week + timedelta(days=index * 7)
        weekly_recommendations = [
            recommendation
            for recommendation in recommendations
            if week_start <= recommendation.created_at.date() < week_start + timedelta(days=7)
        ]
        yield_trend.append(
            {
                "week": f"W{index + 1}",
                "yield": round(min(100.0, 50 + len(weekly_recommendations) * 8 + healthy_ratio * 0.2), 2),
            }
        )

    recent_scans = [
        {
            "crop": scan.crop_name,
            "disease": scan.predicted_disease or "Model pending",
            "severity": scan.severity or "None",
            "date_label": _relative_label(scan.created_at),
        }
        for scan in scans[:4]
    ]

    advisory = (
        "High attention needed. Several recent scans show moderate or high severity disease risk."
        if alert_count > 0
        else "No active disease alerts yet. Continue monitoring and save more scan history for better insight."
    )

    return UserDashboardResponse(
        stats={
            "total_scans": len(scans),
            "healthy_ratio": healthy_ratio,
            "active_alerts": alert_count,
            "yield_forecast": yield_forecast,
        },
        disease_trends=disease_trends,
        health_overview=health_overview,
        yield_forecast_trend=yield_trend,
        recent_scans=recent_scans,
        weather_advisory=advisory,
    )


def get_admin_dashboard(db: Session) -> AdminDashboardResponse:
    total_users = db.scalar(select(func.count()).select_from(User)) or 0
    total_scans = db.scalar(select(func.count()).select_from(DiseaseScan)) or 0
    average_confidence = db.scalar(select(func.avg(DiseaseScan.confidence)).where(DiseaseScan.confidence.is_not(None))) or 0.0

    today = datetime.utcnow().date()
    usage_data = []
    for offset in range(6, -1, -1):
        target_day = today - timedelta(days=offset)
        next_day = target_day + timedelta(days=1)
        scan_count = db.scalar(
            select(func.count()).select_from(DiseaseScan).where(
                DiseaseScan.created_at >= datetime.combine(target_day, datetime.min.time()),
                DiseaseScan.created_at < datetime.combine(next_day, datetime.min.time()),
            )
        ) or 0
        user_count = db.scalar(
            select(func.count()).select_from(User).where(
                User.created_at >= datetime.combine(target_day, datetime.min.time()),
                User.created_at < datetime.combine(next_day, datetime.min.time()),
            )
        ) or 0
        usage_data.append({"day": target_day.strftime("%a"), "scans": scan_count, "users": user_count})

    disease_counts = Counter(
        disease_name
        for disease_name in db.scalars(select(DiseaseScan.predicted_disease).where(DiseaseScan.predicted_disease.is_not(None)))
        if disease_name
    )
    top_diseases = [
        {"name": name, "count": count, "trend": "up" if index % 2 == 0 else "down"}
        for index, (name, count) in enumerate(disease_counts.most_common(5))
    ]

    users = list(db.scalars(select(User).order_by(User.created_at.desc()).limit(5)))
    user_rows = []
    for account in users:
        scan_total = db.scalar(select(func.count()).select_from(DiseaseScan).where(DiseaseScan.user_id == account.id)) or 0
        user_rows.append(
            {
                "name": account.full_name,
                "email": account.email,
                "scans": scan_total,
                "status": "Active" if scan_total > 0 or account.role == "admin" else "New",
                "joined": account.created_at.strftime("%b %Y"),
            }
        )

    return AdminDashboardResponse(
        stats={
            "total_users": total_users,
            "total_scans": total_scans,
            "api_uptime": "Online",
            "model_accuracy": round(float(average_confidence), 2),
        },
        usage_data=usage_data,
        top_diseases=top_diseases,
        users=user_rows,
    )
