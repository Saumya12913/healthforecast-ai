import { DischargeChecklist, Admission, FollowUp, CareGap, Treatment } from '../database/schemas.js';
import { logAudit } from '../middleware/auth.js';

export const getDischargeChecklist = async (req, res) => {
  try {
    const { admissionId } = req.params;
    let checklist = await DischargeChecklist.findOne({ admissionId: String(admissionId) });
    if (!checklist) {
      checklist = await DischargeChecklist.create({
        admissionId: String(admissionId),
        patientId: 'unknown',
        documentationDone: false,
        medReconciliationDone: false,
        followUpBooked: false,
        patientEducationDone: false,
        pendingTestsCleared: false,
        readinessStatus: 'NOT_READY',
        clinicalNotes: 'Initial discharge readiness checklist initialized.'
      });
    }
    res.json(checklist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateDischargeChecklist = async (req, res) => {
  try {
    const { admissionId } = req.params;
    let checklist = await DischargeChecklist.findOne({ admissionId: String(admissionId) });
    if (!checklist) {
      return res.status(404).json({ message: 'Discharge checklist not found.' });
    }

    const updates = req.body;
    const docDone = updates.documentationDone !== undefined ? updates.documentationDone : checklist.documentationDone;
    const medDone = updates.medReconciliationDone !== undefined ? updates.medReconciliationDone : checklist.medReconciliationDone;
    const followDone = updates.followUpBooked !== undefined ? updates.followUpBooked : checklist.followUpBooked;
    const eduDone = updates.patientEducationDone !== undefined ? updates.patientEducationDone : checklist.patientEducationDone;
    const testsDone = updates.pendingTestsCleared !== undefined ? updates.pendingTestsCleared : checklist.pendingTestsCleared;

    const count = [docDone, medDone, followDone, eduDone, testsDone].filter(Boolean).length;
    let readiness = 'NOT_READY';
    if (count === 5) readiness = 'READY';
    else if (count >= 3) readiness = 'PENDING_REVIEW';

    const updated = await DischargeChecklist.findByIdAndUpdate(checklist._id, {
      ...updates,
      readinessStatus: readiness,
      updatedBy: req.user.fullName
    });

    await logAudit(req, 'UPDATE_DISCHARGE_CHECKLIST', `ADMISSION:${admissionId}`, `Readiness set to ${readiness} (${count}/5 items complete)`);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listFollowUps = async (req, res) => {
  try {
    const { patientId } = req.query;
    let query = {};
    if (patientId) {
      query.patientId = String(patientId);
    } else if (req.user.role === 'DOCTOR') {
      const docFollowUps = await FollowUp.find({ doctorId: String(req.user._id) });
      if (docFollowUps.length > 0) {
        return res.json(docFollowUps);
      }
      const allFollowUps = await FollowUp.find({});
      return res.json(allFollowUps);
    }

    const followUps = await FollowUp.find(query);
    res.json(followUps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createFollowUp = async (req, res) => {
  try {
    const { patientId, scheduledDate, notes } = req.body;
    const followUp = await FollowUp.create({
      patientId: String(patientId),
      doctorId: String(req.user._id),
      scheduledDate: scheduledDate || new Date(Date.now() + 7 * 86400000).toISOString(),
      status: 'SCHEDULED',
      notes: notes || '30-Day Post-Discharge Care Plan Review',
      reminderSent: true
    });
    await logAudit(req, 'SCHEDULE_FOLLOWUP', `PATIENT:${patientId}`);
    res.status(201).json(followUp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateFollowUp = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await FollowUp.findByIdAndUpdate(id, req.body);
    await logAudit(req, 'UPDATE_FOLLOWUP', `FOLLOWUP:${id}`);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listCareGaps = async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status) query.status = status;
    const gaps = await CareGap.find(query);
    res.json(gaps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const resolveCareGap = async (req, res) => {
  try {
    const { id } = req.params;
    const { resolutionNotes } = req.body;
    const updated = await CareGap.findByIdAndUpdate(id, {
      status: 'Resolved',
      resolutionNotes: resolutionNotes || 'Addressed during physician post-discharge review'
    });
    await logAudit(req, 'RESOLVE_CARE_GAP', `CARE_GAP:${id}`, resolutionNotes);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listTreatments = async (req, res) => {
  try {
    const { admissionId } = req.query;
    let query = {};
    if (admissionId) query.admissionId = String(admissionId);
    const treatments = await Treatment.find(query);
    res.json(treatments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createTreatment = async (req, res) => {
  try {
    const treatment = await Treatment.create({
      ...req.body,
      startDate: new Date().toISOString()
    });
    await logAudit(req, 'CREATE_TREATMENT', `ADMISSION:${req.body.admissionId}`);
    res.status(201).json(treatment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listAdmissions = async (req, res) => {
  try {
    const { patientId } = req.query;
    let query = {};
    if (patientId) query.patientId = String(patientId);
    const admissions = await Admission.find(query);
    res.json(admissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createAdmission = async (req, res) => {
  try {
    const admission = await Admission.create({
      ...req.body,
      encounterId: req.body.encounterId || `ENC-${Math.floor(1000000 + Math.random() * 9000000)}`,
      admissionDate: new Date().toISOString(),
      status: 'Active'
    });
    await logAudit(req, 'CREATE_ADMISSION', `PATIENT:${req.body.patientId}`);
    res.status(201).json(admission);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
