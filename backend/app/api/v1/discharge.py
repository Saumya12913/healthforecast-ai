from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from datetime import datetime, timezone

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.clinical import DischargeChecklist
from app.models.patient import Admission
from app.schemas.clinical import DischargeChecklistOut, DischargeChecklistUpdate
from app.api.deps import get_current_user, record_audit

router = APIRouter(prefix="/discharge", tags=["Smart Discharge Readiness"])

@router.get("/{admission_id}", response_model=DischargeChecklistOut)
def get_discharge_checklist(
    admission_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve smart discharge readiness checklist for an admission."""
    checklist = db.query(DischargeChecklist).filter(DischargeChecklist.admission_id == admission_id).first()
    if not checklist:
        admission = db.query(Admission).filter(Admission.id == admission_id).first()
        if not admission:
            raise HTTPException(status_code=404, detail="Admission not found")
        # Create empty checklist if none exists
        checklist = DischargeChecklist(
            admission_id=admission.id,
            patient_id=admission.patient_id,
            documentation_done=False,
            med_reconciliation_done=False,
            follow_up_booked=False,
            patient_education_done=False,
            pending_tests_cleared=False,
            readiness_status="NOT_READY",
            clinical_notes="Initial discharge evaluation pending."
        )
        db.add(checklist)
        db.commit()
        db.refresh(checklist)

    return checklist


@router.put("/{admission_id}", response_model=DischargeChecklistOut)
def update_discharge_checklist(
    admission_id: int,
    update_data: DischargeChecklistUpdate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update checklist items and recalculate readiness status.
    Clinicians make final clinical determinations; this tool provides decision support.
    """
    if current_user.role in [UserRole.RESEARCHER.value]:
        raise HTTPException(status_code=403, detail="Researchers cannot modify clinical discharge data")

    checklist = db.query(DischargeChecklist).filter(DischargeChecklist.admission_id == admission_id).first()
    if not checklist:
        raise HTTPException(status_code=404, detail="Discharge checklist not found")

    for field, val in update_data.model_dump(exclude_unset=True).items():
        setattr(checklist, field, val)

    # Calculate status dynamically if not explicitly overwritten
    items = [
        checklist.documentation_done,
        checklist.med_reconciliation_done,
        checklist.follow_up_booked,
        checklist.patient_education_done,
        checklist.pending_tests_cleared
    ]
    completed_count = sum(1 for item in items if item)

    if completed_count == 5:
        checklist.readiness_status = "READY"
    elif completed_count >= 3:
        checklist.readiness_status = "PENDING_REVIEW"
    else:
        checklist.readiness_status = "NOT_READY"

    checklist.updated_by_id = current_user.id
    checklist.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(checklist)

    record_audit(
        db, current_user, "UPDATE_DISCHARGE_CHECKLIST",
        f"ADMISSION:{admission_id}", request,
        f"Readiness status updated to {checklist.readiness_status} ({completed_count}/5 complete)"
    )
    return checklist
