import React, { useState, useEffect } from 'react';
import {
  Shield,
  Building2,
  GraduationCap,
  RefreshCw,
  Send,
  X,
  MapPin,
  Check,
  Info,
} from 'lucide-react';
import type { IGovernmentChallenge, GovernmentActionPayload } from '../../../services/governmentService';
import { JHARKHAND_DEPARTMENTS } from '../../../data/jharkhandData';
import CustomSelect from '../../../components/common/CustomSelect';

interface GovernmentActionModalProps {
  challenge: IGovernmentChallenge;
  onClose: () => void;
  onSubmit: (payload: GovernmentActionPayload) => Promise<void>;
  submitting: boolean;
}

export const GovernmentActionModal: React.FC<GovernmentActionModalProps> = ({
  challenge,
  onClose,
  onSubmit,
  submitting,
}) => {
  const [actionChoice, setActionChoice] = useState<'GOVERNMENT' | 'OPEN_FOR_PROPOSALS'>('OPEN_FOR_PROPOSALS');
  const [selectedDept, setSelectedDept] = useState<string>(JHARKHAND_DEPARTMENTS[0]);
  const [govNotes, setGovNotes] = useState<string>('');

  useEffect(() => {
    if (challenge.resolutionType === 'GOVERNMENT' || challenge.assignedDepartment) {
      setActionChoice('GOVERNMENT');
      if (challenge.assignedDepartment && (JHARKHAND_DEPARTMENTS as readonly string[]).includes(challenge.assignedDepartment)) {
        setSelectedDept(challenge.assignedDepartment);
      }
    } else {
      setActionChoice('OPEN_FOR_PROPOSALS');
    }
    setGovNotes(challenge.governmentNotes || 'Universities are requested to submit technical proposals with MVP roadmap within 60 days. Priority will be given to cost-effective, locally-manufacturable solutions that can be replicated across similar districts in Jharkhand.');
  }, [challenge]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: GovernmentActionPayload = {
      actionType: actionChoice,
      governmentNotes: govNotes.trim(),
      status: actionChoice === 'GOVERNMENT' ? 'in-progress' : 'open_for_bidding',
    };

    if (actionChoice === 'GOVERNMENT') {
      payload.assignedDepartment = selectedDept;
    }

    onSubmit(payload);
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#1A3A6B] text-white flex items-center justify-center shadow-xs">
              <Shield className="w-4 h-4 text-[#FF6B00]" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">Action & Pathway Selection</h3>
              <p className="text-[11px] text-slate-500">Route this challenge to a department or universities</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          data-lenis-prevent
          onSubmit={handleSubmit}
          className="p-5 flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col gap-4"
        >
          {/* Challenge Summary Box */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                {challenge.referenceId || challenge._id.slice(-6).toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                <MapPin className="w-3 h-3 text-red-500" />
                {challenge.district}
                {challenge.block ? ` · ${challenge.block}` : ''}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
              {challenge.title}
            </h4>
          </div>

          {/* 2 Resolution Pathways */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Resolution Pathway
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Option 1: Direct Govt Action */}
              <button
                type="button"
                onClick={() => setActionChoice('GOVERNMENT')}
                className={`relative p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  actionChoice === 'GOVERNMENT'
                    ? 'border-[#1A3A6B] bg-[#1A3A6B]/[0.04] ring-2 ring-[#1A3A6B]/15'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    actionChoice === 'GOVERNMENT' ? 'bg-[#1A3A6B] text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                  {actionChoice === 'GOVERNMENT' && (
                    <span className="w-4 h-4 rounded-full bg-[#1A3A6B] text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                  )}
                </div>
                <span className="block text-xs font-bold text-slate-900">Direct Govt</span>
                <span className="block text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Assign to a state department
                </span>
              </button>

              {/* Option 2: Open for University Proposals */}
              <button
                type="button"
                onClick={() => setActionChoice('OPEN_FOR_PROPOSALS')}
                className={`relative p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  actionChoice === 'OPEN_FOR_PROPOSALS'
                    ? 'border-[#1A3A6B] bg-[#1A3A6B]/[0.04] ring-2 ring-[#1A3A6B]/15'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    actionChoice === 'OPEN_FOR_PROPOSALS' ? 'bg-[#FF6B00] text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                  {actionChoice === 'OPEN_FOR_PROPOSALS' && (
                    <span className="w-4 h-4 rounded-full bg-[#1A3A6B] text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} />
                    </span>
                  )}
                </div>
                <span className="block text-xs font-bold text-slate-900">University R&D</span>
                <span className="block text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Publish for university proposals
                </span>
              </button>
            </div>
          </div>

          {/* Dynamic Selection based on Pathway */}
          {actionChoice === 'GOVERNMENT' ? (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Responsible Jharkhand Department
              </label>
              <CustomSelect
                value={selectedDept}
                onChange={setSelectedDept}
                options={JHARKHAND_DEPARTMENTS}
                compact
              />
            </div>
          ) : (
            <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-200/80 flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
              <Info className="w-4 h-4 text-[#1A3A6B] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#1A3A6B] block">Open Call to Registered Universities</span>
                <span className="text-[11px] text-slate-600">
                  Publishing makes this challenge visible on the University Portal so Jharkhand HEIs can form teams and submit MVP & budget proposals.
                </span>
              </div>
            </div>
          )}

          {/* Directives Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Official Directives / Guidelines <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              rows={4}
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              value={govNotes}
              onChange={(e) => setGovNotes(e.target.value)}
              placeholder="Add guidelines, expected deliverables, or field context..."
              className="w-full px-3.5 py-2.5 bg-[#f3f4f6] border border-[#e5e7eb] rounded-xl text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#1A3A6B] focus:bg-white transition-colors overflow-y-auto"
            />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {actionChoice === 'GOVERNMENT'
                      ? 'Assign to Department'
                      : 'Publish to Universities'}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
