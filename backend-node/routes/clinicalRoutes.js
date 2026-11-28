import express from 'express';
import {
  getDischargeChecklist, updateDischargeChecklist,
  listFollowUps, createFollowUp, updateFollowUp,
  listCareGaps, resolveCareGap,
  listTreatments, createTreatment,
  listAdmissions, createAdmission
} from '../controllers/clinicalController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);

router.get('/discharge/:admissionId', getDischargeChecklist);
router.put('/discharge/:admissionId', updateDischargeChecklist);

router.get('/followups', listFollowUps);
router.post('/followups', createFollowUp);
router.put('/followups/:id', updateFollowUp);

router.get('/care-gaps', listCareGaps);
router.post('/care-gaps/:id/resolve', resolveCareGap);

router.get('/treatments', listTreatments);
router.post('/treatments', createTreatment);

router.get('/admissions', listAdmissions);
router.post('/admissions', createAdmission);

export default router;
