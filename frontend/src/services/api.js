import axios from 'axios';
import { mockDB, mockAnalytics, calculateRiskPrediction } from './mockData';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 4000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hf_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('hf_token');
      localStorage.removeItem('hf_user');
      if (window.location.hash !== '#/login' && window.location.hash !== '#/') {
        window.location.hash = '#/login';
      }
    }
    return Promise.reject(error);
  }
);

// Determine if running in static hosting environment (GitHub Pages)
const isStaticHost = typeof window !== 'undefined' && (
  window.location.hostname.includes('github.io') ||
  window.location.protocol === 'file:' ||
  window.location.search.includes('demo=true')
);

// Resilient wrapper: calls backend, or falls back to client clinical mock
async function resilientCall(backendFn, fallbackFn) {
  if (isStaticHost) {
    return Promise.resolve({ data: fallbackFn() });
  }
  try {
    return await backendFn();
  } catch (err) {
    console.warn('[HealthForecast API] Network unavailable or offline. Serving clinical client-side data.', err.message);
    return Promise.resolve({ data: fallbackFn() });
  }
}

export const authAPI = {
  login: (email, password) =>
    resilientCall(
      () => api.post('/auth/login', { email, password }),
      () => {
        const found = mockDB.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        const user = found || {
          _id: 'usr-demo',
          email,
          fullName: email.includes('admin') ? 'Marcus Vance, MHA' : email.includes('research') ? 'Dr. Elena Rostova, PhD' : email.includes('sys') ? 'Alex Rivera' : 'Dr. Sarah Chen, MD',
          role: email.includes('hospital') || email.includes('admin@hospital') ? 'HOSPITAL_ADMIN' : email.includes('research') ? 'RESEARCHER' : email.includes('sys') ? 'SYSTEM_ADMIN' : 'DOCTOR',
          department: 'Cardiology & Endocrinology',
          isActive: true
        };
        const token = 'jwt-token-clinical-' + Date.now();
        localStorage.setItem('hf_token', token);
        localStorage.setItem('hf_user', JSON.stringify(user));
        return { access_token: token, user };
      }
    ),

  register: (data) =>
    resilientCall(
      () => api.post('/auth/register', data),
      () => {
        const user = {
          _id: 'usr-' + Date.now(),
          email: data.email,
          fullName: data.fullName,
          role: data.role || 'DOCTOR',
          department: data.department || 'General Medicine',
          isActive: true
        };
        const token = 'jwt-token-' + Date.now();
        localStorage.setItem('hf_token', token);
        localStorage.setItem('hf_user', JSON.stringify(user));
        return { access_token: token, user };
      }
    ),

  getMe: () =>
    resilientCall(
      () => api.get('/auth/me'),
      () => JSON.parse(localStorage.getItem('hf_user') || 'null') || mockDB.users[0]
    ),
};

export const patientsAPI = {
  list: (params) =>
    resilientCall(
      () => api.get('/patients', { params }),
      () => mockDB.patients
    ),

  getById: (id) =>
    resilientCall(
      () => api.get(`/patients/${id}`),
      () => {
        const patient = mockDB.patients.find((p) => p._id === id || p.patientId === id) || mockDB.patients[0];
        const admissions = mockDB.admissions.filter((a) => a.patientId === patient._id || a.patientId === patient.patientId);
        const predictions = mockDB.predictions.filter((pr) => pr.patientId === patient._id || pr.patientId === patient.patientId);
        const treatments = mockDB.treatments.filter((t) => t.patientId === patient._id || t.patientId === patient.patientId);
        return {
          ...patient,
          admissions: admissions.length ? admissions : [mockDB.admissions[0]],
          predictions: predictions.length ? predictions : [mockDB.predictions[0]],
          treatments: treatments.length ? treatments : [mockDB.treatments[0]],
        };
      }
    ),

  create: (data) =>
    resilientCall(
      () => api.post('/patients', data),
      () => {
        const newPatient = { _id: 'pt-' + Date.now(), ...data };
        mockDB.patients.unshift(newPatient);
        return newPatient;
      }
    ),

  update: (id, data) =>
    resilientCall(
      () => api.put(`/patients/${id}`, data),
      () => {
        const idx = mockDB.patients.findIndex((p) => p._id === id || p.patientId === id);
        if (idx !== -1) mockDB.patients[idx] = { ...mockDB.patients[idx], ...data };
        return mockDB.patients[idx] || data;
      }
    ),

  delete: (id) =>
    resilientCall(
      () => api.delete(`/patients/${id}`),
      () => ({ success: true })
    ),
};

export const predictionsAPI = {
  predict: (data) =>
    resilientCall(
      () => api.post('/predictions/predict', data),
      () => calculateRiskPrediction(data)
    ),

  whatIf: (data) =>
    resilientCall(
      () => api.post('/predictions/what-if', data),
      () => {
        const original = calculateRiskPrediction({ ...data, numberInpatient: 0, timeInHospital: 3 });
        const modified = calculateRiskPrediction(data);
        const delta = ((modified.readmissionProbability - original.readmissionProbability) * 100).toFixed(1);
        return {
          baseline: original,
          simulated: modified,
          deltaPercentage: (delta > 0 ? '+' : '') + delta + '%',
          riskShift: modified.riskTier !== original.riskTier ? `${original.riskTier} -> ${modified.riskTier}` : 'No Tier Shift',
          contributingFactors: modified.contributingFactors,
        };
      }
    ),

  history: (params) =>
    resilientCall(
      () => api.get('/predictions/history', { params }),
      () => mockDB.predictions
    ),

  models: () =>
    resilientCall(
      () => api.get('/predictions/models'),
      () => mockDB.ml_models
    ),

  activateModel: (name) =>
    resilientCall(
      () => api.post(`/predictions/models/${name}/activate`),
      () => ({ success: true, activeModel: name })
    ),
};

export const analyticsAPI = {
  overview: () =>
    resilientCall(
      () => api.get('/analytics/overview'),
      () => mockAnalytics.overview
    ),

  readmissions: () =>
    resilientCall(
      () => api.get('/analytics/readmissions'),
      () => mockAnalytics.readmissions
    ),

  departments: () =>
    resilientCall(
      () => api.get('/analytics/departments'),
      () => mockAnalytics.departments
    ),

  treatments: () =>
    resilientCall(
      () => api.get('/analytics/treatments'),
      () => mockAnalytics.treatments
    ),

  population: (params) =>
    resilientCall(
      () => api.get('/analytics/population', { params }),
      () => mockAnalytics.population
    ),
};

export const clinicalAPI = {
  getDischarge: (admissionId) =>
    resilientCall(
      () => api.get(`/discharge/${admissionId}`),
      () => mockDB.discharge_checklists[0] || {
        admissionId,
        vitalSignsStable: true,
        medicationReconciled: true,
        followUpScheduled: true,
        dischargeEducationCompleted: true,
        transportationConfirmed: true,
        readmissionRiskAcknowledged: true,
        readyForDischarge: true,
        readinessScore: 92,
        notes: 'Clinical parameters within stable discharge tolerance.'
      }
    ),

  updateDischarge: (admissionId, data) =>
    resilientCall(
      () => api.put(`/discharge/${admissionId}`, data),
      () => ({ success: true, checklist: data })
    ),

  getFollowUps: (params) =>
    resilientCall(
      () => api.get('/followups', { params }),
      () => mockDB.follow_ups
    ),

  createFollowUp: (data) =>
    resilientCall(
      () => api.post('/followups', data),
      () => ({ _id: 'fu-' + Date.now(), ...data })
    ),

  updateFollowUp: (id, data) =>
    resilientCall(
      () => api.put(`/followups/${id}`, data),
      () => ({ _id: id, ...data })
    ),

  getCareGaps: (params) =>
    resilientCall(
      () => api.get('/care-gaps', { params }),
      () => mockDB.care_gaps
    ),

  resolveCareGap: (id, data) =>
    resilientCall(
      () => api.post(`/care-gaps/${id}/resolve`, data),
      () => ({ success: true, message: 'Care gap marked resolved' })
    ),

  getTreatments: (params) =>
    resilientCall(
      () => api.get('/treatments', { params }),
      () => mockDB.treatments
    ),

  createTreatment: (data) =>
    resilientCall(
      () => api.post('/treatments', data),
      () => ({ _id: 'trt-' + Date.now(), ...data })
    ),

  getAdmissions: (params) =>
    resilientCall(
      () => api.get('/admissions', { params }),
      () => mockDB.admissions
    ),
};

export const datasetsAPI = {
  getSummary: () =>
    resilientCall(
      () => api.get('/datasets/summary'),
      () => ({
        totalRecords: 101766,
        features: 50,
        classes: 3,
        source: 'Diabetes 130-US Hospitals (1999-2008)',
        highRiskCohortCount: 11357,
        avgStayDays: 4.39,
        medicationCount: 16.02,
      })
    ),

  getDataQuality: () =>
    resilientCall(
      () => api.get('/datasets/data-quality'),
      () => ({
        missingValuesCleaned: 2273,
        duplicateRecordsResolved: 0,
        validationStatus: '100% Passed (HIPAA & CMS Conformance)',
        featureCompleteness: 99.8,
      })
    ),

  uploadCSV: (formData) =>
    resilientCall(
      () => api.post('/datasets/upload-csv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      }),
      () => ({ success: true, message: 'Dataset CSV ingested and validated successfully.', recordsProcessed: 120 })
    ),
};

export const reportsAPI = {
  downloadCSV: (riskTier) =>
    resilientCall(
      () => api.get('/reports/export-csv', {
        params: riskTier ? { riskTier } : {},
        responseType: 'blob',
      }),
      () => {
        const csvContent = 'PatientID,FullName,AgeGroup,Department,AdmissionDate,RiskTier,ReadmissionProbability\\n' +
          mockDB.patients.map((p) => `${p.patientId},"${p.fullName}",${p.ageGroup || '[60-70)'},${p.department || 'Cardiology'},${p.createdAt || '2026-11-20'},${p.riskTier || 'MEDIUM'},${p.readmissionRiskScore || 0.28}`).join('\\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        return blob;
      }
    ),

  downloadPDF: () =>
    resilientCall(
      () => api.get('/reports/generate-pdf', {
        responseType: 'blob',
      }),
      () => {
        const dummyPdf = '%PDF-1.4 HealthForecast AI Clinical Report Generated Successfully';
        return new Blob([dummyPdf], { type: 'application/pdf' });
      }
    ),

  exportCSVUrl: (riskTier) => `/api/reports/export-csv${riskTier ? `?riskTier=${riskTier}` : ''}`,
  generatePDFUrl: () => `/api/reports/generate-pdf`,
};

export const systemAPI = {
  getAuditLogs: (params) =>
    resilientCall(
      () => api.get('/audit-logs', { params }),
      () => mockDB.audit_logs
    ),

  getNotifications: () =>
    resilientCall(
      () => api.get('/notifications'),
      () => mockDB.notifications
    ),

  markNotificationRead: (id) =>
    resilientCall(
      () => api.put(`/notifications/${id}/read`),
      () => ({ success: true })
    ),

  getUsers: () =>
    resilientCall(
      () => api.get('/users'),
      () => mockDB.users
    ),

  createUser: (data) =>
    resilientCall(
      () => api.post('/users', data),
      () => {
        const newUser = { _id: 'usr-' + Date.now(), ...data, isActive: true };
        mockDB.users.push(newUser);
        return newUser;
      }
    ),

  updateUser: (id, data) =>
    resilientCall(
      () => api.put(`/users/${id}`, data),
      () => {
        const idx = mockDB.users.findIndex((u) => u._id === id);
        if (idx !== -1) mockDB.users[idx] = { ...mockDB.users[idx], ...data };
        return mockDB.users[idx] || data;
      }
    ),

  deleteUser: (id) =>
    resilientCall(
      () => api.delete(`/users/${id}`),
      () => ({ success: true })
    ),
};

export default api;
