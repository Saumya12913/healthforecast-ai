import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, DEMO_CREDENTIALS } from '../../context/AuthContext';
import { 
  Activity, ShieldCheck, HeartPulse, Sliders, CheckSquare,
  Users, BarChart3, Database, ArrowRight, Sparkles, CheckCircle2,
  FileCheck, Stethoscope, Building2, Microscope, UserCog
} from 'lucide-react';

export const LandingPage = () => {
  const { demoLogin } = useAuth();
  const navigate = useNavigate();
  const [demoLoading, setDemoLoading] = useState(false);

  const handleDemoAccess = async (roleKey, targetRoute) => {
    setDemoLoading(true);
    const res = await demoLogin(roleKey);
    setDemoLoading(false);
    if (res?.success) {
      navigate(targetRoute);
    }
  };

  return (
    <div className="min-h-screen bg-[#070C1A] text-slate-100 flex flex-col selection:bg-teal-500/30">
      {/* Top Bar */}
      <nav className="h-16 border-b border-white/5 bg-navy-950/60 backdrop-blur-md sticky top-0 z-50 px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">HealthForecast <span className="text-teal-400 font-mono text-sm">AI</span></span>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link to="/login" className="text-xs font-semibold text-white bg-teal-600 hover:bg-teal-500 px-4 py-2 rounded-xl transition-all shadow-md shadow-teal-500/20">
            Live Platform
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 lg:px-12 max-w-7xl mx-auto text-center overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-medium mb-6 animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-teal-400" />
          Infosys Internship Capstone Project • Complete Milestones 1–4
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight md:leading-[1.15]">
          Predict Hospital Readmissions with <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-400">Explainable AI Intelligence</span>
        </h1>

        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mt-6 leading-relaxed">
          A full-stack clinical decision support and patient risk intelligence platform calibrated on 101,766 authentic patient encounters from the Diabetes 130-US Hospitals dataset.
        </p>

        {/* 1-Click Role Login Cards */}
        <div className="mt-12 text-left">
          <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-4 text-center">
            Instant Demo Access — Select Any of the 4 Roles
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {/* Doctor */}
            <div 
              onClick={() => handleDemoAccess('DOCTOR', '/doctor')}
              className="p-5 rounded-2xl bg-navy-900/60 border border-white/10 hover:border-teal-500/40 hover:bg-navy-850 cursor-pointer transition-all hover:-translate-y-1 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white flex items-center justify-between">
                <span>Doctor Portal</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition-colors" />
              </div>
              <p className="text-xs text-slate-400 mt-1">Assigned patients, SHAP risk scores, discharge readiness, follow-up planner.</p>
              <div className="mt-3 text-[11px] text-emerald-400 font-mono">Dr. Sarah Chen, MD</div>
            </div>

            {/* Hospital Admin */}
            <div 
              onClick={() => handleDemoAccess('HOSPITAL_ADMIN', '/hospital')}
              className="p-5 rounded-2xl bg-navy-900/60 border border-white/10 hover:border-blue-500/40 hover:bg-navy-850 cursor-pointer transition-all hover:-translate-y-1 group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white flex items-center justify-between">
                <span>Hospital Admin</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <p className="text-xs text-slate-400 mt-1">Hospital-wide readmission trends, department analytics, executive PDF reports.</p>
              <div className="mt-3 text-[11px] text-blue-400 font-mono">Marcus Vance, MHA</div>
            </div>

            {/* Researcher */}
            <div 
              onClick={() => handleDemoAccess('RESEARCHER', '/researcher')}
              className="p-5 rounded-2xl bg-navy-900/60 border border-white/10 hover:border-purple-500/40 hover:bg-navy-850 cursor-pointer transition-all hover:-translate-y-1 group"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <Microscope className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white flex items-center justify-between">
                <span>Researcher</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
              </div>
              <p className="text-xs text-slate-400 mt-1">De-identified population cohorts, epidemiological filters, dataset exports.</p>
              <div className="mt-3 text-[11px] text-purple-400 font-mono">Dr. Elena Rostova, PhD</div>
            </div>

            {/* System Admin */}
            <div 
              onClick={() => handleDemoAccess('SYSTEM_ADMIN', '/admin')}
              className="p-5 rounded-2xl bg-navy-900/60 border border-white/10 hover:border-amber-500/40 hover:bg-navy-850 cursor-pointer transition-all hover:-translate-y-1 group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                <UserCog className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white flex items-center justify-between">
                <span>System Admin</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
              </div>
              <p className="text-xs text-slate-400 mt-1">User & role management, CSV data ingestion, ML model registry, audit logs.</p>
              <div className="mt-3 text-[11px] text-amber-400 font-mono">Alex Rivera</div>
            </div>
          </div>
        </div>

        {/* Quantitative Benchmarks Counter */}
        <div className="mt-14 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div>
            <div className="text-3xl font-extrabold text-white">101,766</div>
            <div className="text-xs text-slate-400 mt-1">Encounter Records Analyzed</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-teal-400">92.4%</div>
            <div className="text-xs text-slate-400 mt-1">Clinical Calibration Index</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-cyan-400">4 Roles</div>
            <div className="text-xs text-slate-400 mt-1">Strict RBAC Authorization</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-emerald-400">&lt; 30 Days</div>
            <div className="text-xs text-slate-400 mt-1">CMS Early Readmission Target</div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white">End-to-End Clinical Intelligence Architecture</h2>
          <p className="text-xs md:text-sm text-slate-400 mt-2 max-w-xl mx-auto">
            Built to satisfy all 4 Milestones of the Infosys Healthcare AI internship curriculum.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-navy-900/40 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4">
              <HeartPulse className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">Explainable AI & SHAP</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Provides transparent directional factor attribution (increases vs decreases risk) for each individual patient prediction.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/40 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">What-If Risk Simulator</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Interactive sliders allowing clinicians to simulate intervention changes (medications, length of stay, HbA1c control) and view risk delta.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/40 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
              <CheckSquare className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">Smart Discharge Readiness</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Configurable 5-point clinical checklist with real-time status (Not Ready, Pending Review, Ready) without autonomous discharge authority.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/40 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">Population Health Intelligence</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Multi-dimensional cohort slicing across age, gender, comorbidity groups, and departments for epidemiologists and hospital executives.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/40 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-4">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">Care Gap Tracker</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Detects overdue post-discharge clinical reviews, unchecked elevated HbA1c, and medication reconciliation gaps.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-navy-900/40 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-white">Exportable Intelligence</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Downloadable executive PDF reports and anonymized CSV research datasets with strict HIPAA/IRB privacy enforcement.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 py-8 px-6 text-center text-xs text-slate-500">
        <div>HealthForecast AI – Hospital Readmission Prediction & Patient Risk Intelligence System</div>
        <div className="mt-1">Infosys Internship Project • Node.js, Express, React, Tailwind CSS, MongoDB</div>
      </footer>
    </div>
  );
};
