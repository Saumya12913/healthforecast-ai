from typing import List, Optional
from fastapi import Depends, HTTPException, status, Request
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.audit import AuditLog
from app.schemas.user import TokenData

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_STR}/auth/login")

def get_current_user(
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme)
) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id_str: str = payload.get("sub")
        if user_id_str is None:
            raise credentials_exception
        user_id = int(user_id_str)
    except (JWTError, ValueError):
        raise credentials_exception

    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise credentials_exception
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Inactive user account")
    return user


def require_roles(*allowed_roles: str):
    """
    Enforces Role-Based Access Control (RBAC).
    Raises HTTP 403 Forbidden if user's role is not within allowed_roles.
    """
    def role_checker(current_user: User = Depends(get_current_user)) -> User:
        user_role = current_user.role.upper()
        allowed = [r.upper() for r in allowed_roles]
        if user_role not in allowed and UserRole.SYSTEM_ADMIN.value not in [user_role]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access denied: Role '{user_role}' does not have sufficient permission for this resource."
            )
        return current_user
    return role_checker


def record_audit(
    db: Session,
    user: Optional[User],
    action: str,
    resource: str,
    request: Optional[Request] = None,
    details: Optional[str] = None
):
    """Records an audit log entry for governance and compliance."""
    try:
        ip = request.client.host if request and request.client else "127.0.0.1"
        log = AuditLog(
            user_id=user.id if user else None,
            user_email=user.email if user else "anonymous",
            user_role=user.role if user else "SYSTEM",
            action=action,
            resource=resource,
            ip_address=ip,
            details=details
        )
        db.add(log)
        db.commit()
    except Exception as e:
        db.rollback()
        print(f"Warning: Audit log error: {e}")


def anonymize_patient_dict(patient_data: dict) -> dict:
    """Masks personally identifiable information (PII) for researchers."""
    p = dict(patient_data)
    p_id = p.get("id", 0)
    p["first_name"] = "De-identified"
    p["last_name"] = f"Subject #{p_id:04d}"
    p["patient_nbr"] = f"ANON-{(p_id * 97) % 100000:05d}"
    p["contact_number"] = "[PROTECTED]"
    p["emergency_contact"] = "[PROTECTED]"
    p["is_anonymized_flag"] = True
    return p
