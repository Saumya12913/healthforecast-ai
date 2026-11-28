import React, { useState, useEffect } from 'react';
import { clinicalAPI } from '../../services/api';
import { Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export const FollowUpView = () => {
  const [followUps, setFollowUps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFollowUps();
  }, []);

  const loadFollowUps = async () => {
    try {
      setLoading(true);
      const res = await clinicalAPI.getFollowUps();
      setFollowUps(res.data?.data || res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await clinicalAPI.updateFollowUp(id, { status });
      loadFollowUps();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/5">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-400" /> Post-Discharge Follow-Up Planner
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Track 7-day and 30-day post-discharge clinical visits to intercept patient readmission triggers.
        </p>
      </div>

      <div className="bg-navy-900/60 border border-white/5 rounded-2xl p-5">
        <div className="space-y-3">
          {followUps.map((f) => (
            <div key={f._id || f.id} className="p-3.5 rounded-xl bg-navy-950/70 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div>
                <div className="font-semibold text-white">Patient #{f.patientId}</div>
                <div className="text-slate-300 mt-0.5">{f.notes}</div>
                <div className="text-[11px] text-teal-400 mt-1 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" /> Scheduled for: {new Date(f.scheduledDate).toLocaleDateString()}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase ${
                  f.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                }`}>
                  {f.status}
                </span>
                {f.status !== 'COMPLETED' && (
                  <button
                    onClick={() => handleUpdateStatus(f._id || f.id, 'COMPLETED')}
                    className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-500 text-white text-[10px] font-semibold transition-colors"
                  >
                    Mark Done
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
