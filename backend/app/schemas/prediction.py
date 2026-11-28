from typing import Optional, List, Dict, Any
from pydantic import BaseModel
from datetime import datetime

class PredictionInput(BaseModel):
    patient_id: Optional[int] = None
    admission_id: Optional[int] = None
    age_group: str = "[60-70)"
    gender: str = "Female"
    time_in_hospital: int = 4
    num_lab_procedures: int = 40
    num_procedures: int = 1
    num_medications: int = 15
    number_outpatient: int = 0
    number_emergency: int = 0
    number_inpatient: int = 0
    number_diagnoses: int = 7
    primary_diagnosis: str = "Diabetes"
    max_glu_serum: str = "None"
    A1Cresult: str = "None"
    insulin: str = "Up"
    metformin: str = "No"
    change: str = "Ch"
    diabetes_med: str = "Yes"
    model_name: Optional[str] = "Random Forest Classifier"

class FeatureContribution(BaseModel):
    feature: str
    value: Any
    contribution: float
    impact: str # "INCREASES_RISK" or "DECREASES_RISK"

class PredictionOut(BaseModel):
    id: Optional[int] = None
    patient_id: Optional[int] = None
    model_name: str
    model_version: str
    readmission_probability: float
    risk_tier: str  # "LOW", "MEDIUM", "HIGH"
    confidence_score: float
    top_contributing_features: List[FeatureContribution]
    shap_summary: Dict[str, float]
    clinical_recommendations: List[str]
    disclaimer: str = "Decision-support information only. Not a medical diagnosis or authorization for clinical discharge."
    prediction_timestamp: datetime

class WhatIfSimulationRequest(BaseModel):
    baseline: PredictionInput
    modified: PredictionInput

class WhatIfSimulationResponse(BaseModel):
    baseline_prediction: PredictionOut
    simulated_prediction: PredictionOut
    risk_delta: float
    key_drivers: List[str]

class ModelMetric(BaseModel):
    id: int
    name: str
    version: str
    algorithm: str
    accuracy: float
    precision: float
    recall: float
    f1_score: float
    roc_auc: float
    is_active: bool
    training_timestamp: datetime
    parameters: Optional[Dict[str, Any]] = None
