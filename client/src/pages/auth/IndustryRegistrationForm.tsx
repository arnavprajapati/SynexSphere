import React, { useState } from 'react';
import { Building2, Loader2, User, Phone, Globe, FileText, Briefcase } from 'lucide-react';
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

const COMPANY_TYPES = [
  'Private Limited (Pvt. Ltd.)',
  'Public Limited (Ltd.)',
  'LLP',
  'Startup (DPIIT Recognised)',
  'Partnership Firm',
  'NGO / Trust / Section 8',
  'Government PSU',
] as const;

const SECTORS = [
  'Information Technology',
  'Manufacturing & Hardware',
  'Healthcare & Pharma',
  'Agriculture & FoodTech',
  'Clean Energy & Renewables',
  'Education & EdTech',
  'Water & Environment',
  'Infrastructure & Construction',
  'Financial Services',
  'Telecommunications',
  'Research & Development',
  'Other',
] as const;

const SUPPORT_OPTIONS = [
  { value: 'funding', label: 'Funding & CSR Grants', icon: '₹' },
  { value: 'technology', label: 'Technology & APIs', icon: '⚡' },
  { value: 'mentorship', label: 'Mentorship & Expertise', icon: '🎓' },
  { value: 'prototyping', label: 'Prototyping & Lab Access', icon: '🔧' },
  { value: 'co_development', label: 'Co-development', icon: '🤝' },
  { value: 'deployment', label: 'Deployment & Scaling', icon: '🚀' },
] as const;

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

interface Props {
  email: string;
  loading: boolean;
  onSubmit: (data: Record<string, unknown>) => void;
  onBack?: () => void;
}

const IndustryRegistrationForm: React.FC<Props> = ({ email, loading, onSubmit, onBack }) => {
  const [form, setForm] = useState({
    institutionName: 'Tata Steel Limited', // company name
    companyType: 'Public Limited (Ltd.)',
    sector: 'Manufacturing & Hardware',
    gstin: '20AAACT2727Q1ZW',
    dpiitNumber: '',
    name: 'Amit Sharma',
    designation: 'CSR Head',
    phone: '9876543210',
    website: 'https://www.tatasteel.com',
    supportCapabilities: ['funding', 'mentorship'] as string[],
    description: 'Supporting Jharkhand university innovation teams with CSR grants, technical mentorship, and pilot deployment.',
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const touch = (field: string) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const toggleCapability = (cap: string) => {
    setForm((prev) => ({
      ...prev,
      supportCapabilities: prev.supportCapabilities.includes(cap)
        ? prev.supportCapabilities.filter((c) => c !== cap)
        : [...prev.supportCapabilities, cap],
    }));
    touch('supportCapabilities');
  };

  const errors: Record<string, string> = {};
  if (!form.institutionName.trim()) errors.institutionName = 'Company name is required';
  if (!form.companyType) errors.companyType = 'Select company type';
  if (!form.sector) errors.sector = 'Select industry sector';
  if (!form.name.trim()) errors.name = 'Contact person name required';
  if (!form.designation.trim()) errors.designation = 'Designation is required';
  if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) errors.phone = 'Valid phone number required';
  if (form.supportCapabilities.length === 0) errors.supportCapabilities = 'Select at least one';
  if (!form.description.trim() || form.description.trim().length < 20) errors.description = 'At least 20 characters required';
  if (form.gstin && !GSTIN_REGEX.test(form.gstin.toUpperCase())) errors.gstin = 'Invalid GSTIN format';

  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = () => {
    if (!isValid) {
      setTouched({
        institutionName: true, companyType: true, sector: true, name: true,
        designation: true, phone: true, supportCapabilities: true, description: true, gstin: true,
      });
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
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${C.orange}15` }}>
          <Briefcase size={20} color={C.orange} strokeWidth={1.8} />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: C.navy }}>Partner Registration</h1>
          <p className="text-[11px] font-medium" style={{ color: C.muted }}>Corporate & Startup — CSR Collaboration</p>
        </div>
      </div>

      <div className="w-full h-px my-4" style={{ backgroundColor: C.border }} />

      {/* Section: Organisation Details */}
      <p className="text-[10px] font-bold uppercase tracking-wider mb-2.5" style={{ color: C.navy }}>
        Organisation Details
      </p>

      <div className="space-y-3">
        {/* Company Name */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <Building2 size={12} /> Company / Organisation Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.institutionName}
            onChange={(e) => set('institutionName', e.target.value)}
            onBlur={() => touch('institutionName')}
            placeholder="e.g. Tata Steel Limited"
            className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
            style={fieldStyle('institutionName')}
          />
          {touched.institutionName && errors.institutionName && (
            <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.institutionName}</p>
          )}
        </div>

        {/* Company Type + Sector Row */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>
              Company Type <span className="text-red-500">*</span>
            </label>
            <CustomSelect
              value={form.companyType}
              options={COMPANY_TYPES}
              onChange={(val) => set('companyType', val)}
              onBlur={() => touch('companyType')}
              placeholder="— Select —"
              borderColor={borderColorFor('companyType')}
              compact
            />
            {touched.companyType && errors.companyType && (
              <p className="text-[10px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.companyType}</p>
            )}
          </div>
          <div>
            <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>
              Industry Sector <span className="text-red-500">*</span>
            </label>
            <CustomSelect
              value={form.sector}
              options={SECTORS}
              onChange={(val) => set('sector', val)}
              onBlur={() => touch('sector')}
              placeholder="— Select —"
              borderColor={borderColorFor('sector')}
              compact
            />
            {touched.sector && errors.sector && (
              <p className="text-[10px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.sector}</p>
            )}
          </div>
        </div>

        {/* GSTIN + DPIIT Row */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>
              GSTIN <span className="text-[10px] font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={form.gstin}
              onChange={(e) => set('gstin', e.target.value.toUpperCase().slice(0, 15))}
              onBlur={() => touch('gstin')}
              placeholder="e.g. 20AABCU9603R1ZP"
              className="w-full px-2.5 py-2.5 rounded-lg text-[12px] outline-none"
              style={fieldStyle('gstin')}
            />
            {touched.gstin && errors.gstin && (
              <p className="text-[10px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.gstin}</p>
            )}
          </div>
          {form.companyType === 'Startup (DPIIT Recognised)' && (
            <div>
              <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>
                DPIIT Number
              </label>
              <input
                type="text"
                value={form.dpiitNumber}
                onChange={(e) => set('dpiitNumber', e.target.value)}
                placeholder="DIPP12345"
                className="w-full px-2.5 py-2.5 rounded-lg text-[12px] outline-none"
                style={{ backgroundColor: C.inputBg, border: `1.5px solid ${C.border}`, color: C.text }}
              />
            </div>
          )}
        </div>

        {/* Website */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <Globe size={12} /> Company Website <span className="text-[10px] font-normal">(optional)</span>
          </label>
          <input
            type="url"
            value={form.website}
            onChange={(e) => set('website', e.target.value)}
            placeholder="https://www.example.com"
            className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
            style={{ backgroundColor: C.inputBg, border: `1.5px solid ${C.border}`, color: C.text }}
          />
        </div>
      </div>

      <div className="w-full h-px my-4" style={{ backgroundColor: C.border }} />

      {/* Section: Contact */}
      <p className="text-[10px] font-bold uppercase tracking-wider mb-2.5" style={{ color: C.navy }}>
        Contact Person
      </p>

      <div className="space-y-3">
        {/* Name + Designation Row */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
              <User size={12} /> Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              onBlur={() => touch('name')}
              placeholder="Amit Sharma"
              className="w-full px-2.5 py-2.5 rounded-lg text-[12px] outline-none"
              style={fieldStyle('name')}
            />
            {touched.name && errors.name && (
              <p className="text-[10px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.name}</p>
            )}
          </div>
          <div>
            <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>
              Designation <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.designation}
              onChange={(e) => set('designation', e.target.value)}
              onBlur={() => touch('designation')}
              placeholder="e.g. CSR Head"
              className="w-full px-2.5 py-2.5 rounded-lg text-[12px] outline-none"
              style={fieldStyle('designation')}
            />
            {touched.designation && errors.designation && (
              <p className="text-[10px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.designation}</p>
            )}
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
            <Phone size={12} /> Contact Number <span className="text-red-500">*</span>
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

        {/* Email */}
        <div>
          <label className="text-[11px] font-semibold mb-1 block" style={{ color: C.text }}>Verified Email</label>
          <div
            className="w-full px-3 py-2.5 rounded-lg text-sm font-medium"
            style={{ backgroundColor: `${C.navy}08`, border: `1.5px solid ${C.navy}20`, color: C.navy }}
          >
            {email} <span className="text-[10px] ml-1 font-bold text-green-600">✓ OTP Verified</span>
          </div>
        </div>
      </div>

      <div className="w-full h-px my-4" style={{ backgroundColor: C.border }} />

      {/* Section: Support Capabilities */}
      <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: C.navy }}>
        Support Capabilities <span className="text-red-500">*</span>
      </p>
      <p className="text-[10px] mb-2.5" style={{ color: C.muted }}>What can your organisation contribute?</p>

      <div className="grid grid-cols-2 gap-2 mb-1">
        {SUPPORT_OPTIONS.map((opt) => {
          const selected = form.supportCapabilities.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggleCapability(opt.value)}
              className="p-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer"
              style={{
                border: `1.5px solid ${selected ? C.navy : C.border}`,
                backgroundColor: selected ? `${C.navy}08` : 'white',
              }}
            >
              <span className="text-sm block mb-0.5">{opt.icon}</span>
              <span className="text-[11px] font-semibold block" style={{ color: selected ? C.navy : C.text }}>
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
      {touched.supportCapabilities && errors.supportCapabilities && (
        <p className="text-[11px] mt-0.5 font-medium" style={{ color: C.errorRed }}>{errors.supportCapabilities}</p>
      )}

      {/* Brief Description */}
      <div className="mt-3">
        <label className="text-[11px] font-semibold mb-1 flex items-center gap-1" style={{ color: C.text }}>
          <FileText size={12} /> Brief Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.description}
          onChange={(e) => set('description', e.target.value.slice(0, 500))}
          onBlur={() => touch('description')}
          placeholder="Briefly describe what your company does and how it can support societal solutions in Jharkhand..."
          rows={3}
          className="w-full px-3 py-2.5 rounded-lg text-sm outline-none resize-none"
          style={fieldStyle('description')}
        />
        <div className="flex justify-between mt-0.5">
          {touched.description && errors.description ? (
            <p className="text-[10px] font-medium" style={{ color: C.errorRed }}>{errors.description}</p>
          ) : <span />}
          <p className="text-[10px]" style={{ color: C.muted }}>{form.description.length}/500</p>
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full mt-4 py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        style={{ backgroundColor: C.navy }}
        onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = '#163050')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.navy)}
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : 'Register Organisation'}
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
        Industry participation is optional. Your data is used only for collaboration matching.
      </p>
    </div>
  );
};

export default IndustryRegistrationForm;
