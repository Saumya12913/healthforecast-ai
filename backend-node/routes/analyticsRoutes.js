import express from 'express';
import { getOverview, getReadmissions, getDepartments, getTreatments, getPopulationCohort } from '../controllers/analyticsController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);

router.get('/overview', getOverview);
router.get('/readmissions', getReadmissions);
router.get('/departments', getDepartments);
router.get('/treatments', getTreatments);
router.get('/population', getPopulationCohort);

export default router;
