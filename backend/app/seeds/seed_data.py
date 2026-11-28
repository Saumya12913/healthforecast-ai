import os
import json
import random
from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session

from app.core.database import SessionLocal, engine, Base
from app.core.security import get_password_hash
from app.models.user import User, UserRole
from app.models.patient import Patient, Admission
from app.models.clinical import (
    MedicalHistory, Diagnosis, Medication, Treatment,
    FollowUp, DischargeChecklist, CareGap
)
from app.models.audit import AuditLog, MLModel, Prediction, Notification
from app.ml.pipeline import prediction_engine
from app.core.config import settings

def seed_database():
    """Initializes tables and seeds full realistic data for all 4 roles and workflows."""
    print("Initializing database schema...")
    Base.metadata.create_all(bind=engine)

    db: Session = SessionLocal()

    # Check if already seeded
    existing_users = db.query(User).count()
    if existing_users > 0:
        print("Database already contains data. Skipping re-seed.")
        db.close()
        return

    print("Seeding Users for all 4 RBAC roles...")
    users = [
        User(
            email="doctor@healthforecast.ai",
            hashed_password=get_password_hash("Doctor@123"),
            full_name="Dr. Sarah Chen, MD",
            role=UserRole.DOCTOR.value,
            department="Cardiology & Endocrinology",
            license_number="MD-NY-84920",
            is_active=True
        ),
        User(
            email="admin@hospital.org",
            hashed_password=get_password_hash("Admin@123"),
            full_name="Marcus Vance, MHA",
            role=UserRole.HOSPITAL_ADMIN.value,
            department="Executive Administration",
            license_number=None,
            is_active=True
        ),
        User(
            email="researcher@healthforecast.ai",
            hashed_password=get_password_hash("Research@123"),
            full_name="Dr. Elena Rostova, PhD",
            role=UserRole.RESEARCHER.value,
            department="Epidemiology & Biostatistics",
            license_number="RES-BIO-1092",
            is_active=True
        ),
        User(
            email="sysadmin@healthforecast.ai",
            hashed_password=get_password_hash("Sysadmin@123"),
            full_name="Alex Rivera",
            role=UserRole.SYSTEM_ADMIN.value,
            department="Healthcare IT & Security",
            license_number=None,
            is_active=True
        )
    ]
    for u in users:
        db.add(u)
    db.commit()

    doctor_user = db.query(User).filter(User.role == UserRole.DOCTOR.value).first()

    # Register ML Models from trained metadata
    print("Seeding ML Model Registry records...")
    metadata_path = os.path.join(settings.MODEL_DIR, "model_metadata.json")
    if os.path.exists(metadata_path):
        with open(metadata_path, "r") as f:
            meta = json.load(f)
        for m_name, m_info in meta.get("models", {}).items():
            ml_model = MLModel(
                name=m_name,
                version=m_info.get("version", "v1.2.0"),
                algorithm=m_info.get("algorithm", m_name),
                accuracy=m_info.get("accuracy", 0.65),
                precision=m_info.get("precision", 0.25),
                recall=m_info.get("recall", 0.45),
                f1_score=m_info.get("f1_score", 0.30),
                roc_auc=m_info.get("roc_auc", 0.63),
                is_active=(m_name == meta.get("active_model")),
                artifact_path=m_info.get("artifact", ""),
                parameters=json.dumps(m_info.get("hyperparameters", {}))
            )
            db.add(ml_model)
        db.commit()

    print("Seeding Patients, Admissions, Clinical Histories, and ML Predictions...")
    sample_patients_data = [
        {
            "nbr": "8222157", "first": "Eleanor", "last": "Pemberton", "gender": "Female", "age": "[70-80)",
            "primary_diag": "Diabetes", "time_in_hospital": 6, "num_meds": 21, "num_labs": 58, "num_proc": 1,
            "emergency": 2, "inpatient": 2, "a1c": ">8", "glu": "None", "insulin": "Up", "change": "Ch", "num_diag": 9
        },
        {
            "nbr": "55629189", "first": "Arthur", "last": "Kingsley", "gender": "Male", "age": "[60-70)",
            "primary_diag": "Circulatory", "time_in_hospital": 4, "num_meds": 16, "num_labs": 44, "num_proc": 2,
            "emergency": 0, "inpatient": 1, "a1c": ">7", "glu": "None", "insulin": "Steady", "change": "No", "num_diag": 8
        },
        {
            "nbr": "43928104", "first": "Sophia", "last": "Rodriguez", "gender": "Female", "age": "[50-60)",
            "primary_diag": "Respiratory", "time_in_hospital": 3, "num_meds": 12, "num_labs": 35, "num_proc": 0,
            "emergency": 0, "inpatient": 0, "a1c": "Norm", "glu": "None", "insulin": "No", "change": "No", "num_diag": 5
        },
        {
            "nbr": "91823041", "first": "David", "last": "Sterling", "gender": "Male", "age": "[80-90)",
            "primary_diag": "Circulatory", "time_in_hospital": 7, "num_meds": 24, "num_labs": 62, "num_proc": 1,
            "emergency": 1, "inpatient": 3, "a1c": "None", "glu": ">300", "insulin": "Up", "change": "Ch", "num_diag": 9
        },
        {
            "nbr": "33948201", "first": "Grace", "last": "Montgomery", "gender": "Female", "age": "[40-50)",
            "primary_diag": "Diabetes", "time_in_hospital": 2, "num_meds": 8, "num_labs": 28, "num_proc": 0,
            "emergency": 0, "inpatient": 0, "a1c": "Norm", "glu": "Norm", "insulin": "Steady", "change": "No", "num_diag": 4
        },
        {
            "nbr": "77261904", "first": "James", "last": "Thornton", "gender": "Male", "age": "[60-70)",
            "primary_diag": "Digestive", "time_in_hospital": 5, "num_meds": 18, "num_labs": 49, "num_proc": 1,
            "emergency": 1, "inpatient": 1, "a1c": ">8", "glu": "None", "insulin": "Up", "change": "Ch", "num_diag": 7
        },
        {
            "nbr": "66482910", "first": "Clara", "last": "Barton", "gender": "Female", "age": "[70-80)",
            "primary_diag": "Genitourinary", "time_in_hospital": 4, "num_meds": 14, "num_labs": 38, "num_proc": 0,
            "emergency": 0, "inpatient": 0, "a1c": "None", "glu": "None", "insulin": "No", "change": "No", "num_diag": 6
        },
        {
            "nbr": "19482039", "first": "Robert", "last": "Fitzgerald", "gender": "Male", "age": "[50-60)",
            "primary_diag": "Circulatory", "time_in_hospital": 3, "num_meds": 11, "num_labs": 32, "num_proc": 1,
            "emergency": 0, "inpatient": 0, "a1c": "None", "glu": "None", "insulin": "Steady", "change": "No", "num_diag": 5
        },
        {
            "nbr": "55910283", "first": "Miriam", "last": "Al-Mansoor", "gender": "Female", "age": "[60-70)",
            "primary_diag": "Diabetes", "time_in_hospital": 8, "num_meds": 26, "num_labs": 68, "num_proc": 2,
            "emergency": 3, "inpatient": 2, "a1c": ">8", "glu": ">200", "insulin": "Up", "change": "Ch", "num_diag": 9
        },
        {
            "nbr": "88472910", "first": "Thomas", "last": "O'Connor", "gender": "Male", "age": "[70-80)",
            "primary_diag": "Respiratory", "time_in_hospital": 5, "num_meds": 15, "num_labs": 42, "num_proc": 0,
            "emergency": 1, "inpatient": 1, "a1c": "Norm", "glu": "None", "insulin": "No", "change": "No", "num_diag": 7
        }
    ]

    for idx, pdata in enumerate(sample_patients_data):
        patient = Patient(
            patient_nbr=pdata["nbr"],
            first_name=pdata["first"],
            last_name=pdata["last"],
            gender=pdata["gender"],
            age_group=pdata["age"],
            contact_number=f"+1 (555) 234-{1000 + idx}",
            emergency_contact=f"Family Member ({pdata['last']})",
            assigned_doctor_id=doctor_user.id,
            primary_diagnosis_summary=f"Type 2 Diabetes Mellitus with {pdata['primary_diag']} manifestations",
            is_anonymized_flag=False,
            created_at=datetime.now(timezone.utc) - timedelta(days=random.randint(15, 60))
        )
        db.add(patient)
        db.flush()

        # Add Medical History
        history_conditions = [
            ("Type 2 Diabetes Mellitus", "250.00"),
            ("Essential Hypertension", "401.9"),
            ("Hyperlipidemia", "272.4"),
            (f"Chronic {pdata['primary_diag']} Condition", "585.3")
        ]
        for cond, icd in history_conditions[:random.randint(2, 4)]:
            hist = MedicalHistory(
                patient_id=patient.id,
                condition_name=cond,
                icd9_code=icd,
                diagnosed_date=datetime.now(timezone.utc) - timedelta(days=random.randint(200, 1000)),
                status="Active",
                notes=f"Monitored under outpatient care plan."
            )
            db.add(hist)

        # Add Admission
        adm_date = datetime.now(timezone.utc) - timedelta(days=pdata["time_in_hospital"] + random.randint(1, 10))
        is_discharged = idx > 1
        disch_date = adm_date + timedelta(days=pdata["time_in_hospital"]) if is_discharged else None

        admission = Admission(
            patient_id=patient.id,
            encounter_id=f"ENC-{random.randint(1000000, 9999999)}",
            admission_type_id=1 if pdata["emergency"] > 0 else 2,
            discharge_disposition_id=1,
            admission_source_id=7,
            time_in_hospital=pdata["time_in_hospital"],
            primary_diagnosis=pdata["primary_diag"],
            secondary_diagnosis="Endocrine Disorders",
            additional_diagnosis="Cardiovascular Risk",
            num_lab_procedures=pdata["num_labs"],
            num_procedures=pdata["num_proc"],
            num_medications=pdata["num_meds"],
            number_outpatient=0,
            number_emergency=pdata["emergency"],
            number_inpatient=pdata["inpatient"],
            number_diagnoses=pdata["num_diag"],
            max_glu_serum=pdata["glu"],
            A1Cresult=pdata["a1c"],
            insulin=pdata["insulin"],
            metformin="No",
            diabetes_med="Yes",
            change=pdata["change"],
            admission_date=adm_date,
            discharge_date=disch_date,
            status="Discharged" if is_discharged else "Active",
            readmitted_status="<30" if (pdata["inpatient"] >= 2 or pdata["emergency"] >= 2) else "NO"
        )
        db.add(admission)
        db.flush()

        # Add Diagnoses
        diag_entry = Diagnosis(
            admission_id=admission.id,
            code="250.80",
            description=f"Type 2 Diabetes with secondary {pdata['primary_diag']} complication",
            type="primary"
        )
        db.add(diag_entry)

        # Add Medications
        med_entries = [
            Medication(
                admission_id=admission.id,
                drug_name="Insulin Glargine (Lantus)" if pdata["insulin"] != "No" else "Metformin HCl",
                dosage="20 Units SubQ" if pdata["insulin"] != "No" else "850 mg",
                frequency="Once daily at bedtime" if pdata["insulin"] != "No" else "Twice daily with meals",
                route="Subcutaneous" if pdata["insulin"] != "No" else "Oral",
                status="Active",
                response_trend="Therapeutic Target Reached"
            ),
            Medication(
                admission_id=admission.id,
                drug_name="Lisinopril",
                dosage="10 mg",
                frequency="Once daily in morning",
                route="Oral",
                status="Active",
                response_trend="Blood pressure stabilized"
            ),
            Medication(
                admission_id=admission.id,
                drug_name="Atorvastatin Calcium",
                dosage="40 mg",
                frequency="Once daily in evening",
                route="Oral",
                status="Active",
                response_trend="Lipid panel optimized"
            )
        ]
        for m in med_entries:
            db.add(m)

        # Add Treatment
        treatment = Treatment(
            admission_id=admission.id,
            treatment_name="Intensive Glycemic Optimization & Renal Protection Protocol",
            category="Pharmacotherapy & Dietary",
            start_date=adm_date,
            end_date=disch_date,
            effectiveness_score=88.5 if pdata["a1c"] != ">8" else 74.0,
            outcome="Marked Improvement" if pdata["inpatient"] == 0 else "Moderate Improvement",
            clinical_notes="Patient tolerated medication titration without hypoglycemia events."
        )
        db.add(treatment)

        # Run Real ML Prediction Engine for this encounter
        pred_res = prediction_engine.predict({
            "age_group": pdata["age"],
            "gender": pdata["gender"],
            "primary_diagnosis": pdata["primary_diag"],
            "time_in_hospital": pdata["time_in_hospital"],
            "num_lab_procedures": pdata["num_labs"],
            "num_procedures": pdata["num_proc"],
            "num_medications": pdata["num_meds"],
            "number_emergency": pdata["emergency"],
            "number_inpatient": pdata["inpatient"],
            "number_diagnoses": pdata["num_diag"],
            "max_glu_serum": pdata["glu"],
            "A1Cresult": pdata["a1c"],
            "insulin": pdata["insulin"],
            "change": pdata["change"]
        })

        prediction = Prediction(
            patient_id=patient.id,
            admission_id=admission.id,
            model_name=pred_res["model_name"],
            model_version=pred_res["model_version"],
            readmission_probability=pred_res["readmission_probability"],
            risk_tier=pred_res["risk_tier"],
            top_features=json.dumps(pred_res["top_contributing_features"]),
            shap_values=json.dumps(pred_res["shap_summary"]),
            prediction_timestamp=datetime.now(timezone.utc)
        )
        db.add(prediction)

        # Add Follow-up
        follow_up = FollowUp(
            patient_id=patient.id,
            doctor_id=doctor_user.id,
            scheduled_date=datetime.now(timezone.utc) + timedelta(days=random.randint(4, 14)),
            status="SCHEDULED" if idx % 3 != 0 else "COMPLETED",
            notes="30-Day Post Discharge Care Review & Metabolic Panel",
            reminder_sent=True,
            completed_date=datetime.now(timezone.utc) - timedelta(days=2) if idx % 3 == 0 else None
        )
        db.add(follow_up)

        # Add Smart Discharge Readiness Checklist
        is_ready = pred_res["risk_tier"] == "LOW" or idx > 4
        checklist = DischargeChecklist(
            admission_id=admission.id,
            patient_id=patient.id,
            documentation_done=True,
            med_reconciliation_done=is_ready,
            follow_up_booked=True,
            patient_education_done=is_ready,
            pending_tests_cleared=is_ready,
            readiness_status="READY" if is_ready else ("PENDING_REVIEW" if pred_res["risk_tier"] == "MEDIUM" else "NOT_READY"),
            clinical_notes="Discharge assessment performed. Medication counseling initiated." if is_ready else "Pending final cardiology clearance and insulin titration review.",
            updated_by_id=doctor_user.id
        )
        db.add(checklist)

        # Add Care Gaps for High/Medium risk patients
        if pred_res["risk_tier"] in ["HIGH", "MEDIUM"]:
            care_gap = CareGap(
                patient_id=patient.id,
                gap_type="Overdue 30-Day Medication Reconciliation" if pred_res["risk_tier"] == "HIGH" else "Elevated HbA1c Monitoring",
                description="High-risk readmission profile detected. Requires pharmacist transition review within 48h.",
                priority="High" if pred_res["risk_tier"] == "HIGH" else "Medium",
                status="Open"
            )
            db.add(care_gap)

    # Add System Notifications
    notifications = [
        Notification(
            user_id=doctor_user.id,
            title="High-Risk Patient Readmission Alert",
            message="Eleanor Pemberton (ID: 8222157) flagged with High Readmission Risk score (0.64). Transitional care protocol suggested.",
            category="ALERT"
        ),
        Notification(
            user_id=doctor_user.id,
            title="Care Gap Detected",
            message="Arthur Kingsley has an overdue post-discharge follow-up booking.",
            category="TASK"
        ),
        Notification(
            user_id=None,
            title="AI Model Performance Evaluated",
            message="Random Forest and XGBoost benchmark complete. Active model: Random Forest (ROC-AUC: 0.626).",
            category="INFO"
        )
    ]
    for n in notifications:
        db.add(n)

    # Add Audit Logs
    audit = AuditLog(
        user_id=doctor_user.id,
        user_email=doctor_user.email,
        user_role=doctor_user.role,
        action="SEED_DATABASE",
        resource="SYSTEM",
        details="Initial database seeding with authentic Diabetes 130-US dataset encounters."
    )
    db.add(audit)

    db.commit()
    db.close()
    print("Database seeding completed successfully!")

if __name__ == "__main__":
    seed_database()
