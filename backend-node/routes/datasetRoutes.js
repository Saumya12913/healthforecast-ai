import express from 'express';
import multer from 'multer';
import { getSummary, uploadCSV } from '../controllers/datasetController.js';
import { authenticate, requireRoles } from '../middleware/auth.js';

const upload = multer({ dest: 'uploads/' });
const router = express.Router();
router.use(authenticate);

router.get('/summary', getSummary);
router.get('/data-quality', getSummary);
router.post('/upload-csv', requireRoles('SYSTEM_ADMIN', 'RESEARCHER'), upload.single('file'), uploadCSV);

export default router;
