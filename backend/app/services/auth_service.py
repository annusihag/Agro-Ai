from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import get_password_hash, verify_password
from app.models.user import User


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.scalar(select(User).where(User.email == email.lower()))


def create_user(db: Session, *, full_name: str, email: str, password: str, role: str = "user") -> User:
    user = User(
        full_name=full_name.strip(),
        email=email.lower().strip(),
        password_hash=get_password_hash(password),
        role=role,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate_user(db: Session, *, email: str, password: str) -> User | None:
    user = get_user_by_email(db, email)
    if not user or not verify_password(password, user.password_hash):
        return None
    return user


def ensure_default_admin(db: Session) -> None:
    settings = get_settings()
    existing_admin = get_user_by_email(db, settings.default_admin_email)
    if existing_admin:
        return

    create_user(
        db,
        full_name=settings.default_admin_name,
        email=settings.default_admin_email,
        password=settings.default_admin_password,
        role="admin",
    )
