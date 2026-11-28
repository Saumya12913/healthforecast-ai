from typing import List, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.clinical import CareGap
from app.schemas.clinical import CareGapOut, CareGapCreate, CareGapResolve
from app.api.deps import get_current_user, record_audit

router = APIRouter(prefix="/care-gaps", tags=["Care Gap Tracker"])

@router.get("", response_model=List[CareGapOut])
def list_care_gaps(
    status: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """List detected care gaps (e.g. overdue tests, missed follow-ups, elevated HbA1c)."""
    query = db.query(CareGap)
    if status:
        query = query.filter(CareGap.status == status)
    return query.order_by(CareGap.detected_at.desc()).all()


@router.post("", response_model=CareGapOut)
def create_care_gap(
    gap_in: CareGapCreate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new clinical care gap alert."""
    care_gap = CareGap(
        patient_id=gap_in.patient_id,
        gap_type=gap_in.gap_type,
        description=gap_in.description,
        priority=gap_in.priority,
        status="Open"
    )
    db.add(care_gap)
    db.commit()
    db.refresh(care_gap)
    record_audit(db, current_user, "CREATE_CARE_GAP", f"PATIENT:{gap_in.patient_id}", request)
    return care_gap


@router.post("/{gap_id}/resolve", response_model=CareGapOut)
def resolve_care_gap(
    gap_id: int,
    resolve_data: CareGapResolve,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Close and resolve a care gap with clinical resolution notes."""
    care_gap = db.query(CareGap).filter(CareGap.id == gap_id).first()
    if not care_gap:
        raise HTTPException(status_code=404, detail="Care gap not found")

    care_gap.status = resolve_data.status
    care_gap.resolution_notes = resolve_data.resolution_notes
    db.commit()
    db.refresh(care_gap)

    record_audit(db, current_user, "RESOLVE_CARE_GAP", f"CARE_GAP:{gap_id}", request, resolve_data.resolution_notes)
    return care_gap
