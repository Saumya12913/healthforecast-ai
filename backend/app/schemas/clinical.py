from typing import Optional, List
from pydantic import BaseModel
from datetime import datetime

class MedicalHistoryCreate(BaseModel):
    patient_id: int
    condition_name: str
    icd9_code: Optional[str] = None
    diagnosed_date: Optional[datetime] = None
    status: str = "Active"
    notes: Optional[str] = None

class MedicalHistoryOut(BaseModel):
    id: int
    patient_id: int
    condition_name: str
    icd9_code: Optional[str] = None
    diagnosed_date: datetime
    status: str
    notes: Optional[str] = None

    class Config:
        from_attributes = True

class TreatmentCreate(BaseModel):
    admission_id: int
    treatment_name: str
    category: str = "Pharmacotherapy"
    effectiveness_score: float = 85.0
    outcome: str = "Improving"
    clinical_notes: Optional[str] = None

class TreatmentOut(BaseModel):
    id: int
    admission_id: int
    treatment_name: str
    category: str
    start_date: datetime
    end_date: Optional[datetime] = None
    effectiveness_score: float
    outcome: str
    clinical_notes: Optional[str] = None

    class Config:
        from_attributes = True

class FollowUpCreate(BaseModel):
    patient_id: int
    doctor_id: Optional[int] = None
    scheduled_date: datetime
    notes: Optional[str] = None

class FollowUpUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None
    completed_date: Optional[datetime] = None

class FollowUpOut(BaseModel):
    id: int
    patient_id: int
    doctor_id: Optional[int] = None
    scheduled_date: datetime
    status: str
    notes: Optional[str] = None
    reminder_sent: bool
    completed_date: Optional[datetime] = None

    class Config:
        from_attributes = True

class DischargeChecklistCreate(BaseModel):
    admission_id: int
    patient_id: int
    documentation_done: bool = False
    med_reconciliation_done: bool = False
    follow_up_booked: bool = False
    patient_education_done: bool = False
    pending_tests_cleared: bool = False
    readiness_status: str = "NOT_READY"
    clinical_notes: Optional[str] = None

class DischargeChecklistUpdate(BaseModel):
    documentation_done: Optional[bool] = None
    med_reconciliation_done: Optional[bool] = None
    follow_up_booked: Optional[bool] = None
    patient_education_done: Optional[bool] = None
    pending_tests_cleared: Optional[bool] = None
    readiness_status: Optional[str] = None
    clinical_notes: Optional[str] = None

class DischargeChecklistOut(BaseModel):
    id: int
    admission_id: int
    patient_id: int
    documentation_done: bool
    med_reconciliation_done: bool
    follow_up_booked: bool
    patient_education_done: bool
    pending_tests_cleared: bool
    readiness_status: str
    clinical_notes: Optional[str] = None
    updated_at: datetime

    class Config:
        from_attributes = True

class CareGapCreate(BaseModel):
    patient_id: int
    gap_type: str
    description: str
    priority: str = "Medium"

class CareGapResolve(BaseModel):
    status: str = "Resolved"
    resolution_notes: Optional[str] = None

class CareGapOut(BaseModel):
    id: int
    patient_id: int
    gap_type: str
    description: str
    priority: str
    detected_at: datetime
    status: str
    resolution_notes: Optional[str] = None

    class Config:
        from_attributes = True
