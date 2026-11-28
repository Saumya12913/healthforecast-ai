import express from 'express';
import { exportCSV, generatePDF } from '../controllers/reportController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);

router.get('/export-csv', exportCSV);
router.get('/generate-pdf', generatePDF);

export default router;
