from typing import Optional, List, Any
from pydantic import BaseModel
from datetime import datetime

class AdmissionBase(BaseModel):
    encounter_id: Optional[str] = None
    admission_type_id: int = 1
    discharge_disposition_id: int = 1
    admission_source_id: int = 7
    time_in_hospital: int = 3
    primary_diagnosis: str
    secondary_diagnosis: Optional[str] = None
    additional_diagnosis: Optional[str] = None
    num_lab_procedures: int = 35
    num_procedures: int = 0
    num_medications: int = 12
    number_outpatient: int = 0
    number_emergency: int = 0
    number_inpatient: int = 0
    number_diagnoses: int = 5
    max_glu_serum: str = "None"
    A1Cresult: str = "None"
    insulin: str = "No"
    metformin: str = "No"
    diabetes_med: str = "Yes"
    change: str = "No"
    status: str = "Active"
    readmitted_status: Optional[str] = None

class AdmissionCreate(AdmissionBase):
    patient_id: int

class AdmissionOut(AdmissionBase):
    id: int
    patient_id: int
    admission_date: datetime
    discharge_date: Optional[datetime] = None

    class Config:
        from_attributes = True

class PatientBase(BaseModel):
    patient_nbr: str
    first_name: str
    last_name: str
    gender: str
    age_group: str
    contact_number: Optional[str] = None
    emergency_contact: Optional[str] = None
    assigned_doctor_id: Optional[int] = None
    primary_diagnosis_summary: Optional[str] = None
    is_anonymized_flag: bool = False

class PatientCreate(PatientBase):
    pass

class PatientUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    gender: Optional[str] = None
    age_group: Optional[str] = None
    contact_number: Optional[str] = None
    emergency_contact: Optional[str] = None
    assigned_doctor_id: Optional[int] = None
    primary_diagnosis_summary: Optional[str] = None

class PatientOut(PatientBase):
    id: int
    created_at: datetime
    assigned_doctor_name: Optional[str] = None
    latest_risk_score: Optional[float] = None
    latest_risk_tier: Optional[str] = None

    class Config:
        from_attributes = True

class PatientDetailOut(PatientOut):
    admissions: List[AdmissionOut] = []
    medical_history: List[Any] = []
    follow_ups: List[Any] = []
    care_gaps: List[Any] = []
    predictions: List[Any] = []
