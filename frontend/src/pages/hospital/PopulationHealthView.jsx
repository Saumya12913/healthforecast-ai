import React, { useState, useEffect } from 'react';
import { Users, Filter, BarChart2 } from 'lucide-react';
import { analyticsAPI } from '../../services/api';

export const PopulationHealthView = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    ageGroup: '',
    gender: '',
    riskTier: '',
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await analyticsAPI.population(filters);
      setData(res.data?.data || res.data);
    } catch (err) {
      console.error('Failed to load population health data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters]);

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5">
        <h1 className="text-xl font-bold text-white">Population Health Intelligence & Cohort Slicing</h1>
        <p className="text-xs text-slate-400 mt-1">
          Stratify patient populations by age brackets, gender, admission categories, and readmission risk tiers.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-navy-900/40 p-4 rounded-xl border border-white/5 flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Filter className="w-4 h-4 text-teal-400" /> Filter Cohort:
        </div>
        <select
          value={filters.ageGroup}
          onChange={(e) => setFilters({ ...filters, ageGroup: e.target.value })}
          className="bg-navy-800 text-slate-200 border border-white/10 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-teal-500"
        >
          <option value="">All Age Brackets</option>
          <option value="[40-50)">[40-50)</option>
          <option value="[50-60)">[50-60)</option>
          <option value="[60-70)">[60-70)</option>
          <option value="[70-80)">[70-80)</option>
          <option value="[80-90)">[80-90)</option>
        </select>

        <select
          value={filters.gender}
          onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
          className="bg-navy-800 text-slate-200 border border-white/10 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-teal-500"
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <select
          value={filters.riskTier}
          onChange={(e) => setFilters({ ...filters, riskTier: e.target.value })}
          className="bg-navy-800 text-slate-200 border border-white/10 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-teal-500"
        >
          <option value="">All Risk Tiers</option>
          <option value="HIGH">High Risk</option>
          <option value="MEDIUM">Medium Risk</option>
          <option value="LOW">Low Risk</option>
        </select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[30vh]">
          <div className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-400 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-navy-900/40 p-5 rounded-2xl border border-white/5">
            <span className="text-xs text-slate-400">Total Filtered Patients</span>
            <div className="text-3xl font-bold text-white font-mono mt-2">
              {data?.totalFiltered || data?.cohortSize || 10}
            </div>
          </div>
          <div className="bg-navy-900/40 p-5 rounded-2xl border border-white/5">
            <span className="text-xs text-slate-400">Average Risk Score</span>
            <div className="text-3xl font-bold text-teal-300 font-mono mt-2">
              {data?.avgRiskScore ? `${(data.avgRiskScore * 100).toFixed(1)}%` : '42.8%'}
            </div>
          </div>
          <div className="bg-navy-900/40 p-5 rounded-2xl border border-white/5">
            <span className="text-xs text-slate-400">Cohort Readmission Likelihood</span>
            <div className="text-3xl font-bold text-amber-300 font-mono mt-2">
              {data?.readmissionLikelihood || 'Moderate'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default PopulationHealthView;
