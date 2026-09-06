import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import PageLoader from './components/common/PageLoader';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const Signup = lazy(() => import('./pages/auth/Signup'));

const Citizens = lazy(() => import('./pages/stakeholders/Citizens'));
const Universities = lazy(() => import('./pages/stakeholders/Universities'));
const Industry = lazy(() => import('./pages/stakeholders/Industry'));
const Government = lazy(() => import('./pages/stakeholders/Government'));

const CitizenDashboard = lazy(() => import('./pages/citizen/CitizenDashboard'));
const UniversityDashboard = lazy(() => import('./pages/university/UniversityDashboard'));
const IndustryDashboard = lazy(() => import('./pages/industry/IndustryDashboard'));

const App = () => {
  return (
    <Router>
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* Public Stakeholder Info Pages */}
          <Route path="/citizens" element={<Citizens />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/industry" element={<Industry />} />
          <Route path="/government" element={<Government />} />

          {/* Dedicated Authenticated Role Dashboards */}
          <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
          <Route path="/university/dashboard" element={<UniversityDashboard />} />
          <Route path="/industry/dashboard" element={<IndustryDashboard />} />

          {/* Unified Passwordless OTP Auth (Login / Signup) */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Signup />} />
          <Route path="/forgot-password" element={<Navigate to="/login" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;