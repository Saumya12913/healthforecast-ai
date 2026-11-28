import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { patientsAPI } from '../../services/api';
import { Search, Filter, ArrowRight, Stethoscope } from 'lucide-react';

export const DoctorPatients = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const res = await patientsAPI.list();
      setPatients(res.data?.data || res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const filtered = patients.filter(p => {
    const matchesSearch = !search ||
      p.firstName.toLowerCase().includes(search.toLowerCase()) ||
      p.lastName.toLowerCase().includes(search.toLowerCase()) ||
      p.patientNbr.includes(search);
    const matchesTier = riskFilter === 'ALL' || p.latestRiskTier === riskFilter;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <h1 className="text-xl font-bold text-white">My Assigned Patients</h1>
          <p className="text-xs text-slate-400 mt-0.5">Clinical caseload restricted to assigned patients under your clinical purview</p>
        </div>
      </div>

      <div className="bg-navy-900/60 border border-white/5 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, MRN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-navy-950 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 w-64"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Risk Tier:</span>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="bg-navy-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-500/50"
            >
              <option value="ALL">All Cohorts ({patients.length})</option>
              <option value="HIGH">High Risk ({patients.filter(p => p.latestRiskTier === 'HIGH').length})</option>
              <option value="MEDIUM">Medium Risk ({patients.filter(p => p.latestRiskTier === 'MEDIUM').length})</option>
              <option value="LOW">Low Risk ({patients.filter(p => p.latestRiskTier === 'LOW').length})</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                <th className="pb-3">Patient MRN</th>
                <th className="pb-3">Full Name</th>
                <th className="pb-3">Demographics</th>
                <th className="pb-3">Primary Diagnosis</th>
                <th className="pb-3">Readmission Probability</th>
                <th className="pb-3">Risk Tier</th>
                <th className="pb-3 text-right">Dossier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map(p => (
                <tr key={p.id || p._id} className="hover:bg-white/[0.02]">
                  <td className="py-3 font-mono text-slate-300">{p.patientNbr}</td>
                  <td className="py-3 font-semibold text-white">{p.firstName} {p.lastName}</td>
                  <td className="py-3 text-slate-300">{p.ageGroup} • {p.gender}</td>
                  <td className="py-3 text-slate-300 max-w-[200px] truncate">{p.primaryDiagnosisSummary}</td>
                  <td className="py-3 font-mono text-slate-200">{((p.latestRiskScore || 0.28) * 100).toFixed(1)}%</td>
                  <td className="py-3">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase ${
                      p.latestRiskTier === 'HIGH' ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' :
                      (p.latestRiskTier === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                      'bg-emerald-500/10 text-emerald-400 border-emerald-500/30')
                    }`}>
                      {p.latestRiskTier}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      to={`/doctor/patients/${p.id || p._id}`}
                      className="px-2.5 py-1 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/20 text-[11px] font-medium"
                    >
                      Open &rarr;
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
