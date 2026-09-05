import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthLayout from './components/auth/AuthLayout';
import LoginForm from './components/auth/LoginForm';
import SignupForm from './components/auth/SignupForm';
import ForgotPasswordForm from './components/auth/ForgotPasswordForm';

// Stakeholder Pages
import Citizens from './pages/stakeholders/Citizens';
import Universities from './pages/stakeholders/Universities';
import Industry from './pages/stakeholders/Industry';
import Government from './pages/stakeholders/Government';

const App = () => {
  return (
    <Router>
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
    </Router>
  );
};

export default App;