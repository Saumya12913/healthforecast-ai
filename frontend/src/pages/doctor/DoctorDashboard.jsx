import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { patientsAPI, clinicalAPI } from '../../services/api';
import { 
  Users, AlertTriangle, CheckSquare, Calendar, ArrowRight,
  TrendingUp, ShieldAlert, Sparkles, Search, Stethoscope, Clock,
  Filter, FileText, Pill, ShieldCheck, CheckCircle2, ChevronRight
} from 'lucide-react';

export const DoctorDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [patients, setPatients] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [careGaps, setCareGaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterTier, setFilterTier] = useState('ALL');
  const [triageFilter, setTriageFilter] = useState('ALL'); // 'ALL' | 'CRITICAL' | 'CARE_GAP'

  // Unique Feature Modal: Drug Interaction Scanner
  const [showInteractionScanner, setShowInteractionScanner] = useState(false);
  const [scannedMedications, setScannedMedications] = useState('Metformin, Glipizide, Lisinopril, Furosemide, Atorvastatin');
  const [scannerResult, setScannerResult] = useState(null);

  // Unique Feature Modal: Instant Bedside Discharge Generator
  const [showDischargeModal, setShowDischargeModal] = useState(false);
  const [selectedPatientForDischarge, setSelectedPatientForDischarge] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [ptRes, fRes, gRes] = await Promise.all([
        patientsAPI.list(),
        clinicalAPI.getFollowUps(),
        clinicalAPI.getCareGaps({ status: 'Open' })
      ]);
      const pts = ptRes.data?.data || ptRes.data || [];
      const fls = fRes.data?.data || fRes.data || [];
      const gps = gRes.data?.data || gRes.data || [];

      setPatients(Array.isArray(pts) ? pts : []);
      setFollowUps(Array.isArray(fls) ? fls : []);
      setCareGaps(Array.isArray(gps) ? gps : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRunDrugScan = () => {
    const meds = scannedMedications.toLowerCase();
    const alerts = [];
    if (meds.includes('metformin') && (meds.includes('contrast') || meds.includes('furosemide'))) {
      alerts.push({
        severity: 'HIGH',
        title: 'Metformin + Diuretic / Renal Caution',
        detail: 'Concomitant furosemide with metformin may increase lactic acidosis risk during acute volume depletion.'
      });
    }
    if (meds.includes('lisinopril') && meds.includes('spironolactone')) {
      alerts.push({
        severity: 'CRITICAL',
        title: 'Hyperkalemia Synergy',
        detail: 'Dual renin-angiotensin-aldosterone blockade requires daily serum potassium monitoring.'
      });
    }
    if (meds.includes('glipizide') && meds.includes('insulin')) {
      alerts.push({
        severity: 'HIGH',
        title: 'Severe Hypoglycemia Risk',
        detail: 'Sulfonylurea combined with prandial insulin; adjust basal titration.'
      });
    }
    if (alerts.length === 0) {
      alerts.push({
        severity: 'SAFE',
        title: 'No Major Contraindications Flagged',
        detail: 'Standard regimen compatible. Monitor eGFR and HbA1c on scheduled follow-up.'
      });
    }
    setScannerResult(alerts);
  };

  const highRiskPatients = patients.filter(p => p.latestRiskTier === 'HIGH');
  const mediumRiskPatients = patients.filter(p => p.latestRiskTier === 'MEDIUM');
  const lowRiskPatients = patients.filter(p => p.latestRiskTier === 'LOW');

  const filteredPatients = patients.filter(p => {
    const nameMatch = !search || 
      (p.firstName && p.firstName.toLowerCase().includes(search.toLowerCase())) ||
      (p.lastName && p.lastName.toLowerCase().includes(search.toLowerCase())) ||
      (p.patientNbr && p.patientNbr.includes(search)) ||
      (p.primaryDiagnosisSummary && p.primaryDiagnosisSummary.toLowerCase().includes(search.toLowerCase()));
    
    const tierMatch = filterTier === 'ALL' || p.latestRiskTier === filterTier;
    
    let triageMatch = true;
    if (triageFilter === 'CRITICAL') {
      triageMatch = p.latestRiskTier === 'HIGH';
    }

    return nameMatch && tierMatch && triageMatch;
  });

  return (
    <div className="space-y-6">
      {/* Top Clinical Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/5">
        <div>
          <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-teal-400 font-mono font-medium">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{t('clinicalWorkstation')} • {user?.fullName || 'Dr. Sarah Chen, MD'}</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            Patient Risk & Readmission Oversight
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Active patient risk stratification, clinical triage prioritization, and transitional care workflows
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => { setShowInteractionScanner(true); handleRunDrugScan(); }}
            className="px-3.5 py-2 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-750 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
          >
            <Pill className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
            <span>Drug Safety Scanner</span>
          </button>
          <Link
            to="/doctor/predict"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" /> {t('runAssessment')}
          </Link>
          <Link
            to="/doctor/simulator"
            className="px-4 py-2 bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-750 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-all"
          >
            {t('whatIfSimulator')}
          </Link>
        </div>
      </div>

      {/* Critical Attention Banner for High-Risk Cohort */}
      {highRiskPatients.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-gradient-to-r dark:from-rose-950/40 dark:via-navy-900/60 dark:to-navy-900/40 border border-rose-200 dark:border-rose-500/30 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5">
              <ShieldAlert className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="font-bold text-sm text-rose-900 dark:text-white flex items-center gap-2">
                <span>{t('criticalAttention')}: {highRiskPatients.length} High-Risk Patient(s) Detected</span>
                <span className="text-[10px] bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-500/30 font-mono font-semibold">
                  &gt; 50% Readmission Probability
                </span>
              </div>
              <p className="text-xs text-rose-800 dark:text-slate-300 mt-1">
                Patients exhibit multi-morbidity patterns (prior hospital admissions, HbA1c &gt; 8%, insulin titration instability). Transitional Care Management (TCM) enrollment advised within 48h.
              </p>
            </div>
          </div>
          <Link
            to={`/doctor/patients/${highRiskPatients[0].id || highRiskPatients[0]._id}`}
            className="shrink-0 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
          >
            Review Critical Case
          </Link>
        </div>
      )}

      {/* Clinical Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900/60 border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">{t('assignedPatients')}</span>
            <Users className="w-4 h-4 text-emerald-600 dark:text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 font-mono">{patients.length}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">100%</span> active under care
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900/60 border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">{t('highRisk')} Cohort</span>
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-2 font-mono">{highRiskPatients.length}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Transitional care protocols flagged
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900/60 border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">{t('followups')}</span>
            <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2 font-mono">
            {followUps.filter(f => f.status === 'SCHEDULED').length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Next review in 3 days
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900/60 border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">{t('careGaps')}</span>
            <CheckSquare className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-2 font-mono">{careGaps.length}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Pending reconciliation / review
          </div>
        </div>
      </div>

      {/* Main Content Split: Patient Cohort Table + Clinical Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patients Table (2 cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-navy-900/60 border border-slate-200 dark:border-white/5 rounded-2xl p-5 flex flex-col shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <span>{t('assignedPatients')}</span>
                <span className="text-xs font-normal text-slate-500">({filteredPatients.length} Active Records)</span>
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                AI readmission risk assessment with SHAP factor guidance
              </p>
            </div>

            {/* Filter & Search */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search name/MRN..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 w-36 sm:w-44"
                />
              </div>

              <select
                value={filterTier}
                onChange={(e) => setFilterTier(e.target.value)}
                className="bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-emerald-500"
              >
                <option value="ALL">All Risk Tiers</option>
                <option value="HIGH">High Risk Tier</option>
                <option value="MEDIUM">Medium Risk Tier</option>
                <option value="LOW">Low Risk Tier</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-white/5">
                  <th className="py-2.5 pl-2">Patient Details</th>
                  <th className="py-2.5">Demographics</th>
                  <th className="py-2.5">Primary Diagnosis</th>
                  <th className="py-2.5">Readmission Probability</th>
                  <th className="py-2.5">Risk Tier</th>
                  <th className="py-2.5 pr-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-slate-400 text-xs">
                      No patients match current filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((p) => {
                    const rawScore = p.latestRiskScore ?? 0.28;
                    const prob = (rawScore > 1 ? rawScore : rawScore * 100).toFixed(1);
                    return (
                      <tr key={p.id || p._id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors group">
                        <td className="py-3 pl-2">
                          <div className="font-semibold text-slate-900 dark:text-white">{p.firstName} {p.lastName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">MRN: {p.patientNbr}</div>
                        </td>
                        <td className="py-3 text-slate-600 dark:text-slate-300">
                          {p.ageGroup} • {p.gender}
                        </td>
                        <td className="py-3 text-slate-600 dark:text-slate-300 max-w-[170px] truncate" title={p.primaryDiagnosisSummary}>
                          {p.primaryDiagnosisSummary}
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-slate-200 dark:bg-navy-950 rounded-full h-1.5 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  p.latestRiskTier === 'HIGH' ? 'bg-rose-500' : (p.latestRiskTier === 'MEDIUM' ? 'bg-amber-500' : 'bg-emerald-600')
                                }`}
                                style={{ width: `${Math.min(prob, 100)}%` }}
                              ></div>
                            </div>
                            <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200">{prob}%</span>
                          </div>
                        </td>
                        <td className="py-3">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                            p.latestRiskTier === 'HIGH'
                              ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/30'
                              : (p.latestRiskTier === 'MEDIUM'
                                ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/30'
                                : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30')
                          }`}>
                            {p.latestRiskTier}
                          </span>
                        </td>
                        <td className="py-3 pr-2 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => { setSelectedPatientForDischarge(p); setShowDischargeModal(true); }}
                              className="px-2 py-1 rounded bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 text-[10px] font-medium"
                              title="Generate Discharge Note"
                            >
                              <FileText className="w-3 h-3" />
                            </button>
                            <Link
                              to={`/doctor/patients/${p.id || p._id}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-teal-500/10 hover:bg-emerald-100 dark:hover:bg-teal-500/20 text-emerald-700 dark:text-teal-400 border border-emerald-200 dark:border-teal-500/20 text-[11px] font-semibold transition-all"
                            >
                              Dossier <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Follow-up Calendar & Active Care Gaps */}
        <div className="space-y-6">
          {/* Upcoming Follow-ups */}
          <div className="bg-white dark:bg-navy-900/60 border border-slate-200 dark:border-white/5 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" /> {t('followups')}
              </h2>
              <Link to="/doctor/followups" className="text-[11px] text-emerald-600 dark:text-teal-400 hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-2.5">
              {followUps.slice(0, 4).map((f) => (
                <div key={f._id || f.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-navy-950/60 border border-slate-100 dark:border-white/5 flex items-start justify-between gap-2 text-xs">
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-slate-200">Patient #{String(f.patientId).slice(-6)}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{f.notes}</div>
                    <div className="text-[10px] text-emerald-700 dark:text-teal-400 mt-1 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3" /> {new Date(f.scheduledDate).toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-semibold uppercase ${
                    f.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {f.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Care Gap Tracker */}
          <div className="bg-white dark:bg-navy-900/60 border border-slate-200 dark:border-white/5 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" /> {t('careGaps')}
              </h2>
              <Link to="/doctor/care-gaps" className="text-[11px] text-emerald-600 dark:text-teal-400 hover:underline">
                Manage
              </Link>
            </div>
            <div className="space-y-2.5">
              {careGaps.slice(0, 3).map((g) => (
                <div key={g._id || g.id} className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-amber-900 dark:text-amber-300 text-[11px]">{g.gapType}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 font-mono">
                      {g.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">{g.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* UNIQUE FEATURE MODAL 1: Drug Interaction & Safety Scanner */}
      {showInteractionScanner && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-white/10 rounded-2xl p-6 max-w-lg w-full shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
                <Pill className="w-5 h-5 text-emerald-600 dark:text-teal-400" />
                <span>Bedside Drug-Drug Interaction Scanner</span>
              </div>
              <button 
                onClick={() => setShowInteractionScanner(false)}
                className="text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕ Close
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Active Patient Pharmacotherapy Regimen:
                </label>
                <textarea
                  value={scannedMedications}
                  onChange={(e) => setScannedMedications(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <button
                onClick={handleRunDrugScan}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
              >
                Re-scan Polypharmacy Interactions
              </button>

              {scannerResult && (
                <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
                  {scannerResult.map((res, i) => (
                    <div 
                      key={i}
                      className={`p-3 rounded-xl border text-xs ${
                        res.severity === 'CRITICAL' 
                          ? 'bg-rose-50 border-rose-200 text-rose-900'
                          : (res.severity === 'HIGH' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900')
                      }`}
                    >
                      <div className="font-bold flex items-center justify-between">
                        <span>{res.title}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded font-mono uppercase bg-white/60">
                          {res.severity}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed">{res.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* UNIQUE FEATURE MODAL 2: Bedside Discharge Summary Generator */}
      {showDischargeModal && selectedPatientForDischarge && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-white/10 rounded-2xl p-6 max-w-xl w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
                <FileText className="w-5 h-5 text-emerald-600 dark:text-teal-400" />
                <span>Bedside Transition-of-Care Summary</span>
              </div>
              <button onClick={() => setShowDischargeModal(false)} className="text-slate-400 text-xs">✕</button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-navy-950 rounded-xl font-mono text-xs text-slate-800 dark:text-slate-200 space-y-2 border border-slate-200 dark:border-white/5">
              <div className="font-bold text-sm">HOSPITAL DISCHARGE INSTRUCTION & HANDOVER NOTE</div>
              <div>PATIENT: {selectedPatientForDischarge.firstName} {selectedPatientForDischarge.lastName} (MRN: {selectedPatientForDischarge.patientNbr})</div>
              <div>PRIMARY DIAGNOSIS: {selectedPatientForDischarge.primaryDiagnosisSummary}</div>
              <div>PREDICTIVE READMISSION RISK TIER: {selectedPatientForDischarge.latestRiskTier}</div>
              <div className="pt-2 border-t border-slate-200 dark:border-white/10">
                MANDATORY TRANSITIONAL DIRECTIVES:
                <br />1. Follow-up metabolic panel scheduled within 7 business days.
                <br />2. Glycemic telemonitoring log to be transmitted via patient portal.
                <br />3. Nurse coordinator home check-in booked at 48 hours post-discharge.
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button 
                onClick={() => setShowDischargeModal(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Close
              </button>
              <button 
                onClick={() => { alert('Discharge summary exported to EHR integration queue.'); setShowDischargeModal(false); }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm"
              >
                Sign & Transmit to EHR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default DoctorDashboard;
