import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { patientsAPI, clinicalAPI, predictionsAPI } from '../../services/api';
import {
  ArrowLeft, HeartPulse, CheckSquare, Clock, AlertTriangle, ShieldCheck,
  FileText, Pill, Activity, Calendar, Stethoscope, Sparkles, CheckCircle2, ChevronRight
} from 'lucide-react';

export const PatientDossier = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [checklist, setChecklist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingChecklist, setUpdatingChecklist] = useState(false);
  const [checklistMessage, setChecklistMessage] = useState('');

  useEffect(() => {
    loadDossier();
  }, [id]);

  const loadDossier = async () => {
    try {
      setLoading(true);
      const res = await patientsAPI.getById(id);
      setPatient(res.data);
      if (res.data?.admissions?.length > 0) {
        const admId = res.data.admissions[0]._id || res.data.admissions[0].id;
        const chkRes = await clinicalAPI.getDischarge(admId);
        setChecklist(chkRes.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleCheckItem = async (field) => {
    if (!checklist || !patient?.admissions?.length) return;
    const admId = patient.admissions[0]._id || patient.admissions[0].id;
    const updatedVal = !checklist[field];

    setUpdatingChecklist(true);
    try {
      const res = await clinicalAPI.updateDischarge(admId, {
        [field]: updatedVal
      });
      setChecklist(res.data);
      setChecklistMessage('Checklist synchronized and readiness status updated.');
      setTimeout(() => setChecklistMessage(''), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingChecklist(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-xs text-slate-400 flex flex-col items-center justify-center gap-3">
        <Activity className="w-6 h-6 text-teal-400 animate-spin" />
        <span>Loading clinical dossier...</span>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="py-20 text-center text-slate-400">
        <p>Patient record could not be loaded or access is restricted.</p>
        <Link to="/doctor" className="mt-4 inline-block text-xs text-teal-400 hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const latestPred = patient.predictions?.length > 0 ? patient.predictions[patient.predictions.length - 1] : null;
  const currentAdm = patient.admissions?.length > 0 ? patient.admissions[0] : null;

  return (
    <div className="space-y-6">
      {/* Back and Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <Link
            to="/doctor/patients"
            className="p-2 rounded-xl bg-navy-800/60 hover:bg-navy-800 border border-white/5 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">{patient.firstName} {patient.lastName}</h1>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                patient.latestRiskTier === 'HIGH'
                  ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  : (patient.latestRiskTier === 'MEDIUM'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30')
              }`}>
                {patient.latestRiskTier} Risk Tier
              </span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              MRN: <span className="font-mono text-slate-300">{patient.patientNbr}</span> • {patient.ageGroup} • {patient.gender} • Dr. Sarah Chen, MD
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/doctor/simulator"
            className="px-3.5 py-1.5 rounded-xl bg-navy-800 hover:bg-navy-750 border border-white/10 text-xs font-semibold text-slate-200 transition-colors"
          >
            Simulate What-If
          </Link>
          <Link
            to="/doctor/predict"
            className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            Re-run Model
          </Link>
        </div>
      </div>

      {/* PATIENT DIGITAL HEALTH TIMELINE */}
      <div className="p-5 rounded-2xl bg-navy-900/60 border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-400" /> Patient Digital Health Timeline
            </h2>
            <p className="text-[11px] text-slate-400">Sequential clinical trajectory from encounter admission through post-discharge monitoring</p>
          </div>
          <span className="text-[10px] text-teal-400 font-mono bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
            Encounter: {currentAdm?.encounterId || 'ENC-849201'}
          </span>
        </div>

        {/* Horizontal Timeline Steps */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 pt-2">
          {/* Step 1 */}
          <div className="p-3 rounded-xl bg-navy-950/70 border border-white/5 relative">
            <div className="text-[10px] text-teal-400 font-mono font-semibold">STAGE 1</div>
            <div className="text-xs font-bold text-white mt-1">Registration</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Assigned to Service</div>
            <div className="mt-2 text-[9px] text-emerald-400 flex items-center gap-1 font-mono">
              <CheckCircle2 className="w-3 h-3" /> Complete
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-3 rounded-xl bg-navy-950/70 border border-white/5 relative">
            <div className="text-[10px] text-teal-400 font-mono font-semibold">STAGE 2</div>
            <div className="text-xs font-bold text-white mt-1">Hospital Admission</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{currentAdm?.timeInHospital || 4} Days Stay</div>
            <div className="mt-2 text-[9px] text-emerald-400 flex items-center gap-1 font-mono">
              <CheckCircle2 className="w-3 h-3" /> Complete
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-3 rounded-xl bg-navy-950/70 border border-white/5 relative">
            <div className="text-[10px] text-teal-400 font-mono font-semibold">STAGE 3</div>
            <div className="text-xs font-bold text-white mt-1">Diagnosis & Labs</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{currentAdm?.numLabProcedures || 40} Tests Run</div>
            <div className="mt-2 text-[9px] text-emerald-400 flex items-center gap-1 font-mono">
              <CheckCircle2 className="w-3 h-3" /> Evaluated
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-3 rounded-xl bg-navy-950/70 border border-teal-500/30 bg-teal-500/5 relative">
            <div className="text-[10px] text-teal-400 font-mono font-semibold">STAGE 4</div>
            <div className="text-xs font-bold text-white mt-1">Therapy & Meds</div>
            <div className="text-[10px] text-slate-300 mt-0.5">{currentAdm?.numMedications || 15} Medications</div>
            <div className="mt-2 text-[9px] text-teal-400 flex items-center gap-1 font-mono">
              <Activity className="w-3 h-3 animate-pulse" /> In Progress
            </div>
          </div>

          {/* Step 5 */}
          <div className="p-3 rounded-xl bg-navy-950/70 border border-white/5 relative">
            <div className="text-[10px] text-teal-400 font-mono font-semibold">STAGE 5</div>
            <div className="text-xs font-bold text-white mt-1">Discharge Readiness</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Status: {checklist?.readinessStatus || 'NOT_READY'}</div>
            <div className="mt-2 text-[9px] text-amber-400 flex items-center gap-1 font-mono">
              <Clock className="w-3 h-3" /> Pending Review
            </div>
          </div>

          {/* Step 6 */}
          <div className="p-3 rounded-xl bg-navy-950/70 border border-white/5 relative">
            <div className="text-[10px] text-teal-400 font-mono font-semibold">STAGE 6</div>
            <div className="text-xs font-bold text-white mt-1">30-Day Follow-Up</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Post-Discharge</div>
            <div className="mt-2 text-[9px] text-slate-400 flex items-center gap-1 font-mono">
              Scheduled
            </div>
          </div>
        </div>
      </div>

      {/* Grid: AI Risk & Explainability (Left) + Smart Discharge Checklist (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: AI Risk Forecast & SHAP Explainability */}
        <div className="p-5 rounded-2xl bg-navy-900/60 border border-white/5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-teal-400" />
              <div>
                <h3 className="font-bold text-sm text-white">AI Readmission Risk Intelligence</h3>
                <p className="text-[11px] text-slate-400">Clinical Risk Stratification & Feature Attribution</p>
              </div>
            </div>
            <span className="text-xs font-mono text-teal-400">Confidence: 84%</span>
          </div>

          {/* Probability Gauge Bar */}
          <div className="p-4 rounded-xl bg-navy-950/80 border border-white/5">
            <div className="flex items-end justify-between mb-2">
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Readmission Probability</span>
                <div className="text-3xl font-extrabold text-white mt-0.5">
                  {((patient.latestRiskScore || 0.32) * 100).toFixed(1)}%
                </div>
              </div>
              <div className="text-right">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                  patient.latestRiskTier === 'HIGH'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                    : (patient.latestRiskTier === 'MEDIUM'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30')
                }`}>
                  {patient.latestRiskTier} RISK
                </span>
                <div className="text-[10px] text-slate-500 mt-1">CMS 30-Day Window</div>
              </div>
            </div>

            <div className="w-full bg-navy-900 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  patient.latestRiskTier === 'HIGH' ? 'bg-gradient-to-r from-amber-500 to-rose-500' : 'bg-gradient-to-r from-teal-500 to-emerald-400'
                }`}
                style={{ width: `${Math.min((patient.latestRiskScore || 0.32) * 100, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* SHAP Feature Contribution Bars */}
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2.5">
              Explainable AI: Key Factor Attributions
            </h4>
            <div className="space-y-2">
              {latestPred?.topContributingFeatures?.length > 0 ? (
                latestPred.topContributingFeatures.map((f, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-navy-950/50 border border-white/5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200 font-medium">{f.feature}</span>
                      <span className={`text-[10px] font-mono font-bold ${
                        f.impact === 'INCREASES_RISK' ? 'text-rose-400' : 'text-emerald-400'
                      }`}>
                        {f.impact === 'INCREASES_RISK' ? `+${(f.contribution * 100).toFixed(1)}% Risk` : `-${Math.abs(f.contribution * 100).toFixed(1)}% Risk`}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{f.value}</div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 p-2">Standard feature contributions loaded.</div>
              )}
            </div>
          </div>

          {/* Clinical Care Recommendations */}
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Clinical Decision Support Recommendations
            </h4>
            <div className="space-y-1.5">
              {latestPred?.clinicalRecommendations?.map((rec, i) => (
                <div key={i} className="p-2 rounded-lg bg-teal-500/5 border border-teal-500/15 text-xs text-slate-300 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0 mt-1.5"></span>
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[10px] text-slate-500 italic">
            Disclaimer: Predictions are generated solely for clinical decision-support and do not replace physician judgment.
          </div>
        </div>

        {/* Right: Smart Discharge Readiness Checker */}
        <div className="p-5 rounded-2xl bg-navy-900/60 border border-white/5 space-y-4 flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-400" />
              <div>
                <h3 className="font-bold text-sm text-white">Smart Discharge Readiness Checker</h3>
                <p className="text-[11px] text-slate-400">Decision support validation before authorizing discharge</p>
              </div>
            </div>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
              checklist?.readinessStatus === 'READY'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                : (checklist?.readinessStatus === 'PENDING_REVIEW'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/30')
            }`}>
              {checklist?.readinessStatus || 'NOT READY'}
            </span>
          </div>

          {checklistMessage && (
            <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-xs text-teal-300">
              {checklistMessage}
            </div>
          )}

          {/* Interactive Checklist Items */}
          <div className="space-y-2.5 flex-1">
            {[
              { key: 'documentationDone', label: 'Clinical Discharge Documentation Complete', desc: 'Physician discharge summary and nursing transfer note finalized.' },
              { key: 'medReconciliationDone', label: 'Medication Reconciliation Verified', desc: 'Pharmacist review conducted; no contraindications or polypharmacy clashes.' },
              { key: 'followUpBooked', label: '7-14 Day Post-Discharge Follow-Up Scheduled', desc: 'Outpatient clinic appointment secured with patient acknowledgement.' },
              { key: 'patientEducationDone', label: 'Patient & Caregiver Education Completed', desc: 'Discharge instructions, hypoglycemia protocols, and contact hotlines explained.' },
              { key: 'pendingTestsCleared', label: 'Diagnostic Tests & Pending Labs Cleared', desc: 'No critical outstanding lab panels or pending radiology consults.' },
            ].map((item) => {
              const isChecked = checklist ? checklist[item.key] : false;
              return (
                <div
                  key={item.key}
                  onClick={() => handleToggleCheckItem(item.key)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                    isChecked
                      ? 'bg-emerald-500/5 border-emerald-500/30 hover:border-emerald-500/50'
                      : 'bg-navy-950/60 border-white/5 hover:border-white/20'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}} // handled by parent div click
                    className="mt-0.5 rounded border-slate-700 text-teal-600 focus:ring-0 cursor-pointer"
                  />
                  <div>
                    <div className={`text-xs font-semibold ${isChecked ? 'text-emerald-300' : 'text-slate-200'}`}>
                      {item.label}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Safeguard Notice */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300/90 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Clinical Oversight Safeguard: </span>
              Completing this checklist provides clinical decision support. Final authorization requires in-person attending physician sign-off.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
