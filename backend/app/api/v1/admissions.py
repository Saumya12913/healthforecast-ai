from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from datetime import datetime, timezone
import random

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.patient import Admission, Patient
from app.schemas.patient import AdmissionCreate, AdmissionOut
from app.api.deps import get_current_user, record_audit

router = APIRouter(prefix="/admissions", tags=["Admission Management"])

@router.get("", response_model=List[AdmissionOut])
def list_admissions(
    patient_id: Optional[int] = None,
    status: Optional[str] = None,
    skip: int = 0,
    limit: int = 50,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve hospital admissions and encounters."""
    query = db.query(Admission)
    if patient_id:
        query = query.filter(Admission.patient_id == patient_id)
    if status:
        query = query.filter(Admission.status == status)

    return query.offset(skip).limit(limit).all()


@router.post("", response_model=AdmissionOut)
def record_admission(
    adm_in: AdmissionCreate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Record a new patient admission."""
    if current_user.role in [UserRole.RESEARCHER.value, UserRole.HOSPITAL_ADMIN.value]:
        raise HTTPException(status_code=403, detail="Role restricted from creating admissions")

    patient = db.query(Patient).filter(Patient.id == adm_in.patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    enc_id = adm_in.encounter_id or f"ENC-{random.randint(1000000, 9999999)}"
    admission = Admission(
        patient_id=adm_in.patient_id,
        encounter_id=enc_id,
        admission_type_id=adm_in.admission_type_id,
        discharge_disposition_id=adm_in.discharge_disposition_id,
        admission_source_id=adm_in.admission_source_id,
        time_in_hospital=adm_in.time_in_hospital,
        primary_diagnosis=adm_in.primary_diagnosis,
        secondary_diagnosis=adm_in.secondary_diagnosis,
        additional_diagnosis=adm_in.additional_diagnosis,
        num_lab_procedures=adm_in.num_lab_procedures,
        num_procedures=adm_in.num_procedures,
        num_medications=adm_in.num_medications,
        number_outpatient=adm_in.number_outpatient,
        number_emergency=adm_in.number_emergency,
        number_inpatient=adm_in.number_inpatient,
        number_diagnoses=adm_in.number_diagnoses,
        max_glu_serum=adm_in.max_glu_serum,
        A1Cresult=adm_in.A1Cresult,
        insulin=adm_in.insulin,
        metformin=adm_in.metformin,
        diabetes_med=adm_in.diabetes_med,
        change=adm_in.change,
        status="Active",
        admission_date=datetime.now(timezone.utc)
    )
    db.add(admission)
    db.commit()
    db.refresh(admission)

    record_audit(db, current_user, "CREATE_ADMISSION", f"ADMISSION:{admission.id}", request)
    return admission
