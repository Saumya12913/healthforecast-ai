import React, { useState, useEffect } from 'react';
import { Pill, Activity, CheckCircle2, TrendingUp, AlertTriangle, Filter, Search, Award, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { analyticsAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

export const TreatmentOutcomesView = () => {
  const { t } = useLanguage();
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await analyticsAPI.treatments();
        const list = res.data?.data || res.data || [];
        setTreatments(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error('Failed to load treatment analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-600 rounded-full animate-spin"></div>
          <span className="text-xs text-slate-500">Loading Clinical Regimen Analytics...</span>
        </div>
      </div>
    );
  }

  const categories = ['ALL', ...new Set(treatments.map(item => item.category || 'General'))];

  const filteredTreatments = treatments.filter(item => {
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const name = item.treatmentName || item.protocol || '';
    const matchesSearch = !searchTerm || name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const chartData = filteredTreatments.map(item => ({
    name: (item.treatmentName || item.protocol || '').split(' ').slice(0, 3).join(' ') + '...',
    fullName: item.treatmentName || item.protocol,
    effectiveness: item.effectivenessScore || 85,
    favorable: item.favorableOutcomeRate || (100 - (item.readmissionRate || 15)),
    recoveryDays: item.avgRecoveryDays || item.avgLengthOfStay || 4,
    patientCount: item.patientCount || 100
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-navy-900/60 p-5 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                Therapeutic Protocol Evaluation
              </span>
              <span className="text-xs text-slate-400">Observational Regimen Intelligence</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              Treatment Effectiveness & Clinical Regimen Monitoring
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Comparative analysis evaluating recovery duration, therapeutic efficacy, and post-discharge stabilization across active care pathways.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter protocols..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 w-44"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-emerald-500"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c === 'ALL' ? 'All Categories' : c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Clinical Guidance Notice */}
      <div className="bg-amber-50 dark:bg-navy-950/40 p-4 rounded-xl border border-amber-200 dark:border-amber-500/20 text-xs text-amber-800 dark:text-amber-300/90 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
        <p>
          <span className="font-semibold text-amber-900 dark:text-amber-300">Observational Evidence Notice:</span> Regimen benchmarks reflect retrospective inpatient encounters and observational treatment records. These outcomes support multidisciplinary clinical review and must not replace individualized physician judgment.
        </p>
      </div>

      {/* Visual Chart: Comparative Effectiveness vs Favorable Rate */}
      <div className="bg-white dark:bg-navy-900/40 p-5 rounded-2xl border border-slate-200 dark:border-white/5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Protocol Effectiveness vs Favorable Recovery Rate (%)
          </h2>
          <span className="text-[11px] text-slate-400 font-mono">N = {filteredTreatments.reduce((acc, i) => acc + (i.patientCount || 0), 0)} Encounters</span>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} interval={0} angle={-15} textAnchor="end" />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} domain={[50, 100]} unit="%" />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-white dark:bg-navy-950 p-3 rounded-xl border border-slate-200 dark:border-white/10 shadow-lg text-xs space-y-1">
                        <div className="font-bold text-slate-900 dark:text-white">{d.fullName}</div>
                        <div className="text-emerald-600 dark:text-emerald-400">Effectiveness: {d.effectiveness}%</div>
                        <div className="text-blue-600 dark:text-blue-400">Favorable Rate: {d.favorable}%</div>
                        <div className="text-slate-500">Avg Recovery: {d.recoveryDays} days ({d.patientCount} pts)</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="effectiveness" name="Effectiveness Score (%)" fill="#059669" radius={[4, 4, 0, 0]} />
              <Bar dataKey="favorable" name="Favorable Outcome Rate (%)" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regimen Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTreatments.map((item, idx) => {
          const name = item.treatmentName || item.protocol || `Protocol #${idx + 1}`;
          const eff = item.effectivenessScore || 85;
          const fav = item.favorableOutcomeRate || (100 - (item.readmissionRate || 14));
          const los = item.avgRecoveryDays || item.avgLengthOfStay || 4.1;
          const count = item.patientCount || 200;

          return (
            <div 
              key={idx} 
              className="bg-white dark:bg-navy-900/50 p-5 rounded-2xl border border-slate-200 dark:border-white/5 hover:border-emerald-500/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
                    {item.category || 'Clinical Protocol'}
                  </span>
                  <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-navy-800 text-emerald-600 dark:text-emerald-400">
                    <Pill className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-3 leading-snug">
                  {name}
                </h3>

                {/* Progress bar for effectiveness */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">Effectiveness Score</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">{eff}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-navy-950 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-emerald-600 dark:bg-emerald-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${eff}%` }}
                    ></div>
                  </div>
                </div>

                {/* Metrics Breakdown */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-50 dark:bg-navy-950/60 p-2 rounded-xl">
                    <div className="text-[10px] text-slate-400">Treated Cohort</div>
                    <div className="font-bold text-slate-800 dark:text-white font-mono mt-0.5">{count} patients</div>
                  </div>
                  <div className="bg-slate-50 dark:bg-navy-950/60 p-2 rounded-xl">
                    <div className="text-[10px] text-slate-400">Avg Recovery</div>
                    <div className="font-bold text-slate-800 dark:text-white font-mono mt-0.5">{los} days</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px]">
                <span className="text-slate-500 dark:text-slate-400">Favorable Outcome:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400 font-mono">{fav}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default TreatmentOutcomesView;
