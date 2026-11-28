from typing import List, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.clinical import FollowUp
from app.schemas.clinical import FollowUpCreate, FollowUpOut, FollowUpUpdate
from app.api.deps import get_current_user, record_audit

router = APIRouter(prefix="/followups", tags=["Follow-up Monitoring"])

@router.get("", response_model=List[FollowUpOut])
def list_follow_ups(
    patient_id: Optional[int] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve scheduled and completed follow-up reviews."""
    query = db.query(FollowUp)
    if patient_id:
        query = query.filter(FollowUp.patient_id == patient_id)
    if current_user.role == UserRole.DOCTOR.value and not patient_id:
        query = query.filter(FollowUp.doctor_id == current_user.id)

    followups = query.order_by(FollowUp.scheduled_date.asc()).all()
    return followups


@router.post("", response_model=FollowUpOut)
def schedule_follow_up(
    item_in: FollowUpCreate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Schedule patient post-discharge follow-up."""
    if current_user.role == UserRole.RESEARCHER.value:
        raise HTTPException(status_code=403, detail="Unauthorized")

    followup = FollowUp(
        patient_id=item_in.patient_id,
        doctor_id=item_in.doctor_id or current_user.id,
        scheduled_date=item_in.scheduled_date,
        notes=item_in.notes,
        status="SCHEDULED",
        reminder_sent=True
    )
    db.add(followup)
    db.commit()
    db.refresh(followup)

    record_audit(db, current_user, "SCHEDULE_FOLLOWUP", f"PATIENT:{item_in.patient_id}", request)
    return followup


@router.put("/{followup_id}", response_model=FollowUpOut)
def update_follow_up(
    followup_id: int,
    update_in: FollowUpUpdate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update follow-up status (COMPLETED, MISSED, CANCELLED)."""
    followup = db.query(FollowUp).filter(FollowUp.id == followup_id).first()
    if not followup:
        raise HTTPException(status_code=404, detail="Follow-up not found")

    if update_in.status:
        followup.status = update_in.status
        if update_in.status == "COMPLETED" and not followup.completed_date:
            followup.completed_date = datetime.now(timezone.utc)
    if update_in.notes:
        followup.notes = update_in.notes

    db.commit()
    db.refresh(followup)
    record_audit(db, current_user, "UPDATE_FOLLOWUP", f"FOLLOWUP:{followup_id}", request)
    return followup
