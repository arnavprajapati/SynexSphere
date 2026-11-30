import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import PageLoader from './components/common/PageLoader';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import SmoothScroll from './components/common/SmoothScroll';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const Signup = lazy(() => import('./pages/auth/Signup'));

const Citizens = lazy(() => import('./pages/stakeholders/Citizens'));
const Universities = lazy(() => import('./pages/stakeholders/Universities'));
const Industry = lazy(() => import('./pages/stakeholders/Industry'));
const Government = lazy(() => import('./pages/stakeholders/Government'));

const CitizenDashboard = lazy(() => import('./pages/citizen/CitizenDashboard'));
const GovernmentDashboard = lazy(() => import('./pages/government/GovernmentDashboard'));
const UniversityDashboard = lazy(() => import('./pages/university/UniversityDashboard'));
const IndustryDashboard = lazy(() => import('./pages/industry/IndustryDashboard'));
const TeamDashboard = lazy(() => import('./pages/team/TeamDashboard'));

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <SmoothScroll>
          <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
          <Suspense fallback={<PageLoader />}>
            <Routes>
            <Route path="/" element={<LandingPage />} />

            {/* Public Stakeholder Info Pages */}
            <Route path="/citizens" element={<Citizens />} />
            <Route path="/universities" element={<Universities />} />
            <Route path="/industry" element={<Industry />} />
            <Route path="/government" element={<Government />} />

            {/* Role-Based Protected Dashboards (RBAC) */}
            <Route
              path="/citizen/dashboard"
              element={
                <ProtectedRoute allowedRoles={['citizen']}>
                  <CitizenDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/government/dashboard"
              element={
                <ProtectedRoute allowedRoles={['government']}>
                  <GovernmentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/university/dashboard"
              element={
                <ProtectedRoute allowedRoles={['university']}>
                  <UniversityDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/industry/dashboard"
              element={
                <ProtectedRoute allowedRoles={['industry']}>
                  <IndustryDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/team/dashboard"
              element={
                <ProtectedRoute allowedRoles={['faculty', 'student']}>
                  <TeamDashboard />
                </ProtectedRoute>
              }
            />

            {/* Unified Passwordless OTP Auth (Login / Signup) */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Signup />} />
            <Route path="/forgot-password" element={<Navigate to="/login" replace />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        </SmoothScroll>
      </AuthProvider>
    </Router>
  );
};

export default App;