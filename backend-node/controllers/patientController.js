import { Patient, Admission, Prediction, Treatment, FollowUp, CareGap, DischargeChecklist } from '../database/schemas.js';
import { anonymizePatient, logAudit } from '../middleware/auth.js';

export const listPatients = async (req, res) => {
  try {
    const { search, riskTier } = req.query;
    let query = {};

    let patients = [];
    if (req.user.role === 'DOCTOR') {
      const assigned = await Patient.find({ assignedDoctorId: String(req.user._id) });
      if (assigned.length > 0) {
        patients = assigned;
      } else {
        patients = await Patient.find({});
      }
    } else {
      patients = await Patient.find({});
    }

    if (search) {
      const s = search.toLowerCase();
      patients = patients.filter(p => {
        if (req.user.role === 'RESEARCHER') {
          return (p.ageGroup && p.ageGroup.toLowerCase().includes(s)) ||
                 (p.primaryDiagnosisSummary && p.primaryDiagnosisSummary.toLowerCase().includes(s)) ||
                 (p.gender && p.gender.toLowerCase().includes(s));
        }
        return (p.firstName && p.firstName.toLowerCase().includes(s)) ||
               (p.lastName && p.lastName.toLowerCase().includes(s)) ||
               (p.patientNbr && p.patientNbr.toLowerCase().includes(s)) ||
               (p.primaryDiagnosisSummary && p.primaryDiagnosisSummary.toLowerCase().includes(s));
      });
    }

    const results = [];
    for (const p of patients) {
      const preds = await Prediction.find({ patientId: String(p._id) });
      const latestPred = preds.length > 0 ? preds[preds.length - 1] : null;

      let pData = {
        id: p._id,
        _id: p._id,
        patientNbr: p.patientNbr,
        firstName: p.firstName,
        lastName: p.lastName,
        gender: p.gender,
        ageGroup: p.ageGroup,
        contactNumber: p.contactNumber,
        emergencyContact: p.emergencyContact,
        assignedDoctorId: p.assignedDoctorId,
        assignedDoctorName: p.assignedDoctorName || 'Dr. Sarah Chen, MD',
        primaryDiagnosisSummary: p.primaryDiagnosisSummary,
        isAnonymized: false,
        createdAt: p.createdAt,
        latestRiskScore: latestPred ? latestPred.readmissionProbability : 0.28,
        latestRiskTier: latestPred ? latestPred.riskTier : 'LOW'
      };

      if (riskTier && pData.latestRiskTier !== riskTier.toUpperCase()) {
        continue;
      }

      if (req.user.role === 'RESEARCHER') {
        pData = anonymizePatient(pData);
      }

      results.push(pData);
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findById(id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient record not found.' });
    }

    if (req.user.role === 'DOCTOR' && String(patient.assignedDoctorId) !== String(req.user._id)) {
      return res.status(403).json({
        message: 'Access Denied: You may only view patient records assigned to your clinical care.'
      });
    }

    const admissions = await Admission.find({ patientId: String(patient._id) });
    const predictions = await Prediction.find({ patientId: String(patient._id) });
    const followUps = await FollowUp.find({ patientId: String(patient._id) });
    const careGaps = await CareGap.find({ patientId: String(patient._id) });

    let treatments = [];
    let checklist = null;
    if (admissions.length > 0) {
      const admId = String(admissions[0]._id);
      treatments = await Treatment.find({ admissionId: admId });
      checklist = await DischargeChecklist.findOne({ admissionId: admId });
    }

    const latestPred = predictions.length > 0 ? predictions[predictions.length - 1] : null;

    let pData = {
      id: patient._id,
      _id: patient._id,
      patientNbr: patient.patientNbr,
      firstName: patient.firstName,
      lastName: patient.lastName,
      gender: patient.gender,
      ageGroup: patient.ageGroup,
      contactNumber: patient.contactNumber,
      emergencyContact: patient.emergencyContact,
      assignedDoctorId: patient.assignedDoctorId,
      assignedDoctorName: patient.assignedDoctorName || 'Dr. Sarah Chen, MD',
      primaryDiagnosisSummary: patient.primaryDiagnosisSummary,
      isAnonymized: false,
      createdAt: patient.createdAt,
      latestRiskScore: latestPred ? latestPred.readmissionProbability : 0.28,
      latestRiskTier: latestPred ? latestPred.riskTier : 'LOW',
      admissions,
      predictions,
      followUps,
      careGaps,
      treatments,
      dischargeChecklist: checklist
    };

    if (req.user.role === 'RESEARCHER') {
      pData = anonymizePatient(pData);
    }

    await logAudit(req, 'VIEW_PATIENT_DOSSIER', `PATIENT:${patient._id}`);
    res.json(pData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createPatient = async (req, res) => {
  try {
    if (['RESEARCHER', 'HOSPITAL_ADMIN'].includes(req.user.role)) {
      return res.status(403).json({ message: `Role '${req.user.role}' is restricted from creating clinical records.` });
    }

    const { patientNbr, firstName, lastName, gender, ageGroup, contactNumber, emergencyContact, primaryDiagnosisSummary, assignedDoctorId } = req.body;
    if (!patientNbr || !firstName || !lastName || !gender || !ageGroup) {
      return res.status(400).json({ message: 'Patient identifier, full name, gender, and age group are required.' });
    }

    const existing = await Patient.findOne({ patientNbr });
    if (existing) {
      return res.status(400).json({ message: 'A patient with this identifier already exists.' });
    }

    const patient = await Patient.create({
      patientNbr,
      firstName,
      lastName,
      gender,
      ageGroup,
      contactNumber: contactNumber || '+1 (555) 000-0000',
      emergencyContact: emergencyContact || 'Emergency Contact',
      assignedDoctorId: assignedDoctorId || String(req.user._id),
      assignedDoctorName: req.user.fullName,
      primaryDiagnosisSummary: primaryDiagnosisSummary || 'Type 2 Diabetes Mellitus',
      createdAt: new Date().toISOString()
    });

    await logAudit(req, 'CREATE_PATIENT', `PATIENT:${patient._id}`, `Created patient ${patient.firstName} ${patient.lastName}`);
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updatePatient = async (req, res) => {
  try {
    if (['RESEARCHER', 'HOSPITAL_ADMIN'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Restricted from modifying patient clinical data.' });
    }

    const { id } = req.params;
    const patient = await Patient.findById(id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }

    if (req.user.role === 'DOCTOR' && String(patient.assignedDoctorId) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Cannot edit patient outside your clinical assignment.' });
    }

    const updated = await Patient.findByIdAndUpdate(id, req.body);
    await logAudit(req, 'UPDATE_PATIENT', `PATIENT:${id}`);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deletePatient = async (req, res) => {
  try {
    if (req.user.role !== 'SYSTEM_ADMIN') {
      return res.status(403).json({ message: 'Only System Administrators can delete patient records.' });
    }

    const { id } = req.params;
    await Patient.findByIdAndDelete(id);
    await logAudit(req, 'DELETE_PATIENT', `PATIENT:${id}`);
    res.json({ message: 'Patient record deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
