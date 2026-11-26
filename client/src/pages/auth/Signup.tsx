import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Mail, ShieldCheck, Users, Loader2, CheckCircle2, ChevronDown, Check } from 'lucide-react';
import OptimizedVideo from '../../components/common/OptimizedVideo';
import { useAuth, type UserRole } from '../../context/AuthContext';
import UniversityRegistrationForm from './UniversityRegistrationForm';
import IndustryRegistrationForm from './IndustryRegistrationForm';

// ─── Types ──────────────────────────────────────────────────
type Step = 'email' | 'otp' | 'role' | 'registration_form' | 'done';
type Role = UserRole;

// ─── Color Tokens ───────────────────────────────────────────
const C = {
  navy: '#1e3a5f',
  orange: '#f5821f',
  text: '#374151',
  muted: '#9ca3af',
  border: '#e5e7eb',
  inputBg: '#f3f4f6',
} as const;

// ─── Role Options ───────────────────────────────────────────
const ROLES: { value: Role; label: string; desc: string }[] = [
  { value: 'citizen', label: 'Citizen', desc: 'Report problems & track solutions' },
  { value: 'government', label: 'Government', desc: 'Authorised officials only: validate challenges & oversee deployment' },
  { value: 'university', label: 'University', desc: 'Accept challenges & form research teams' },
  { value: 'faculty', label: 'Faculty', desc: 'Mentor a team and submit solution proposals' },
  { value: 'student', label: 'Student', desc: 'Research, design and prototype with your team' },
  { value: 'industry', label: 'Industry / Startup', desc: 'Optionally support awarded projects' },
];

// ─── Step order for progress bar ────────────────────────────
const STEP_ORDER: Step[] = ['email', 'otp', 'role', 'registration_form', 'done'];

// ═══════════════════════════════════════════════════════════
// Component
// ═══════════════════════════════════════════════════════════
const Signup: React.FC = () => {
  const navigate = useNavigate();

  const {
    user,
    isAuth,
    loading: authLoading,
    sendOtp: apiSendOtp,
    verifyOtp: apiVerifyOtp,
    updateRole: apiUpdateRole,
    getDashboardPath,
  } = useAuth();

  // ── Auto-redirect if already logged in ───────────────────
  useEffect(() => {
    if (!authLoading && isAuth && user?.role) {
      navigate(getDashboardPath(user.role), { replace: true });
    }
  }, [authLoading, isAuth, user?.role, navigate, getDashboardPath]);

  // ── State Machine ───────────────────────────────────────
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close role dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus first OTP box when entering OTP step
  useEffect(() => {
    if (step === 'otp') {
      requestAnimationFrame(() => inputRefs.current[0]?.focus());
    }
  }, [step]);

  // ── OTP Input Handlers ──────────────────────────────────
  const handleOtpChange = useCallback(
    (idx: number, val: string) => {
      if (!/^\d?$/.test(val)) return;
      setOtp((prev) => {
        const next = [...prev];
        next[idx] = val;
        return next;
      });
      if (val && idx < 5) {
        inputRefs.current[idx + 1]?.focus();
      }
    },
    [],
  );

  const handleKeyDown = useCallback(
    (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
        inputRefs.current[idx - 1]?.focus();
      }
    },
    [otp],
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
      if (!pasted) return;
      const chars = pasted.split('');
      setOtp((prev) => {
        const next = [...prev];
        chars.forEach((ch, i) => (next[i] = ch));
        return next;
      });
      const focusIdx = Math.min(chars.length, 5);
      inputRefs.current[focusIdx]?.focus();
    },
    [],
  );

  // ── API Calls ───────────────────────────────────────────
  const sendOtp = async () => {
    if (!email.trim()) return;
    setLoading(true);
    try {
      const res = await apiSendOtp(email.trim());
      if (res.success) {
        toast.success(res.message);
        setStep('otp');
      } else {
        toast.error(res.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    const code = otp.join('');
    if (code.length !== 6) return;
    setLoading(true);
    try {
      const res = await apiVerifyOtp(email.trim(), code);
      if (res.success && res.data) {
        toast.success(res.data.message || 'Verified!');
        const verifiedUser = res.data.user;
        if (verifiedUser?.role) {
          setSelectedRole(verifiedUser.role as Role);
          setStep('done');
        } else {
          setStep('role');
        }
      } else {
        toast.error(res.error || 'Invalid OTP');
      }
    } finally {
      setLoading(false);
    }
  };

  // Called after role card is selected — decides whether to show a form or submit directly
  const submitRole = async () => {
    if (!selectedRole) return;

    // University and Industry need a full registration form
    if (selectedRole === 'university' || selectedRole === 'industry') {
      setStep('registration_form');
      return;
    }

    // Citizen, Faculty, Student, Government → submit directly (backend validates gov email)
    setLoading(true);
    try {
      const res = await apiUpdateRole(selectedRole);
      if (res.success) {
        toast.success(res.message || 'Role registered!');
        setStep('done');
      } else {
        toast.error(res.message || 'Failed to set role');
      }
    } finally {
      setLoading(false);
    }
  };

  // Called from University/Industry forms after user fills & submits them
  const submitWithFormData = async (data: Record<string, unknown>) => {
    if (!selectedRole) return;
    setLoading(true);
    try {
      const res = await apiUpdateRole(selectedRole, data);
      if (res.success) {
        const label = selectedRole === 'university' ? 'Institution registered!' : 'Organisation registered!';
        toast.success(res.message || label);
        setStep('done');
      } else {
        toast.error(res.message || 'Registration failed. Please check your details.');
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Resend OTP ──────────────────────────────────────────
  const resendOtp = async () => {
    setLoading(true);
    try {
      const res = await apiSendOtp(email.trim());
      if (res.success) {
        toast.success('OTP resent to your email');
        setOtp(Array(6).fill(''));
        inputRefs.current[0]?.focus();
      } else {
        toast.error(res.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // ═══════════════════════════════════════════════════════
  // Sub-renders per step
  // ═══════════════════════════════════════════════════════

  const renderEmail = () => (
    <>
      <div className="mb-2">
        <Mail size={28} color={C.navy} strokeWidth={1.8} />
      </div>
      <h1 className="text-[22px] font-bold mb-1" style={{ color: C.navy }}>
        Welcome to SYNEXSPHERE
      </h1>
      <p className="text-sm mb-6" style={{ color: C.muted }}>
        Enter your email to get started
      </p>

      <label className="block text-xs font-medium mb-1.5" style={{ color: C.text }}>
        Email address
      </label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && sendOtp()}
        placeholder="you@example.com"
        autoFocus
        className="w-full px-3.5 py-2.5 rounded-lg text-sm outline-none transition-all duration-200"
        style={{
          backgroundColor: C.inputBg,
          border: `1px solid ${C.border}`,
          color: C.text,
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = C.navy)}
        onBlur={(e) => (e.currentTarget.style.borderColor = C.border)}
      />

      <button
        onClick={sendOtp}
        disabled={loading || !email.trim()}
        className="w-full mt-4 py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        style={{ backgroundColor: C.navy }}
        onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = '#163050')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.navy)}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          'Send OTP'
        )}
      </button>

      <p className="text-xs mt-5 text-center flex items-center justify-center gap-1.5" style={{ color: C.muted }}>
        <ShieldCheck size={13} className="text-emerald-600" />
        <span>Passwordless secure access via OTP</span>
      </p>
    </>
  );

  const renderOtp = () => (
    <>
      <div className="mb-2">
        <ShieldCheck size={28} color={C.orange} strokeWidth={1.8} />
      </div>
      <h1 className="text-[22px] font-bold mb-1" style={{ color: C.navy }}>
        Verify your email
      </h1>
      <p className="text-sm mb-6" style={{ color: C.muted }}>
        Enter the 6-digit code sent to{' '}
        <span className="font-medium" style={{ color: C.text }}>{email}</span>
      </p>

      {/* OTP Boxes */}
      <div className="flex gap-2.5 justify-center mb-5">
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={i === 0 ? handlePaste : undefined}
            className="w-11 h-12 text-center text-lg font-semibold rounded-lg outline-none transition-all duration-200"
            style={{
              backgroundColor: C.inputBg,
              border: `1.5px solid ${digit ? C.navy : C.border}`,
              color: C.text,
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = C.navy)}
            onBlur={(e) => (e.currentTarget.style.borderColor = digit ? C.navy : C.border)}
          />
        ))}
      </div>

      <button
        onClick={verifyOtp}
        disabled={loading || otp.join('').length !== 6}
        className="w-full py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        style={{ backgroundColor: C.navy }}
        onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = '#163050')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.navy)}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          'Verify'
        )}
      </button>

      <div className="flex items-center justify-between mt-4">
        <button
          onClick={() => { setStep('email'); setOtp(Array(6).fill('')); }}
          className="text-xs font-medium hover:underline cursor-pointer"
          style={{ color: C.muted }}
        >
          ← Change email
        </button>
        <button
          onClick={resendOtp}
          disabled={loading}
          className="text-xs font-medium hover:underline cursor-pointer disabled:opacity-50"
          style={{ color: C.orange }}
        >
          Resend OTP
        </button>
      </div>
    </>
  );

  const renderRole = () => (
    <>
      <div className="mb-2">
        <Users size={28} color={C.navy} strokeWidth={1.8} />
      </div>
      <h1 className="text-[22px] font-bold mb-1" style={{ color: C.navy }}>
        Choose your role
      </h1>
      <p className="text-sm mb-6" style={{ color: C.muted }}>
        This helps us personalise your experience
      </p>

      <label className="block text-xs font-medium mb-1.5" style={{ color: C.text }}>
        Role
      </label>
      <div className="relative w-full mb-2" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setRoleDropdownOpen((prev) => !prev)}
          className="w-full px-3.5 py-2.5 rounded-xl text-sm flex items-center justify-between transition-all duration-150 cursor-pointer outline-none"
          style={{
            backgroundColor: C.inputBg,
            border: `1.5px solid ${roleDropdownOpen || selectedRole ? C.navy : C.border}`,
            color: selectedRole ? C.text : C.muted,
          }}
        >
          <span className={selectedRole ? 'font-medium' : ''}>
            {selectedRole ? ROLES.find((r) => r.value === selectedRole)?.label : 'Select your role...'}
          </span>
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${roleDropdownOpen ? 'rotate-180' : ''}`}
            style={{ color: roleDropdownOpen || selectedRole ? C.navy : C.muted }}
          />
        </button>

        {roleDropdownOpen && (
          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl shadow-xl z-30 py-1.5 max-h-64 overflow-y-auto overscroll-contain"
            style={{ border: `1px solid ${C.border}` }}
          >
            {ROLES.map((r) => {
              const isSelected = selectedRole === r.value;
              return (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => {
                    setSelectedRole(r.value);
                    setRoleDropdownOpen(false);
                  }}
                  className="w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors duration-100 cursor-pointer hover:bg-slate-50"
                  style={{
                    backgroundColor: isSelected ? `${C.navy}0d` : undefined,
                  }}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: isSelected ? C.navy : C.text }}
                  >
                    {r.label}
                  </span>
                  {isSelected && <Check size={15} style={{ color: C.navy }} strokeWidth={2.4} />}
                </button>
              );
            })}
          </div>
        )}
      </div>
      {selectedRole ? (
        <p className="text-xs mb-5" style={{ color: C.muted }}>
          {ROLES.find((r) => r.value === selectedRole)?.desc}
        </p>
      ) : (
        <div className="mb-5" />
      )}

      <button
        onClick={submitRole}
        disabled={loading || !selectedRole}
        className="w-full py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        style={{ backgroundColor: C.navy }}
        onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = '#163050')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.navy)}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          'Continue'
        )}
      </button>
    </>
  );

  const renderRegistrationForm = () => {
    if (selectedRole === 'university') {
      return (
        <UniversityRegistrationForm
          email={email}
          loading={loading}
          onSubmit={submitWithFormData}
          onBack={() => setStep('role')}
        />
      );
    }
    if (selectedRole === 'industry') {
      return (
        <IndustryRegistrationForm
          email={email}
          loading={loading}
          onSubmit={submitWithFormData}
          onBack={() => setStep('role')}
        />
      );
    }
    return null;
  };

  const renderDone = () => {
    const roleTitle = selectedRole ? selectedRole.toUpperCase() : 'CITIZEN';
    const targetPath = getDashboardPath(selectedRole);

    return (
      <>
        <div className="mb-3">
          <CheckCircle2 size={40} color="#16a34a" strokeWidth={1.8} />
        </div>
        <h1 className="text-[22px] font-bold mb-1" style={{ color: C.navy }}>
          You're all set!
        </h1>
        <p className="text-sm mb-6" style={{ color: C.muted }}>
          {selectedRole ? (
            <>
              Registered workspace:{' '}
              <span className="font-bold text-[#1e3a5f] bg-[#1e3a5f]/10 px-2 py-0.5 rounded text-xs">
                {roleTitle} PORTAL
              </span>
            </>
          ) : (
            'Welcome to your workspace!'
          )}
        </p>
        <button
          onClick={() => navigate(targetPath)}
          className="w-full py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
          style={{ backgroundColor: C.navy }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#163050')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.navy)}
        >
          <span>Open {selectedRole ? selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1) : 'Citizen'} Workspace</span>
          <ArrowLeft size={14} className="rotate-180" />
        </button>
      </>
    );
  };

  const STEP_RENDER: Record<Step, () => React.ReactNode> = {
    email: renderEmail,
    otp: renderOtp,
    role: renderRole,
    registration_form: renderRegistrationForm,
    done: renderDone,
  };

  // ═══════════════════════════════════════════════════════
  // Layout
  // ═══════════════════════════════════════════════════════
  return (
    <div className="h-screen max-h-screen w-full flex flex-col lg:flex-row bg-white overflow-hidden">
      {/* ── Left Panel ─────────────────────────────────── */}
      <div className="hidden lg:flex items-center justify-center w-full lg:w-[58%] xl:w-[60%] h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#edf2f7] relative overflow-hidden flex-shrink-0 p-8 xl:p-14">
        <Link
          to="/"
          className="absolute top-6 left-6 z-20 flex items-center gap-1.5 text-gray-700 hover:text-[#1e3a5f] bg-white/90 hover:bg-white backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border border-gray-200/80 shadow-md"
        >
          <ArrowLeft size={13} />
          <span>Home</span>
        </Link>

        <div className="w-full max-w-[560px] aspect-[16/10] bg-white rounded-2xl md:rounded-3xl shadow-xl border border-gray-200/85 overflow-hidden flex items-center justify-center p-3 sm:p-3">
          <OptimizedVideo
            src="https://res.cloudinary.com/dzz1wmydl/video/upload/v1789714054/synexsphere-meaning-english_kgdgbl.mp4"
            playbackRate={0.65}
            containerClassName="w-full h-full flex items-center justify-center rounded-xl overflow-hidden"
            className="w-full h-full object-contain object-center"
          />
        </div>

        <div className="absolute inset-y-0 right-0 w-px bg-gray-200/80 pointer-events-none" />
      </div>

      {/* ── Right Panel ────────────────────────────────── */}
      <div className="w-full lg:w-[42%] xl:w-[40%] h-screen overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex flex-col justify-start items-center px-6 py-6 bg-white relative">
        {/* Mobile Home Link */}
        <Link
          to="/"
          className="lg:hidden absolute top-4 left-4 z-20 flex items-center gap-1 text-xs font-semibold"
          style={{ color: C.navy }}
        >
          <ArrowLeft size={14} />
          <span>Home</span>
        </Link>

        {/* Step Progress — 5 dots */}
        <div className="absolute top-6 right-6 flex gap-1.5">
          {STEP_ORDER.map((s, i) => {
            const stepIdx = STEP_ORDER.indexOf(step);
            const isActive = i <= stepIdx;
            return (
              <div
                key={s}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: isActive ? 24 : 16,
                  backgroundColor: isActive ? C.navy : C.border,
                }}
              />
            );
          })}
        </div>

        {/* Form Content */}
        <div className="w-full max-w-[420px] flex flex-col items-start mt-16 pb-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 select-none mb-8">
            <img
              src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
              alt="SYNEXSPHERE"
              className="h-9 w-auto object-contain"
            />
            <div className="flex flex-col justify-center">
              <span className="font-extrabold tracking-tight leading-tight text-[14px]">
                <span style={{ color: C.navy }}>SYNEX</span>
                <span style={{ color: C.orange }}>SPHERE</span>
              </span>
              <div className="flex items-center gap-1">
                <span className="block h-px w-2 shrink-0" style={{ backgroundColor: C.navy }} />
                <span className="text-[5.5px] font-medium tracking-[0.03em] whitespace-nowrap" style={{ color: C.navy }}>
                  Societal Innovation Platform
                </span>
                <span className="block h-px w-2 shrink-0" style={{ backgroundColor: C.navy }} />
              </div>
            </div>
          </Link>

          {STEP_RENDER[step]()}
        </div>
      </div>
    </div>
  );
};

export default Signup;
