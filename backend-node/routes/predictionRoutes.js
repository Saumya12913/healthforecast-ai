import express from 'express';
import { runPrediction, runWhatIfSimulation, getPredictionHistory, listModels, activateModel } from '../controllers/predictionController.js';
import { authenticate, requireRoles } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);

router.post('/predict', runPrediction);
router.post('/what-if', runWhatIfSimulation);
router.get('/history', getPredictionHistory);
router.get('/models', listModels);
router.post('/models/:modelName/activate', requireRoles('SYSTEM_ADMIN'), activateModel);

export default router;
