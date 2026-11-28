import mongoose from 'mongoose';
import { getModel } from './db.js';

// User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  role: { type: String, enum: ['DOCTOR', 'HOSPITAL_ADMIN', 'RESEARCHER', 'SYSTEM_ADMIN'], default: 'DOCTOR' },
  department: { type: String, default: 'General Medicine' },
  licenseNumber: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Patient Schema
const patientSchema = new mongoose.Schema({
  patientNbr: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  gender: { type: String, required: true },
  ageGroup: { type: String, required: true },
  contactNumber: { type: String },
  emergencyContact: { type: String },
  assignedDoctorId: { type: String },
  assignedDoctorName: { type: String },
  primaryDiagnosisSummary: { type: String },
  isAnonymized: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Admission Schema
const admissionSchema = new mongoose.Schema({
  patientId: { type: String, required: true },
  encounterId: { type: String, required: true },
  admissionTypeId: { type: Number, default: 1 },
  dischargeDispositionId: { type: Number, default: 1 },
  timeInHospital: { type: Number, default: 3 },
  primaryDiagnosis: { type: String, required: true },
  secondaryDiagnosis: { type: String },
  additionalDiagnosis: { type: String },
  numLabProcedures: { type: Number, default: 35 },
  numProcedures: { type: Number, default: 0 },
  numMedications: { type: Number, default: 12 },
  numberOutpatient: { type: Number, default: 0 },
  numberEmergency: { type: Number, default: 0 },
  numberInpatient: { type: Number, default: 0 },
  numberDiagnoses: { type: Number, default: 5 },
  maxGluSerum: { type: String, default: 'None' },
  a1cResult: { type: String, default: 'None' },
  insulin: { type: String, default: 'No' },
  metformin: { type: String, default: 'No' },
  diabetesMed: { type: String, default: 'Yes' },
  change: { type: String, default: 'No' },
  status: { type: String, default: 'Active' },
  readmittedStatus: { type: String, default: 'NO' },
  admissionDate: { type: Date, default: Date.now },
  dischargeDate: { type: Date }
});

// Treatment Schema
const treatmentSchema = new mongoose.Schema({
  admissionId: { type: String, required: true },
  treatmentName: { type: String, required: true },
  category: { type: String, default: 'Pharmacotherapy' },
  effectivenessScore: { type: Number, default: 85.0 },
  outcome: { type: String, default: 'Improving' },
  clinicalNotes: { type: String },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date }
});

// FollowUp Schema
const followUpSchema = new mongoose.Schema({
  patientId: { type: String, required: true },
  doctorId: { type: String },
  scheduledDate: { type: Date, required: true },
  status: { type: String, default: 'SCHEDULED' },
  notes: { type: String },
  reminderSent: { type: Boolean, default: true },
  completedDate: { type: Date }
});

// Discharge Checklist Schema
const dischargeChecklistSchema = new mongoose.Schema({
  admissionId: { type: String, required: true, unique: true },
  patientId: { type: String, required: true },
  documentationDone: { type: Boolean, default: false },
  medReconciliationDone: { type: Boolean, default: false },
  followUpBooked: { type: Boolean, default: false },
  patientEducationDone: { type: Boolean, default: false },
  pendingTestsCleared: { type: Boolean, default: false },
  readinessStatus: { type: String, default: 'NOT_READY' },
  clinicalNotes: { type: String },
  updatedBy: { type: String },
  updatedAt: { type: Date, default: Date.now }
});

// Care Gap Schema
const careGapSchema = new mongoose.Schema({
  patientId: { type: String, required: true },
  gapType: { type: String, required: true },
  description: { type: String, required: true },
  priority: { type: String, default: 'Medium' },
  status: { type: String, default: 'Open' },
  detectedAt: { type: Date, default: Date.now },
  resolutionNotes: { type: String }
});

// Prediction Schema
const predictionSchema = new mongoose.Schema({
  patientId: { type: String },
  admissionId: { type: String },
  modelName: { type: String, required: true },
  modelVersion: { type: String, required: true },
  readmissionProbability: { type: Number, required: true },
  riskTier: { type: String, required: true },
  confidenceScore: { type: Number, required: true },
  topContributingFeatures: { type: Array, default: [] },
  shapSummary: { type: Object, default: {} },
  clinicalRecommendations: { type: Array, default: [] },
  whatIfInputs: { type: Object },
  predictionTimestamp: { type: Date, default: Date.now }
});

// ML Model Schema
const mlModelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  version: { type: String, required: true },
  algorithm: { type: String, required: true },
  accuracy: { type: Number, required: true },
  precision: { type: Number, required: true },
  recall: { type: Number, required: true },
  f1Score: { type: Number, required: true },
  rocAuc: { type: Number, required: true },
  isActive: { type: Boolean, default: false },
  trainingTimestamp: { type: Date, default: Date.now },
  hyperparameters: { type: Object }
});

// Audit Log Schema
const auditLogSchema = new mongoose.Schema({
  userId: { type: String },
  userEmail: { type: String },
  userRole: { type: String },
  action: { type: String, required: true },
  resource: { type: String, required: true },
  ipAddress: { type: String },
  details: { type: String },
  timestamp: { type: Date, default: Date.now }
});

// Notification Schema
const notificationSchema = new mongoose.Schema({
  userId: { type: String },
  title: { type: String, required: true },
  message: { type: String, required: true },
  category: { type: String, default: 'INFO' },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Compiling models
const MongooseUser = mongoose.models.User || mongoose.model('User', userSchema);
const MongoosePatient = mongoose.models.Patient || mongoose.model('Patient', patientSchema);
const MongooseAdmission = mongoose.models.Admission || mongoose.model('Admission', admissionSchema);
const MongooseTreatment = mongoose.models.Treatment || mongoose.model('Treatment', treatmentSchema);
const MongooseFollowUp = mongoose.models.FollowUp || mongoose.model('FollowUp', followUpSchema);
const MongooseDischargeChecklist = mongoose.models.DischargeChecklist || mongoose.model('DischargeChecklist', dischargeChecklistSchema);
const MongooseCareGap = mongoose.models.CareGap || mongoose.model('CareGap', careGapSchema);
const MongoosePrediction = mongoose.models.Prediction || mongoose.model('Prediction', predictionSchema);
const MongooseMLModel = mongoose.models.MLModel || mongoose.model('MLModel', mlModelSchema);
const MongooseAuditLog = mongoose.models.AuditLog || mongoose.model('AuditLog', auditLogSchema);
const MongooseNotification = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);

export const User = getModel('users', MongooseUser);
export const Patient = getModel('patients', MongoosePatient);
export const Admission = getModel('admissions', MongooseAdmission);
export const Treatment = getModel('treatments', MongooseTreatment);
export const FollowUp = getModel('follow_ups', MongooseFollowUp);
export const DischargeChecklist = getModel('discharge_checklists', MongooseDischargeChecklist);
export const CareGap = getModel('care_gaps', MongooseCareGap);
export const Prediction = getModel('predictions', MongoosePrediction);
export const MLModel = getModel('ml_models', MongooseMLModel);
export const AuditLog = getModel('audit_logs', MongooseAuditLog);
export const Notification = getModel('notifications', MongooseNotification);
