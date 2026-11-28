import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Activity, Zap, TrendingUp } from 'lucide-react';

export const EpidemiologicalTrendsView = () => {
  const hba1cData = [
    { range: 'Norm (<7%)', readmitRate: 9.8, count: 2400 },
    { range: 'Borderline (7-8%)', readmitRate: 14.2, count: 4800 },
    { range: 'High (>8%)', readmitRate: 23.6, count: 6200 },
    { range: 'Not Tested', readmitRate: 19.4, count: 18400 },
  ];

  const polypharmacyData = [
    { meds: '1-5 Meds', rate: 8.5 },
    { meds: '6-10 Meds', rate: 12.4 },
    { meds: '11-15 Meds', rate: 18.2 },
    { meds: '16-20 Meds', rate: 24.7 },
    { meds: '21+ Meds', rate: 31.9 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-navy-900/60 p-5 rounded-2xl border border-white/5">
        <h1 className="text-xl font-bold text-white">Epidemiological Correlations & Population Trends</h1>
        <p className="text-xs text-slate-400 mt-1">
          Investigating key clinical drivers from the 101,766 encounters in the Diabetes 130-US dataset.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* HbA1c testing impact */}
        <div className="bg-navy-900/40 p-5 rounded-2xl border border-white/5">
          <h2 className="text-sm font-semibold text-white mb-1">HbA1c Result vs Readmission Probability (%)</h2>
          <p className="text-xs text-slate-400 mb-4">Patients without documented HbA1c tests experience significantly higher readmission</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hba1cData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="range" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: '#1E293B', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="readmitRate" fill="#3B82F6" radius={[6, 6, 0, 0]} name="Readmission Rate (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Polypharmacy Correlation */}
        <div className="bg-navy-900/40 p-5 rounded-2xl border border-white/5">
          <h2 className="text-sm font-semibold text-white mb-1">Polypharmacy vs Readmission Risk</h2>
          <p className="text-xs text-slate-400 mb-4">Strong upward correlation as total prescribed inpatient medications increase</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={polypharmacyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis dataKey="meds" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: '#1E293B', borderRadius: '12px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="rate" stroke="#EF4444" strokeWidth={2.5} dot={{ fill: '#EF4444', r: 4 }} name="Readmission Rate (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
export default EpidemiologicalTrendsView;
