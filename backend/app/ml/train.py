import os
import json
import numpy as np
import pandas as pd
from datetime import datetime, timezone
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, classification_report
)
import joblib
import shap

from app.core.config import settings
from app.ml.dataset import load_and_preprocess_dataset

def train_and_evaluate_models(sample_size: int = 35000):
    """
    Trains both Random Forest and XGBoost models on the authentic UCI Diabetes dataset.
    Performs train/test splitting, evaluations, SHAP explainability, and saves models.
    """
    model_dir = settings.MODEL_DIR
    os.makedirs(model_dir, exist_ok=True)

    print("Step 1: Loading and preprocessing dataset...")
    X, y, preprocessor, feature_cols = load_and_preprocess_dataset(sample_size=sample_size)
    print(f"Loaded {len(X)} records. Class balance: {y.value_counts().to_dict()}")

    # Stratified Train/Test split to avoid data leakage
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )

    print("Step 2: Fitting preprocessor on training data only...")
    X_train_trans = preprocessor.fit_transform(X_train)
    X_test_trans = preprocessor.transform(X_test)

    # Save preprocessor
    preprocessor_path = os.path.join(model_dir, "preprocessor.joblib")
    joblib.dump(preprocessor, preprocessor_path)

    # Calculate class weighting for imbalanced positive class
    pos_count = (y_train == 1).sum()
    neg_count = (y_train == 0).sum()
    scale_pos_weight = float(neg_count / max(pos_count, 1))

    # --- MODEL 1: Random Forest ---
    print("Step 3: Training Random Forest Classifier...")
    rf_model = RandomForestClassifier(
        n_estimators=120,
        max_depth=10,
        min_samples_split=8,
        class_weight='balanced',
        random_state=42,
        n_jobs=-1
    )
    rf_model.fit(X_train_trans, y_train)

    rf_preds = rf_model.predict(X_test_trans)
    rf_probs = rf_model.predict_proba(X_test_trans)[:, 1]

    rf_acc = float(accuracy_score(y_test, rf_preds))
    rf_prec = float(precision_score(y_test, rf_preds, zero_division=0))
    rf_rec = float(recall_score(y_test, rf_preds, zero_division=0))
    rf_f1 = float(f1_score(y_test, rf_preds, zero_division=0))
    rf_roc = float(roc_auc_score(y_test, rf_probs))
    rf_cm = confusion_matrix(y_test, rf_preds).tolist()

    rf_path = os.path.join(model_dir, "random_forest_model.joblib")
    joblib.dump(rf_model, rf_path)

    # --- MODEL 2: XGBoost ---
    print("Step 4: Training XGBoost Classifier...")
    xgb_model = XGBClassifier(
        n_estimators=120,
        max_depth=5,
        learning_rate=0.08,
        scale_pos_weight=scale_pos_weight,
        random_state=42,
        eval_metric='logloss',
        n_jobs=-1
    )
    xgb_model.fit(X_train_trans, y_train)

    xgb_preds = xgb_model.predict(X_test_trans)
    xgb_probs = xgb_model.predict_proba(X_test_trans)[:, 1]

    xgb_acc = float(accuracy_score(y_test, xgb_preds))
    xgb_prec = float(precision_score(y_test, xgb_preds, zero_division=0))
    xgb_rec = float(recall_score(y_test, xgb_preds, zero_division=0))
    xgb_f1 = float(f1_score(y_test, xgb_preds, zero_division=0))
    xgb_roc = float(roc_auc_score(y_test, xgb_probs))
    xgb_cm = confusion_matrix(y_test, xgb_preds).tolist()

    xgb_path = os.path.join(model_dir, "xgboost_model.joblib")
    joblib.dump(xgb_model, xgb_path)

    # --- Step 5: SHAP Global Feature Importance ---
    print("Step 5: Computing SHAP feature importance...")
    try:
        # Sample background for SHAP speed
        sample_bg = X_train_trans[:200]
        explainer = shap.TreeExplainer(xgb_model)
        shap_values = explainer.shap_values(sample_bg)
        
        # Get onehot feature names
        cat_encoder = preprocessor.named_transformers_['cat']
        encoded_cat_names = list(cat_encoder.get_feature_names_out(
            ['age', 'gender', 'primary_diag_group', 'max_glu_serum', 'A1Cresult', 'insulin', 'metformin', 'change', 'diabetesMed']
        ))
        all_trans_names = [
            'time_in_hospital', 'num_lab_procedures', 'num_procedures', 'num_medications',
            'number_outpatient', 'number_emergency', 'number_inpatient', 'number_diagnoses'
        ] + encoded_cat_names

        mean_abs_shap = np.mean(np.abs(shap_values), axis=0)
        shap_feature_importance = [
            {"feature": all_trans_names[i], "importance": float(round(mean_abs_shap[i], 4))}
            for i in np.argsort(mean_abs_shap)[::-1][:15]
        ]
    except Exception as e:
        print(f"SHAP explainer fallback: {e}")
        # Fallback to model feature importances
        importances = rf_model.feature_importances_
        shap_feature_importance = [
            {"feature": f"feature_{i}", "importance": float(round(importances[i], 4))}
            for i in np.argsort(importances)[::-1][:15]
        ]

    metadata = {
        "training_date": datetime.now(timezone.utc).isoformat(),
        "dataset": "Diabetes 130-US Hospitals (1999–2008)",
        "train_samples": len(X_train),
        "test_samples": len(X_test),
        "active_model": "Random Forest Classifier",
        "models": {
            "Random Forest Classifier": {
                "name": "Random Forest Classifier",
                "version": "v1.2.0-rf",
                "algorithm": "Random Forest (Ensemble)",
                "accuracy": round(rf_acc, 4),
                "precision": round(rf_prec, 4),
                "recall": round(rf_rec, 4),
                "f1_score": round(rf_f1, 4),
                "roc_auc": round(rf_roc, 4),
                "confusion_matrix": rf_cm,
                "artifact": "random_forest_model.joblib",
                "hyperparameters": {
                    "n_estimators": 120,
                    "max_depth": 10,
                    "class_weight": "balanced"
                }
            },
            "XGBoost Classifier": {
                "name": "XGBoost Classifier",
                "version": "v1.2.0-xgb",
                "algorithm": "Extreme Gradient Boosting",
                "accuracy": round(xgb_acc, 4),
                "precision": round(xgb_prec, 4),
                "recall": round(xgb_rec, 4),
                "f1_score": round(xgb_f1, 4),
                "roc_auc": round(xgb_roc, 4),
                "confusion_matrix": xgb_cm,
                "artifact": "xgboost_model.joblib",
                "hyperparameters": {
                    "n_estimators": 120,
                    "max_depth": 5,
                    "learning_rate": 0.08,
                    "scale_pos_weight": round(scale_pos_weight, 2)
                }
            }
        },
        "shap_feature_importance": shap_feature_importance
    }

    metadata_path = os.path.join(model_dir, "model_metadata.json")
    with open(metadata_path, "w") as f:
        json.dump(metadata, f, indent=2)

    print("Training and evaluation completed successfully!")
    print(f"Random Forest - ROC-AUC: {rf_roc:.4f}, Recall: {rf_rec:.4f}, F1: {rf_f1:.4f}")
    print(f"XGBoost       - ROC-AUC: {xgb_roc:.4f}, Recall: {xgb_rec:.4f}, F1: {xgb_f1:.4f}")
    return metadata

if __name__ == "__main__":
    train_and_evaluate_models()
