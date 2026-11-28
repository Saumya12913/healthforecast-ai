# HealthForecast AI – User Manual & Role Workflows

This guide outlines end-to-end operational instructions for each user role in HealthForecast AI.

---

## 1. Accessing the Platform

1. Open your web browser and navigate to `http://localhost:5173`.
2. Click **Sign In** in the top navigation bar.
3. Use the **1-Click Demo Login** buttons at the bottom of the login card, or enter credentials manually:
   - **Doctor**: `doctor@healthforecast.ai` / `Doctor@123`
   - **Hospital Administrator**: `admin@hospital.org` / `Admin@123`
   - **Healthcare Researcher**: `researcher@healthforecast.ai` / `Research@123`
   - **System Administrator**: `sysadmin@healthforecast.ai` / `Sysadmin@123`

---

## 2. Role 1: Doctor Workflow

### 2.1 Doctor Dashboard
- Review assigned patient count, high-risk alerts, and upcoming 30-day follow-up appointments.
- Click any patient in the **High-Risk Readmission Alerts** panel to open their full clinical dossier.

### 2.2 My Patients & Patient Dossier
- Search patients by name, Medical Record Number (MRN), or primary diagnosis.
- Click **View Dossier** to examine the **Patient Digital Health Timeline**, viewing the patient's chronological trajectory from admission to discharge.

### 2.3 Running an AI Risk Prediction
1. Navigate to **Risk Prediction** in the sidebar.
2. Select a patient or adjust clinical parameters (Length of Stay, Inpatient Visits, HbA1c, Insulin).
3. Click **Execute AI Readmission Forecast**.
4. Examine the **Readmission Probability Gauge**, **Risk Tier**, **SHAP Feature Contribution Bar Chart**, and **Clinical Decision Support Recommendations**.

### 2.4 What-If Risk Simulator
1. Navigate to **What-If Simulator**.
2. Adjust hypothetical interventions (e.g. shortening stay from 7 to 3 days, titrating insulin, improving HbA1c).
3. Observe real-time **Risk Delta** percentage and review key drivers of risk reduction.

### 2.5 Smart Discharge Readiness & Follow-up Scheduling
1. Navigate to **Discharge Readiness**.
2. Verify the 5-point checklist (Documentation, Med Reconciliation, Follow-up Booked, Patient Education, Pending Tests).
3. Update status to `READY` when all items are satisfied.
4. Schedule post-discharge clinical follow-ups in the **Follow-ups** tab.

---

## 3. Role 2: Hospital Administrator Workflow

### 3.1 Executive Hospital Dashboard
- Monitor hospital-wide 30-day readmission rate (Target: < 12.8% CMS benchmark).
- Track active admissions and bed occupancy across medical departments.

### 3.2 Departmental Analytics
- Compare readmission rates across **Cardiology**, **Endocrinology**, **Pulmonary**, **Gastroenterology**, and **Internal Medicine**.
- Identify departments requiring additional transitional care nurse staffing.

### 3.3 Report Generation
1. Navigate to **Report Generator**.
2. Click **Download Executive Clinical Report (PDF)** to receive a formal formatted quality summary.
3. Click **Export Patient Intelligence (CSV)** to download spreadsheet records.

---

## 4. Role 3: Healthcare Researcher Workflow

### 4.1 De-Identified Cohort Explorer
- Browse the patient cohort with complete PII redaction:
  - Names replaced with `De-identified Subject #XXXX`
  - MRNs converted to anonymous tokens (`ANON-XXXXX`)
  - Phone numbers and emergency contacts protected under HIPAA/IRB rules.

### 4.2 Population Health Analytics
- Slice patient data by **Age Group** (`[50-60)`, `[60-70)`, `[70-80)`), **Gender**, and **Primary Diagnosis Category**.
- Analyze readmission prevalence correlations across diabetic sub-populations.

### 4.3 Research Dataset Export
- Download de-identified research datasets as clean CSV files for external biostatistical analysis.

---

## 5. Role 4: System Administrator Workflow

### 5.1 User Management
- View all platform users, create new clinician accounts, modify assigned departments, and activate or deactivate access.

### 5.2 AI Model Registry & Monitoring
- Inspect real-time performance metrics (Accuracy, Precision, Recall, F1, ROC-AUC) for both **Random Forest** and **XGBoost**.
- Click **Activate Engine** to hot-swap the active production model across the entire platform.

### 5.3 Dataset Ingestion & Validation
- Ingest new clinical encounter CSV files using the drag-and-drop file uploader.
- Review automatic validation reports detailing total rows, missing value percentages, duplicate detection, and schema compliance.

### 5.4 System Audit Trail
- Monitor complete security and compliance audit logs detailing timestamp, user, action, affected resource, and client IP address.
