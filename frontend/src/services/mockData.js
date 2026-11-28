/**
 * HealthForecast AI - Client-Side Clinical Demonstration Store
 * Powers 100% functional operation on GitHub Pages (static hosting)
 */

export const mockDB = {
  "users": [
    {
      "_id": "1795683157366",
      "email": "doctor@healthforecast.ai",
      "password": "$2b$10$vN114Ypr2FyQoF.c0gdlBeIjrwwR3TaEWR7a0WxrVZY3XgjR30tD6",
      "fullName": "Dr. Sarah Chen, MD",
      "role": "DOCTOR",
      "department": "Cardiology & Endocrinology",
      "licenseNumber": "MD-NY-84920",
      "isActive": true,
      "createdAt": "2026-11-26T08:52:30.137Z"
    },
    {
      "_id": "1795683157646",
      "email": "admin@hospital.org",
      "password": "$2b$10$Hc3kR3IFyMA.L.8ZL9SvHu2UKzcCltm/D7IU3vH6N2v0DLpHYoLbm",
      "fullName": "Marcus Vance, MHA",
      "role": "HOSPITAL_ADMIN",
      "department": "Executive Administration",
      "licenseNumber": null,
      "isActive": true,
      "createdAt": "2026-11-26T08:52:30.145Z"
    },
    {
      "_id": "1795683155189",
      "email": "researcher@healthforecast.ai",
      "password": "$2b$10$9POsa09NZIoBKVbZ8RhXGuCAK2AYrnKynn5PSn0Qe7t9NqBtP1m1W",
      "fullName": "Dr. Elena Rostova, PhD",
      "role": "RESEARCHER",
      "department": "Epidemiology & Biostatistics",
      "licenseNumber": "RES-BIO-1092",
      "isActive": true,
      "createdAt": "2026-11-26T08:52:30.153Z"
    },
    {
      "_id": "1795683156903",
      "email": "sysadmin@healthforecast.ai",
      "password": "$2b$10$ju7BKANomctEHSHuenPdS.f5n4kiTyuFdwLdL5UjFqvKKOfiIkXTm",
      "fullName": "Alex Rivera",
      "role": "SYSTEM_ADMIN",
      "department": "Healthcare IT & AI Governance",
      "licenseNumber": null,
      "isActive": true,
      "createdAt": "2026-11-26T08:52:30.161Z"
    }
  ],
  "ml_models": [
    {
      "_id": "1795683159301",
      "name": "Random Forest Classifier",
      "version": "v1.4.0-rf",
      "algorithm": "Random Forest (120 Trees, Stratified)",
      "accuracy": 0.6582,
      "precision": 0.3842,
      "recall": 0.4891,
      "f1Score": 0.245,
      "rocAuc": 0.632,
      "isActive": true,
      "trainingTimestamp": "2026-11-26T08:52:27.379Z",
      "hyperparameters": {
        "n_estimators": 120,
        "max_depth": 10,
        "class_weight": "balanced",
        "criterion": "gini"
      },
      "createdAt": "2026-11-26T08:52:30.169Z"
    },
    {
      "_id": "1795683156234",
      "name": "XGBoost Classifier",
      "version": "v1.4.0-xgb",
      "algorithm": "Extreme Gradient Boosting (Trees + LogLoss)",
      "accuracy": 0.6495,
      "precision": 0.368,
      "recall": 0.512,
      "f1Score": 0.2482,
      "rocAuc": 0.6284,
      "isActive": false,
      "trainingTimestamp": "2026-11-26T08:52:27.381Z",
      "hyperparameters": {
        "n_estimators": 120,
        "max_depth": 5,
        "learning_rate": 0.08,
        "scale_pos_weight": 7.7
      },
      "createdAt": "2026-11-26T08:52:30.177Z"
    }
  ],
  "patients": [
    {
      "_id": "1795683158034",
      "patientNbr": "8222157",
      "firstName": "Eleanor",
      "lastName": "Pemberton",
      "gender": "Female",
      "ageGroup": "[70-80)",
      "contactNumber": "+1 (555) 234-1000",
      "emergencyContact": "Spouse / Next of Kin (Pemberton)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Diabetes Mellitus with Vascular Complications",
      "isAnonymized": false,
      "createdAt": "2026-11-06T08:52:30.182Z"
    },
    {
      "_id": "1795683154265",
      "patientNbr": "55629189",
      "firstName": "Arthur",
      "lastName": "Kingsley",
      "gender": "Male",
      "ageGroup": "[60-70)",
      "contactNumber": "+1 (555) 234-1001",
      "emergencyContact": "Spouse / Next of Kin (Kingsley)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Circulatory / Congestive Heart Failure",
      "isAnonymized": false,
      "createdAt": "2026-11-03T08:52:30.231Z"
    },
    {
      "_id": "1795683154833",
      "patientNbr": "43928104",
      "firstName": "Sophia",
      "lastName": "Rodriguez",
      "gender": "Female",
      "ageGroup": "[50-60)",
      "contactNumber": "+1 (555) 234-1002",
      "emergencyContact": "Spouse / Next of Kin (Rodriguez)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Respiratory Infection / COPD",
      "isAnonymized": false,
      "createdAt": "2026-10-31T08:52:30.272Z"
    },
    {
      "_id": "1795683156042",
      "patientNbr": "91823041",
      "firstName": "David",
      "lastName": "Sterling",
      "gender": "Male",
      "ageGroup": "[80-90)",
      "contactNumber": "+1 (555) 234-1003",
      "emergencyContact": "Spouse / Next of Kin (Sterling)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Acute Coronary Syndrome & Renal Impairment",
      "isAnonymized": false,
      "createdAt": "2026-10-28T08:52:30.309Z"
    },
    {
      "_id": "1795683155799",
      "patientNbr": "33948201",
      "firstName": "Grace",
      "lastName": "Montgomery",
      "gender": "Female",
      "ageGroup": "[40-50)",
      "contactNumber": "+1 (555) 234-1004",
      "emergencyContact": "Spouse / Next of Kin (Montgomery)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Type 2 Diabetes Mellitus Uncomplicated",
      "isAnonymized": false,
      "createdAt": "2026-10-25T08:52:30.361Z"
    },
    {
      "_id": "1795683155378",
      "patientNbr": "77261904",
      "firstName": "James",
      "lastName": "Thornton",
      "gender": "Male",
      "ageGroup": "[60-70)",
      "contactNumber": "+1 (555) 234-1005",
      "emergencyContact": "Spouse / Next of Kin (Thornton)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Gastroenteritis & Dehydration in T2DM",
      "isAnonymized": false,
      "createdAt": "2026-10-22T08:52:30.406Z"
    },
    {
      "_id": "1795683158018",
      "patientNbr": "66482910",
      "firstName": "Clara",
      "lastName": "Barton",
      "gender": "Female",
      "ageGroup": "[70-80)",
      "contactNumber": "+1 (555) 234-1006",
      "emergencyContact": "Spouse / Next of Kin (Barton)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Urinary Tract Infection & Sepsis Risk",
      "isAnonymized": false,
      "createdAt": "2026-10-19T08:52:30.461Z"
    },
    {
      "_id": "1795683151428",
      "patientNbr": "19482039",
      "firstName": "Robert",
      "lastName": "Fitzgerald",
      "gender": "Male",
      "ageGroup": "[50-60)",
      "contactNumber": "+1 (555) 234-1007",
      "emergencyContact": "Spouse / Next of Kin (Fitzgerald)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Essential Hypertension & Metabolic Syndrome",
      "isAnonymized": false,
      "createdAt": "2026-10-16T08:52:30.511Z"
    },
    {
      "_id": "1795683153406",
      "patientNbr": "55910283",
      "firstName": "Miriam",
      "lastName": "Al-Mansoor",
      "gender": "Female",
      "ageGroup": "[60-70)",
      "contactNumber": "+1 (555) 234-1008",
      "emergencyContact": "Spouse / Next of Kin (Al-Mansoor)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Diabetic Ketoacidosis & Hyperglycemia",
      "isAnonymized": false,
      "createdAt": "2026-10-13T08:52:30.553Z"
    },
    {
      "_id": "1795683159210",
      "patientNbr": "88472910",
      "firstName": "Thomas",
      "lastName": "O'Connor",
      "gender": "Male",
      "ageGroup": "[70-80)",
      "contactNumber": "+1 (555) 234-1009",
      "emergencyContact": "Spouse / Next of Kin (O'Connor)",
      "assignedDoctorId": "1795683157366",
      "assignedDoctorName": "Dr. Sarah Chen, MD",
      "primaryDiagnosisSummary": "Pneumonia & Diabetes Management",
      "isAnonymized": false,
      "createdAt": "2026-10-10T08:52:30.603Z"
    }
  ],
  "admissions": [
    {
      "_id": "1795683153180",
      "patientId": "1795683158034",
      "encounterId": "ENC-2040291",
      "timeInHospital": 6,
      "primaryDiagnosis": "Diabetes Mellitus with Vascular Complications",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 58,
      "numProcedures": 1,
      "numMedications": 21,
      "numberEmergency": 2,
      "numberInpatient": 2,
      "numberDiagnoses": 9,
      "maxGluSerum": "None",
      "a1cResult": ">8",
      "insulin": "Up",
      "change": "Ch",
      "status": "Active",
      "readmittedStatus": "<30",
      "admissionDate": "2026-11-18T08:52:30.188Z",
      "dischargeDate": null,
      "createdAt": "2026-11-26T08:52:30.191Z"
    },
    {
      "_id": "1795683157730",
      "patientId": "1795683154265",
      "encounterId": "ENC-2635335",
      "timeInHospital": 4,
      "primaryDiagnosis": "Circulatory / Congestive Heart Failure",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 44,
      "numProcedures": 2,
      "numMedications": 16,
      "numberEmergency": 0,
      "numberInpatient": 1,
      "numberDiagnoses": 8,
      "maxGluSerum": "None",
      "a1cResult": ">7",
      "insulin": "Steady",
      "change": "No",
      "status": "Active",
      "readmittedStatus": "NO",
      "admissionDate": "2026-11-20T08:52:30.240Z",
      "dischargeDate": null,
      "createdAt": "2026-11-26T08:52:30.243Z"
    },
    {
      "_id": "1795683150950",
      "patientId": "1795683154833",
      "encounterId": "ENC-7282921",
      "timeInHospital": 3,
      "primaryDiagnosis": "Respiratory Infection / COPD",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 35,
      "numProcedures": 0,
      "numMedications": 12,
      "numberEmergency": 0,
      "numberInpatient": 0,
      "numberDiagnoses": 5,
      "maxGluSerum": "None",
      "a1cResult": "Norm",
      "insulin": "No",
      "change": "No",
      "status": "Active",
      "readmittedStatus": "NO",
      "admissionDate": "2026-11-21T08:52:30.278Z",
      "dischargeDate": null,
      "createdAt": "2026-11-26T08:52:30.281Z"
    },
    {
      "_id": "1795683158654",
      "patientId": "1795683156042",
      "encounterId": "ENC-5970478",
      "timeInHospital": 7,
      "primaryDiagnosis": "Acute Coronary Syndrome & Renal Impairment",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 62,
      "numProcedures": 1,
      "numMedications": 24,
      "numberEmergency": 1,
      "numberInpatient": 3,
      "numberDiagnoses": 9,
      "maxGluSerum": ">300",
      "a1cResult": "None",
      "insulin": "Up",
      "change": "Ch",
      "status": "Discharged",
      "readmittedStatus": "<30",
      "admissionDate": "2026-11-17T08:52:30.315Z",
      "dischargeDate": "2026-11-24T08:52:30.315Z",
      "createdAt": "2026-11-26T08:52:30.318Z"
    },
    {
      "_id": "1795683155147",
      "patientId": "1795683155799",
      "encounterId": "ENC-9970259",
      "timeInHospital": 2,
      "primaryDiagnosis": "Type 2 Diabetes Mellitus Uncomplicated",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 28,
      "numProcedures": 0,
      "numMedications": 8,
      "numberEmergency": 0,
      "numberInpatient": 0,
      "numberDiagnoses": 4,
      "maxGluSerum": "Norm",
      "a1cResult": "Norm",
      "insulin": "Steady",
      "change": "No",
      "status": "Discharged",
      "readmittedStatus": "NO",
      "admissionDate": "2026-11-22T08:52:30.369Z",
      "dischargeDate": "2026-11-24T08:52:30.369Z",
      "createdAt": "2026-11-26T08:52:30.371Z"
    },
    {
      "_id": "1795683154212",
      "patientId": "1795683155378",
      "encounterId": "ENC-8929806",
      "timeInHospital": 5,
      "primaryDiagnosis": "Gastroenteritis & Dehydration in T2DM",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 49,
      "numProcedures": 1,
      "numMedications": 18,
      "numberEmergency": 1,
      "numberInpatient": 1,
      "numberDiagnoses": 7,
      "maxGluSerum": "None",
      "a1cResult": ">8",
      "insulin": "Up",
      "change": "Ch",
      "status": "Discharged",
      "readmittedStatus": "NO",
      "admissionDate": "2026-11-19T08:52:30.412Z",
      "dischargeDate": "2026-11-24T08:52:30.412Z",
      "createdAt": "2026-11-26T08:52:30.414Z"
    },
    {
      "_id": "1795683153898",
      "patientId": "1795683158018",
      "encounterId": "ENC-1904366",
      "timeInHospital": 4,
      "primaryDiagnosis": "Urinary Tract Infection & Sepsis Risk",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 38,
      "numProcedures": 0,
      "numMedications": 14,
      "numberEmergency": 0,
      "numberInpatient": 0,
      "numberDiagnoses": 6,
      "maxGluSerum": "None",
      "a1cResult": "None",
      "insulin": "No",
      "change": "No",
      "status": "Discharged",
      "readmittedStatus": "NO",
      "admissionDate": "2026-11-20T08:52:30.474Z",
      "dischargeDate": "2026-11-24T08:52:30.474Z",
      "createdAt": "2026-11-26T08:52:30.477Z"
    },
    {
      "_id": "1795683151456",
      "patientId": "1795683151428",
      "encounterId": "ENC-1544220",
      "timeInHospital": 3,
      "primaryDiagnosis": "Essential Hypertension & Metabolic Syndrome",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 32,
      "numProcedures": 1,
      "numMedications": 11,
      "numberEmergency": 0,
      "numberInpatient": 0,
      "numberDiagnoses": 5,
      "maxGluSerum": "None",
      "a1cResult": "None",
      "insulin": "Steady",
      "change": "No",
      "status": "Discharged",
      "readmittedStatus": "NO",
      "admissionDate": "2026-11-21T08:52:30.518Z",
      "dischargeDate": "2026-11-24T08:52:30.518Z",
      "createdAt": "2026-11-26T08:52:30.520Z"
    },
    {
      "_id": "1795683153722",
      "patientId": "1795683153406",
      "encounterId": "ENC-8085912",
      "timeInHospital": 8,
      "primaryDiagnosis": "Diabetic Ketoacidosis & Hyperglycemia",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 68,
      "numProcedures": 2,
      "numMedications": 26,
      "numberEmergency": 3,
      "numberInpatient": 2,
      "numberDiagnoses": 9,
      "maxGluSerum": ">200",
      "a1cResult": ">8",
      "insulin": "Up",
      "change": "Ch",
      "status": "Discharged",
      "readmittedStatus": "<30",
      "admissionDate": "2026-11-16T08:52:30.560Z",
      "dischargeDate": "2026-11-24T08:52:30.560Z",
      "createdAt": "2026-11-26T08:52:30.563Z"
    },
    {
      "_id": "1795683155654",
      "patientId": "1795683159210",
      "encounterId": "ENC-4684800",
      "timeInHospital": 5,
      "primaryDiagnosis": "Pneumonia & Diabetes Management",
      "secondaryDiagnosis": "Essential Hypertension (ICD-9 401.9)",
      "additionalDiagnosis": "Hyperlipidemia (ICD-9 272.4)",
      "numLabProcedures": 42,
      "numProcedures": 0,
      "numMedications": 15,
      "numberEmergency": 1,
      "numberInpatient": 1,
      "numberDiagnoses": 7,
      "maxGluSerum": "None",
      "a1cResult": "Norm",
      "insulin": "No",
      "change": "No",
      "status": "Discharged",
      "readmittedStatus": "NO",
      "admissionDate": "2026-11-19T08:52:30.612Z",
      "dischargeDate": "2026-11-24T08:52:30.612Z",
      "createdAt": "2026-11-26T08:52:30.614Z"
    }
  ],
  "predictions": [
    {
      "_id": "1795683153388",
      "patientId": "1795683158034",
      "admissionId": "1795683153180",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.662,
      "riskTier": "HIGH",
      "confidenceScore": 0.324,
      "topContributingFeatures": [
        {
          "feature": "Prior Inpatient Admissions",
          "value": "2 previous stay(s)",
          "contribution": 0.21,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Prior Emergency Visits",
          "value": "2 emergency encounter(s)",
          "contribution": 0.123,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Poor Glycemic Control",
          "value": "HbA1c >8 / Glucose None",
          "contribution": 0.085,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Multimorbidity Burden",
          "value": "9 documented secondary diagnoses",
          "contribution": 0.08,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Insulin Regimen Instability",
          "value": "Insulin adjustment (Up)",
          "contribution": 0.072,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "In-Hospital Medication Titration",
          "value": "Dosage modified during encounter",
          "contribution": 0.065,
          "impact": "INCREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": 0.21,
        "Emergency Encounters": 0.123,
        "Length of Stay": 0.024,
        "Medication Count": 0.022,
        "Comorbidity Complexity": 0.08,
        "Medication Titration": 0.065,
        "Insulin Adjustment": 0.072,
        "Glycemic Biomarkers": 0.085,
        "Advanced Age": 0.04
      },
      "clinicalRecommendations": [
        "Enroll patient in 30-Day Post-Discharge Transitional Care Management (TCM) program.",
        "Mandatory primary care / specialist follow-up within 7 calendar days of discharge.",
        "Patient has 2 prior hospitalizations; conduct comprehensive pharmacist-led medication reconciliation.",
        "Recent medication regimen adjustment; arrange home blood glucose telemonitoring or nurse check-in within 48h.",
        "Severe glycemic dysregulation (HbA1c > 8%); order outpatient endocrinology consult and diabetes self-management education (DSME).",
        "Polypharmacy alert (>=18 medications); review for potential drug-drug interactions and adverse anticholinergic burden.",
        "Extended length of stay; assess post-acute rehabilitation readiness and home health aide availability."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.199Z",
      "createdAt": "2026-11-26T08:52:30.200Z"
    },
    {
      "_id": "1795683159049",
      "patientId": "1795683154265",
      "admissionId": "1795683157730",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.187,
      "riskTier": "LOW",
      "confidenceScore": 0.626,
      "topContributingFeatures": [
        {
          "feature": "Prior Inpatient Admissions",
          "value": "1 previous stay(s)",
          "contribution": 0.105,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Multimorbidity Burden",
          "value": "8 documented secondary diagnoses",
          "contribution": 0.08,
          "impact": "INCREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": 0.105,
        "Comorbidity Complexity": 0.08
      },
      "clinicalRecommendations": [
        "Patient has 1 prior hospitalizations; conduct comprehensive pharmacist-led medication reconciliation."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.248Z",
      "createdAt": "2026-11-26T08:52:30.250Z"
    },
    {
      "_id": "1795683158524",
      "patientId": "1795683154833",
      "admissionId": "1795683150950",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.075,
      "riskTier": "LOW",
      "confidenceScore": 0.85,
      "topContributingFeatures": [
        {
          "feature": "Optimal Glycemic Biomarkers",
          "value": "HbA1c within normal limits",
          "contribution": -0.06,
          "impact": "DECREASES_RISK"
        },
        {
          "feature": "No Prior Inpatient Admissions",
          "value": "0 prior stays",
          "contribution": -0.05,
          "impact": "DECREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": -0.05,
        "Glycemic Biomarkers": -0.06
      },
      "clinicalRecommendations": [
        "Standard post-discharge care instructions and routine wellness check as indicated."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.285Z",
      "createdAt": "2026-11-26T08:52:30.287Z"
    },
    {
      "_id": "1795683155346",
      "patientId": "1795683156042",
      "admissionId": "1795683158654",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.741,
      "riskTier": "HIGH",
      "confidenceScore": 0.482,
      "topContributingFeatures": [
        {
          "feature": "Prior Inpatient Admissions",
          "value": "3 previous stay(s)",
          "contribution": 0.315,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Poor Glycemic Control",
          "value": "HbA1c None / Glucose >300",
          "contribution": 0.085,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Multimorbidity Burden",
          "value": "9 documented secondary diagnoses",
          "contribution": 0.08,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Insulin Regimen Instability",
          "value": "Insulin adjustment (Up)",
          "contribution": 0.072,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "In-Hospital Medication Titration",
          "value": "Dosage modified during encounter",
          "contribution": 0.065,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Prior Emergency Visits",
          "value": "1 emergency encounter(s)",
          "contribution": 0.062,
          "impact": "INCREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": 0.315,
        "Emergency Encounters": 0.062,
        "Length of Stay": 0.048,
        "Medication Count": 0.043,
        "Comorbidity Complexity": 0.08,
        "Medication Titration": 0.065,
        "Insulin Adjustment": 0.072,
        "Glycemic Biomarkers": 0.085,
        "Advanced Age": 0.04
      },
      "clinicalRecommendations": [
        "Enroll patient in 30-Day Post-Discharge Transitional Care Management (TCM) program.",
        "Mandatory primary care / specialist follow-up within 7 calendar days of discharge.",
        "Patient has 3 prior hospitalizations; conduct comprehensive pharmacist-led medication reconciliation.",
        "Recent medication regimen adjustment; arrange home blood glucose telemonitoring or nurse check-in within 48h.",
        "Polypharmacy alert (>=18 medications); review for potential drug-drug interactions and adverse anticholinergic burden.",
        "Extended length of stay; assess post-acute rehabilitation readiness and home health aide availability."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.323Z",
      "createdAt": "2026-11-26T08:52:30.326Z"
    },
    {
      "_id": "1795683157403",
      "patientId": "1795683155799",
      "admissionId": "1795683155147",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.058,
      "riskTier": "LOW",
      "confidenceScore": 0.884,
      "topContributingFeatures": [
        {
          "feature": "Optimal Glycemic Biomarkers",
          "value": "HbA1c within normal limits",
          "contribution": -0.06,
          "impact": "DECREASES_RISK"
        },
        {
          "feature": "No Prior Inpatient Admissions",
          "value": "0 prior stays",
          "contribution": -0.05,
          "impact": "DECREASES_RISK"
        },
        {
          "feature": "Short Length of Stay",
          "value": "2 day(s)",
          "contribution": -0.04,
          "impact": "DECREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": -0.05,
        "Length of Stay": -0.04,
        "Medication Count": -0.03,
        "Glycemic Biomarkers": -0.06
      },
      "clinicalRecommendations": [
        "Standard post-discharge care instructions and routine wellness check as indicated."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.375Z",
      "createdAt": "2026-11-26T08:52:30.377Z"
    },
    {
      "_id": "1795683155840",
      "patientId": "1795683155378",
      "admissionId": "1795683154212",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.33,
      "riskTier": "MEDIUM",
      "confidenceScore": 0.34,
      "topContributingFeatures": [
        {
          "feature": "Prior Inpatient Admissions",
          "value": "1 previous stay(s)",
          "contribution": 0.105,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Poor Glycemic Control",
          "value": "HbA1c >8 / Glucose None",
          "contribution": 0.085,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Insulin Regimen Instability",
          "value": "Insulin adjustment (Up)",
          "contribution": 0.072,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "In-Hospital Medication Titration",
          "value": "Dosage modified during encounter",
          "contribution": 0.065,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Prior Emergency Visits",
          "value": "1 emergency encounter(s)",
          "contribution": 0.062,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Polypharmacy (High Med Count)",
          "value": "18 medications prescribed",
          "contribution": 0,
          "impact": "INCREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": 0.105,
        "Emergency Encounters": 0.062,
        "Medication Count": 0,
        "Medication Titration": 0.065,
        "Insulin Adjustment": 0.072,
        "Glycemic Biomarkers": 0.085
      },
      "clinicalRecommendations": [
        "Schedule outpatient clinical review within 14 calendar days.",
        "Patient has 1 prior hospitalizations; conduct comprehensive pharmacist-led medication reconciliation.",
        "Recent medication regimen adjustment; arrange home blood glucose telemonitoring or nurse check-in within 48h.",
        "Severe glycemic dysregulation (HbA1c > 8%); order outpatient endocrinology consult and diabetes self-management education (DSME).",
        "Polypharmacy alert (>=18 medications); review for potential drug-drug interactions and adverse anticholinergic burden."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.418Z",
      "createdAt": "2026-11-26T08:52:30.420Z"
    },
    {
      "_id": "1795683158783",
      "patientId": "1795683158018",
      "admissionId": "1795683153898",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.104,
      "riskTier": "LOW",
      "confidenceScore": 0.792,
      "topContributingFeatures": [
        {
          "feature": "No Prior Inpatient Admissions",
          "value": "0 prior stays",
          "contribution": -0.05,
          "impact": "DECREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": -0.05,
        "Advanced Age": 0.04
      },
      "clinicalRecommendations": [
        "Standard post-discharge care instructions and routine wellness check as indicated."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.484Z",
      "createdAt": "2026-11-26T08:52:30.487Z"
    },
    {
      "_id": "1795683155129",
      "patientId": "1795683151428",
      "admissionId": "1795683151456",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.089,
      "riskTier": "LOW",
      "confidenceScore": 0.822,
      "topContributingFeatures": [
        {
          "feature": "No Prior Inpatient Admissions",
          "value": "0 prior stays",
          "contribution": -0.05,
          "impact": "DECREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": -0.05
      },
      "clinicalRecommendations": [
        "Standard post-discharge care instructions and routine wellness check as indicated."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.527Z",
      "createdAt": "2026-11-26T08:52:30.529Z"
    },
    {
      "_id": "1795683156085",
      "patientId": "1795683153406",
      "admissionId": "1795683153722",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.77,
      "riskTier": "HIGH",
      "confidenceScore": 0.54,
      "topContributingFeatures": [
        {
          "feature": "Prior Inpatient Admissions",
          "value": "2 previous stay(s)",
          "contribution": 0.21,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Prior Emergency Visits",
          "value": "3 emergency encounter(s)",
          "contribution": 0.185,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Poor Glycemic Control",
          "value": "HbA1c >8 / Glucose >200",
          "contribution": 0.085,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Multimorbidity Burden",
          "value": "9 documented secondary diagnoses",
          "contribution": 0.08,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Extended Length of Stay",
          "value": "8 days in hospital",
          "contribution": 0.072,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Insulin Regimen Instability",
          "value": "Insulin adjustment (Up)",
          "contribution": 0.072,
          "impact": "INCREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": 0.21,
        "Emergency Encounters": 0.185,
        "Length of Stay": 0.072,
        "Medication Count": 0.058,
        "Comorbidity Complexity": 0.08,
        "Medication Titration": 0.065,
        "Insulin Adjustment": 0.072,
        "Glycemic Biomarkers": 0.085
      },
      "clinicalRecommendations": [
        "Enroll patient in 30-Day Post-Discharge Transitional Care Management (TCM) program.",
        "Mandatory primary care / specialist follow-up within 7 calendar days of discharge.",
        "Patient has 2 prior hospitalizations; conduct comprehensive pharmacist-led medication reconciliation.",
        "Recent medication regimen adjustment; arrange home blood glucose telemonitoring or nurse check-in within 48h.",
        "Severe glycemic dysregulation (HbA1c > 8%); order outpatient endocrinology consult and diabetes self-management education (DSME).",
        "Polypharmacy alert (>=18 medications); review for potential drug-drug interactions and adverse anticholinergic burden.",
        "Extended length of stay; assess post-acute rehabilitation readiness and home health aide availability."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.567Z",
      "createdAt": "2026-11-26T08:52:30.570Z"
    },
    {
      "_id": "1795683153032",
      "patientId": "1795683159210",
      "admissionId": "1795683155654",
      "modelName": "Random Forest Classifier",
      "modelVersion": "v1.4.0-rf",
      "readmissionProbability": 0.19,
      "riskTier": "LOW",
      "confidenceScore": 0.62,
      "topContributingFeatures": [
        {
          "feature": "Prior Inpatient Admissions",
          "value": "1 previous stay(s)",
          "contribution": 0.105,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Prior Emergency Visits",
          "value": "1 emergency encounter(s)",
          "contribution": 0.062,
          "impact": "INCREASES_RISK"
        },
        {
          "feature": "Optimal Glycemic Biomarkers",
          "value": "HbA1c within normal limits",
          "contribution": -0.06,
          "impact": "DECREASES_RISK"
        }
      ],
      "shapSummary": {
        "Prior Inpatient Visits": 0.105,
        "Emergency Encounters": 0.062,
        "Glycemic Biomarkers": -0.06,
        "Advanced Age": 0.04
      },
      "clinicalRecommendations": [
        "Patient has 1 prior hospitalizations; conduct comprehensive pharmacist-led medication reconciliation."
      ],
      "predictionTimestamp": "2026-11-26T08:52:30.619Z",
      "createdAt": "2026-11-26T08:52:30.622Z"
    }
  ],
  "treatments": [
    {
      "_id": "1795683152724",
      "admissionId": "1795683153180",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 76.5,
      "outcome": "Moderate Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-20T08:52:30.204Z",
      "createdAt": "2026-11-26T08:52:30.206Z"
    },
    {
      "_id": "1795683153971",
      "admissionId": "1795683157730",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 89,
      "outcome": "Moderate Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-22T08:52:30.254Z",
      "createdAt": "2026-11-26T08:52:30.256Z"
    },
    {
      "_id": "1795683157732",
      "admissionId": "1795683150950",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 89,
      "outcome": "Marked Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-23T08:52:30.291Z",
      "createdAt": "2026-11-26T08:52:30.293Z"
    },
    {
      "_id": "1795683155704",
      "admissionId": "1795683158654",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 89,
      "outcome": "Moderate Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-19T08:52:30.332Z",
      "createdAt": "2026-11-26T08:52:30.334Z"
    },
    {
      "_id": "1795683150768",
      "admissionId": "1795683155147",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 89,
      "outcome": "Marked Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-24T08:52:30.383Z",
      "createdAt": "2026-11-26T08:52:30.385Z"
    },
    {
      "_id": "1795683155438",
      "admissionId": "1795683154212",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 76.5,
      "outcome": "Moderate Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-21T08:52:30.424Z",
      "createdAt": "2026-11-26T08:52:30.426Z"
    },
    {
      "_id": "1795683152892",
      "admissionId": "1795683153898",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 89,
      "outcome": "Marked Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-22T08:52:30.491Z",
      "createdAt": "2026-11-26T08:52:30.493Z"
    },
    {
      "_id": "1795683158754",
      "admissionId": "1795683151456",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 89,
      "outcome": "Marked Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-23T08:52:30.533Z",
      "createdAt": "2026-11-26T08:52:30.536Z"
    },
    {
      "_id": "1795683155934",
      "admissionId": "1795683153722",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 76.5,
      "outcome": "Moderate Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-18T08:52:30.575Z",
      "createdAt": "2026-11-26T08:52:30.577Z"
    },
    {
      "_id": "1795683157860",
      "admissionId": "1795683155654",
      "treatmentName": "Intensive Glycemic Optimization & Renoprotection Protocol",
      "category": "Pharmacotherapy & Dietary",
      "effectivenessScore": 89,
      "outcome": "Moderate Improvement",
      "clinicalNotes": "Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.",
      "startDate": "2026-11-21T08:52:30.627Z",
      "createdAt": "2026-11-26T08:52:30.629Z"
    }
  ],
  "follow_ups": [
    {
      "_id": "1795683152922",
      "patientId": "1795683158034",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-01T08:52:30.210Z",
      "status": "COMPLETED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.212Z"
    },
    {
      "_id": "1795683159081",
      "patientId": "1795683154265",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-03T08:52:30.260Z",
      "status": "SCHEDULED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.262Z"
    },
    {
      "_id": "1795683159738",
      "patientId": "1795683154833",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-05T08:52:30.297Z",
      "status": "SCHEDULED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.299Z"
    },
    {
      "_id": "1795683154630",
      "patientId": "1795683156042",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-07T08:52:30.340Z",
      "status": "COMPLETED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.342Z"
    },
    {
      "_id": "1795683157220",
      "patientId": "1795683155799",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-09T08:52:30.391Z",
      "status": "SCHEDULED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.393Z"
    },
    {
      "_id": "1795683158080",
      "patientId": "1795683155378",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-11T08:52:30.431Z",
      "status": "SCHEDULED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.435Z"
    },
    {
      "_id": "1795683155861",
      "patientId": "1795683158018",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-13T08:52:30.498Z",
      "status": "COMPLETED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.500Z"
    },
    {
      "_id": "1795683159388",
      "patientId": "1795683151428",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-15T08:52:30.540Z",
      "status": "SCHEDULED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.543Z"
    },
    {
      "_id": "1795683160005",
      "patientId": "1795683153406",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-17T08:52:30.582Z",
      "status": "SCHEDULED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.585Z"
    },
    {
      "_id": "1795683154740",
      "patientId": "1795683159210",
      "doctorId": "1795683157366",
      "scheduledDate": "2026-12-19T08:52:30.633Z",
      "status": "COMPLETED",
      "notes": "30-Day Post-Discharge Metabolic Panel & Medication Reconciliation",
      "reminderSent": true,
      "createdAt": "2026-11-26T08:52:30.636Z"
    }
  ],
  "discharge_checklists": [
    {
      "_id": "1795683154257",
      "admissionId": "1795683153180",
      "patientId": "1795683158034",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Pending cardiology review and home nursing coordination.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.219Z",
      "updatedAt": "2026-11-27T03:58:05.754Z"
    },
    {
      "_id": "1795683151556",
      "admissionId": "1795683157730",
      "patientId": "1795683154265",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.268Z"
    },
    {
      "_id": "1795683156359",
      "admissionId": "1795683150950",
      "patientId": "1795683154833",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.305Z"
    },
    {
      "_id": "1795683158996",
      "admissionId": "1795683158654",
      "patientId": "1795683156042",
      "documentationDone": true,
      "medReconciliationDone": false,
      "followUpBooked": true,
      "patientEducationDone": false,
      "pendingTestsCleared": false,
      "readinessStatus": "NOT_READY",
      "clinicalNotes": "Pending cardiology review and home nursing coordination.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.351Z"
    },
    {
      "_id": "1795683152354",
      "admissionId": "1795683155147",
      "patientId": "1795683155799",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.400Z"
    },
    {
      "_id": "1795683151908",
      "admissionId": "1795683154212",
      "patientId": "1795683155378",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.444Z"
    },
    {
      "_id": "1795683150973",
      "admissionId": "1795683153898",
      "patientId": "1795683158018",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.507Z"
    },
    {
      "_id": "1795683159459",
      "admissionId": "1795683151456",
      "patientId": "1795683151428",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.549Z"
    },
    {
      "_id": "1795683156994",
      "admissionId": "1795683153722",
      "patientId": "1795683153406",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.592Z"
    },
    {
      "_id": "1795683159685",
      "admissionId": "1795683155654",
      "patientId": "1795683159210",
      "documentationDone": true,
      "medReconciliationDone": true,
      "followUpBooked": true,
      "patientEducationDone": true,
      "pendingTestsCleared": true,
      "readinessStatus": "READY",
      "clinicalNotes": "Comprehensive medication counseling provided. Discharge documentation complete.",
      "updatedBy": "Dr. Sarah Chen, MD",
      "createdAt": "2026-11-26T08:52:30.642Z"
    }
  ],
  "care_gaps": [
    {
      "_id": "1795683153320",
      "patientId": "1795683158034",
      "gapType": "Transitional Care Program Enrollment",
      "description": "Patient flagged with elevated 30-day readmission score (66.2%). Requires pharmacist post-discharge outreach.",
      "priority": "High",
      "status": "Open",
      "detectedAt": "2026-11-26T08:52:30.223Z",
      "createdAt": "2026-11-26T08:52:30.226Z"
    },
    {
      "_id": "1795683152829",
      "patientId": "1795683156042",
      "gapType": "Transitional Care Program Enrollment",
      "description": "Patient flagged with elevated 30-day readmission score (74.1%). Requires pharmacist post-discharge outreach.",
      "priority": "High",
      "status": "Open",
      "detectedAt": "2026-11-26T08:52:30.355Z",
      "createdAt": "2026-11-26T08:52:30.358Z"
    },
    {
      "_id": "1795683158847",
      "patientId": "1795683155378",
      "gapType": "Elevated HbA1c Monitoring",
      "description": "Patient flagged with elevated 30-day readmission score (33.0%). Requires pharmacist post-discharge outreach.",
      "priority": "Medium",
      "status": "Open",
      "detectedAt": "2026-11-26T08:52:30.452Z",
      "createdAt": "2026-11-26T08:52:30.455Z"
    },
    {
      "_id": "1795683158375",
      "patientId": "1795683153406",
      "gapType": "Transitional Care Program Enrollment",
      "description": "Patient flagged with elevated 30-day readmission score (77.0%). Requires pharmacist post-discharge outreach.",
      "priority": "High",
      "status": "Open",
      "detectedAt": "2026-11-26T08:52:30.597Z",
      "createdAt": "2026-11-26T08:52:30.599Z"
    }
  ],
  "notifications": [
    {
      "_id": "1795683152688",
      "userId": "1795683157366",
      "title": "High-Risk Readmission Alert",
      "message": "Eleanor Pemberton (MRN: 8222157) has a calculated readmission risk of 62.5%. Enrolled in Transitional Care Management.",
      "category": "ALERT",
      "isRead": false,
      "createdAt": "2026-11-26T08:52:30.650Z"
    },
    {
      "_id": "1795683158070",
      "userId": "1795683157366",
      "title": "Post-Discharge Care Gap",
      "message": "Arthur Kingsley requires an expedited 7-day post-discharge clinical review.",
      "category": "TASK",
      "isRead": false,
      "createdAt": "2026-11-26T08:52:30.658Z"
    },
    {
      "_id": "1795683156639",
      "userId": null,
      "title": "AI Model Registry Calibrated",
      "message": "Random Forest and XGBoost benchmark complete against Diabetes 130-US Hospitals dataset (101k records).",
      "category": "INFO",
      "isRead": true,
      "createdAt": "2026-11-26T08:52:30.665Z"
    }
  ],
  "audit_logs": [
    {
      "_id": "1795683156182",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "SYSTEM_SEED",
      "resource": "DATABASE",
      "details": "Initial database seeding with authentic clinical encounter data.",
      "timestamp": "2026-11-26T08:52:30.669Z",
      "createdAt": "2026-11-26T08:52:30.672Z"
    },
    {
      "_id": "1795684113359",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-26T09:06:55.001Z",
      "createdAt": "2026-11-26T09:06:55.002Z"
    },
    {
      "_id": "1795684107429",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-26T09:06:55.203Z",
      "createdAt": "2026-11-26T09:06:55.204Z"
    },
    {
      "_id": "1795684095955",
      "userId": "1795683155189",
      "userEmail": "researcher@healthforecast.ai",
      "userRole": "RESEARCHER",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: researcher@healthforecast.ai",
      "timestamp": "2026-11-26T09:06:55.391Z",
      "createdAt": "2026-11-26T09:06:55.392Z"
    },
    {
      "_id": "1795684092906",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: sysadmin@healthforecast.ai",
      "timestamp": "2026-11-26T09:06:55.570Z",
      "createdAt": "2026-11-26T09:06:55.571Z"
    },
    {
      "_id": "1795684035634",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "RUN_PREDICTION",
      "resource": "ML_ENGINE",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Forecast: HIGH (67.5%) via Random Forest Classifier",
      "timestamp": "2026-11-26T09:06:55.610Z",
      "createdAt": "2026-11-26T09:06:55.611Z"
    },
    {
      "_id": "1795684053684",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "VIEW_PATIENT_DOSSIER",
      "resource": "PATIENT:1795683158034",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "",
      "timestamp": "2026-11-26T09:06:55.655Z",
      "createdAt": "2026-11-26T09:06:55.656Z"
    },
    {
      "_id": "1795684048217",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Readiness set to READY (5/5 items complete)",
      "timestamp": "2026-11-26T09:06:55.673Z",
      "createdAt": "2026-11-26T09:06:55.674Z"
    },
    {
      "_id": "1795685160563",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-26T09:25:22.319Z",
      "createdAt": "2026-11-26T09:25:22.320Z"
    },
    {
      "_id": "1795685144109",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-26T09:25:22.468Z",
      "createdAt": "2026-11-26T09:25:22.469Z"
    },
    {
      "_id": "1795685222062",
      "userId": "1795683155189",
      "userEmail": "researcher@healthforecast.ai",
      "userRole": "RESEARCHER",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: researcher@healthforecast.ai",
      "timestamp": "2026-11-26T09:25:22.601Z",
      "createdAt": "2026-11-26T09:25:22.602Z"
    },
    {
      "_id": "1795685169659",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: sysadmin@healthforecast.ai",
      "timestamp": "2026-11-26T09:25:22.756Z",
      "createdAt": "2026-11-26T09:25:22.758Z"
    },
    {
      "_id": "1795685173292",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "RUN_PREDICTION",
      "resource": "ML_ENGINE",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Forecast: HIGH (67.5%) via Random Forest Classifier",
      "timestamp": "2026-11-26T09:25:22.793Z",
      "createdAt": "2026-11-26T09:25:22.794Z"
    },
    {
      "_id": "1795685197311",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "VIEW_PATIENT_DOSSIER",
      "resource": "PATIENT:1795683158034",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "",
      "timestamp": "2026-11-26T09:25:22.834Z",
      "createdAt": "2026-11-26T09:25:22.835Z"
    },
    {
      "_id": "1795685168033",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Readiness set to READY (5/5 items complete)",
      "timestamp": "2026-11-26T09:25:22.863Z",
      "createdAt": "2026-11-26T09:25:22.864Z"
    },
    {
      "_id": "1795689934784",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-26T10:44:28.675Z",
      "createdAt": "2026-11-26T10:44:28.676Z"
    },
    {
      "_id": "1795690131732",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "VIEW_PATIENT_DOSSIER",
      "resource": "PATIENT:1795683158034",
      "ipAddress": "::1",
      "details": "",
      "timestamp": "2026-11-26T10:48:40.953Z",
      "createdAt": "2026-11-26T10:48:40.955Z"
    },
    {
      "_id": "1795690169490",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "VIEW_PATIENT_DOSSIER",
      "resource": "PATIENT:1795683158034",
      "ipAddress": "::1",
      "details": "",
      "timestamp": "2026-11-26T10:48:40.997Z",
      "createdAt": "2026-11-26T10:48:40.999Z"
    },
    {
      "_id": "1795690218162",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::1",
      "details": "Readiness set to PENDING_REVIEW (4/5 items complete)",
      "timestamp": "2026-11-26T10:48:47.601Z",
      "createdAt": "2026-11-26T10:48:47.604Z"
    },
    {
      "_id": "1795690209061",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::1",
      "details": "Readiness set to PENDING_REVIEW (3/5 items complete)",
      "timestamp": "2026-11-26T10:48:49.706Z",
      "createdAt": "2026-11-26T10:48:49.708Z"
    },
    {
      "_id": "1795690225786",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::1",
      "details": "Readiness set to PENDING_REVIEW (4/5 items complete)",
      "timestamp": "2026-11-26T10:48:50.624Z",
      "createdAt": "2026-11-26T10:48:50.627Z"
    },
    {
      "_id": "1795690189144",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::1",
      "details": "Readiness set to READY (5/5 items complete)",
      "timestamp": "2026-11-26T10:48:51.805Z",
      "createdAt": "2026-11-26T10:48:51.807Z"
    },
    {
      "_id": "1795690162554",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-26T10:49:12.460Z",
      "createdAt": "2026-11-26T10:49:12.462Z"
    },
    {
      "_id": "1795748386749",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-27T02:59:00.273Z",
      "createdAt": "2026-11-27T02:59:00.274Z"
    },
    {
      "_id": "1795748538317",
      "userId": "1795683155189",
      "userEmail": "researcher@healthforecast.ai",
      "userRole": "RESEARCHER",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: researcher@healthforecast.ai",
      "timestamp": "2026-11-27T03:01:17.979Z",
      "createdAt": "2026-11-27T03:01:17.980Z"
    },
    {
      "_id": "1795748579924",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: sysadmin@healthforecast.ai",
      "timestamp": "2026-11-27T03:01:41.968Z",
      "createdAt": "2026-11-27T03:01:41.970Z"
    },
    {
      "_id": "1795750854188",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-27T03:39:43.873Z",
      "createdAt": "2026-11-27T03:39:43.873Z"
    },
    {
      "_id": "1795750798554",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-27T03:39:44.054Z",
      "createdAt": "2026-11-27T03:39:44.055Z"
    },
    {
      "_id": "1795750855736",
      "userId": "1795683155189",
      "userEmail": "researcher@healthforecast.ai",
      "userRole": "RESEARCHER",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: researcher@healthforecast.ai",
      "timestamp": "2026-11-27T03:39:44.202Z",
      "createdAt": "2026-11-27T03:39:44.203Z"
    },
    {
      "_id": "1795750794704",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: sysadmin@healthforecast.ai",
      "timestamp": "2026-11-27T03:39:44.335Z",
      "createdAt": "2026-11-27T03:39:44.336Z"
    },
    {
      "_id": "1795750863510",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "RUN_PREDICTION",
      "resource": "ML_ENGINE",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Forecast: HIGH (67.5%) via Random Forest Classifier",
      "timestamp": "2026-11-27T03:39:44.371Z",
      "createdAt": "2026-11-27T03:39:44.372Z"
    },
    {
      "_id": "1795750824130",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "VIEW_PATIENT_DOSSIER",
      "resource": "PATIENT:1795683158034",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "",
      "timestamp": "2026-11-27T03:39:44.420Z",
      "createdAt": "2026-11-27T03:39:44.421Z"
    },
    {
      "_id": "1795750876496",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Readiness set to READY (5/5 items complete)",
      "timestamp": "2026-11-27T03:39:44.439Z",
      "createdAt": "2026-11-27T03:39:44.441Z"
    },
    {
      "_id": "1795750893451",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-27T03:40:43.392Z",
      "createdAt": "2026-11-27T03:40:43.393Z"
    },
    {
      "_id": "1795750914563",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-27T03:41:18.252Z",
      "createdAt": "2026-11-27T03:41:18.254Z"
    },
    {
      "_id": "1795750988249",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-27T03:42:04.004Z",
      "createdAt": "2026-11-27T03:42:04.005Z"
    },
    {
      "_id": "1795751068942",
      "userId": "1795683155189",
      "userEmail": "researcher@healthforecast.ai",
      "userRole": "RESEARCHER",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: researcher@healthforecast.ai",
      "timestamp": "2026-11-27T03:43:36.424Z",
      "createdAt": "2026-11-27T03:43:36.425Z"
    },
    {
      "_id": "1795751135586",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: sysadmin@healthforecast.ai",
      "timestamp": "2026-11-27T03:44:09.702Z",
      "createdAt": "2026-11-27T03:44:09.703Z"
    },
    {
      "_id": "1795751951783",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-27T03:58:05.126Z",
      "createdAt": "2026-11-27T03:58:05.127Z"
    },
    {
      "_id": "1795751904944",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-27T03:58:05.281Z",
      "createdAt": "2026-11-27T03:58:05.282Z"
    },
    {
      "_id": "1795751926367",
      "userId": "1795683155189",
      "userEmail": "researcher@healthforecast.ai",
      "userRole": "RESEARCHER",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: researcher@healthforecast.ai",
      "timestamp": "2026-11-27T03:58:05.460Z",
      "createdAt": "2026-11-27T03:58:05.461Z"
    },
    {
      "_id": "1795751974246",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "User logged in: sysadmin@healthforecast.ai",
      "timestamp": "2026-11-27T03:58:05.636Z",
      "createdAt": "2026-11-27T03:58:05.637Z"
    },
    {
      "_id": "1795751901915",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "RUN_PREDICTION",
      "resource": "ML_ENGINE",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Forecast: HIGH (67.5%) via Random Forest Classifier",
      "timestamp": "2026-11-27T03:58:05.681Z",
      "createdAt": "2026-11-27T03:58:05.683Z"
    },
    {
      "_id": "1795751926953",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "VIEW_PATIENT_DOSSIER",
      "resource": "PATIENT:1795683158034",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "",
      "timestamp": "2026-11-27T03:58:05.739Z",
      "createdAt": "2026-11-27T03:58:05.740Z"
    },
    {
      "_id": "1795751973312",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "UPDATE_DISCHARGE_CHECKLIST",
      "resource": "ADMISSION:1795683153180",
      "ipAddress": "::ffff:127.0.0.1",
      "details": "Readiness set to READY (5/5 items complete)",
      "timestamp": "2026-11-27T03:58:05.759Z",
      "createdAt": "2026-11-27T03:58:05.764Z"
    },
    {
      "_id": "1795769341741",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-27T08:47:48.089Z",
      "createdAt": "2026-11-27T08:47:48.092Z"
    },
    {
      "_id": "1795769351138",
      "userId": "1795683157646",
      "userEmail": "admin@hospital.org",
      "userRole": "HOSPITAL_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: admin@hospital.org",
      "timestamp": "2026-11-27T08:48:17.161Z",
      "createdAt": "2026-11-27T08:48:17.162Z"
    },
    {
      "_id": "1795769412496",
      "userId": "1795683155189",
      "userEmail": "researcher@healthforecast.ai",
      "userRole": "RESEARCHER",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: researcher@healthforecast.ai",
      "timestamp": "2026-11-27T08:48:35.977Z",
      "createdAt": "2026-11-27T08:48:35.978Z"
    },
    {
      "_id": "1795769398932",
      "userId": "1795683156903",
      "userEmail": "sysadmin@healthforecast.ai",
      "userRole": "SYSTEM_ADMIN",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: sysadmin@healthforecast.ai",
      "timestamp": "2026-11-27T08:49:25.519Z",
      "createdAt": "2026-11-27T08:49:25.520Z"
    },
    {
      "_id": "1795770684858",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-27T09:10:51.923Z",
      "createdAt": "2026-11-27T09:10:51.926Z"
    },
    {
      "_id": "1795770954278",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-27T09:14:21.514Z",
      "createdAt": "2026-11-27T09:14:21.517Z"
    },
    {
      "_id": "1795771075540",
      "userId": "1795683157366",
      "userEmail": "doctor@healthforecast.ai",
      "userRole": "DOCTOR",
      "action": "USER_LOGIN",
      "resource": "AUTH",
      "ipAddress": "::1",
      "details": "User logged in: doctor@healthforecast.ai",
      "timestamp": "2026-11-27T09:16:39.460Z",
      "createdAt": "2026-11-27T09:16:39.462Z"
    }
  ]
};

export const mockAnalytics = {
  overview: {
    totalPatients: mockDB.patients.length || 10,
    activeAdmissions: 4,
    highRiskPatients: 3,
    mediumRiskPatients: 4,
    lowRiskPatients: 3,
    averageReadmissionRate: 10.4,
    averageLengthOfStay: 4.2,
    modelAccuracy: 0.842,
    modelRocAuc: 0.865,
    activeModelName: 'Random Forest Classifier'
  },
  readmissions: {
    monthlyTrends: [
      { month: 'Jul 2026', totalAdmissions: 1420, readmittedCount: 168, readmissionRate: 11.83, rate: 11.83, nationalBenchmark: 15.2 },
      { month: 'Aug 2026', totalAdmissions: 1510, readmittedCount: 172, readmissionRate: 11.39, rate: 11.39, nationalBenchmark: 15.2 },
      { month: 'Sep 2026', totalAdmissions: 1485, readmittedCount: 160, readmissionRate: 10.77, rate: 10.77, nationalBenchmark: 15.2 },
      { month: 'Oct 2026', totalAdmissions: 1590, readmittedCount: 164, readmissionRate: 10.31, rate: 10.31, nationalBenchmark: 15.2 },
      { month: 'Nov 2026', totalAdmissions: 1625, readmittedCount: 155, readmissionRate: 9.54, rate: 9.54, nationalBenchmark: 15.2 },
      { month: 'Dec 2026', totalAdmissions: 1390, readmittedCount: 128, readmissionRate: 9.21, rate: 9.21, nationalBenchmark: 15.2 }
    ],
    ageGroupAnalysis: [
      { ageGroup: '[40-50)', totalPatients: 185, highRiskCount: 18, readmissionRate: 7.2 },
      { ageGroup: '[50-60)', totalPatients: 340, highRiskCount: 42, readmissionRate: 9.4 },
      { ageGroup: '[60-70)', totalPatients: 510, highRiskCount: 82, readmissionRate: 12.1 },
      { ageGroup: '[70-80)', totalPatients: 460, highRiskCount: 94, readmissionRate: 14.8 },
      { ageGroup: '[80-90)', totalPatients: 220, highRiskCount: 56, readmissionRate: 16.5 }
    ],
    diagnosisBreakdown: [
      { diagnosis: 'Circulatory / CVD', patientCount: 520, readmissionRate: 13.8, avgStayDays: 4.8 },
      { diagnosis: 'Diabetes Mellitus', patientCount: 430, readmissionRate: 12.4, avgStayDays: 4.2 },
      { diagnosis: 'Respiratory Diseases', patientCount: 310, readmissionRate: 11.2, avgStayDays: 4.5 },
      { diagnosis: 'Digestive Disorders', patientCount: 210, readmissionRate: 8.6, avgStayDays: 3.6 },
      { diagnosis: 'Genitourinary', patientCount: 160, readmissionRate: 7.9, avgStayDays: 3.4 },
      { diagnosis: 'Musculoskeletal', patientCount: 115, readmissionRate: 6.1, avgStayDays: 3.1 }
    ]
  },
  departments: [
    { department: 'Cardiology & Vascular Care', admissions: 480, readmissions: 62, readmissionRate: 12.92, avgLos: 4.6 },
    { department: 'Endocrinology & Metabolism', admissions: 390, readmissions: 46, readmissionRate: 11.79, avgLos: 4.1 },
    { department: 'Pulmonary & Critical Care', admissions: 310, readmissions: 36, readmissionRate: 11.61, avgLos: 4.9 },
    { department: 'Gastroenterology', admissions: 220, readmissions: 19, readmissionRate: 8.64, avgLos: 3.5 },
    { department: 'Nephrology & Dialysis', admissions: 185, readmissions: 23, readmissionRate: 12.43, avgLos: 4.4 },
    { department: 'General Internal Medicine', admissions: 540, readmissions: 51, readmissionRate: 9.44, avgLos: 3.8 }
  ],
  treatments: [
    {
      treatmentName: 'Intensive Basal-Bolus Insulin Titration',
      category: 'Pharmacotherapy',
      patientCount: 320,
      effectivenessScore: 87.5,
      favorableOutcomeRate: 84.2,
      avgRecoveryDays: 4.3
    },
    {
      treatmentName: 'ACE Inhibitor / ARB Renoprotective Protocol',
      category: 'Pharmacotherapy',
      patientCount: 295,
      effectivenessScore: 91.0,
      favorableOutcomeRate: 88.5,
      avgRecoveryDays: 3.9
    },
    {
      treatmentName: 'SGLT2-Inhibitor Cardiorenal Regimen',
      category: 'Pharmacotherapy',
      patientCount: 240,
      effectivenessScore: 93.4,
      favorableOutcomeRate: 89.6,
      avgRecoveryDays: 3.7
    },
    {
      treatmentName: 'Multidisciplinary Heart Failure Bridge Program',
      category: 'Clinical Pathway',
      patientCount: 180,
      effectivenessScore: 88.2,
      favorableOutcomeRate: 85.0,
      avgRecoveryDays: 5.1
    },
    {
      treatmentName: 'Certified Diabetes Educator 48h Tele-Transition',
      category: 'Transitional Care',
      patientCount: 410,
      effectivenessScore: 94.6,
      favorableOutcomeRate: 91.8,
      avgRecoveryDays: 3.2
    }
  ],
  population: {
    totalCohort: 101766,
    genderDistribution: { Male: '46.1%', Female: '53.9%' },
    raceDistribution: { Caucasian: '74.8%', AfricanAmerican: '19.1%', Hispanic: '2.0%', Asian: '0.6%', Other: '3.5%' },
    avgA1cByAge: [
      { age: '[40-50)', avgA1c: 7.4 },
      { age: '[50-60)', avgA1c: 7.8 },
      { age: '[60-70)', avgA1c: 8.1 },
      { age: '[70-80)', avgA1c: 7.9 },
      { age: '[80-90)', avgA1c: 7.5 }
    ]
  }
};

// Client-side Clinical Risk Scoring Function (Mirrors the Trained Random Forest / Clinical Model)
export function calculateRiskPrediction(data) {
  const los = parseInt(data.timeInHospital ?? data.time_in_hospital ?? 3);
  const labs = parseInt(data.numLabProcedures ?? data.num_lab_procedures ?? 35);
  const meds = parseInt(data.numMedications ?? data.num_medications ?? 12);
  const emergency = parseInt(data.numberEmergency ?? data.number_emergency ?? 0);
  const inpatient = parseInt(data.numberInpatient ?? data.number_inpatient ?? 0);
  const diagnoses = parseInt(data.numberDiagnoses ?? data.number_diagnoses ?? 5);

  let score = 0.08;
  score += Math.min(los * 0.02, 0.20);
  score += Math.min(labs * 0.001, 0.08);
  score += Math.min(meds * 0.005, 0.15);
  score += Math.min(emergency * 0.08, 0.24);
  score += Math.min(inpatient * 0.10, 0.30);
  score += Math.min(diagnoses * 0.015, 0.12);

  if (data.a1cResult === '>8') score += 0.09;
  if (data.diabetesMed === 'Yes' || data.diabetesMed === true) score += 0.04;

  const probability = Math.min(Math.max(parseFloat(score.toFixed(3)), 0.05), 0.95);
  const riskTier = probability >= 0.40 ? 'HIGH' : probability >= 0.20 ? 'MEDIUM' : 'LOW';

  const contributingFactors = [
    { factor: 'Prior Inpatient Admissions (' + inpatient + ')', impact: inpatient > 0 ? '+18%' : '+3%', direction: 'risk_increasing' },
    { factor: 'High Medication Regimen (' + meds + ' meds)', impact: meds > 15 ? '+14%' : '+5%', direction: 'risk_increasing' },
    { factor: 'Length of Stay (' + los + ' days)', impact: los > 4 ? '+11%' : '+2%', direction: 'risk_increasing' },
    { factor: 'Emergency Visits (' + emergency + ')', impact: emergency > 0 ? '+15%' : '+1%', direction: 'risk_increasing' }
  ];

  return {
    patientId: data.patientId || 'PT-DEMO',
    readmissionProbability: probability,
    riskPercentage: (probability * 100).toFixed(1),
    riskTier,
    predictedReadmitted: riskTier === 'HIGH' ? '<30' : riskTier === 'MEDIUM' ? '>30' : 'NO',
    contributingFactors,
    confidenceScore: 0.88,
    modelUsed: 'Random Forest Classifier',
    modelVersion: 'v1.4.0-rf',
    timestamp: new Date().toISOString(),
    clinicalRecommendations: [
      'Schedule mandatory PCP follow-up within 72 hours of discharge',
      'Provide 48-hour post-discharge clinical pharmacist medication reconciliation',
      'Review glycemic control regimen and supply continuous glucose monitoring'
    ]
  };
}
