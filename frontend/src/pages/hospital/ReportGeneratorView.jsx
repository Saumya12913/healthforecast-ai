import React, { useState } from 'react';
import { FileText, Download, CheckCircle, ShieldAlert, Sparkles, Filter } from 'lucide-react';
import { reportsAPI } from '../../services/api';

export const ReportGeneratorView = () => {
  const [riskTier, setRiskTier] = useState('');
  const [downloadingPDF, setDownloadingPDF] = useState(false);
  const [downloadingCSV, setDownloadingCSV] = useState(false);

  const handleDownloadPDF = async () => {
    try {
      setDownloadingPDF(true);
      const res = await reportsAPI.downloadPDF();
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `HealthForecast_Hospital_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Failed to generate PDF:', err);
    } finally {
      setDownloadingPDF(false);
    }
  };

  const handleDownloadCSV = async () => {
    try {
      setDownloadingCSV(true);
      const res = await reportsAPI.downloadCSV(riskTier);
      const blob = new Blob([res.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `HealthForecast_Cohort_Export_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Failed to export CSV:', err);
    } finally {
      setDownloadingCSV(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5">
        <h1 className="text-xl font-bold text-white">Clinical & Executive Report Generator</h1>
        <p className="text-xs text-slate-400 mt-1">
          Export clinical readmission summaries, risk audits, and cohort distributions in PDF or CSV formats.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* PDF Executive Summary */}
        <div className="bg-navy-900/40 p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">Executive Readmission Intelligence PDF</h2>
                <span className="text-xs text-slate-400">Comprehensive hospital overview</span>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-teal-400" /> 30-Day readmission benchmark comparison
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-teal-400" /> High-risk patient caseload and care gap alerts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-teal-400" /> Department performance and model accuracy statistics
              </li>
            </ul>
          </div>
          <button
            onClick={handleDownloadPDF}
            disabled={downloadingPDF}
            className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-semibold text-xs shadow-lg shadow-teal-500/20 transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{downloadingPDF ? 'Compiling PDF Document...' : 'Generate Executive PDF Report'}</span>
          </button>
        </div>

        {/* CSV Data Export */}
        <div className="bg-navy-900/40 p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Download className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">Raw Cohort Clinical Data (CSV)</h2>
                <span className="text-xs text-slate-400">Structured data for analytical pipelines</span>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-xs text-slate-400 block mb-1">Filter by Risk Classification:</label>
              <select
                value={riskTier}
                onChange={(e) => setRiskTier(e.target.value)}
                className="w-full bg-navy-800 text-slate-200 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-teal-500"
              >
                <option value="">All Tiers (Low, Medium, High)</option>
                <option value="HIGH">High Risk Only</option>
                <option value="MEDIUM">Medium Risk Only</option>
                <option value="LOW">Low Risk Only</option>
              </select>
            </div>
          </div>
          <button
            onClick={handleDownloadCSV}
            disabled={downloadingCSV}
            className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-white font-semibold text-xs border border-white/10 transition-all disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-teal-400" />
            <span>{downloadingCSV ? 'Streaming Export...' : 'Download Cohort CSV'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
export default ReportGeneratorView;
