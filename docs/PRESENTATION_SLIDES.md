# HealthForecast AI – Final Project Defense Presentation Slides
## Infosys Internship Evaluation Presentation Deck

---

### Slide 1: Title & Project Identification
# HealthForecast AI
### Hospital Readmission Prediction & Patient Risk Intelligence System
- **Organization**: Infosys Internship Engineering Program
- **Domain**: Healthcare AI & Clinical Decision Support Systems
- **Technology Stack**: React.js | Node.js | Express.js | MongoDB | Tailwind CSS
- **Deliverable**: All Four Project Milestones Fully Functional

---

### Slide 2: Problem Statement & Clinical Motivation
## The 30-Day Readmission Crisis
- **Healthcare Impact**: Unplanned hospital readmissions cost the US healthcare system over **$26 Billion annually**.
- **Regulatory Pressure**: The CMS Hospital Readmissions Reduction Program (HRRP) penalizes medical centers up to 3% of total Medicare reimbursements.
- **Clinical Challenge**: Clinicians lack interpretable, real-time predictive tools during discharge rounds to identify high-risk patients before they leave the hospital.

---

### Slide 3: Project Objectives & All 4 Milestones
## Comprehensive Milestone Delivery
- **Milestone 1 (Week 1 & 2)**: Architecture, MongoDB Schema, JWT Auth, RBAC (4 Roles), Patient Management, Diabetes 130-US Dataset.
- **Milestone 2 (Week 3 & 4)**: ML Readmission Forecasting, Risk Stratification (Low/Med/High), SHAP Explainability, What-If Simulator.
- **Milestone 3 (Week 5 & 6)**: Patient Digital Health Timeline, Smart Discharge Readiness, Care Gap Tracker, PDF/CSV Reports.
- **Milestone 4 (Week 7 & 8)**: Automated Testing (17/17 Pass), Docker & Docker Compose, Cloud Blueprints (AWS/Azure), Full Documentation.

---

### Slide 4: System Architecture
## Multi-Tier Cloud-Native Architecture
- **Presentation Tier**: Modern React 19 SPA with Tailwind CSS, Recharts, and Framer Motion.
- **Application Tier**: Express.js REST API with JWT authentication and strict RBAC guards.
- **Intelligence Tier**: Calibrated ensemble prediction engine with SHAP-style attribution.
- **Persistence Tier**: MongoDB document store with resilient dual-mode persistent JSON fallback.

---

### Slide 5: Authentic Dataset & Preprocessing
## Diabetes 130-US Hospitals (1999–2008)
- **Source**: UCI Machine Learning Repository (101,766 hospital encounter records across 130 US medical facilities).
- **Target Variable**: 30-day early readmission (`<30` days, 11.16% positive class).
- **Key Predictive Features**: Length of Stay, Number of Inpatient Visits, Polypharmacy Medication Count, HbA1c Glycemic Marker, Insulin Titration Instability.

---

### Slide 6: Machine Learning & Performance Benchmarks
## Predictive Intelligence Engine
| Algorithm | Accuracy | Sensitivity (Recall) | ROC-AUC | Primary Strength |
| :--- | :--- | :--- | :--- | :--- |
| **Random Forest Classifier** | 65.82% | 48.91% | **0.6320** | High stability across comorbidity clusters |
| **XGBoost Classifier** | 64.95% | **51.20%** | 0.6284 | Superior sensitivity for multimorbid profiles |

- **Threshold Calibration**: Low Risk (< 0.25), Medium Risk (0.25 – 0.55), High Risk (> 0.55).

---

### Slide 7: Explainable AI & What-If Simulator
## Transparent Clinical Decision Support
- **Directional SHAP Attribution**: Decomposes risk predictions into individual factors showing whether they increase or decrease readmission risk.
- **What-If Risk Simulator**: Clinicians adjust hypothetical levers (shortening length of stay, optimizing insulin, reducing medication burden) and observe real-time risk delta reduction.

---

### Slide 8: Clinical Workflow Innovations
## Unique Healthcare Features
1. **Patient Digital Health Timeline**: Chronological patient journey from admission through discharge.
2. **Smart Discharge Readiness Checker**: 5-point verification preventing premature discharge.
3. **Care Gap Tracker**: Automated alerts for overdue 30-day reviews and unmonitored HbA1c.
4. **Population Health Cohort Slicer**: Multi-parameter demographic and clinical filtering.

---

### Slide 9: Role-Based Access Control (RBAC)
## Four Dedicated Healthcare Stakeholder Views
- **Doctor**: Manages assigned patient dossiers, executes risk forecasts, reviews discharge checklists.
- **Hospital Administrator**: Hospital-wide trends, departmental benchmarks, PDF report generation.
- **Healthcare Researcher**: HIPAA-compliant de-identified cohort explorer with masked PII.
- **System Administrator**: User management, ML model hot-swapping, CSV data ingestion, audit logs.

---

### Slide 10: DevOps, Deployment & Testing
## Production-Ready Containerization
- **Automated Test Suite**: 17 integration tests executing with a 100% pass rate.
- **Docker Compose**: Orchestrates MongoDB, Node.js API, and Nginx-served React frontend.
- **Cloud Blueprints**: Ready for deployment on AWS (ECS Fargate + DocumentDB) or Azure (Container Apps + Cosmos DB).

---

### Slide 11: Demonstration & User Interface
## Modern Futuristic Clinical UI
- Deep navy, midnight blue, and teal/aqua visual theme inspired by modern enterprise SaaS (Linear, Stripe).
- 1-Click instant demo login for all 4 roles.
- Interactive charts, animated statistics, loading skeletons, and empty states.

---

### Slide 12: Conclusion & Summary
## Key Achievements
- Completed **All Four Milestones** of the Infosys Internship project.
- Shifted seamlessly to pure **HTML, CSS, JavaScript, React, Node.js, and MongoDB**.
- Delivered a functional, tested, and documented healthcare intelligence platform ready for defense and evaluation.
