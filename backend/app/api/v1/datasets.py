import os
import io
import pandas as pd
from typing import Dict, Any
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Request
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.user import User, UserRole
from app.ml.dataset import generate_data_quality_report
from app.core.config import settings
from app.api.deps import get_current_user, require_roles, record_audit

router = APIRouter(prefix="/datasets", tags=["Dataset Management & Ingestion"])

@router.get("/summary", response_model=Dict[str, Any])
def get_dataset_summary(
    current_user: User = Depends(get_current_user)
):
    """Returns dataset summary metrics for the Diabetes 130-US Hospitals dataset."""
    if not os.path.exists(settings.DATASET_PATH):
        raise HTTPException(status_code=404, detail="Dataset not located on server")

    report = generate_data_quality_report(settings.DATASET_PATH)
    return report


@router.get("/data-quality", response_model=Dict[str, Any])
def get_data_quality(
    current_user: User = Depends(get_current_user)
):
    """Returns missing value analysis, feature distributions, and data integrity audit."""
    if not os.path.exists(settings.DATASET_PATH):
        raise HTTPException(status_code=404, detail="Dataset file not found")

    return generate_data_quality_report(settings.DATASET_PATH)


@router.post("/upload-csv")
async def upload_dataset_csv(
    file: UploadFile = File(...),
    request: Request = None,
    current_user: User = Depends(require_roles(UserRole.SYSTEM_ADMIN.value, UserRole.RESEARCHER.value)),
    db: Session = Depends(get_db)
):
    """
    Ingest, validate, and profile user-uploaded CSV dataset.
    Detects missing values, duplicate records, schema compatibility, and returns data quality report.
    """
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are accepted.")

    contents = await file.read()
    try:
        df = pd.read_csv(io.BytesIO(contents))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to parse CSV file: {str(e)}")

    total_rows = len(df)
    total_cols = len(df.columns)
    duplicate_count = int(df.duplicated().sum())

    # Check key healthcare attributes
    required_cols = ['time_in_hospital', 'num_medications', 'readmitted']
    missing_req = [c for c in required_cols if c not in df.columns]

    missing_dict = {}
    for col in df.columns:
        m_count = int((df[col] == '?').sum() + df[col].isna().sum())
        if m_count > 0:
            missing_dict[col] = {
                "missing_count": m_count,
                "percentage": round((m_count / max(total_rows, 1)) * 100, 2)
            }

    record_audit(
        db, current_user, "UPLOAD_DATASET", "DATASET", request,
        f"Uploaded {file.filename} ({total_rows} rows, {total_cols} columns)"
    )

    return {
        "status": "VALIDATED" if not missing_req else "INCOMPLETE_SCHEMA",
        "filename": file.filename,
        "total_rows": total_rows,
        "total_columns": total_cols,
        "duplicates_detected": duplicate_count,
        "missing_required_columns": missing_req,
        "missing_values_summary": missing_dict,
        "preview_columns": list(df.columns[:15]),
        "message": f"Successfully parsed {total_rows} records. {duplicate_count} duplicate rows detected."
    }
