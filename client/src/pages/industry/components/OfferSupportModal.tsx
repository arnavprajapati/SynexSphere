import React, { useState } from 'react';
import { Building2, GraduationCap, Handshake, Mail, MapPin, Phone, Send, UserRound, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import { industryService } from '../../../services/industryService';
import {
  STAGES,
  SUPPORT_TYPES,
  apiError,
  formatINR,
  supportLabel,
  type IndustryProject,
  type SupportType,
} from '../../../types/collaboration';
import { Badge, accentButton, ghostButton, inputClass, labelClass } from '../../../components/portal/PortalShell';

interface OfferSupportModalProps {
  project: IndustryProject;
  onClose: () => void;
  onSent: () => void;
}

export const OfferSupportModal: React.FC<OfferSupportModalProps> = ({ project, onClose, onSent }) => {
  const { user } = useAuth();
  const [types, setTypes] = useState<SupportType[]>(['funding', 'technology']);
  const [fundingAmount, setFundingAmount] = useState(500000);
  const [description, setDescription] = useState('Tata Steel is pleased to offer CSR funding and technical expertise for this groundwater purification initiative. We can provide IoT hardware components, field-testing support at our Jamshedpur facility, and ₹5 lakh in seed funding for prototype deployment.');
  const [contact, setContact] = useState({
    name: user?.name ?? 'Amit Sharma',
    email: user?.email ?? 'amit.sharma@tatasteel.com',
    phone: user?.phone ?? '9876543210',
  });
  const [sending, setSending] = useState(false);

  const wantsFunding = types.includes('funding');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (types.length === 0) return toast.error('Choose at least one type of support');
    if (wantsFunding && fundingAmount <= 0) return toast.error('Enter the funding amount you are offering');
    if (description.trim().length < 20) return toast.error('Describe your offer in at least 20 characters');

    setSending(true);
    try {
      const res = await industryService.createOffer(project.proposalId, {
        supportTypes: types,
        fundingAmount: wantsFunding ? fundingAmount : 0,
        description: description.trim(),
        contact,
      });
      toast.success(res.message);
      onSent();
    } catch (err) {
      toast.error(apiError(err, 'Could not send the offer'));
    } finally {
      setSending(false);
    }
  };

  const mentors = (project.team?.members ?? []).filter(
    (m) => m.role === 'faculty_mentor' || m.role === 'faculty'
  );
  const students = (project.team?.members ?? []).filter((m) => m.role === 'student');

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-white flex flex-col h-screen w-screen overflow-hidden"
    >
      {/* Top Full-Screen Header */}
      <div className="bg-[#1A3A6B] text-white px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <Handshake className="w-5 h-5 text-[#FF6B00]" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-mono uppercase bg-white/20 px-2 py-0.5 rounded">
              {project.challenge.referenceId}
            </span>
            <h3 className="font-bold text-base mt-1 truncate">
              Offer Industry Support: {project.title}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="text-white/70 hover:text-white cursor-pointer p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Split Body */}
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col lg:flex-row">
        {/* Left Column: Project & Team Context */}
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="w-full lg:w-[44%] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50 p-6 overflow-y-auto overscroll-contain min-h-0 max-h-[38vh] lg:max-h-none space-y-4 text-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge className="bg-purple-50 text-purple-700 border-purple-200">
              Stage: {STAGES.find((s) => s.value === project.team?.stage)?.label ?? 'Awarded'}
            </Badge>
            <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
              <MapPin size={13} className="text-red-500" />
              {project.challenge.district}
            </span>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-2">
            <h4 className="text-sm font-extrabold text-slate-900">{project.title}</h4>
            <p className="text-slate-600 leading-relaxed">{project.summary}</p>
            <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-100 font-semibold text-slate-700">
              <span>Govt. Budget: {formatINR(project.totalBudget)}</span>
              <span>Duration: {project.estimatedDuration}</span>
            </div>
          </div>

          {project.team?.supportNeeds?.types?.length ? (
            <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-xl space-y-2">
              <span className="font-bold text-amber-900 block">Approved Support Request</span>
              <div className="flex flex-wrap gap-1.5">
                {project.team.supportNeeds.types.map((type) => (
                  <Badge key={type} className="bg-white text-amber-800 border-amber-300">
                    {supportLabel(type)}
                  </Badge>
                ))}
              </div>
              {project.team.supportNeeds.note && (
                <p className="text-amber-900 leading-relaxed">{project.team.supportNeeds.note}</p>
              )}
            </div>
          ) : null}

          {/* University & Team Contacts */}
          <div className="p-4 bg-white border border-slate-200/80 rounded-xl space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-900 inline-flex items-center gap-1.5">
                <Building2 size={14} className="text-[#1A3A6B]" />
                {project.universityName}
              </span>
              <div className="flex flex-wrap gap-3 text-[11px] text-slate-600">
                {(project.universityContact?.email || project.leadResearcher?.email) && (
                  <span className="inline-flex items-center gap-1">
                    <Mail size={12} className="text-[#1A3A6B]" />
                    {project.universityContact?.email || project.leadResearcher?.email}
                  </span>
                )}
                {(project.universityContact?.phone || project.leadResearcher?.phone) && (
                  <span className="inline-flex items-center gap-1">
                    <Phone size={12} className="text-emerald-600" />
                    {project.universityContact?.phone || project.leadResearcher?.phone}
                  </span>
                )}
              </div>
            </div>

            {mentors.length > 0 && (
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Faculty / Mentor</span>
                {mentors.map((m) => (
                  <div key={m.email} className="flex items-center gap-2 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200/60">
                    <UserRound size={13} className="text-[#FF6B00] shrink-0" />
                    <span className="font-semibold text-slate-800">{m.name}</span>
                    <span className="text-slate-500 truncate ml-auto">{m.email}</span>
                  </div>
                ))}
              </div>
            )}

            {students.length > 0 && (
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Students ({students.length})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {students.map((s) => (
                    <div key={s.email} className="bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200/60 min-w-0">
                      <div className="font-semibold text-slate-800 truncate inline-flex items-center gap-1">
                        <GraduationCap size={12} className="text-[#1A3A6B] shrink-0" />
                        {s.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">{s.email}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Offer Form */}
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8"
        >
          <form onSubmit={submit} className="max-w-2xl mx-auto space-y-5 pb-6">
            <div>
              <h4 className="text-base font-extrabold text-slate-900">Your Support Proposal</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Specify how your organisation will support {project.universityName} on this project.
              </p>
            </div>

            <fieldset>
              <legend className={labelClass}>Type of support</legend>
              <div className="flex flex-wrap gap-2 mt-1">
                {SUPPORT_TYPES.map((type) => {
                  const checked = types.includes(type.value);
                  const requested = project.team?.supportNeeds?.types?.includes(type.value);
                  return (
                    <label
                      key={type.value}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                        checked
                          ? 'bg-[#1A3A6B] text-white border-[#1A3A6B] shadow-xs'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={checked}
                        onChange={() => setTypes(checked ? types.filter((t) => t !== type.value) : [...types, type.value])}
                      />
                      {type.label}
                      {requested ? ' (requested)' : ''}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {wantsFunding && (
              <div>
                <label className={labelClass} htmlFor="offer-amount">Funding amount (INR)</label>
                <input
                  id="offer-amount"
                  type="number"
                  min={1}
                  className={inputClass}
                  value={fundingAmount || ''}
                  onChange={(e) => setFundingAmount(Math.max(0, Number(e.target.value) || 0))}
                />
              </div>
            )}

            <div>
              <label className={labelClass} htmlFor="offer-description">What you are offering</label>
              <textarea
                id="offer-description"
                rows={5}
                className={inputClass}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the support, any conditions, and how you would work with the team"
              />
            </div>

            <fieldset className="space-y-2">
              <legend className={labelClass}>Contact shared with the university if accepted</legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input aria-label="Contact name" className={inputClass} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="Name" />
                <input aria-label="Contact email" type="email" className={inputClass} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="Email" />
                <input aria-label="Contact phone" className={inputClass} value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="Phone" />
              </div>
            </fieldset>

            <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
              <button type="button" className={ghostButton} onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className={accentButton} disabled={sending}>
                <Send size={13} aria-hidden="true" />
                Send offer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
