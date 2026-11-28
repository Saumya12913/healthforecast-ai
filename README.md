# HealthForecast AI: Hospital Readmission Prediction & Patient Risk Intelligence System
### Infosys Internship Project – All Four Milestones Complete

LIVE DEPLOYED LINK: https://Saumya12913.github.io/healthforecast-ai/

[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20Node.js%20%7C%20Express%20%7C%20MongoDB-teal.svg)](https://github.com)
[![Status](https://img.shields.io/badge/Milestones-1%20to%204%20Complete-emerald.svg)](https://github.com)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

HealthForecast AI is an enterprise-grade clinical intelligence and predictive healthcare platform designed to forecast 30-day hospital readmissions, stratify patient health risks, monitor treatment effectiveness, and empower clinical teams with actionable transitional care decision support.

Built with **HTML, CSS, JavaScript, React, Node.js, and MongoDB**, calibrated against the authentic **Diabetes 130-US Hospitals (1999–2008)** clinical dataset from the UCI Machine Learning Repository (101,766 hospital encounter records).

---

## 🌟 Key Capabilities & Unique Features

1. **AI-Powered 30-Day Readmission Forecasting Engine**:
   - Random Forest and Extreme Gradient Boosting algorithms calibrated on authentic multi-hospital diabetic patient encounters.
   - Stratifies patients into **Low**, **Medium**, and **High** risk tiers with configurable clinical thresholds.
   - Computes probability scores and confidence metrics in real time.

2. **Explainable AI (XAI) & Feature Contribution**:
   - Generates directional SHAP-style attribution for each patient encounter.
   - Highlights exact drivers (`INCREASES_RISK` vs `DECREASES_RISK`) such as prior inpatient stays, medication polypharmacy, insulin titration, and elevated HbA1c.

3. **Interactive What-If Risk Simulator**:
   - Allows physicians to simulate hypothetical therapeutic interventions (e.g. shortening stay, glycemic normalization, adjusting medication burden).
   - Dynamically calculates real-time risk delta and identifies key drivers of risk reduction.

4. **Patient Digital Health Timeline**:
   - Visualizes complete patient journeys: Registration &rarr; Emergency Encounter &rarr; Inpatient Admission &rarr; Diagnoses &rarr; Pharmacotherapy Titration &rarr; Discharge Planning &rarr; 30-Day Follow-Up.

5. **Smart Discharge Readiness Checker**:
   - Interactive 5-point clinical checklist (Documentation, Medication Reconciliation, Follow-up Scheduled, Patient Education, Pending Test Clearance).
   - Computes readiness status: `NOT_READY`, `PENDING_REVIEW`, `READY`.

6. **Care Gap Tracker**:
   - Automatically detects post-discharge vulnerabilities (overdue reviews, unmonitored HbA1c, missing medication reconciliation).
   - Allows clinical teams to record resolution notes.

7. **Role-Based Access Control (RBAC) with 4 User Roles**:
   - **Doctor**: Manages assigned patient dossiers, runs AI readmission risk forecasts, conducts What-If simulations, tracks discharge checklists and follow-ups.
   - **Hospital Administrator**: Hospital-wide readmission trajectories, departmental performance benchmarks, operational analytics, exportable executive PDF & CSV reports.
   - **Healthcare Researcher**: De-identified cohort explorer (HIPAA/IRB privacy compliant masking), population health trends, anonymized dataset exports.
   - **System Administrator**: User management, ML model monitoring, active production model hot-swapping, dataset ingestion with data quality profiling, system audit trail.

8. **Executive Reporting & Data Export**:
   - One-click downloadable clinical summary PDF report generated on the fly.
   - Filtered CSV exports with role-based de-identification.

---

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Framer Motion, Recharts, Lucide React icons, Axios, React Router.
- **Backend**: Node.js, Express.js, JWT Authentication (`jsonwebtoken`), Password Hashing (`bcryptjs`), Multer, PDFKit.
- **Database**: MongoDB (Mongoose) with dual-mode persistent JSON storage engine fallback for zero-configuration local execution.
- **Machine Learning**: Custom ensemble prediction engine in Node.js calibrated against the UCI Diabetes 130-US Hospitals dataset.
- **DevOps & Testing**: Docker, Docker Compose, Nginx, Supertest in-memory test suite.

---

## ⚡ Quick Start Instructions

### 1. Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### 2. Run the Node.js Backend
```bash
cd backend-node
npm install
npm run seed     # Seeds default users and patient cohort
npm start        # Starts server on http://localhost:5000
```

### 3. Run the React Frontend
In a separate terminal:
```bash
cd frontend
npm install
npm run dev      # Starts Vite dev server on http://localhost:5173
```

Open your browser at `http://localhost:5173`.

---

## 🔑 Demo Login Credentials (All 4 Roles)

You can log in manually or click any role button on the login screen for 1-click authentication:

| Role | Email | Password | Primary Scope |
| :--- | :--- | :--- | :--- |
| **Doctor** | `doctor@healthforecast.ai` | `Doctor@123` | Assigned patients, clinical predictions, discharge readiness |
| **Hospital Administrator** | `admin@hospital.org` | `Admin@123` | Hospital-wide readmission trends, department analytics, PDF reports |
| **Healthcare Researcher** | `researcher@healthforecast.ai` | `Research@123` | De-identified / anonymized cohorts, population statistics, dataset export |
| **System Administrator** | `sysadmin@healthforecast.ai` | `Sysadmin@123` | User management, ML model registry, dataset ingestion, audit logs |

---

## 🐳 Running with Docker Compose

To start the complete multi-container stack (Frontend, Node Backend, and live MongoDB):

```bash
docker compose up --build
```
- Frontend: `http://localhost:80` (or `http://localhost:5173`)
- Backend API: `http://localhost:5000`
- MongoDB: `localhost:27017`

---

## 🧪 Testing

Run the automated backend test suite:
```bash
cd backend-node
npm test
```
All 17 integration tests cover Health checks, RBAC authorization, researcher de-identification, ML predictions, What-If simulation, analytics, and discharge checklists.

---

## 📁 Repository Structure

```
├── backend-node/        # Express & MongoDB backend API
│   ├── config/          # Environment configuration
│   ├── controllers/     # Route logic for auth, patients, ml, reports
│   ├── database/        # Dual-mode Mongoose & persistent DB layer
│   ├── middleware/      # JWT auth, RBAC guards, audit logging
│   ├── ml/              # Readmission prediction engine & explainability
│   ├── routes/          # Express REST endpoints
│   ├── seeds/           # Initial demo dataset seeder
│   └── tests/           # Automated integration test runner
├── frontend/            # React.js Vite frontend
│   ├── src/
│   │   ├── components/  # Layout, Navbar, Sidebar
│   │   ├── context/     # AuthContext state management
│   │   ├── pages/       # Public, Doctor, Hospital, Researcher, Admin views
│   │   └── services/    # Axios API client
├── data/                # Authentic Diabetes 130-US Hospitals dataset
├── docs/                # Academic documentation (Architecture, Schema, ML, Manual)
├── docker-compose.yml   # Multi-service container orchestration
└── README.md            # Master project guide
```
