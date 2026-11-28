from typing import List
from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_password_hash
from app.models.user import User, UserRole
from app.schemas.user import UserCreate, UserOut, UserUpdate
from app.api.deps import require_roles, get_current_user, record_audit

router = APIRouter(prefix="/users", tags=["User Management"])

@router.get("", response_model=List[UserOut])
def list_users(
    skip: int = 0,
    limit: int = 50,
    current_user: User = Depends(require_roles(UserRole.SYSTEM_ADMIN.value)),
    db: Session = Depends(get_db)
):
    """System Administrator: List all users."""
    users = db.query(User).offset(skip).limit(limit).all()
    return users


@router.post("", response_model=UserOut)
def create_user_by_admin(
    user_in: UserCreate,
    request: Request,
    current_user: User = Depends(require_roles(UserRole.SYSTEM_ADMIN.value)),
    db: Session = Depends(get_db)
):
    """System Administrator: Create and assign role to a user."""
    existing = db.query(User).filter(User.email == user_in.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        email=user_in.email,
        hashed_password=get_password_hash(user_in.password),
        full_name=user_in.full_name,
        role=user_in.role.upper(),
        department=user_in.department,
        license_number=user_in.license_number,
        is_active=True
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    record_audit(db, current_user, "CREATE_USER", "USER", request, f"Created user {user.email} with role {user.role}")
    return user


@router.put("/{user_id}", response_model=UserOut)
def update_user(
    user_id: int,
    user_in: UserUpdate,
    request: Request,
    current_user: User = Depends(require_roles(UserRole.SYSTEM_ADMIN.value)),
    db: Session = Depends(get_db)
):
    """System Administrator: Update user details and roles."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user_in.full_name is not None:
        user.full_name = user_in.full_name
    if user_in.department is not None:
        user.department = user_in.department
    if user_in.license_number is not None:
        user.license_number = user_in.license_number
    if user_in.role is not None:
        user.role = user_in.role.upper()
    if user_in.is_active is not None:
        user.is_active = user_in.is_active

    db.commit()
    db.refresh(user)
    record_audit(db, current_user, "UPDATE_USER", "USER", request, f"Updated user {user.email}")
    return user


@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    request: Request,
    current_user: User = Depends(require_roles(UserRole.SYSTEM_ADMIN.value)),
    db: Session = Depends(get_db)
):
    """System Administrator: Remove user."""
    if user_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot delete your own account")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    db.delete(user)
    db.commit()
    record_audit(db, current_user, "DELETE_USER", "USER", request, f"Deleted user {user.email}")
    return {"message": "User deleted successfully"}
