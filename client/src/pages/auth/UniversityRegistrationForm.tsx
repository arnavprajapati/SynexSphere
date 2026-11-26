import React, { useState } from 'react';
import { GraduationCap, Loader2, Building2, User, Phone, BookOpen, Award } from 'lucide-react';
import { JHARKHAND_UNIVERSITIES } from '../../data/jharkhandData';
import CustomSelect from '../../components/common/CustomSelect';

const C = {
  navy: '#1e3a5f',
  orange: '#f5821f',
  text: '#374151',
  muted: '#9ca3af',
  border: '#e5e7eb',
  inputBg: '#f3f4f6',
  errorRed: '#ef4444',
  successGreen: '#22c55e',
} as const;

const DESIGNATIONS = [
  'Vice Chancellor',
  'Dean',
  'Head of Department',
  'Professor',
  'Associate Professor',
  'Assistant Professor',
  'Research Coordinator',
  'Innovation Cell Head',
  'IQAC Director',
  'Registrar',
] as const;

interface Props {
  email: string;
  loading: boolean;
  onSubmit: (data: Record<string, unknown>) => void;
  onBack?: () => void;
}

const UniversityRegistrationForm: React.FC<Props> = ({ email, loading, onSubmit, onBack }) => {
  const [form, setForm] = useState({
    institutionName: 'IIT (ISM) Dhanbad',
    aisheCode: 'U-0205',
    name: 'Dr. Rajesh Kumar',
    designation: 'Innovation Cell Head',
    department: 'Department of Computer Science & Engineering',
    phone: '9876543210',
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const touch = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const errors: Record<string, string> = {};
  if (!form.institutionName) errors.institutionName = 'Select your university';
  if (!form.aisheCode || form.aisheCode.trim().length < 3) errors.aisheCode = 'Valid AISHE Code required';
  if (!form.name.trim()) errors.name = 'Full name is required';
  if (!form.designation) errors.designation = 'Select your designation';
  if (!form.department.trim()) errors.department = 'Department is required';
  if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) errors.phone = 'Valid phone number required';

  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = () => {
    if (!isValid) {
      setTouched({ institutionName: true, aisheCode: true, name: true, designation: true, department: true, phone: true });
      return;
    }
    onSubmit(form);
  };

  const borderColorFor = (field: string) =>
    touched[field] && errors[field] ? C.errorRed : touched[field] && !errors[field] ? C.successGreen : undefined;

  const fieldStyle = (field: string) => ({
    backgroundColor: C.inputBg,
    border: `1.5px solid ${touched[field] && errors[field] ? C.errorRed : touched[field] && !errors[field] ? C.successGreen : C.border}`,
    color: C.text,
  });

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-1">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${C.navy}12` }}>
          <GraduationCap size={20} color={C.navy} strokeWidth={1.8} />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: C.navy }}>Institutional Registration</h1>
          <p className="text-[11px] font-medium" style={{ color: C.muted }}>Higher Education Institution — Jharkhand</p>
        </div>
      </div>

      <div className="w-full h-px my-4" style={{ backgroundColor: C.border }} />

      <div className="space-y-3.5">
        {/* University Select */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <Building2 size={12} /> Select University <span className="text-red-500">*</span>
          </label>
          <CustomSelect
            value={form.institutionName}
            options={JHARKHAND_UNIVERSITIES}
            onChange={(val) => set('institutionName', val)}
            onBlur={() => touch('institutionName')}
            placeholder="— Select your university —"
            borderColor={borderColorFor('institutionName')}
          />
          {touched.institutionName && errors.institutionName && (
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.institutionName}</p>
          )}
        </div>

        {/* AISHE Code */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <Award size={12} /> AISHE Code <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.aisheCode}
            onChange={(e) => set('aisheCode', e.target.value)}
            onBlur={() => touch('aisheCode')}
            placeholder="e.g. C-18736"
            className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
            style={fieldStyle('aisheCode')}
          />
          {touched.aisheCode && errors.aisheCode && (
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.aisheCode}</p>
          )}
        </div>

        {/* Name */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <User size={12} /> Registrant's Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            onBlur={() => touch('name')}
            placeholder="Dr. Rajesh Kumar"
            className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
            style={fieldStyle('name')}
          />
          {touched.name && errors.name && (
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.name}</p>
          )}
        </div>

        {/* Designation */}
        <div>
          <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>
            Designation <span className="text-red-500">*</span>
          </label>
          <CustomSelect
            value={form.designation}
            options={DESIGNATIONS}
            onChange={(val) => set('designation', val)}
            onBlur={() => touch('designation')}
            placeholder="— Select designation —"
            borderColor={borderColorFor('designation')}
          />
          {touched.designation && errors.designation && (
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.designation}</p>
          )}
        </div>

        {/* Department */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <BookOpen size={12} /> Department / Faculty <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.department}
            onChange={(e) => set('department', e.target.value)}
            onBlur={() => touch('department')}
            placeholder="e.g. Department of Computer Science & Engineering"
            className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
            style={fieldStyle('department')}
          />
          {touched.department && errors.department && (
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.department}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <Phone size={12} /> Official Contact Number <span className="text-red-500">*</span>
          </label>
          <div className="flex">
            <span
              className="px-3 py-2.5 rounded-l-lg text-sm font-semibold flex items-center"
              style={{ backgroundColor: C.inputBg, border: `1.5px solid ${C.border}`, borderRight: 'none', color: C.muted }}
            >
              +91
            </span>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => set('phone', e.target.value.replace(/[^\d]/g, '').slice(0, 10))}
              onBlur={() => touch('phone')}
              placeholder="9876543210"
              className="w-full px-3 py-2.5 rounded-r-lg text-sm outline-none"
              style={fieldStyle('phone')}
            />
          </div>
          {touched.phone && errors.phone && (
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.phone}</p>
          )}
        </div>

        {/* Email (display only) */}
        <div>
          <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>
            Verified Email
          </label>
          <div
            className="w-full px-3 py-2.5 rounded-lg text-sm font-medium"
            style={{ backgroundColor: `${C.navy}08`, border: `1.5px solid ${C.navy}20`, color: C.navy }}
          >
            {email} <span className="text-[10px] ml-1 font-bold text-green-600">✓ OTP Verified</span>
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full mt-5 py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        style={{ backgroundColor: C.navy }}
        onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = '#163050')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.navy)}
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : 'Register Institution'}
      </button>

      {onBack && (
        <button
          type="button"
          onClick={onBack}
          disabled={loading}
          className="w-full mt-2 py-2 rounded-lg text-sm font-medium transition-all duration-200 disabled:opacity-50 cursor-pointer"
          style={{ color: C.muted }}
        >
          ← Back to role selection
        </button>
      )}

      <p className="text-[10px] text-center mt-3" style={{ color: C.muted }}>
        Only verified Jharkhand HEIs registered with AISHE are eligible.
      </p>
    </div>
  );
};

export default UniversityRegistrationForm;
