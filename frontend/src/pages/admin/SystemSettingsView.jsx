import React, { useState } from 'react';
import { Settings, Save, Shield, Bell, CheckCircle } from 'lucide-react';

export const SystemSettingsView = () => {
  const [settings, setSettings] = useState({
    lowThreshold: 0.25,
    highThreshold: 0.55,
    enableAuditLogAlerts: true,
    jwtExpiryMinutes: 1440,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5">
        <h1 className="text-xl font-bold text-white">System Configuration & Clinical Risk Thresholds</h1>
        <p className="text-xs text-slate-400 mt-1">
          Adjust decision thresholds for risk classification and system operational policies.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-navy-900/40 p-6 rounded-2xl border border-white/5 max-w-2xl space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-white mb-4">Readmission Risk Tier Cutoffs</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Low Risk Upper Bound (Current: {(settings.lowThreshold * 100).toFixed(0)}%)</span>
                <span className="text-emerald-400 font-mono">0.00 – {settings.lowThreshold}</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.40"
                step="0.01"
                value={settings.lowThreshold}
                onChange={(e) => setSettings({ ...settings, lowThreshold: parseFloat(e.target.value) })}
                className="w-full accent-teal-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">High Risk Lower Bound (Current: {(settings.highThreshold * 100).toFixed(0)}%)</span>
                <span className="text-red-400 font-mono">{settings.highThreshold} – 1.00</span>
              </div>
              <input
                type="range"
                min="0.45"
                max="0.80"
                step="0.01"
                value={settings.highThreshold}
                onChange={(e) => setSettings({ ...settings, highThreshold: parseFloat(e.target.value) })}
                className="w-full accent-red-400"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 space-y-4">
          <h2 className="text-sm font-semibold text-white">Security & Audit Controls</h2>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-white">Audit Trail Event Notifications</div>
              <div className="text-[11px] text-slate-400">Trigger alert notifications on sensitive clinician role changes</div>
            </div>
            <input
              type="checkbox"
              checked={settings.enableAuditLogAlerts}
              onChange={(e) => setSettings({ ...settings, enableAuditLogAlerts: e.target.checked })}
              className="accent-teal-400 w-4 h-4 rounded"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          {saved && (
            <span className="text-xs text-emerald-400 flex items-center gap-1.5 font-medium">
              <CheckCircle className="w-4 h-4" /> System thresholds updated
            </span>
          )}
          <div className="ml-auto">
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-semibold text-xs shadow-lg shadow-teal-500/20 transition-all"
            >
              <Save className="w-4 h-4" /> Save Configuration
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
export default SystemSettingsView;
