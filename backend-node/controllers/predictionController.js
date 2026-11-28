import { Prediction, MLModel, Patient } from '../database/schemas.js';
import { riskEngine } from '../ml/riskEngine.js';
import { logAudit } from '../middleware/auth.js';

export const runPrediction = async (req, res) => {
  try {
    const inputData = req.body;
    const modelName = inputData.modelName || riskEngine.activeModel;

    const predResult = riskEngine.predict(inputData, modelName);

    let savedPrediction = null;
    if (inputData.patientId) {
      const patient = await Patient.findById(inputData.patientId);
      if (patient) {
        if (req.user.role === 'DOCTOR' && String(patient.assignedDoctorId) !== String(req.user._id)) {
          return res.status(403).json({ message: 'Cannot generate prediction for unassigned patient record.' });
        }

        savedPrediction = await Prediction.create({
          patientId: String(patient._id),
          admissionId: inputData.admissionId ? String(inputData.admissionId) : null,
          modelName: predResult.modelName,
          modelVersion: predResult.modelVersion,
          readmissionProbability: predResult.readmissionProbability,
          riskTier: predResult.riskTier,
          confidenceScore: predResult.confidenceScore,
          topContributingFeatures: predResult.topContributingFeatures,
          shapSummary: predResult.shapSummary,
          clinicalRecommendations: predResult.clinicalRecommendations,
          whatIfInputs: inputData,
          predictionTimestamp: new Date().toISOString()
        });
      }
    }

    await logAudit(
      req,
      'RUN_PREDICTION',
      'ML_ENGINE',
      `Forecast: ${predResult.riskTier} (${(predResult.readmissionProbability * 100).toFixed(1)}%) via ${predResult.modelName}`
    );

    res.json({
      ...predResult,
      id: savedPrediction ? savedPrediction._id : null,
      patientId: inputData.patientId || null
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const runWhatIfSimulation = (req, res) => {
  try {
    const { baseline, modified } = req.body;
    if (!baseline || !modified) {
      return res.status(400).json({ message: 'Baseline and modified clinical inputs are required.' });
    }

    const simResult = riskEngine.simulateWhatIf(baseline, modified);
    res.json(simResult);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPredictionHistory = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    let predictions = await Prediction.find({});
    predictions.sort((a, b) => new Date(b.predictionTimestamp || b.createdAt) - new Date(a.predictionTimestamp || a.createdAt));

    const sliced = predictions.slice(0, limit);
    const enriched = [];
    for (const pr of sliced) {
      let ptName = 'Anonymous';
      if (pr.patientId) {
        const pt = await Patient.findById(pr.patientId);
        if (pt) {
          if (req.user.role === 'RESEARCHER') {
            ptName = `De-identified #${String(pt._id).slice(-4)}`;
          } else {
            ptName = `${pt.firstName} ${pt.lastName}`;
          }
        }
      }
      enriched.push({
        ...pr,
        patientName: ptName
      });
    }

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listModels = async (req, res) => {
  try {
    const modelsList = Object.values(riskEngine.models);
    res.json(modelsList);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const activateModel = async (req, res) => {
  try {
    const { modelName } = req.params;
    if (!riskEngine.models[modelName]) {
      return res.status(404).json({ message: `Model '${modelName}' not recognized.` });
    }

    riskEngine.activeModel = modelName;
    for (const k of Object.keys(riskEngine.models)) {
      riskEngine.models[k].isActive = (k === modelName);
    }

    await logAudit(req, 'ACTIVATE_ML_MODEL', 'ML_REGISTRY', `Activated ${modelName} as primary engine`);
    res.json({
      message: `Successfully set active production model to ${modelName}.`,
      activeModel: riskEngine.models[modelName]
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
