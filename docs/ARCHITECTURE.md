# HealthForecast AI – System Architecture & Technical Design

## 1. High-Level Architecture Overview

HealthForecast AI is designed as a modular, three-tier enterprise healthcare intelligence application adhering to modern cloud-native principles and healthcare privacy regulations (HIPAA/HITECH).

```mermaid
flowchart TD
    subgraph ClientLayer["Presentation Layer (Client)"]
        UI["React.js SPA (Vite + Tailwind CSS)"]
        R1["Doctor Dashboard & Timeline"]
        R2["Hospital Analytics & PDF Reports"]
        R3["Researcher Cohort Explorer"]
        R4["System Admin & Model Registry"]
        UI --> R1
        UI --> R2
        UI --> R3
        UI --> R4
    end

    subgraph GatewayLayer["API Gateway & Security Layer"]
        Proxy["Nginx Reverse Proxy (:80)"]
        AuthMiddleware["JWT Authentication & RBAC Guard"]
        Audit["Audit Logger & HIPAA Anonymizer"]
        Proxy --> AuthMiddleware
        AuthMiddleware --> Audit
    end

    subgraph ServiceLayer["Application & Intelligence Layer (Node.js/Express)"]
        API["Express.js REST API Server (:5000)"]
        MLEngine["ML Readmission Forecasting Engine"]
        XAI["SHAP Feature Explainability Module"]
        WhatIf["What-If Scenario Risk Simulator"]
        ReportEngine["PDFKit & CSV Report Generator"]
        
        API --> MLEngine
        API --> XAI
        API --> WhatIf
        API --> ReportEngine
    end

    subgraph DataLayer["Persistence & Dataset Storage Layer"]
        DB["MongoDB (healthforecast database)"]
        FallbackStore["Resilient Persistent JSON Engine"]
        Dataset["Diabetes 130-US Hospitals Dataset (101k Records)"]
        
        DB -.-> FallbackStore
    end

    ClientLayer --> GatewayLayer
    GatewayLayer --> ServiceLayer
    ServiceLayer --> DataLayer
```

---

## 2. Component Breakdown

### 2.1 Presentation Tier (React.js + Tailwind CSS)
- **Framework**: React 19 with Vite for ultra-fast HMR and optimized production bundling.
- **Styling**: Tailwind CSS configured with a futuristic clinical palette (Deep Navy `#0B132B`, Midnight `#070C1A`, Teal `#0D9488`, Cyan `#06B6D4`).
- **Data Visualization**: Recharts for responsive trajectory charts, age-group histograms, and department benchmarks.
- **State Management**: Centralized `AuthContext` for JWT tokens, authenticated user profile, and role-based route permissions.

### 2.2 Application & Business Logic Tier (Node.js + Express.js)
- **API Framework**: Express.js with modular routing, middleware chaining, and centralized error handling.
- **Security & RBAC**:
  - Passwords hashed with `bcryptjs` (salt rounds: 10).
  - Stateles JSON Web Tokens (JWT) signed with HMAC-SHA256 (`HS256`).
  - Strict middleware guards checking user roles: `DOCTOR`, `HOSPITAL_ADMIN`, `RESEARCHER`, `SYSTEM_ADMIN`.
- **Anonymization Engine**: Automatically intercepts patient records requested by Researchers, replacing names and medical record numbers with synthetic tokens (`De-identified Subject #XXXX`, `ANON-XXXXX`) and redacting contact information.

### 2.3 Machine Learning & Explainable AI Tier
- **Ensemble Inference Engine**: Evaluates 15 clinical encounter features including length of stay, medication burden, previous admissions, and diabetes biomarkers.
- **Directional Attribution (SHAP-style)**: Decomposes the probability score into granular feature contributions, indicating whether each factor increases or decreases readmission risk.
- **What-If Simulation**: In-memory counterfactual engine computing risk reduction deltas when modifying clinical parameters.

### 2.4 Data Tier (MongoDB + Resilient Dual-Mode Engine)
- **Mongoose Schemas**: Strict relational-like validation for Users, Patients, Admissions, Diagnoses, Treatments, FollowUps, CareGaps, Predictions, MLModels, and AuditLogs.
- **Dual-Mode Failover**: Automatically connects to MongoDB if available (`mongodb://localhost:27017` or containerized); seamlessly falls back to a file-backed persistent document store if the local MongoDB daemon is not started.

---

## 3. Data Flow Diagram: Risk Prediction Request

```mermaid
sequenceDiagram
    autonumber
    actor Clinician as Doctor
    participant UI as React Frontend
    participant API as Express API Server
    participant Auth as RBAC Middleware
    participant ML as Risk Engine
    participant DB as MongoDB Store

    Clinician->>UI: Selects Patient & Triggers "Run Prediction"
    UI->>API: POST /api/predictions/predict (Encounter Data + JWT)
    API->>Auth: Verify JWT & Validate Role ('DOCTOR')
    Auth-->>API: Authorized (Doctor ID Verified)
    API->>ML: Evaluate Features (LOS, Inpatient, Meds, HbA1c, Insulin)
    ML->>ML: Compute Logit & Sigmoid Probability
    ML->>ML: Calculate SHAP Contributions & Clinical Recs
    ML-->>API: Prediction Result (Probability, Tier, Factors, Recs)
    API->>DB: Save Prediction Document & Record Audit Log
    API-->>UI: Return Prediction JSON Response
    UI->>Clinician: Render Probability Gauge, Risk Tier & SHAP Bar Chart
```
