from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.audit import AuditLog
from app.api.deps import require_roles

router = APIRouter(prefix="/audit-logs", tags=["Security & Audit Governance"])

class AuditLogOut(BaseModel):
    id: int
    user_id: int | None
    user_email: str | None
    user_role: str | None
    action: str
    resource: str
    ip_address: str | None
    timestamp: datetime
    details: str | None

    class Config:
        from_attributes = True

@router.get("", response_model=List[AuditLogOut])
def get_audit_trail(
    limit: int = 100,
    current_user: User = Depends(require_roles(UserRole.SYSTEM_ADMIN.value)),
    db: Session = Depends(get_db)
):
    """System Administrator: Access complete platform audit logs for compliance & security."""
    logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(limit).all()
    return logs
