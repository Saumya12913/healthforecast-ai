import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "HEALTHY"
    assert data["system"] == "HealthForecast AI"


def test_auth_login_all_roles():
    roles_credentials = [
        ("doctor@healthforecast.ai", "Doctor@123", "DOCTOR"),
        ("admin@hospital.org", "Admin@123", "HOSPITAL_ADMIN"),
        ("researcher@healthforecast.ai", "Research@123", "RESEARCHER"),
        ("sysadmin@healthforecast.ai", "Sysadmin@123", "SYSTEM_ADMIN"),
    ]
    for email, pwd, expected_role in roles_credentials:
        resp = client.post("/api/auth/login", json={"email": email, "password": pwd})
        assert resp.status_code == 200, f"Login failed for {email}: {resp.text}"
        data = resp.json()
        assert "access_token" in data
        assert data["user"]["role"] == expected_role


def test_auth_invalid_password():
    resp = client.post("/api/auth/login", json={"email": "doctor@healthforecast.ai", "password": "WrongPassword!"})
    assert resp.status_code == 401


def test_rbac_doctor_cannot_manage_users():
    login_resp = client.post("/api/auth/login", json={"email": "doctor@healthforecast.ai", "password": "Doctor@123"})
    token = login_resp.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Doctor trying to access /api/users
    resp = client.get("/api/users", headers=headers)
    assert resp.status_code == 403


def test_rbac_researcher_receives_anonymized_patients():
    login_resp = client.post("/api/auth/login", json={"email": "researcher@healthforecast.ai", "password": "Research@123"})
    token = login_resp.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    resp = client.get("/api/patients", headers=headers)
    assert resp.status_code == 200
    patients = resp.json()
    assert len(patients) > 0
    first_pt = patients[0]
    assert first_pt["is_anonymized_flag"] is True
    assert "De-identified" in first_pt["first_name"]
    assert first_pt["contact_number"] == "[PROTECTED]"


def test_ml_prediction_endpoint():
    login_resp = client.post("/api/auth/login", json={"email": "doctor@healthforecast.ai", "password": "Doctor@123"})
    token = login_resp.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    payload = {
        "age_group": "[70-80)",
        "gender": "Female",
        "time_in_hospital": 6,
        "num_lab_procedures": 55,
        "num_procedures": 1,
        "num_medications": 22,
        "number_emergency": 2,
        "number_inpatient": 2,
        "number_diagnoses": 9,
        "primary_diagnosis": "Diabetes",
        "A1Cresult": ">8",
        "insulin": "Up",
        "change": "Ch"
    }
    resp = client.post("/api/predictions/predict", json=payload, headers=headers)
    assert resp.status_code == 200
    pred = resp.json()
    assert "readmission_probability" in pred
    assert 0.0 <= pred["readmission_probability"] <= 1.0
    assert pred["risk_tier"] in ["LOW", "MEDIUM", "HIGH"]
    assert len(pred["top_contributing_features"]) > 0
    assert len(pred["clinical_recommendations"]) > 0


def test_what_if_simulator():
    login_resp = client.post("/api/auth/login", json={"email": "doctor@healthforecast.ai", "password": "Doctor@123"})
    token = login_resp.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    baseline = {
        "age_group": "[60-70)",
        "gender": "Male",
        "time_in_hospital": 8,
        "num_lab_procedures": 60,
        "num_procedures": 2,
        "num_medications": 25,
        "number_emergency": 2,
        "number_inpatient": 2,
        "number_diagnoses": 9,
        "primary_diagnosis": "Circulatory",
        "A1Cresult": ">8",
        "insulin": "Up",
        "change": "Ch"
    }
    # Modified has shorter hospital stay, fewer medications, and normal HbA1c
    modified = dict(baseline)
    modified["time_in_hospital"] = 3
    modified["num_medications"] = 12
    modified["A1Cresult"] = "Norm"
    modified["insulin"] = "Steady"

    resp = client.post("/api/predictions/what-if", json={"baseline": baseline, "modified": modified}, headers=headers)
    assert resp.status_code == 200
    sim = resp.json()
    assert "risk_delta" in sim
    assert "baseline_prediction" in sim
    assert "simulated_prediction" in sim
    assert len(sim["key_drivers"]) > 0


def test_analytics_endpoints():
    login_resp = client.post("/api/auth/login", json={"email": "admin@hospital.org", "password": "Admin@123"})
    token = login_resp.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Overview
    ov_resp = client.get("/api/analytics/overview", headers=headers)
    assert ov_resp.status_code == 200
    ov = ov_resp.json()
    assert ov["total_patients"] > 0

    # Readmissions
    readm_resp = client.get("/api/analytics/readmissions", headers=headers)
    assert readm_resp.status_code == 200
    readm = readm_resp.json()
    assert "monthly_trends" in readm
    assert "age_group_analysis" in readm

    # Departments
    dept_resp = client.get("/api/analytics/departments", headers=headers)
    assert dept_resp.status_code == 200

    # Treatments
    trt_resp = client.get("/api/analytics/treatments", headers=headers)
    assert trt_resp.status_code == 200


def test_discharge_readiness_checklist():
    login_resp = client.post("/api/auth/login", json={"email": "doctor@healthforecast.ai", "password": "Doctor@123"})
    token = login_resp.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Get checklist for admission 1
    resp = client.get("/api/discharge/1", headers=headers)
    assert resp.status_code == 200
    data = resp.json()
    assert "readiness_status" in data

    # Update checklist
    update_payload = {
        "documentation_done": True,
        "med_reconciliation_done": True,
        "follow_up_booked": True,
        "patient_education_done": True,
        "pending_tests_cleared": True
    }
    put_resp = client.put("/api/discharge/1", json=update_payload, headers=headers)
    assert put_resp.status_code == 200
    assert put_resp.json()["readiness_status"] == "READY"
