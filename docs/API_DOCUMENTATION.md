# HealthForecast AI – REST API Documentation

All API routes are prefixed with `/api`.
Protected routes require the `Authorization: Bearer <token>` header.

---

## 1. Authentication Endpoints (`/api/auth`)

### 1.1 Register User
- **Method**: `POST`
- **Endpoint**: `/api/auth/register`
- **Access**: Public
- **Request Body**:
```json
{
  "email": "doctor@healthforecast.ai",
  "password": "Doctor@123",
  "fullName": "Dr. Sarah Chen, MD",
  "role": "DOCTOR",
  "department": "Cardiology",
  "licenseNumber": "MD-NY-84920"
}
```
- **Response**: `201 Created`
```json
{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer",
  "user": {
    "_id": "...",
    "email": "doctor@healthforecast.ai",
    "fullName": "Dr. Sarah Chen, MD",
    "role": "DOCTOR"
  }
}
```

### 1.2 Login User
- **Method**: `POST`
- **Endpoint**: `/api/auth/login`
- **Access**: Public
- **Request Body**:
```json
{
  "email": "doctor@healthforecast.ai",
  "password": "Doctor@123"
}
```

### 1.3 Get Current User Profile
- **Method**: `GET`
- **Endpoint**: `/api/auth/me`
- **Access**: Authenticated

---

## 2. Patient Management Endpoints (`/api/patients`)

### 2.1 List Patients
- **Method**: `GET`
- **Endpoint**: `/api/patients?search=diabetes&riskTier=HIGH`
- **Access**:
  - `DOCTOR`: Returns only assigned patients.
  - `HOSPITAL_ADMIN` & `SYSTEM_ADMIN`: Hospital-wide records.
  - `RESEARCHER`: Anonymized / de-identified records (PII masked).

### 2.2 Get Patient Dossier
- **Method**: `GET`
- **Endpoint**: `/api/patients/:id`
- **Access**: Authenticated (Doctor restricted to assigned patients).
- **Response**: Comprehensive dossier including admissions, predictions, treatments, follow-ups, and discharge checklists.

### 2.3 Create Patient
- **Method**: `POST`
- **Endpoint**: `/api/patients`
- **Access**: `DOCTOR`, `SYSTEM_ADMIN` (Restricted from `RESEARCHER` & `HOSPITAL_ADMIN`).

### 2.4 Update Patient
- **Method**: `PUT`
- **Endpoint**: `/api/patients/:id`
- **Access**: `DOCTOR`, `SYSTEM_ADMIN`.

### 2.5 Delete Patient
- **Method**: `DELETE`
- **Endpoint**: `/api/patients/:id`
- **Access**: `SYSTEM_ADMIN` only.

---

## 3. Risk Prediction & Explainable AI (`/api/predictions`)

### 3.1 Run Readmission Risk Prediction
- **Method**: `POST`
- **Endpoint**: `/api/predictions/predict`
- **Access**: Authenticated (`DOCTOR`, `SYSTEM_ADMIN`, `RESEARCHER`).
- **Request Body**:
```json
{
  "patientId": "...",
  "timeInHospital": 6,
  "numLabProcedures": 55,
  "numMedications": 22,
  "numberEmergency": 2,
  "numberInpatient": 2,
  "numberDiagnoses": 9,
  "a1cResult": ">8",
  "insulin": "Up",
  "change": "Ch",
  "modelName": "Random Forest Classifier"
}
```
- **Response**: `200 OK`
```json
{
  "modelName": "Random Forest Classifier",
  "modelVersion": "v1.4.0-rf",
  "readmissionProbability": 0.625,
  "riskTier": "HIGH",
  "confidenceScore": 0.85,
  "topContributingFeatures": [
    {
      "feature": "Prior Inpatient Admissions",
      "value": "2 previous stay(s)",
      "contribution": 0.21,
      "impact": "INCREASES_RISK"
    }
  ],
  "shapSummary": { "Prior Inpatient Visits": 0.21, "Glycemic Biomarkers": 0.085 },
  "clinicalRecommendations": [
    "Enroll patient in 30-Day Post-Discharge Transitional Care Management (TCM) program.",
    "Mandatory primary care / specialist follow-up within 7 calendar days of discharge."
  ]
}
```

### 3.2 What-If Risk Simulation
- **Method**: `POST`
- **Endpoint**: `/api/predictions/what-if`
- **Access**: Authenticated.
- **Request Body**:
```json
{
  "baseline": { "timeInHospital": 7, "numMedications": 22, "a1cResult": ">8", "insulin": "Up" },
  "modified": { "timeInHospital": 3, "numMedications": 12, "a1cResult": "Norm", "insulin": "Steady" }
}
```
- **Response**: `200 OK`
```json
{
  "baselinePrediction": { "readmissionProbability": 0.64, "riskTier": "HIGH" },
  "simulatedPrediction": { "readmissionProbability": 0.22, "riskTier": "LOW" },
  "riskDelta": -0.42,
  "keyDrivers": [
    "Length of Stay changed from 7 to 3 days",
    "Prescribed medications adjusted from 22 to 12",
    "HbA1c level adjusted from '>8' to 'Norm'"
  ]
}
```

---

## 4. Healthcare Analytics (`/api/analytics`)

| Endpoint | Method | Role Access | Description |
| :--- | :--- | :--- | :--- |
| `/api/analytics/overview` | `GET` | All Roles | Total patients, readmission rate, active admissions, risk distribution |
| `/api/analytics/readmissions` | `GET` | All Roles | Monthly trajectory, age-group histograms, diagnosis categories |
| `/api/analytics/departments` | `GET` | Hospital Admin, System Admin | Cardiology, Critical Care, Endocrinology readmissions and LOS |
| `/api/analytics/treatments` | `GET` | All Roles | Pharmacotherapy and dietary effectiveness benchmarks |
| `/api/analytics/population` | `GET` | Researcher, Admin | Slices cohort by age, gender, diagnosis, and risk tier |

---

## 5. Clinical Management (`/api/`)

| Endpoint | Method | Role Access | Description |
| :--- | :--- | :--- | :--- |
| `/api/discharge/:admissionId` | `GET`, `PUT` | Doctor, System Admin | Smart 5-point discharge readiness checklist |
| `/api/followups` | `GET`, `POST`, `PUT` | Doctor, System Admin | Post-discharge follow-up scheduler and status |
| `/api/care-gaps` | `GET`, `POST` | Doctor, System Admin | Detected care gaps and resolution workflows |
| `/api/treatments` | `GET`, `POST` | Doctor, System Admin | Clinical treatment courses and outcomes |
| `/api/admissions` | `GET`, `POST` | Doctor, System Admin | Patient admission encounter logging |

---

## 6. Reports & Data Export (`/api/reports`)

- `GET /api/reports/export-csv?riskTier=HIGH`: Downloads patient risk intelligence CSV. Automatically anonymizes for Researcher role.
- `GET /api/reports/generate-pdf`: Generates formal executive clinical PDF report with summary metrics, benchmarks, and clinical disclaimers.

---

## 7. System Governance (`/api/`)

- `GET /api/audit-logs`: Complete HIPAA access audit trail (`SYSTEM_ADMIN` only).
- `GET /api/notifications`: Alert and task notification feed.
- `PUT /api/notifications/:id/read`: Mark notification as read.
