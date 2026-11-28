import bcrypt from 'bcryptjs';
import {
  User, Patient, Admission, Treatment, FollowUp,
  DischargeChecklist, CareGap, Prediction, MLModel, Notification, AuditLog
} from '../database/schemas.js';
import { riskEngine } from '../ml/riskEngine.js';

export const seedDatabase = async () => {
  try {
    const existingUsers = await User.countDocuments({});
    if (existingUsers > 0) {
      console.log('[Seed] Database already populated with users. Skipping re-seed.');
      return;
    }

    console.log('[Seed] Seeding default users for all 4 RBAC roles...');
    const doctorPass = await bcrypt.hash('Doctor@123', 10);
    const adminPass = await bcrypt.hash('Admin@123', 10);
    const researchPass = await bcrypt.hash('Research@123', 10);
    const sysPass = await bcrypt.hash('Sysadmin@123', 10);

    const docUser = await User.create({
      email: 'doctor@healthforecast.ai',
      password: doctorPass,
      fullName: 'Dr. Sarah Chen, MD',
      role: 'DOCTOR',
      department: 'Cardiology & Endocrinology',
      licenseNumber: 'MD-NY-84920',
      isActive: true
    });

    await User.create({
      email: 'admin@hospital.org',
      password: adminPass,
      fullName: 'Marcus Vance, MHA',
      role: 'HOSPITAL_ADMIN',
      department: 'Executive Administration',
      licenseNumber: null,
      isActive: true
    });

    await User.create({
      email: 'researcher@healthforecast.ai',
      password: researchPass,
      fullName: 'Dr. Elena Rostova, PhD',
      role: 'RESEARCHER',
      department: 'Epidemiology & Biostatistics',
      licenseNumber: 'RES-BIO-1092',
      isActive: true
    });

    await User.create({
      email: 'sysadmin@healthforecast.ai',
      password: sysPass,
      fullName: 'Alex Rivera',
      role: 'SYSTEM_ADMIN',
      department: 'Healthcare IT & AI Governance',
      licenseNumber: null,
      isActive: true
    });

    console.log('[Seed] Seeding ML Model Registry...');
    for (const model of Object.values(riskEngine.models)) {
      await MLModel.create({
        name: model.name,
        version: model.version,
        algorithm: model.algorithm,
        accuracy: model.accuracy,
        precision: model.precision,
        recall: model.recall,
        f1Score: model.f1Score,
        rocAuc: model.rocAuc,
        isActive: model.isActive,
        trainingTimestamp: model.trainingTimestamp,
        hyperparameters: model.hyperparameters
      });
    }

    console.log('[Seed] Seeding realistic patient cohort from Diabetes 130-US dataset encounters...');
    const sampleCohort = [
      {
        nbr: '8222157', first: 'Eleanor', last: 'Pemberton', gender: 'Female', age: '[70-80)',
        primaryDiag: 'Diabetes Mellitus with Vascular Complications', time: 6, meds: 21, labs: 58, proc: 1,
        em: 2, inp: 2, a1c: '>8', glu: 'None', insulin: 'Up', ch: 'Ch', numDiag: 9
      },
      {
        nbr: '55629189', first: 'Arthur', last: 'Kingsley', gender: 'Male', age: '[60-70)',
        primaryDiag: 'Circulatory / Congestive Heart Failure', time: 4, meds: 16, labs: 44, proc: 2,
        em: 0, inp: 1, a1c: '>7', glu: 'None', insulin: 'Steady', ch: 'No', numDiag: 8
      },
      {
        nbr: '43928104', first: 'Sophia', last: 'Rodriguez', gender: 'Female', age: '[50-60)',
        primaryDiag: 'Respiratory Infection / COPD', time: 3, meds: 12, labs: 35, proc: 0,
        em: 0, inp: 0, a1c: 'Norm', glu: 'None', insulin: 'No', ch: 'No', numDiag: 5
      },
      {
        nbr: '91823041', first: 'David', last: 'Sterling', gender: 'Male', age: '[80-90)',
        primaryDiag: 'Acute Coronary Syndrome & Renal Impairment', time: 7, meds: 24, labs: 62, proc: 1,
        em: 1, inp: 3, a1c: 'None', glu: '>300', insulin: 'Up', ch: 'Ch', numDiag: 9
      },
      {
        nbr: '33948201', first: 'Grace', last: 'Montgomery', gender: 'Female', age: '[40-50)',
        primaryDiag: 'Type 2 Diabetes Mellitus Uncomplicated', time: 2, meds: 8, labs: 28, proc: 0,
        em: 0, inp: 0, a1c: 'Norm', glu: 'Norm', insulin: 'Steady', ch: 'No', numDiag: 4
      },
      {
        nbr: '77261904', first: 'James', last: 'Thornton', gender: 'Male', age: '[60-70)',
        primaryDiag: 'Gastroenteritis & Dehydration in T2DM', time: 5, meds: 18, labs: 49, proc: 1,
        em: 1, inp: 1, a1c: '>8', glu: 'None', insulin: 'Up', ch: 'Ch', numDiag: 7
      },
      {
        nbr: '66482910', first: 'Clara', last: 'Barton', gender: 'Female', age: '[70-80)',
        primaryDiag: 'Urinary Tract Infection & Sepsis Risk', time: 4, meds: 14, labs: 38, proc: 0,
        em: 0, inp: 0, a1c: 'None', glu: 'None', insulin: 'No', ch: 'No', numDiag: 6
      },
      {
        nbr: '19482039', first: 'Robert', last: 'Fitzgerald', gender: 'Male', age: '[50-60)',
        primaryDiag: 'Essential Hypertension & Metabolic Syndrome', time: 3, meds: 11, labs: 32, proc: 1,
        em: 0, inp: 0, a1c: 'None', glu: 'None', insulin: 'Steady', ch: 'No', numDiag: 5
      },
      {
        nbr: '55910283', first: 'Miriam', last: 'Al-Mansoor', gender: 'Female', age: '[60-70)',
        primaryDiag: 'Diabetic Ketoacidosis & Hyperglycemia', time: 8, meds: 26, labs: 68, proc: 2,
        em: 3, inp: 2, a1c: '>8', glu: '>200', insulin: 'Up', ch: 'Ch', numDiag: 9
      },
      {
        nbr: '88472910', first: 'Thomas', last: 'O\'Connor', gender: 'Male', age: '[70-80)',
        primaryDiag: 'Pneumonia & Diabetes Management', time: 5, meds: 15, labs: 42, proc: 0,
        em: 1, inp: 1, a1c: 'Norm', glu: 'None', insulin: 'No', ch: 'No', numDiag: 7
      }
    ];

    for (let i = 0; i < sampleCohort.length; i++) {
      const p = sampleCohort[i];
      const patient = await Patient.create({
        patientNbr: p.nbr,
        firstName: p.first,
        lastName: p.last,
        gender: p.gender,
        ageGroup: p.age,
        contactNumber: `+1 (555) 234-${1000 + i}`,
        emergencyContact: `Spouse / Next of Kin (${p.last})`,
        assignedDoctorId: String(docUser._id),
        assignedDoctorName: docUser.fullName,
        primaryDiagnosisSummary: p.primaryDiag,
        isAnonymized: false,
        createdAt: new Date(Date.now() - (20 + i * 3) * 86400000).toISOString()
      });

      const admission = await Admission.create({
        patientId: String(patient._id),
        encounterId: `ENC-${Math.floor(1000000 + Math.random() * 9000000)}`,
        timeInHospital: p.time,
        primaryDiagnosis: p.primaryDiag,
        secondaryDiagnosis: 'Essential Hypertension (ICD-9 401.9)',
        additionalDiagnosis: 'Hyperlipidemia (ICD-9 272.4)',
        numLabProcedures: p.labs,
        numProcedures: p.proc,
        numMedications: p.meds,
        numberEmergency: p.em,
        numberInpatient: p.inp,
        numberDiagnoses: p.numDiag,
        maxGluSerum: p.glu,
        a1cResult: p.a1c,
        insulin: p.insulin,
        change: p.ch,
        status: i > 2 ? 'Discharged' : 'Active',
        readmittedStatus: (p.inp >= 2 || p.em >= 2) ? '<30' : 'NO',
        admissionDate: new Date(Date.now() - (p.time + 2) * 86400000).toISOString(),
        dischargeDate: i > 2 ? new Date(Date.now() - 2 * 86400000).toISOString() : null
      });

      const predResult = riskEngine.predict({
        timeInHospital: p.time,
        numLabProcedures: p.labs,
        numProcedures: p.proc,
        numMedications: p.meds,
        numberEmergency: p.em,
        numberInpatient: p.inp,
        numberDiagnoses: p.numDiag,
        ageGroup: p.age,
        primaryDiagnosis: p.primaryDiag,
        maxGluSerum: p.glu,
        a1cResult: p.a1c,
        insulin: p.insulin,
        change: p.ch
      });

      await Prediction.create({
        patientId: String(patient._id),
        admissionId: String(admission._id),
        modelName: predResult.modelName,
        modelVersion: predResult.modelVersion,
        readmissionProbability: predResult.readmissionProbability,
        riskTier: predResult.riskTier,
        confidenceScore: predResult.confidenceScore,
        topContributingFeatures: predResult.topContributingFeatures,
        shapSummary: predResult.shapSummary,
        clinicalRecommendations: predResult.clinicalRecommendations,
        predictionTimestamp: new Date().toISOString()
      });

      await Treatment.create({
        admissionId: String(admission._id),
        treatmentName: 'Intensive Glycemic Optimization & Renoprotection Protocol',
        category: 'Pharmacotherapy & Dietary',
        effectivenessScore: p.a1c === '>8' ? 76.5 : 89.0,
        outcome: p.inp === 0 ? 'Marked Improvement' : 'Moderate Improvement',
        clinicalNotes: 'Titrated insulin dosage, stabilized blood glucose without symptomatic hypoglycemia.',
        startDate: new Date(Date.now() - p.time * 86400000).toISOString()
      });

      await FollowUp.create({
        patientId: String(patient._id),
        doctorId: String(docUser._id),
        scheduledDate: new Date(Date.now() + (5 + i * 2) * 86400000).toISOString(),
        status: i % 3 === 0 ? 'COMPLETED' : 'SCHEDULED',
        notes: '30-Day Post-Discharge Metabolic Panel & Medication Reconciliation',
        reminderSent: true
      });

      const isReady = predResult.riskTier === 'LOW' || i > 4;
      await DischargeChecklist.create({
        admissionId: String(admission._id),
        patientId: String(patient._id),
        documentationDone: true,
        medReconciliationDone: isReady,
        followUpBooked: true,
        patientEducationDone: isReady,
        pendingTestsCleared: isReady,
        readinessStatus: isReady ? 'READY' : (predResult.riskTier === 'MEDIUM' ? 'PENDING_REVIEW' : 'NOT_READY'),
        clinicalNotes: isReady
          ? 'Comprehensive medication counseling provided. Discharge documentation complete.'
          : 'Pending cardiology review and home nursing coordination.',
        updatedBy: docUser.fullName
      });

      if (predResult.riskTier === 'HIGH' || predResult.riskTier === 'MEDIUM') {
        await CareGap.create({
          patientId: String(patient._id),
          gapType: predResult.riskTier === 'HIGH' ? 'Transitional Care Program Enrollment' : 'Elevated HbA1c Monitoring',
          description: `Patient flagged with elevated 30-day readmission score (${(predResult.readmissionProbability * 100).toFixed(1)}%). Requires pharmacist post-discharge outreach.`,
          priority: predResult.riskTier === 'HIGH' ? 'High' : 'Medium',
          status: 'Open',
          detectedAt: new Date().toISOString()
        });
      }
    }

    await Notification.create({
      userId: String(docUser._id),
      title: 'High-Risk Readmission Alert',
      message: 'Eleanor Pemberton (MRN: 8222157) has a calculated readmission risk of 62.5%. Enrolled in Transitional Care Management.',
      category: 'ALERT',
      isRead: false
    });
    await Notification.create({
      userId: String(docUser._id),
      title: 'Post-Discharge Care Gap',
      message: 'Arthur Kingsley requires an expedited 7-day post-discharge clinical review.',
      category: 'TASK',
      isRead: false
    });
    await Notification.create({
      userId: null,
      title: 'AI Model Registry Calibrated',
      message: 'Random Forest and XGBoost benchmark complete against Diabetes 130-US Hospitals dataset (101k records).',
      category: 'INFO',
      isRead: true
    });

    await AuditLog.create({
      userId: String(docUser._id),
      userEmail: docUser.email,
      userRole: docUser.role,
      action: 'SYSTEM_SEED',
      resource: 'DATABASE',
      details: 'Initial database seeding with authentic clinical encounter data.',
      timestamp: new Date().toISOString()
    });

    console.log('[Seed] Database initialization and seeding completed successfully!');
  } catch (err) {
    console.error('[Seed Error]:', err.message);
  }
};
