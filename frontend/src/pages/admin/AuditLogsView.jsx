import React, { useState, useEffect } from 'react';
import { ShieldAlert, Search, RefreshCw, Filter } from 'lucide-react';
import { systemAPI } from '../../services/api';

export const AuditLogsView = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await systemAPI.getAuditLogs({ limit: 50 });
      setLogs(res.data?.data || res.data || []);
    } catch (err) {
      console.error('Failed to load audit logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const filtered = logs.filter((l) =>
    (l.action || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (l.userEmail || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">HIPAA & Security Audit Trail</h1>
          <p className="text-xs text-slate-400 mt-1">
            Immutable log of all clinical record accesses, predictive inferences, and administrative actions.
          </p>
        </div>
        <button
          onClick={loadLogs}
          className="p-2.5 rounded-xl bg-navy-800 text-slate-300 hover:text-white hover:bg-navy-700 border border-white/10 transition-all text-xs"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="bg-navy-900/40 p-4 rounded-xl border border-white/5">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search action or user email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-navy-800 text-slate-200 pl-9 pr-3 py-1.5 rounded-lg border border-white/10 text-xs focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>

      <div className="bg-navy-900/40 rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[11px] uppercase tracking-wider text-slate-400 bg-white/5">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {filtered.map((l, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-400 text-[11px]">
                    {new Date(l.timestamp).toLocaleString()}
                  </td>
                  <td className="py-3 px-4 font-mono font-medium text-teal-300">{l.action}</td>
                  <td className="py-3 px-4 text-slate-300">{l.userEmail || 'System Agent'}</td>
                  <td className="py-3 px-4 font-mono text-slate-400 text-[11px]">{l.ipAddress || '127.0.0.1'}</td>
                  <td className="py-3 px-4 text-right text-slate-400 text-[11px]">
                    {l.resourceId ? `Ref: ${l.resourceId}` : 'Success'}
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
export default AuditLogsView;
