import React, { useState } from 'react';
import { predictionsAPI } from '../../services/api';
import { Sliders, ArrowRight, TrendingDown, TrendingUp, Sparkles, ShieldCheck } from 'lucide-react';

export const WhatIfSimulatorView = () => {
  const [baseline, setBaseline] = useState({
    timeInHospital: 7,
    numMedications: 22,
    numberInpatient: 2,
    numberEmergency: 2,
    numberDiagnoses: 9,
    a1cResult: '>8',
    insulin: 'Up',
    change: 'Ch'
  });

  const [modified, setModified] = useState({
    timeInHospital: 3,
    numMedications: 12,
    numberInpatient: 2,
    numberEmergency: 0,
    numberDiagnoses: 9,
    a1cResult: 'Norm',
    insulin: 'Steady',
    change: 'No'
  });

  const [simulation, setSimulation] = useState(null);
  const [loading, setLoading] = useState(false);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const res = await predictionsAPI.whatIf({ baseline, modified });
      setSimulation(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="pb-4 border-b border-white/5">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Sliders className="w-5 h-5 text-teal-400" /> What-If Clinical Risk Simulator
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Interactively test clinical interventions (shortened stay, medication adjustments, glycemic control) and observe dynamic model impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Baseline State */}
        <div className="bg-navy-900/60 border border-white/5 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-white/5">
            <span className="font-bold text-sm text-white">Baseline Clinical State (As Observed)</span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-slate-300 font-mono">Current Profile</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Length of Stay: <strong className="text-white">{baseline.timeInHospital} Days</strong></span>
              </div>
              <input
                type="range"
                min="1"
                max="14"
                value={baseline.timeInHospital}
                onChange={(e) => setBaseline({ ...baseline, timeInHospital: parseInt(e.target.value) })}
                className="w-full accent-teal-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Medication Count: <strong className="text-white">{baseline.numMedications} Meds</strong></span>
              </div>
              <input
                type="range"
                min="1"
                max="35"
                value={baseline.numMedications}
                onChange={(e) => setBaseline({ ...baseline, numMedications: parseInt(e.target.value) })}
                className="w-full accent-teal-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Prior Emergency Visits: <strong className="text-white">{baseline.numberEmergency}</strong></span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={baseline.numberEmergency}
                onChange={(e) => setBaseline({ ...baseline, numberEmergency: parseInt(e.target.value) })}
                className="w-full accent-teal-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-slate-400 mb-1">HbA1c Level</label>
                <select
                  value={baseline.a1cResult}
                  onChange={(e) => setBaseline({ ...baseline, a1cResult: e.target.value })}
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-2.5 py-1.5 text-white"
                >
                  <option value="None">None</option>
                  <option value="Norm">Norm</option>
                  <option value=">7">&gt; 7</option>
                  <option value=">8">&gt; 8</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Insulin Regimen</label>
                <select
                  value={baseline.insulin}
                  onChange={(e) => setBaseline({ ...baseline, insulin: e.target.value })}
                  className="w-full bg-navy-950 border border-white/10 rounded-xl px-2.5 py-1.5 text-white"
                >
                  <option value="No">No</option>
                  <option value="Steady">Steady</option>
                  <option value="Up">Up</option>
                  <option value="Down">Down</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Simulated / Hypothetical State */}
        <div className="bg-navy-900/60 border border-teal-500/20 rounded-2xl p-5 space-y-4 bg-teal-500/[0.02]">
          <div className="flex items-center justify-between pb-2 border-b border-teal-500/20">
            <span className="font-bold text-sm text-teal-300">Hypothetical Intervention State</span>
            <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded border border-teal-500/30 font-mono">What-If Slices</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Simulated Stay: <strong className="text-teal-400">{modified.timeInHospital} Days</strong></span>
              </div>
              <input
                type="range"
                min="1"
                max="14"
                value={modified.timeInHospital}
                onChange={(e) => setModified({ ...modified, timeInHospital: parseInt(e.target.value) })}
                className="w-full accent-teal-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Simulated Medications: <strong className="text-teal-400">{modified.numMedications} Meds</strong></span>
              </div>
              <input
                type="range"
                min="1"
                max="35"
                value={modified.numMedications}
                onChange={(e) => setModified({ ...modified, numMedications: parseInt(e.target.value) })}
                className="w-full accent-teal-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Emergency Encounters: <strong className="text-teal-400">{modified.numberEmergency}</strong></span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={modified.numberEmergency}
                onChange={(e) => setModified({ ...modified, numberEmergency: parseInt(e.target.value) })}
                className="w-full accent-teal-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-slate-400 mb-1">Simulated HbA1c</label>
                <select
                  value={modified.a1cResult}
                  onChange={(e) => setModified({ ...modified, a1cResult: e.target.value })}
                  className="w-full bg-navy-950 border border-teal-500/30 rounded-xl px-2.5 py-1.5 text-white"
                >
                  <option value="None">None</option>
                  <option value="Norm">Norm</option>
                  <option value=">7">&gt; 7</option>
                  <option value=">8">&gt; 8</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Simulated Insulin</label>
                <select
                  value={modified.insulin}
                  onChange={(e) => setModified({ ...modified, insulin: e.target.value })}
                  className="w-full bg-navy-950 border border-teal-500/30 rounded-xl px-2.5 py-1.5 text-white"
                >
                  <option value="No">No</option>
                  <option value="Steady">Steady</option>
                  <option value="Up">Up</option>
                  <option value="Down">Down</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={runSimulation}
          disabled={loading}
          className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-teal-500/20 transition-all inline-flex items-center gap-2"
        >
          {loading ? 'Simulating Differential...' : 'Simulate Intervention Delta'}
          <Sparkles className="w-4 h-4" />
        </button>
      </div>

      {/* Comparative Simulation Results */}
      {simulation && (
        <div className="p-6 rounded-2xl bg-navy-900/80 border border-white/10 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <h3 className="font-bold text-sm text-white">Simulation Comparative Outcome</h3>
            <span className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center gap-1.5 ${
              simulation.riskDelta < 0
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
            }`}>
              {simulation.riskDelta < 0 ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
              Risk Delta: {(simulation.riskDelta * 100).toFixed(1)}%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-navy-950 border border-white/5">
              <div className="text-xs text-slate-400">Baseline Readmission Risk</div>
              <div className="text-2xl font-bold text-white mt-1">
                {(simulation.baselinePrediction.readmissionProbability * 100).toFixed(1)}%
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Tier: {simulation.baselinePrediction.riskTier}</div>
            </div>

            <div className="p-4 rounded-xl bg-navy-950 border border-teal-500/30">
              <div className="text-xs text-teal-400">Simulated Readmission Risk</div>
              <div className="text-2xl font-bold text-teal-300 mt-1">
                {(simulation.simulatedPrediction.readmissionProbability * 100).toFixed(1)}%
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Tier: {simulation.simulatedPrediction.riskTier}</div>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-300 uppercase mb-2">Key Intervention Drivers</div>
            <div className="space-y-1">
              {simulation.keyDrivers.map((driver, idx) => (
                <div key={idx} className="text-xs text-slate-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  <span>{driver}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
