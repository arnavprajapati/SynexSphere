import React, { useState, useEffect } from 'react';
import {
  Shield,
  Building2,
  GraduationCap,
  RefreshCw,
  Send,
  X,
} from 'lucide-react';
import type { IGovernmentChallenge, GovernmentActionPayload } from '../../../services/governmentService';
import { JHARKHAND_DEPARTMENTS } from '../../../data/jharkhandData';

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
    setGovNotes(challenge.governmentNotes || '');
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
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-[#1A3A6B] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#FF6B00]" />
            <h3 className="font-bold text-sm">Government Action & Pathway Selection</h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4 text-xs sm:text-sm">
          <div>
            <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
              {challenge.referenceId || challenge._id.slice(-6).toUpperCase()}
            </span>
            <h4 className="font-bold text-slate-900 text-sm mt-1.5 line-clamp-2">
              {challenge.title}
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Location: {challenge.district} {challenge.block && `(${challenge.block})`}
            </p>
          </div>

          {/* 2 Big Pathways */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-700">
              Select Resolution Method:
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Option 1: Direct Govt Action */}
              <button
                type="button"
                onClick={() => setActionChoice('GOVERNMENT')}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                  actionChoice === 'GOVERNMENT'
                    ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 text-blue-700 font-bold text-xs">
                  <Building2 className="w-4 h-4" />
                  <span>1. Direct Govt</span>
                </div>
                <span className="text-[11px] text-slate-500 leading-tight">
                  Assign to Govt Dept for direct field resolution.
                </span>
              </button>

              {/* Option 2: Open for University Proposals */}
              <button
                type="button"
                onClick={() => setActionChoice('OPEN_FOR_PROPOSALS')}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                  actionChoice === 'OPEN_FOR_PROPOSALS'
                    ? 'border-purple-600 bg-purple-50/70 ring-2 ring-purple-600/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 text-purple-700 font-bold text-xs">
                  <GraduationCap className="w-4 h-4" />
                  <span>2. University R&D</span>
                </div>
                <span className="text-[11px] text-slate-500 leading-tight">
                  Open for all universities to bid MVP & budget proposals.
                </span>
              </button>
            </div>
          </div>

          {/* Dynamic Selection based on Pathway */}
          {actionChoice === 'GOVERNMENT' ? (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Responsible Jharkhand Department:
              </label>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1A3A6B] focus:bg-white cursor-pointer"
              >
                {JHARKHAND_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 leading-relaxed">
              <span className="font-bold block mb-1">📢 Open Call to All Registered Universities</span>
              This challenge will be published on the University Portal so all partner institutions (BIT Mesra, NIT Jamshedpur, IIT Dhanbad, etc.) can review the problem and submit competitive technical proposals with MVP roadmap and budget estimations.
            </div>
          )}

          {/* Directives Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Official Directives / Guidelines:
            </label>
            <textarea
              rows={3}
              value={govNotes}
              onChange={(e) => setGovNotes(e.target.value)}
              placeholder="Enter guidelines, expected deliverables, or context..."
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3A6B] focus:bg-white resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-50"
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
                      ? 'Assign to Govt Department'
                      : 'Publish Open Call to Universities'}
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
