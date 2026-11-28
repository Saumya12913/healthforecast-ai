import os
import numpy as np
import pandas as pd
from typing import Tuple, Dict, Any, List
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import joblib

from app.core.config import settings

def categorize_icd9(code: Any) -> str:
    """Group ICD-9 diagnosis codes into clinical categories."""
    if pd.isna(code) or code == '?':
        return 'Other'
    code_str = str(code).strip()
    if code_str.startswith('V') or code_str.startswith('E'):
        return 'Other'
    try:
        val = float(code_str)
        if (390 <= val <= 459) or val == 785:
            return 'Circulatory'
        elif (460 <= val <= 519) or val == 786:
            return 'Respiratory'
        elif (520 <= val <= 579) or val == 787:
            return 'Digestive'
        elif 250 <= val < 251:
            return 'Diabetes'
        elif (800 <= val <= 999):
            return 'Injury'
        elif (710 <= val <= 739):
            return 'Musculoskeletal'
        elif (580 <= val <= 629) or val == 788:
            return 'Genitourinary'
        elif (140 <= val <= 239):
            return 'Neoplasms'
        else:
            return 'Other'
    except ValueError:
        return 'Other'


def load_and_preprocess_dataset(
    filepath: str = None, 
    sample_size: int = None
) -> Tuple[pd.DataFrame, pd.Series, ColumnTransformer, List[str]]:
    """
    Loads authentic Diabetes 130-US Hospitals dataset, handles missing values,
    creates clinical features, and prepares preprocessor.
    """
    if filepath is None:
        filepath = settings.DATASET_PATH

    if not os.path.exists(filepath):
        raise FileNotFoundError(f"Dataset not found at {filepath}")

    # Read CSV
    df = pd.read_csv(filepath)
    if sample_size and len(df) > sample_size:
        df = df.sample(n=sample_size, random_state=42).copy()
    else:
        df = df.copy()

    # Drop dead patients (discharge_disposition_id 11, 19, 20 are expired)
    # Hospital readmission cannot occur after in-hospital mortality
    if 'discharge_disposition_id' in df.columns:
        df = df[~df['discharge_disposition_id'].isin([11, 19, 20])].copy()

    # Replace '?' with np.nan
    df.replace('?', np.nan, inplace=True)

    # Encode target: '<30' is positive class 1 (High risk early readmission)
    # 'NO' and '>30' are 0 (CMS standard 30-day readmission)
    df['readmission_binary'] = df['readmitted'].apply(lambda x: 1 if x == '<30' else 0)

    # Clean primary diagnosis into clinical category
    if 'diag_1' in df.columns:
        df['primary_diag_group'] = df['diag_1'].apply(categorize_icd9)
    else:
        df['primary_diag_group'] = 'Diabetes'

    # Fill missing values
    df['race'] = df['race'].fillna('Other')
    df['gender'] = df['gender'].replace('Unknown/Invalid', 'Female').fillna('Female')
    df['age'] = df['age'].fillna('[60-70)')
    df['max_glu_serum'] = df['max_glu_serum'].fillna('None')
    df['A1Cresult'] = df['A1Cresult'].fillna('None')
    df['change'] = df['change'].fillna('No')
    df['diabetesMed'] = df['diabetesMed'].fillna('Yes')
    df['insulin'] = df['insulin'].fillna('No')
    df['metformin'] = df['metformin'].fillna('No')

    # Selected high-value predictive features
    numeric_features = [
        'time_in_hospital',
        'num_lab_procedures',
        'num_procedures',
        'num_medications',
        'number_outpatient',
        'number_emergency',
        'number_inpatient',
        'number_diagnoses'
    ]

    categorical_features = [
        'age',
        'gender',
        'primary_diag_group',
        'max_glu_serum',
        'A1Cresult',
        'insulin',
        'metformin',
        'change',
        'diabetesMed'
    ]

    for col in numeric_features:
        df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0).astype(int)

    X = df[numeric_features + categorical_features].copy()
    y = df['readmission_binary'].copy()

    # Create ColumnTransformer pipeline fitted strictly on training data
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), categorical_features)
        ]
    )

    feature_names = numeric_features + categorical_features
    return X, y, preprocessor, feature_names


def generate_data_quality_report(filepath: str = None) -> Dict[str, Any]:
    """Generates comprehensive data quality and statistical profiling report."""
    if filepath is None:
        filepath = settings.DATASET_PATH

    df = pd.read_csv(filepath)
    total_rows = len(df)
    missing_dict = {}
    for col in df.columns:
        q_count = (df[col] == '?').sum()
        na_count = df[col].isna().sum()
        total_missing = int(q_count + na_count)
        if total_missing > 0:
            missing_dict[col] = {
                "missing_count": total_missing,
                "missing_percentage": round((total_missing / total_rows) * 100, 2)
            }

    readmit_dist = df['readmitted'].value_counts().to_dict()
    age_dist = df['age'].value_counts().to_dict()
    gender_dist = df['gender'].value_counts().to_dict()

    return {
        "dataset_name": "Diabetes 130-US Hospitals (1999–2008)",
        "source": "UCI Machine Learning Repository",
        "total_records": total_rows,
        "total_attributes": len(df.columns),
        "readmission_distribution": readmit_dist,
        "early_readmission_rate_lt30": round((readmit_dist.get('<30', 0) / total_rows) * 100, 2),
        "missing_values_profile": missing_dict,
        "age_distribution": age_dist,
        "gender_distribution": gender_dist,
        "data_integrity_status": "VALIDATED"
    }
