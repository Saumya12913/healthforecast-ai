import React, { useState } from 'react';
import { predictionsAPI } from '../../services/api';
import { HeartPulse, Sparkles, Sliders, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

export const RiskPredictionView = () => {
  const [formData, setFormData] = useState({
    timeInHospital: 5,
    numLabProcedures: 45,
    numProcedures: 1,
    numMedications: 16,
    numberEmergency: 1,
    numberInpatient: 1,
    numberDiagnoses: 7,
    ageGroup: '[60-70)',
    primaryDiagnosis: 'Diabetes',
    a1cResult: '>8',
    maxGluSerum: 'None',
    insulin: 'Up',
    change: 'Ch',
    diabetesMed: 'Yes',
    modelName: 'Random Forest Classifier'
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await predictionsAPI.predict(formData);
      setPrediction(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="pb-4 border-b border-white/5">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-teal-400" /> Patient Risk Prediction Engine
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Generate real-time readmission risk probabilities and explainable factor attributions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Column (2 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-navy-900/60 border border-white/5 rounded-2xl p-6 space-y-4">
          <h2 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
            Clinical Encounter Features (Diabetes 130-US Dataset Schema)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Time in Hospital (Days)</label>
              <input
                type="number"
                min="1"
                max="14"
                value={formData.timeInHospital}
                onChange={(e) => setFormData({ ...formData, timeInHospital: parseInt(e.target.value) })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Prescribed Medications</label>
              <input
                type="number"
                min="1"
                max="50"
                value={formData.numMedications}
                onChange={(e) => setFormData({ ...formData, numMedications: parseInt(e.target.value) })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Lab Procedures</label>
              <input
                type="number"
                min="1"
                max="100"
                value={formData.numLabProcedures}
                onChange={(e) => setFormData({ ...formData, numLabProcedures: parseInt(e.target.value) })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Prior Inpatient Visits</label>
              <input
                type="number"
                min="0"
                max="10"
                value={formData.numberInpatient}
                onChange={(e) => setFormData({ ...formData, numberInpatient: parseInt(e.target.value) })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Prior Emergency Visits</label>
              <input
                type="number"
                min="0"
                max="10"
                value={formData.numberEmergency}
                onChange={(e) => setFormData({ ...formData, numberEmergency: parseInt(e.target.value) })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Comorbidity Diagnoses</label>
              <input
                type="number"
                min="1"
                max="16"
                value={formData.numberDiagnoses}
                onChange={(e) => setFormData({ ...formData, numberDiagnoses: parseInt(e.target.value) })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Age Group</label>
              <select
                value={formData.ageGroup}
                onChange={(e) => setFormData({ ...formData, ageGroup: e.target.value })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="[40-50)">[40-50)</option>
                <option value="[50-60)">[50-60)</option>
                <option value="[60-70)">[60-70)</option>
                <option value="[70-80)">[70-80)</option>
                <option value="[80-90)">[80-90)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Primary Diagnosis Category</label>
              <select
                value={formData.primaryDiagnosis}
                onChange={(e) => setFormData({ ...formData, primaryDiagnosis: e.target.value })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Diabetes">Diabetes Mellitus</option>
                <option value="Circulatory">Circulatory / CVD</option>
                <option value="Respiratory">Respiratory</option>
                <option value="Digestive">Digestive</option>
                <option value="Genitourinary">Genitourinary</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">HbA1c Biomarker</label>
              <select
                value={formData.a1cResult}
                onChange={(e) => setFormData({ ...formData, a1cResult: e.target.value })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="None">None Tested</option>
                <option value="Norm">Normal (&lt; 7%)</option>
                <option value=">7">Elevated (&gt; 7%)</option>
                <option value=">8">Severe (&gt; 8%)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Insulin Regimen</label>
              <select
                value={formData.insulin}
                onChange={(e) => setFormData({ ...formData, insulin: e.target.value })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="No">No Insulin</option>
                <option value="Steady">Steady</option>
                <option value="Up">Dose Increased (Up)</option>
                <option value="Down">Dose Decreased (Down)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Medication Changed</label>
              <select
                value={formData.change}
                onChange={(e) => setFormData({ ...formData, change: e.target.value })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="No">No Change</option>
                <option value="Ch">Dosage Titrated (Ch)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">Clinical Evaluation Protocol</label>
              <select
                value={formData.modelName}
                onChange={(e) => setFormData({ ...formData, modelName: e.target.value })}
                className="w-full bg-navy-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Random Forest Classifier">Standard Balanced Protocol</option>
                <option value="XGBoost Classifier">Accelerated Sensitivity Protocol</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Evaluating Model...' : 'Calculate Readmission Risk'}
            <Sparkles className="w-4 h-4" />
          </button>
        </form>

        {/* Prediction Results Card (1 col) */}
        <div className="space-y-4">
          {prediction ? (
            <div className="bg-navy-900/60 border border-white/5 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-semibold text-slate-400">Model Inference</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                  prediction.riskTier === 'HIGH' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' :
                  (prediction.riskTier === 'MEDIUM' ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' :
                  'bg-emerald-500/20 text-emerald-300 border-emerald-500/30')
                }`}>
                  {prediction.riskTier} RISK
                </span>
              </div>

              <div>
                <div className="text-xs text-slate-400">30-Day Readmission Probability</div>
                <div className="text-3xl font-extrabold text-white mt-1">
                  {(prediction.readmissionProbability * 100).toFixed(1)}%
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-300 uppercase">Top Risk Drivers</div>
                {prediction.topContributingFeatures.map((f, i) => (
                  <div key={i} className="p-2 rounded bg-navy-950 border border-white/5 text-xs">
                    <div className="flex justify-between font-medium text-slate-200">
                      <span>{f.feature}</span>
                      <span className={f.impact === 'INCREASES_RISK' ? 'text-rose-400' : 'text-emerald-400'}>
                        {f.impact === 'INCREASES_RISK' ? '+' : '-'}{(Math.abs(f.contribution) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-white/5">
                <div className="text-xs font-semibold text-slate-300 uppercase">Recommendations</div>
                {prediction.clinicalRecommendations.map((r, i) => (
                  <div key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                    <span className="text-teal-400">•</span>
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center p-6 text-center text-xs text-slate-400">
              <HeartPulse className="w-8 h-8 text-slate-600 mb-2" />
              <span>Fill patient attributes on the left and click calculate to generate risk intelligence.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
