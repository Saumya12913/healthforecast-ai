import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/layout/Layout';

// Public pages
import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';

// Doctor pages
import { DoctorDashboard } from './pages/doctor/DoctorDashboard';
import { DoctorPatients } from './pages/doctor/DoctorPatients';
import { PatientDossier } from './pages/doctor/PatientDossier';
import { RiskPredictionView } from './pages/doctor/RiskPredictionView';
import { WhatIfSimulatorView } from './pages/doctor/WhatIfSimulatorView';
import { DischargeReadinessView } from './pages/doctor/DischargeReadinessView';
import { FollowUpView } from './pages/doctor/FollowUpView';
import { CareGapsView } from './pages/doctor/CareGapsView';

// Hospital Administrator pages
import { HospitalDashboard } from './pages/hospital/HospitalDashboard';
import { ReadmissionTrajectoryView } from './pages/hospital/ReadmissionTrajectoryView';
import { DepartmentAnalyticsView } from './pages/hospital/DepartmentAnalyticsView';
import { TreatmentOutcomesView } from './pages/hospital/TreatmentOutcomesView';
import { PopulationHealthView } from './pages/hospital/PopulationHealthView';
import { ReportGeneratorView } from './pages/hospital/ReportGeneratorView';

// Healthcare Researcher pages
import { ResearcherDashboard } from './pages/researcher/ResearcherDashboard';
import { CohortExplorerView } from './pages/researcher/CohortExplorerView';
import { EpidemiologicalTrendsView } from './pages/researcher/EpidemiologicalTrendsView';
import { DatasetExportView } from './pages/researcher/DatasetExportView';

// System Administrator pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UserManagementView } from './pages/admin/UserManagementView';
import { DatasetIngestionView } from './pages/admin/DatasetIngestionView';
import { ModelManagementView } from './pages/admin/ModelManagementView';
import { AuditLogsView } from './pages/admin/AuditLogsView';
import { SystemSettingsView } from './pages/admin/SystemSettingsView';

// Role-based route guard
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070C1A] flex items-center justify-center text-slate-300">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-teal-500/20 border-t-teal-400 rounded-full animate-spin"></div>
          <span className="text-xs">Authenticating Clinical Session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to user's authorized home
    const roleDestinations = {
      DOCTOR: '/doctor',
      HOSPITAL_ADMIN: '/hospital',
      RESEARCHER: '/researcher',
      SYSTEM_ADMIN: '/admin',
    };
    return <Navigate to={roleDestinations[user.role] || '/'} replace />;
  }

  return children;
};

export function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Application Layout */}
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            {/* DOCTOR ROUTES */}
            <Route
              path="/doctor"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <DoctorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/patients"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <DoctorPatients />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/patients/:id"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <PatientDossier />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/predict"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <RiskPredictionView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/simulator"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <WhatIfSimulatorView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/discharge"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <DischargeReadinessView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/followups"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <FollowUpView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/care-gaps"
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <CareGapsView />
                </ProtectedRoute>
              }
            />

            {/* HOSPITAL ADMINISTRATOR ROUTES */}
            <Route
              path="/hospital"
              element={
                <ProtectedRoute allowedRoles={['HOSPITAL_ADMIN']}>
                  <HospitalDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hospital/readmissions"
              element={
                <ProtectedRoute allowedRoles={['HOSPITAL_ADMIN', 'SYSTEM_ADMIN']}>
                  <ReadmissionTrajectoryView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/readmissions"
              element={
                <ProtectedRoute allowedRoles={['SYSTEM_ADMIN', 'HOSPITAL_ADMIN']}>
                  <ReadmissionTrajectoryView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hospital/departments"
              element={
                <ProtectedRoute allowedRoles={['HOSPITAL_ADMIN']}>
                  <DepartmentAnalyticsView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hospital/treatments"
              element={
                <ProtectedRoute allowedRoles={['HOSPITAL_ADMIN']}>
                  <TreatmentOutcomesView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hospital/population"
              element={
                <ProtectedRoute allowedRoles={['HOSPITAL_ADMIN']}>
                  <PopulationHealthView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hospital/reports"
              element={
                <ProtectedRoute allowedRoles={['HOSPITAL_ADMIN']}>
                  <ReportGeneratorView />
                </ProtectedRoute>
              }
            />

            {/* RESEARCHER ROUTES */}
            <Route
              path="/researcher"
              element={
                <ProtectedRoute allowedRoles={['RESEARCHER']}>
                  <ResearcherDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/researcher/cohorts"
              element={
                <ProtectedRoute allowedRoles={['RESEARCHER']}>
                  <CohortExplorerView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/researcher/trends"
              element={
                <ProtectedRoute allowedRoles={['RESEARCHER']}>
                  <EpidemiologicalTrendsView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/researcher/export"
              element={
                <ProtectedRoute allowedRoles={['RESEARCHER']}>
                  <DatasetExportView />
                </ProtectedRoute>
              }
            />

            {/* SYSTEM ADMINISTRATOR ROUTES */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
                  <UserManagementView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dataset"
              element={
                <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
                  <DatasetIngestionView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/models"
              element={
                <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
                  <ModelManagementView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/audit"
              element={
                <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
                  <AuditLogsView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute allowedRoles={['SYSTEM_ADMIN']}>
                  <SystemSettingsView />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Catch-all Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
