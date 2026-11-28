import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  LayoutDashboard, Users, HeartPulse, Sliders, CheckSquare,
  Calendar, AlertCircle, BarChart3, Database, FileText,
  ShieldAlert, Settings, Cpu, LineChart, Stethoscope, ShieldCheck
} from 'lucide-react';

export const Sidebar = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  if (!user) return null;

  const role = user.role;

  const doctorLinks = [
    { to: '/doctor', icon: LayoutDashboard, label: t('dashboard') },
    { to: '/doctor/patients', icon: Users, label: t('patients') },
    { to: '/doctor/predict', icon: HeartPulse, label: t('riskAssessment') },
    { to: '/doctor/simulator', icon: Sliders, label: t('whatIfSimulator') },
    { to: '/doctor/discharge', icon: CheckSquare, label: t('dischargeChecklist') },
    { to: '/doctor/followups', icon: Calendar, label: t('followups') },
    { to: '/doctor/care-gaps', icon: AlertCircle, label: t('careGaps') },
  ];

  const adminLinks = [
    { to: '/hospital', icon: BarChart3, label: t('dashboard') },
    { to: '/hospital/readmissions', icon: LineChart, label: 'Readmission Trajectory' },
    { to: '/hospital/departments', icon: LayoutDashboard, label: t('departments') },
    { to: '/hospital/treatments', icon: HeartPulse, label: t('treatments') },
    { to: '/hospital/population', icon: Users, label: t('populationHealth') },
    { to: '/hospital/reports', icon: FileText, label: t('reports') },
  ];

  const researcherLinks = [
    { to: '/researcher', icon: BarChart3, label: t('dashboard') },
    { to: '/researcher/cohorts', icon: Users, label: t('cohortExplorer') },
    { to: '/researcher/trends', icon: LineChart, label: t('epidemiology') },
    { to: '/researcher/export', icon: Database, label: t('exportDataset') },
  ];

  const sysAdminLinks = [
    { to: '/admin', icon: LayoutDashboard, label: t('dashboard') },
    { to: '/admin/readmissions', icon: LineChart, label: 'Readmission Trajectory' },
    { to: '/admin/users', icon: Users, label: t('userManagement') },
    { to: '/admin/dataset', icon: Database, label: t('datasetIngestion') },
    { to: '/admin/models', icon: Cpu, label: t('modelManagement') },
    { to: '/admin/audit', icon: ShieldAlert, label: t('auditLogs') },
    { to: '/admin/settings', icon: Settings, label: t('systemSettings') },
  ];

  let links = [];
  if (role === 'DOCTOR') links = doctorLinks;
  else if (role === 'HOSPITAL_ADMIN') links = adminLinks;
  else if (role === 'RESEARCHER') links = researcherLinks;
  else if (role === 'SYSTEM_ADMIN') links = sysAdminLinks;

  return (
    <aside className="w-64 bg-slate-50 dark:bg-navy-950/70 border-r border-slate-200 dark:border-white/5 flex flex-col shrink-0 min-h-[calc(100vh-4rem)] transition-colors">
      {/* Role Banner */}
      <div className="p-4 border-b border-slate-200 dark:border-white/5">
        <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
          Active Clinical Workspace
        </div>
        <div className="text-xs font-semibold text-slate-900 dark:text-white mt-0.5 truncate">
          {user.department || 'Clinical Services'}
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to.split('/').length <= 2}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-teal-500/15 text-emerald-800 dark:text-teal-300 border border-emerald-200 dark:border-teal-500/30 font-semibold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0 text-emerald-600 dark:text-slate-400" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Dataset & Compliance Tag */}
      <div className="p-4 border-t border-slate-200 dark:border-white/5 bg-slate-100/60 dark:bg-navy-900/40">
        <div className="p-2.5 rounded-xl bg-white dark:bg-navy-800/50 border border-slate-200 dark:border-white/5 text-[11px] text-slate-600 dark:text-slate-400 shadow-sm dark:shadow-none">
          <div className="font-semibold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
            <span>Clinical Intelligence Core</span>
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
            HIPAA-Compliant Readmission Decision Support
          </div>
          <div className="mt-2 text-[10px] text-emerald-700 dark:text-teal-400 font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-teal-400 animate-pulse"></span>
            Continuous Risk Surveillance
          </div>
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
