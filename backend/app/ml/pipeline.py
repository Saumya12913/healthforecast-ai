import os
import json
from typing import Dict, Any, List, Tuple
from datetime import datetime, timezone
import pandas as pd
import numpy as np
import joblib

from app.core.config import settings

class PredictionEngine:
    _instance = None

    def __init__(self):
        self.preprocessor = None
        self.rf_model = None
        self.xgb_model = None
        self.metadata = {}
        self.model_dir = settings.MODEL_DIR
        self._load_models()

    def _load_models(self):
        """Loads serialized models or triggers training if artifacts are missing."""
        preprocessor_path = os.path.join(self.model_dir, "preprocessor.joblib")
        rf_path = os.path.join(self.model_dir, "random_forest_model.joblib")
        xgb_path = os.path.join(self.model_dir, "xgboost_model.joblib")
        metadata_path = os.path.join(self.model_dir, "model_metadata.json")

        if not (os.path.exists(preprocessor_path) and os.path.exists(rf_path) and os.path.exists(xgb_path)):
            print("Models not found on disk. Initiating training pipeline...")
            from app.ml.train import train_and_evaluate_models
            train_and_evaluate_models()

        self.preprocessor = joblib.load(preprocessor_path)
        self.rf_model = joblib.load(rf_path)
        self.xgb_model = joblib.load(xgb_path)

        if os.path.exists(metadata_path):
            with open(metadata_path, "r") as f:
                self.metadata = json.load(f)
        else:
            self.metadata = {"active_model": "Random Forest Classifier", "models": {}}

    def get_metadata(self) -> Dict[str, Any]:
        return self.metadata

    def set_active_model(self, model_name: str):
        if model_name in ["Random Forest Classifier", "XGBoost Classifier"]:
            self.metadata["active_model"] = model_name
            metadata_path = os.path.join(self.model_dir, "model_metadata.json")
            with open(metadata_path, "w") as f:
                json.dump(self.metadata, f, indent=2)

    def predict(self, input_data: Dict[str, Any], model_name: str = None) -> Dict[str, Any]:
        """
        Runs ML inference on a patient encounter and returns risk prediction with explanations.
        """
        chosen_model_name = model_name or self.metadata.get("active_model", "Random Forest Classifier")
        model = self.xgb_model if "xgb" in chosen_model_name.lower() else self.rf_model
        version = self.metadata.get("models", {}).get(chosen_model_name, {}).get("version", "v1.2.0")

        # Prepare DataFrame with expected columns
        row = {
            'time_in_hospital': int(input_data.get('time_in_hospital', 3)),
            'num_lab_procedures': int(input_data.get('num_lab_procedures', 35)),
            'num_procedures': int(input_data.get('num_procedures', 0)),
            'num_medications': int(input_data.get('num_medications', 12)),
            'number_outpatient': int(input_data.get('number_outpatient', 0)),
            'number_emergency': int(input_data.get('number_emergency', 0)),
            'number_inpatient': int(input_data.get('number_inpatient', 0)),
            'number_diagnoses': int(input_data.get('number_diagnoses', 5)),
            'age': str(input_data.get('age_group', '[60-70)')),
            'gender': str(input_data.get('gender', 'Female')),
            'primary_diag_group': str(input_data.get('primary_diagnosis', 'Diabetes')),
            'max_glu_serum': str(input_data.get('max_glu_serum', 'None')),
            'A1Cresult': str(input_data.get('A1Cresult', 'None')),
            'insulin': str(input_data.get('insulin', 'No')),
            'metformin': str(input_data.get('metformin', 'No')),
            'change': str(input_data.get('change', 'No')),
            'diabetesMed': str(input_data.get('diabetes_med', 'Yes'))
        }

        df_input = pd.DataFrame([row])
        X_trans = self.preprocessor.transform(df_input)

        # Predict probability of readmission (<30 days early readmission)
        prob = float(model.predict_proba(X_trans)[0, 1])
        prob = round(prob, 4)

        # Categorize risk tier based on configurable thresholds
        if prob < settings.LOW_RISK_THRESHOLD:
            risk_tier = "LOW"
        elif prob <= settings.HIGH_RISK_THRESHOLD:
            risk_tier = "MEDIUM"
        else:
            risk_tier = "HIGH"

        confidence = round(float(abs(prob - 0.5) * 2), 4)

        # Generate feature contributions
        from app.ml.explainability import compute_instance_contributions
        top_contributions, shap_dict = compute_instance_contributions(
            model=model,
            preprocessor=self.preprocessor,
            row_dict=row,
            transformed_row=X_trans[0],
            base_prob=prob
        )

        # Generate clinical recommendations based on evidence
        recommendations = self._generate_recommendations(row, risk_tier, prob)

        return {
            "model_name": chosen_model_name,
            "model_version": version,
            "readmission_probability": prob,
            "risk_tier": risk_tier,
            "confidence_score": confidence,
            "top_contributing_features": top_contributions,
            "shap_summary": shap_dict,
            "clinical_recommendations": recommendations,
            "disclaimer": "Decision-support information only. Not a medical diagnosis or authorization for clinical discharge.",
            "prediction_timestamp": datetime.now(timezone.utc).isoformat()
        }

    def _generate_recommendations(self, row: dict, risk_tier: str, prob: float) -> List[str]:
        recs = []
        if risk_tier == "HIGH":
            recs.append("Enroll patient in 30-Day Post-Discharge Transitional Care Management (TCM) program.")
            recs.append("Schedule physician follow-up appointment within 7 days of discharge.")
        elif risk_tier == "MEDIUM":
            recs.append("Schedule primary care follow-up appointment within 14 days of discharge.")

        if row.get('number_inpatient', 0) > 0:
            recs.append(f"Patient has {row.get('number_inpatient')} prior inpatient admission(s); conduct comprehensive medication reconciliation.")

        if row.get('insulin') in ['Up', 'Down'] or row.get('change') == 'Ch':
            recs.append("Recent diabetes pharmacotherapy adjustment detected; arrange outpatient diabetes educator consultation.")

        if row.get('A1Cresult') in ['>8', '>7']:
            recs.append("Elevated HbA1c observed; ensure home glucose monitoring prescription and target range review.")

        if row.get('num_medications', 0) >= 15:
            recs.append("Polypharmacy alert (>=15 active medications); pharmacy consult recommended for drug interaction review.")

        if row.get('time_in_hospital', 0) >= 5:
            recs.append("Extended length of stay; assess post-acute care needs and home health support eligibility.")

        if not recs:
            recs.append("Standard post-discharge instructions and routine follow-up as scheduled.")

        return recs


# Global singleton
prediction_engine = PredictionEngine()
