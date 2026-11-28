import json
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.user import User, UserRole
from app.models.patient import Patient, Admission
from app.models.audit import Prediction, MLModel
from app.schemas.prediction import (
    PredictionInput, PredictionOut, WhatIfSimulationRequest,
    WhatIfSimulationResponse, ModelMetric
)
from app.ml.pipeline import prediction_engine
from app.ml.explainability import simulate_what_if_scenario
from app.api.deps import get_current_user, record_audit, require_roles

router = APIRouter(prefix="/predictions", tags=["Risk Prediction & AI Intelligence"])

@router.post("/predict", response_model=PredictionOut)
def run_prediction(
    input_data: PredictionInput,
    request: Request,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Predict hospital readmission probability and patient risk classification.
    Runs active Scikit-Learn / XGBoost pipeline and produces SHAP explainability insights.
    """
    # Permission check: Researcher can run predictions for aggregated research, Doctor for clinical support
    pred_res = prediction_engine.predict(input_data.model_dump(), model_name=input_data.model_name)

    prediction_id = None
    if input_data.patient_id:
        patient = db.query(Patient).filter(Patient.id == input_data.patient_id).first()
        if patient:
            # Doctor scope check
            if current_user.role == UserRole.DOCTOR.value and patient.assigned_doctor_id != current_user.id:
                raise HTTPException(
                    status_code=403,
                    detail="Cannot generate prediction for unassigned patient record"
                )

            db_pred = Prediction(
                patient_id=patient.id,
                admission_id=input_data.admission_id,
                model_name=pred_res["model_name"],
                model_version=pred_res["model_version"],
                readmission_probability=pred_res["readmission_probability"],
                risk_tier=pred_res["risk_tier"],
                top_features=json.dumps(pred_res["top_contributing_features"]),
                shap_values=json.dumps(pred_res["shap_summary"]),
                what_if_inputs=json.dumps(input_data.model_dump()),
                prediction_timestamp=datetime.now(timezone.utc)
            )
            db.add(db_pred)
            db.commit()
            db.refresh(db_pred)
            prediction_id = db_pred.id

    pred_res["id"] = prediction_id
    pred_res["patient_id"] = input_data.patient_id
    record_audit(
        db, current_user, "RUN_PREDICTION", "ML_ENGINE", request,
        f"Generated {pred_res['risk_tier']} risk forecast ({pred_res['readmission_probability']:.2f}) using {pred_res['model_name']}"
    )
    return pred_res


@router.post("/what-if", response_model=WhatIfSimulationResponse)
def run_what_if_simulation(
    sim_request: WhatIfSimulationRequest,
    current_user: User = Depends(get_current_user)
):
    """
    What-If Risk Simulator: allows clinicians and administrators to test hypothetical
    clinical interventions (e.g. shortening stay, titrating insulin, modifying medication count)
    and observe real-time delta in model readmission risk.
    """
    res = simulate_what_if_scenario(
        engine=prediction_engine,
        baseline_input=sim_request.baseline.model_dump(),
        modified_input=sim_request.modified.model_dump()
    )
    return res


@router.get("/history", response_model=List[Dict[str, Any]])
def get_prediction_history(
    limit: int = 25,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve audit history of model predictions."""
    query = db.query(Prediction).order_by(Prediction.prediction_timestamp.desc())

    if current_user.role == UserRole.DOCTOR.value:
        query = query.join(Patient).filter(Patient.assigned_doctor_id == current_user.id)

    predictions = query.limit(limit).all()
    history = []
    for pr in predictions:
        patient_name = f"{pr.patient.first_name} {pr.patient.last_name}" if pr.patient else "Anonymous"
        if current_user.role == UserRole.RESEARCHER.value:
            patient_name = f"De-identified #{pr.patient_id:04d}" if pr.patient_id else "Anonymous"

        history.append({
            "id": pr.id,
            "patient_id": pr.patient_id,
            "patient_name": patient_name,
            "model_name": pr.model_name,
            "model_version": pr.model_version,
            "readmission_probability": pr.readmission_probability,
            "risk_tier": pr.risk_tier,
            "prediction_timestamp": pr.prediction_timestamp.isoformat() if pr.prediction_timestamp else "",
            "top_features": json.loads(pr.top_features) if pr.top_features else []
        })
    return history


@router.get("/models", response_model=List[ModelMetric])
def list_ml_models(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Model Registry: lists deployed models with accuracy, precision, recall, F1, and ROC-AUC."""
    models = db.query(MLModel).all()
    results = []
    for m in models:
        params = json.loads(m.parameters) if m.parameters else {}
        results.append(ModelMetric(
            id=m.id,
            name=m.name,
            version=m.version,
            algorithm=m.algorithm,
            accuracy=m.accuracy,
            precision=m.precision,
            recall=m.recall,
            f1_score=m.f1_score,
            roc_auc=m.roc_auc,
            is_active=m.is_active,
            training_timestamp=m.training_timestamp,
            parameters=params
        ))
    return results


@router.post("/models/{model_name}/activate")
def activate_ml_model(
    model_name: str,
    request: Request,
    current_user: User = Depends(require_roles(UserRole.SYSTEM_ADMIN.value)),
    db: Session = Depends(get_db)
):
    """System Administrator: Switch active production model between Random Forest and XGBoost."""
    models = db.query(MLModel).all()
    matched = False
    for m in models:
        if m.name.lower() == model_name.lower():
            m.is_active = True
            matched = True
            prediction_engine.set_active_model(m.name)
        else:
            m.is_active = False

    if not matched:
        raise HTTPException(status_code=404, detail="Model not found in registry")

    db.commit()
    record_audit(db, current_user, "ACTIVATE_ML_MODEL", "ML_MODEL", request, f"Activated {model_name} as primary engine")
    return {"message": f"Successfully activated {model_name} as primary prediction engine."}
