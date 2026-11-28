from typing import List, Optional, Any
import random
from fastapi import APIRouter, Depends, HTTPException, status, Query, Request
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import or_

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.patient import Patient, Admission
from app.models.audit import Prediction
from app.schemas.patient import PatientCreate, PatientOut, PatientUpdate, PatientDetailOut
from app.api.deps import get_current_user, record_audit, anonymize_patient_dict

router = APIRouter(prefix="/patients", tags=["Patient Management"])

@router.get("", response_model=List[PatientOut])
def get_patients(
    skip: int = 0,
    limit: int = 50,
    search: Optional[str] = None,
    risk_tier: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    List patient records adhering to strict RBAC:
    - DOCTOR: returns only assigned patients.
    - RESEARCHER: returns fully anonymized/de-identified patient records.
    - HOSPITAL_ADMIN & SYSTEM_ADMIN: returns hospital-wide records.
    """
    query = db.query(Patient)

    # 1. Scope restriction: Doctor only sees assigned patients
    if current_user.role == UserRole.DOCTOR.value:
        query = query.filter(Patient.assigned_doctor_id == current_user.id)

    # 2. Search filter
    if search:
        search_fmt = f"%{search}%"
        # If researcher, search only by generic attributes, not PII
        if current_user.role == UserRole.RESEARCHER.value:
            query = query.filter(
                or_(
                    Patient.age_group.ilike(search_fmt),
                    Patient.primary_diagnosis_summary.ilike(search_fmt),
                    Patient.gender.ilike(search_fmt)
                )
            )
        else:
            query = query.filter(
                or_(
                    Patient.first_name.ilike(search_fmt),
                    Patient.last_name.ilike(search_fmt),
                    Patient.patient_nbr.ilike(search_fmt),
                    Patient.primary_diagnosis_summary.ilike(search_fmt)
                )
            )

    patients = query.offset(skip).limit(limit).all()
    results = []

    for p in patients:
        # Get latest prediction
        latest_pred = (
            db.query(Prediction)
            .filter(Prediction.patient_id == p.id)
            .order_by(Prediction.prediction_timestamp.desc())
            .first()
        )

        p_dict = {
            "id": p.id,
            "patient_nbr": p.patient_nbr,
            "first_name": p.first_name,
            "last_name": p.last_name,
            "gender": p.gender,
            "age_group": p.age_group,
            "contact_number": p.contact_number,
            "emergency_contact": p.emergency_contact,
            "assigned_doctor_id": p.assigned_doctor_id,
            "assigned_doctor_name": p.assigned_doctor.full_name if p.assigned_doctor else "Unassigned",
            "primary_diagnosis_summary": p.primary_diagnosis_summary,
            "is_anonymized_flag": False,
            "created_at": p.created_at,
            "latest_risk_score": latest_pred.readmission_probability if latest_pred else None,
            "latest_risk_tier": latest_pred.risk_tier if latest_pred else "NOT_ASSESSED"
        }

        # Filter by risk tier if requested
        if risk_tier and p_dict["latest_risk_tier"] != risk_tier.upper():
            continue

        # Anonymize if researcher
        if current_user.role == UserRole.RESEARCHER.value:
            p_dict = anonymize_patient_dict(p_dict)

        results.append(p_dict)

    return results


@router.get("/{patient_id}", response_model=PatientDetailOut)
def get_patient_detail(
    patient_id: int,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get in-depth patient dossier (admissions, medical history, follow-ups, predictions).
    Enforces scope: Doctor cannot access unassigned patients.
    Researchers receive de-identified records.
    """
    patient = (
        db.query(Patient)
        .options(
            joinedload(Patient.admissions),
            joinedload(Patient.medical_history),
            joinedload(Patient.follow_ups),
            joinedload(Patient.care_gaps),
            joinedload(Patient.predictions)
        )
        .filter(Patient.id == patient_id)
        .first()
    )

    if not patient:
        raise HTTPException(status_code=404, detail="Patient record not found")

    # Scope check for Doctor
    if current_user.role == UserRole.DOCTOR.value and patient.assigned_doctor_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access Denied: You may only view patient records assigned under your clinical care."
        )

    latest_pred = (
        db.query(Prediction)
        .filter(Prediction.patient_id == patient.id)
        .order_by(Prediction.prediction_timestamp.desc())
        .first()
    )

    p_dict = {
        "id": patient.id,
        "patient_nbr": patient.patient_nbr,
        "first_name": patient.first_name,
        "last_name": patient.last_name,
        "gender": patient.gender,
        "age_group": patient.age_group,
        "contact_number": patient.contact_number,
        "emergency_contact": patient.emergency_contact,
        "assigned_doctor_id": patient.assigned_doctor_id,
        "assigned_doctor_name": patient.assigned_doctor.full_name if patient.assigned_doctor else "Unassigned",
        "primary_diagnosis_summary": patient.primary_diagnosis_summary,
        "is_anonymized_flag": False,
        "created_at": patient.created_at,
        "latest_risk_score": latest_pred.readmission_probability if latest_pred else None,
        "latest_risk_tier": latest_pred.risk_tier if latest_pred else "NOT_ASSESSED",
        "admissions": [
            {
                "id": a.id,
                "patient_id": a.patient_id,
                "encounter_id": a.encounter_id,
                "admission_type_id": a.admission_type_id,
                "discharge_disposition_id": a.discharge_disposition_id,
                "admission_source_id": a.admission_source_id,
                "time_in_hospital": a.time_in_hospital,
                "primary_diagnosis": a.primary_diagnosis,
                "secondary_diagnosis": a.secondary_diagnosis,
                "additional_diagnosis": a.additional_diagnosis,
                "num_lab_procedures": a.num_lab_procedures,
                "num_procedures": a.num_procedures,
                "num_medications": a.num_medications,
                "number_outpatient": a.number_outpatient,
                "number_emergency": a.number_emergency,
                "number_inpatient": a.number_inpatient,
                "number_diagnoses": a.number_diagnoses,
                "max_glu_serum": a.max_glu_serum,
                "A1Cresult": a.A1Cresult,
                "insulin": a.insulin,
                "metformin": a.metformin,
                "diabetes_med": a.diabetes_med,
                "change": a.change,
                "status": a.status,
                "readmitted_status": a.readmitted_status,
                "admission_date": a.admission_date,
                "discharge_date": a.discharge_date
            }
            for a in patient.admissions
        ],
        "medical_history": [
            {
                "id": m.id,
                "condition_name": m.condition_name,
                "icd9_code": m.icd9_code,
                "diagnosed_date": m.diagnosed_date.isoformat() if m.diagnosed_date else "",
                "status": m.status,
                "notes": m.notes
            }
            for m in patient.medical_history
        ],
        "follow_ups": [
            {
                "id": f.id,
                "scheduled_date": f.scheduled_date.isoformat() if f.scheduled_date else "",
                "status": f.status,
                "notes": f.notes,
                "reminder_sent": f.reminder_sent,
                "completed_date": f.completed_date.isoformat() if f.completed_date else None
            }
            for f in patient.follow_ups
        ],
        "care_gaps": [
            {
                "id": g.id,
                "gap_type": g.gap_type,
                "description": g.description,
                "priority": g.priority,
                "detected_at": g.detected_at.isoformat() if g.detected_at else "",
                "status": g.status,
                "resolution_notes": g.resolution_notes
            }
            for g in patient.care_gaps
        ],
        "predictions": [
            {
                "id": pr.id,
                "model_name": pr.model_name,
                "model_version": pr.model_version,
                "readmission_probability": pr.readmission_probability,
                "risk_tier": pr.risk_tier,
                "prediction_timestamp": pr.prediction_timestamp.isoformat() if pr.prediction_timestamp else ""
            }
            for pr in patient.predictions
        ]
    }

    if current_user.role == UserRole.RESEARCHER.value:
        p_dict = anonymize_patient_dict(p_dict)

    record_audit(db, current_user, "VIEW_PATIENT_RECORD", f"PATIENT:{patient.id}", request)
    return p_dict


@router.post("", response_model=PatientOut)
def create_patient(
    patient_in: PatientCreate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Register new patient. Restricted to DOCTOR and SYSTEM_ADMIN.
    Hospital Administrator and Researcher cannot create/modify clinical patient records.
    """
    if current_user.role in [UserRole.RESEARCHER.value, UserRole.HOSPITAL_ADMIN.value]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Role '{current_user.role}' is restricted from creating clinical patient records."
        )

    # Check unique patient_nbr
    existing = db.query(Patient).filter(Patient.patient_nbr == patient_in.patient_nbr).first()
    if existing:
        raise HTTPException(status_code=400, detail="A patient with this identifier already exists")

    assigned_doc = patient_in.assigned_doctor_id or current_user.id
    new_patient = Patient(
        patient_nbr=patient_in.patient_nbr,
        first_name=patient_in.first_name,
        last_name=patient_in.last_name,
        gender=patient_in.gender,
        age_group=patient_in.age_group,
        contact_number=patient_in.contact_number,
        emergency_contact=patient_in.emergency_contact,
        assigned_doctor_id=assigned_doc,
        primary_diagnosis_summary=patient_in.primary_diagnosis_summary
    )
    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    record_audit(db, current_user, "CREATE_PATIENT", f"PATIENT:{new_patient.id}", request)
    return new_patient


@router.put("/{patient_id}", response_model=PatientOut)
def update_patient(
    patient_id: int,
    patient_in: PatientUpdate,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update patient information. Restricted from Researcher and Hospital Administrator."""
    if current_user.role in [UserRole.RESEARCHER.value, UserRole.HOSPITAL_ADMIN.value]:
        raise HTTPException(status_code=403, detail="Not authorized to edit patient medical data")

    patient = db.query(Patient).filter(Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    if current_user.role == UserRole.DOCTOR.value and patient.assigned_doctor_id != current_user.id:
        raise HTTPException(status_code=403, detail="Cannot edit patient outside your assignment")

    for field, val in patient_in.model_dump(exclude_unset=True).items():
        setattr(patient, field, val)

    db.commit()
    db.refresh(patient)
    record_audit(db, current_user, "UPDATE_PATIENT", f"PATIENT:{patient.id}", request)
    return patient


@router.delete("/{patient_id}")
def delete_patient(
    patient_id: int,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete patient record. Restricted to System Administrator."""
    if current_user.role != UserRole.SYSTEM_ADMIN.value:
        raise HTTPException(status_code=403, detail="Only System Administrators can delete records")

    patient = db.query(Patient).filter(Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    db.delete(patient)
    db.commit()
    record_audit(db, current_user, "DELETE_PATIENT", f"PATIENT:{patient_id}", request)
    return {"message": "Patient record deleted successfully"}
