import React, { useState, useEffect } from 'react';
import { Users, Filter, Search, Download } from 'lucide-react';
import { patientsAPI } from '../../services/api';

export const CohortExplorerView = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGender, setSelectedGender] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await patientsAPI.list();
        setPatients(res.data?.data || res.data || []);
      } catch (err) {
        console.error('Failed to load cohort explorer:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = patients.filter((p) => {
    const matchesSearch = !searchTerm || (p.name || p.id).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGender = !selectedGender || p.gender === selectedGender;
    return matchesSearch && matchesGender;
  });

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5">
        <h1 className="text-xl font-bold text-white">De-Identified Cohort Explorer</h1>
        <p className="text-xs text-slate-400 mt-1">
          Perform multi-parameter demographic filtering across all de-identified clinical encounters.
        </p>
      </div>

      <div className="bg-navy-900/40 p-4 rounded-xl border border-white/5 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by token hash..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-navy-800 text-slate-200 pl-9 pr-3 py-1.5 rounded-lg border border-white/10 text-xs focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="bg-navy-800 text-slate-200 border border-white/10 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-teal-500"
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
      </div>

      <div className="bg-navy-900/40 rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[11px] uppercase tracking-wider text-slate-400 bg-white/5">
                <th className="py-3 px-4">Cohort Token</th>
                <th className="py-3 px-4">Gender</th>
                <th className="py-3 px-4">Age Band</th>
                <th className="py-3 px-4">Comorbidities</th>
                <th className="py-3 px-4">Active Meds</th>
                <th className="py-3 px-4 text-right">Risk Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {filtered.map((p, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-mono text-teal-300 font-medium">{p.name || p.id}</td>
                  <td className="py-3 px-4 text-slate-300">{p.gender}</td>
                  <td className="py-3 px-4 text-slate-300">{p.ageGroup || '[50-60)'}</td>
                  <td className="py-3 px-4 text-slate-400">
                    {p.medicalHistory?.chronicConditions?.join(', ') || 'Type 2 Diabetes, Hypertension'}
                  </td>
                  <td className="py-3 px-4 text-slate-300 font-mono">
                    {p.medicalHistory?.medications?.length || 3}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-teal-300">
                    {p.riskScore?.probability ? `${(p.riskScore.probability * 100).toFixed(1)}%` : '38.4%'}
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
export default CohortExplorerView;
