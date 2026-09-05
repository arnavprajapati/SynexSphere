import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PageLoader from './components/common/PageLoader';
import AuthLayout from './components/auth/AuthLayout';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginForm = lazy(() => import('./components/auth/LoginForm'));
const SignupForm = lazy(() => import('./components/auth/SignupForm'));
const ForgotPasswordForm = lazy(() => import('./components/auth/ForgotPasswordForm'));

const Citizens = lazy(() => import('./pages/stakeholders/Citizens'));
const Universities = lazy(() => import('./pages/stakeholders/Universities'));
const Industry = lazy(() => import('./pages/stakeholders/Industry'));
const Government = lazy(() => import('./pages/stakeholders/Government'));

const App = () => {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path="/citizens" element={<Citizens />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/industry" element={<Industry />} />
          <Route path="/government" element={<Government />} />
          
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/signup" element={<SignupForm />} />
            <Route path="/forgot-password" element={<ForgotPasswordForm />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;