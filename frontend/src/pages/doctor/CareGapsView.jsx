import React, { useState, useEffect } from 'react';
import { clinicalAPI } from '../../services/api';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export const CareGapsView = () => {
  const [gaps, setGaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGaps();
  }, []);

  const loadGaps = async () => {
    try {
      setLoading(true);
      const res = await clinicalAPI.getCareGaps();
      setGaps(res.data?.data || res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (id) => {
    try {
      await clinicalAPI.resolveCareGap(id, { resolutionNotes: 'Reconciled during doctor review' });
      loadGaps();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-white/5">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" /> Clinical Care Gap Tracker
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Automated surveillance of missed follow-ups, elevated unmonitored HbA1c, and medication reconciliation gaps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gaps.map((g) => (
          <div key={g._id || g.id} className="p-4 rounded-2xl bg-navy-900/60 border border-white/5 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white">{g.gapType}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-semibold ${
                g.priority === 'High' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
              }`}>
                {g.priority} Priority
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">{g.description}</p>
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <span className={`text-[10px] font-semibold ${g.status === 'Resolved' ? 'text-emerald-400' : 'text-amber-400'}`}>
                Status: {g.status}
              </span>
              {g.status !== 'Resolved' && (
                <button
                  onClick={() => handleResolve(g._id || g.id)}
                  className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-500 text-white text-[10px] font-semibold"
                >
                  Resolve Gap
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
