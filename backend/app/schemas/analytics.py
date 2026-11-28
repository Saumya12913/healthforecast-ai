from typing import List, Dict, Any, Optional
from pydantic import BaseModel

class OverviewStats(BaseModel):
    total_patients: int
    active_admissions: int
    high_risk_patients: int
    medium_risk_patients: int
    low_risk_patients: int
    average_readmission_rate: float
    average_length_of_stay: float
    model_accuracy: float
    model_roc_auc: float
    active_model_name: str

class ReadmissionTrendItem(BaseModel):
    month: str
    total_admissions: int
    readmitted_count: int
    readmission_rate: float

class DepartmentMetric(BaseModel):
    department: str
    admissions: int
    readmissions: int
    readmission_rate: float
    avg_los: float

class TreatmentEffectivenessItem(BaseModel):
    treatment_name: str
    category: str
    patient_count: int
    effectiveness_score: float
    favorable_outcome_rate: float
    avg_recovery_days: float

class AgeGroupAnalysisItem(BaseModel):
    age_group: str
    total_patients: int
    high_risk_count: int
    readmission_rate: float

class DiagnosisAnalysisItem(BaseModel):
    diagnosis: str
    patient_count: int
    readmission_rate: float
    avg_stay_days: float
