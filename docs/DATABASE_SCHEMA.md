# HealthForecast AI – Database Schema & Entity Relationship Model

HealthForecast AI utilizes a document-oriented MongoDB schema design structured to mirror clinical workflows while ensuring high performance, referential consistency, and HIPAA privacy compliance.

---

## 1. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    USER ||--o{ PATIENT : assigns_doctor
    USER ||--o{ AUDIT_LOG : generates
    USER ||--o{ NOTIFICATION : receives
    PATIENT ||--o{ ADMISSION : experiences
    PATIENT ||--o{ PREDICTION : receives_risk_score
    PATIENT ||--o{ FOLLOW_UP : scheduled_for
    PATIENT ||--o{ CARE_GAP : monitored_for
    ADMISSION ||--o{ TREATMENT : receives
    ADMISSION ||--o{ DIAGNOSIS : includes
    ADMISSION ||--o{ MEDICATION : prescribed
    ADMISSION ||--|| DISCHARGE_CHECKLIST : evaluated_by
    ML_MODEL ||--o{ PREDICTION : generates
```

---

## 2. Collection Schemas

### 2.1 Users Collection (`users`)
Stores platform accounts and RBAC access definitions.
```javascript
{
  _id: ObjectId,
  email: String,            // Unique, index: true
  password: String,         // Bcrypt hash
  fullName: String,
  role: String,             // 'DOCTOR' | 'HOSPITAL_ADMIN' | 'RESEARCHER' | 'SYSTEM_ADMIN'
  department: String,       // e.g. 'Cardiology & Endocrinology'
  licenseNumber: String,    // Physician medical license number
  isActive: Boolean,        // Account active status
  createdAt: ISODate
}
```

### 2.2 Patients Collection (`patients`)
Master patient index.
```javascript
{
  _id: ObjectId,
  patientNbr: String,       // Unique Medical Record Number (MRN)
  firstName: String,        // Masked for Researcher role
  lastName: String,         // Masked for Researcher role
  gender: String,           // 'Female' | 'Male' | 'Other'
  ageGroup: String,         // '[50-60)', '[60-70)', '[70-80)', etc.
  contactNumber: String,    // Redacted for Researcher role
  emergencyContact: String, // Redacted for Researcher role
  assignedDoctorId: ObjectId, // Reference to User._id
  assignedDoctorName: String,
  primaryDiagnosisSummary: String,
  isAnonymized: Boolean,
  createdAt: ISODate
}
```

### 2.3 Admissions Collection (`admissions`)
Hospitalization encounter records.
```javascript
{
  _id: ObjectId,
  patientId: ObjectId,      // Reference to Patient._id
  encounterId: String,      // Unique encounter code (e.g. 'ENC-781923')
  admissionTypeId: Number,  // 1: Emergency, 2: Urgent, 3: Elective
  dischargeDispositionId: Number, // 1: Home, 3: SNF, etc.
  timeInHospital: Number,   // Length of stay (days)
  primaryDiagnosis: String, // ICD-9 or category
  secondaryDiagnosis: String,
  numLabProcedures: Number,
  numProcedures: Number,
  numMedications: Number,
  numberEmergency: Number,  // Emergency visits in prior year
  numberInpatient: Number,  // Inpatient admissions in prior year
  numberDiagnoses: Number,  // Total secondary diagnoses
  maxGluSerum: String,      // 'None' | 'Norm' | '>200' | '>300'
  a1cResult: String,        // 'None' | 'Norm' | '>7' | '>8'
  insulin: String,          // 'No' | 'Steady' | 'Up' | 'Down'
  change: String,           // 'No' | 'Ch' (medication dosage modified)
  status: String,           // 'Active' | 'Discharged'
  readmittedStatus: String, // 'NO' | '>30' | '<30'
  admissionDate: ISODate,
  dischargeDate: ISODate
}
```

### 2.4 Predictions Collection (`predictions`)
Historical risk scores and explainability attributions.
```javascript
{
  _id: ObjectId,
  patientId: ObjectId,
  admissionId: ObjectId,
  modelName: String,               // 'Random Forest Classifier' | 'XGBoost Classifier'
  modelVersion: String,            // 'v1.4.0-rf'
  readmissionProbability: Number,  // Float between 0.00 and 1.00
  riskTier: String,                // 'LOW' | 'MEDIUM' | 'HIGH'
  confidenceScore: Number,
  topContributingFeatures: [       // Array of SHAP factor objects
    {
      feature: String,
      value: String,
      contribution: Number,
      impact: String               // 'INCREASES_RISK' | 'DECREASES_RISK'
    }
  ],
  shapSummary: Object,             // Key-value mapping of feature attributions
  clinicalRecommendations: [String],
  predictionTimestamp: ISODate
}
```

### 2.5 Discharge Checklists Collection (`discharge_checklists`)
```javascript
{
  _id: ObjectId,
  admissionId: ObjectId,           // Unique index
  patientId: ObjectId,
  documentationDone: Boolean,
  medReconciliationDone: Boolean,
  followUpBooked: Boolean,
  patientEducationDone: Boolean,
  pendingTestsCleared: Boolean,
  readinessStatus: String,         // 'NOT_READY' | 'PENDING_REVIEW' | 'READY'
  clinicalNotes: String,
  updatedBy: String,
  updatedAt: ISODate
}
```

### 2.6 Care Gaps Collection (`care_gaps`)
```javascript
{
  _id: ObjectId,
  patientId: ObjectId,
  gapType: String,                 // e.g. 'Transitional Care Program Enrollment'
  description: String,
  priority: String,                // 'High' | 'Medium' | 'Low'
  status: String,                  // 'Open' | 'In Progress' | 'Resolved'
  detectedAt: ISODate,
  resolutionNotes: String
}
```

### 2.7 ML Models Collection (`ml_models`)
```javascript
{
  _id: ObjectId,
  name: String,
  version: String,
  algorithm: String,
  accuracy: Number,
  precision: Number,
  recall: Number,
  f1Score: Number,
  rocAuc: Number,
  isActive: Boolean,
  trainingTimestamp: ISODate,
  hyperparameters: Object
}
```

### 2.8 Audit Logs Collection (`audit_logs`)
HIPAA compliance audit trail.
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  userEmail: String,
  userRole: String,
  action: String,                  // 'VIEW_PATIENT_DOSSIER', 'RUN_PREDICTION', etc.
  resource: String,
  ipAddress: String,
  details: String,
  timestamp: ISODate
}
```
