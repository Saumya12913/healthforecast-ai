import React, { useState } from 'react';
import { Download, Database, ShieldCheck, CheckSquare } from 'lucide-react';
import { reportsAPI } from '../../services/api';

export const DatasetExportView = () => {
  const [downloading, setDownloading] = useState(false);

  const handleExport = async () => {
    try {
      setDownloading(true);
      const res = await reportsAPI.downloadCSV();
      const blob = new Blob([res.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `UCI_Diabetes_Anonymized_Export_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Download failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5">
        <h1 className="text-xl font-bold text-white">Research Dataset Export Engine</h1>
        <p className="text-xs text-slate-400 mt-1">
          Export anonymized patient records formatted for external statistical and epidemiological analysis.
        </p>
      </div>

      <div className="bg-navy-900/40 p-6 rounded-2xl border border-white/5 max-w-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">Safe-Harbor De-Identified Dataset (CSV)</h2>
            <p className="text-xs text-slate-400">Includes 50 clinical features, risk scores, and 30-day readmission status.</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-navy-950/60 border border-white/5 space-y-2 text-xs text-slate-300">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <ShieldCheck className="w-4 h-4" /> Anonymization Checklist Passed:
          </div>
          <div className="pl-6 space-y-1 text-slate-400">
            <div>✓ Patient names removed & hashed to cryptographic tokens</div>
            <div>✓ Exact dates generalized to elapsed days / stay durations</div>
            <div>✓ Geographic indices stripped</div>
            <div>✓ HIPAA Safe Harbor 18 identifiers removed</div>
          </div>
        </div>

        <button
          onClick={handleExport}
          disabled={downloading}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-semibold text-xs shadow-lg shadow-teal-500/20 transition-all disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>{downloading ? 'Preparing CSV Dataset...' : 'Download De-Identified CSV'}</span>
        </button>
      </div>
    </div>
  );
};
export default DatasetExportView;
