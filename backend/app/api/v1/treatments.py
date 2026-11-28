from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from datetime import datetime, timezone

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.clinical import Treatment
from app.schemas.clinical import TreatmentCreate, TreatmentOut
from app.api.deps import get_current_user, record_audit

router = APIRouter(prefix="/treatments", tags=["Treatment Tracking & Outcomes"])

@router.get("", response_model=List[TreatmentOut])
def list_treatments(
    admission_id: Optional[int] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """List treatments and clinical outcomes."""
    query = db.query(Treatment)
    if admission_id:
        query = query.filter(Treatment.admission_id == admission_id)
    return query.order_by(Treatment.start_date.desc()).all()


@router.post("", response_model=TreatmentOut)
def add_treatment(
    item_in: TreatmentCreate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Add a treatment course."""
    if current_user.role in [UserRole.RESEARCHER.value, UserRole.HOSPITAL_ADMIN.value]:
        raise HTTPException(status_code=403, detail="Role restricted from creating clinical treatments")

    treatment = Treatment(
        admission_id=item_in.admission_id,
        treatment_name=item_in.treatment_name,
        category=item_in.category,
        effectiveness_score=item_in.effectiveness_score,
        outcome=item_in.outcome,
        clinical_notes=item_in.clinical_notes,
        start_date=datetime.now(timezone.utc)
    )
    db.add(treatment)
    db.commit()
    db.refresh(treatment)

    record_audit(db, current_user, "ADD_TREATMENT", f"ADMISSION:{item_in.admission_id}", request)
    return treatment
