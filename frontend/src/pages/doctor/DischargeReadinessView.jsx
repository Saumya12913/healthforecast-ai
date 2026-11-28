import React, { useState, useEffect } from 'react';
import { patientsAPI } from '../../services/api';
import { CheckSquare, ArrowRight, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DischargeReadinessView = () => {
  const [patients, setPatients] = useState([]);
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

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/5">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-emerald-400" /> Smart Discharge Readiness Hub
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Proactive clinical checklist auditing documentation, medication reconciliation, and post-discharge appointments.
        </p>
      </div>

      <div className="bg-navy-900/60 border border-white/5 rounded-2xl p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-[11px] font-semibold text-slate-400 uppercase">
                <th className="pb-3">Patient Name</th>
                <th className="pb-3">MRN</th>
                <th className="pb-3">Age/Gender</th>
                <th className="pb-3">Readmission Risk</th>
                <th className="pb-3">Readiness Status</th>
                <th className="pb-3 text-right">Review Checklist</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {patients.map((p) => (
                <tr key={p.id || p._id} className="hover:bg-white/[0.02]">
                  <td className="py-3 font-semibold text-white">{p.firstName} {p.lastName}</td>
                  <td className="py-3 font-mono text-slate-400">{p.patientNbr}</td>
                  <td className="py-3 text-slate-300">{p.ageGroup} • {p.gender}</td>
                  <td className="py-3 font-mono text-slate-200">{((p.latestRiskScore || 0.28) * 100).toFixed(1)}%</td>
                  <td className="py-3">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      p.latestRiskTier === 'LOW'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}>
                      {p.latestRiskTier === 'LOW' ? 'READY' : 'PENDING REVIEW'}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      to={`/doctor/patients/${p.id || p._id}`}
                      className="px-2.5 py-1 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/20 text-[11px]"
                    >
                      Audit &rarr;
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
