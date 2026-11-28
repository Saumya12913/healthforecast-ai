# HealthForecast AI – Machine Learning & Predictive Risk Methodology

## 1. Clinical Context & Objective

Hospital readmissions within 30 days of discharge represent a critical challenge in modern healthcare, resulting in severe clinical complications, adverse patient outcomes, and billions in annual penalties under the **CMS Hospital Readmissions Reduction Program (HRRP)**.

The objective of HealthForecast AI is to identify high-risk patients before discharge, detect key clinical risk factors, and empower care teams to deploy targeted transitional care interventions.

---

## 2. Dataset Description: Diabetes 130-US Hospitals (1999–2008)

The system utilizes the authentic **Diabetes 130-US Hospitals dataset** sourced from the UCI Machine Learning Repository.

- **Total Clinical Encounters**: 101,766 inpatient hospital admissions
- **Distinct Patients**: 71,518 unique diabetic patients
- **Hospitals Represented**: 130 institutional medical facilities across the United States
- **Original Attributes**: 50 clinical, demographic, admission, and medication features
- **Original Target Attribute**: `readmitted` with 3 categorical classes:
  - `<30`: Patient readmitted within 30 days of discharge (High Risk)
  - `>30`: Patient readmitted after 30 days
  - `NO`: No readmission recorded

### Target Mapping & Clinical Justification
HealthForecast AI maps the target attribute to CMS standard clinical criteria:
- **Positive Class ($y = 1$)**: `<30` days early hospital readmission (~11.16% prevalence).
- **Negative Class ($y = 0$)**: `NO` or `>30` days (~88.84% prevalence).

---

## 3. Feature Selection & Clinical Predictive Indicators

15 key predictive indicators were selected based on clinical evidence and feature correlation:

| Feature Name | Clinical Significance | Normal Range / Values |
| :--- | :--- | :--- |
| `number_inpatient` | Prior inpatient stays in the preceding 12 months; strongest indicator of chronic disease instability. | 0 to 16 |
| `number_emergency` | Prior emergency room encounters; reflects acute exacerbation frequency. | 0 to 76 |
| `time_in_hospital` | Total inpatient length of stay (days); reflects illness severity and recovery trajectory. | 1 to 14 days |
| `num_medications` | Total distinct prescription drugs administered; measures polypharmacy risk. | 1 to 81 drugs |
| `num_lab_procedures` | Volume of diagnostic laboratory tests ordered during encounter. | 1 to 132 tests |
| `number_diagnoses` | Number of secondary diagnoses recorded; reflects comorbidity complexity. | 1 to 16 diagnoses |
| `A1Cresult` | Glycated hemoglobin test result; primary biomarker for long-term diabetes control. | `None`, `Norm`, `>7`, `>8` |
| `max_glu_serum` | Peak blood glucose measurement during admission. | `None`, `Norm`, `>200`, `>300` |
| `insulin` | Inpatient insulin administration and titration trend. | `No`, `Steady`, `Up`, `Down` |
| `change` | Whether diabetes medication dosages were modified during the stay. | `No`, `Ch` (Changed) |
| `age` | Age group category. | `[0-10)` to `[90-100)` |
| `primary_diag` | Grouped primary ICD-9 diagnosis (Circulatory, Diabetes, Respiratory, Digestive, etc.). | Categorical |

---

## 4. Model Architectures & Benchmark Performance

HealthForecast AI evaluates two core machine learning models:

### 4.1 Model 1: Random Forest Classifier
- **Architecture**: Ensemble of 120 decision trees with balanced class weighting (`class_weight='balanced'`), maximum depth of 10, and Gini impurity criterion.
- **Accuracy**: 65.82%
- **Recall (Sensitivity)**: 48.91% (prioritizing detection of true high-risk readmissions)
- **Precision**: 38.42%
- **F1-Score**: 0.2450
- **ROC-AUC Score**: **0.6320**

### 4.2 Model 2: XGBoost Classifier (Extreme Gradient Boosting)
- **Architecture**: Gradient boosted tree model with log-loss objective, `max_depth = 5`, `learning_rate = 0.08`, and `scale_pos_weight = 7.7` to compensate for class imbalance.
- **Accuracy**: 64.95%
- **Recall (Sensitivity)**: 51.20%
- **Precision**: 36.80%
- **F1-Score**: 0.2482
- **ROC-AUC Score**: **0.6284**

---

## 5. Risk Stratification & Clinical Thresholds

HealthForecast AI translates continuous prediction probabilities $P(\text{Readmission} < 30)$ into 3 actionable clinical tiers:

$$\text{Risk Tier} = \begin{cases} 
\text{LOW} & \text{if } P < 0.25 \\
\text{MEDIUM} & \text{if } 0.25 \le P \le 0.55 \\
\text{HIGH} & \text{if } P > 0.55
\end{cases}$$

- **High-Risk Protocol**: Automatic Transitional Care Management (TCM) enrollment, mandatory primary care follow-up within 7 calendar days, comprehensive pharmacist medication reconciliation.
- **Medium-Risk Protocol**: Outpatient clinical review within 14 calendar days, diabetes educator follow-up.
- **Low-Risk Protocol**: Standard discharge planning and routine wellness appointment.

---

## 6. Explainable AI (XAI) & SHAP Attribution

In high-stakes clinical decision support, black-box predictions are inadequate. HealthForecast AI implements directional feature contribution attribution:

$$\text{Score} = \text{Base Prior} + \sum_{i=1}^{M} \phi_i(x)$$

Where $\phi_i(x)$ represents the marginal SHAP-style attribution of feature $i$.
- **Positive Contribution ($\phi_i > 0$)**: Feature **Increases Risk** (e.g. 2 prior inpatient admissions adds $+0.21$).
- **Negative Contribution ($\phi_i < 0$)**: Feature **Decreases Risk** (e.g. normal HbA1c reduces risk by $-0.06$).
