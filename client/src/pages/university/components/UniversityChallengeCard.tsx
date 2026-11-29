import React from 'react';
import { MapPin, Building2, Calendar, Eye, Users, CheckCircle2, Clock } from 'lucide-react';
import type { IOpenChallenge } from '../../../services/universityService';

interface UniversityChallengeCardProps {
  challenge: IOpenChallenge;
  onViewDetails: (challenge: IOpenChallenge) => void;
  onSubmitProposal: (challenge: IOpenChallenge) => void;
  onOpenTeam: (teamId: string) => void;
}

export const UniversityChallengeCard: React.FC<UniversityChallengeCardProps> = ({
  challenge,
  onViewDetails,
  onSubmitProposal,
  onOpenTeam,
}) => {
  const isSubmitted = challenge.myProposalStatus !== null && challenge.myProposalStatus !== undefined;
  const isOpen = challenge.isOpenForBidding === true && challenge.status === 'open_for_bidding';
  const urgency = challenge.urgency?.toLowerCase();

  const accentColor = isOpen
    ? 'bg-gradient-to-r from-[#1A3A6B] to-[#FF6B00]'
    : urgency === 'critical'
    ? 'bg-red-500'
    : urgency === 'high'
    ? 'bg-amber-500'
    : 'bg-[#1A3A6B]';

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-[#1A3A6B]/40 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between">
      {/* Subtle Top Accent Bar */}
      <div className={`h-1 w-full ${accentColor}`} />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Top Badges Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50/90 px-2.5 py-0.5 rounded-md border border-blue-100">
                {challenge.referenceId || challenge._id.slice(-6).toUpperCase()}
              </span>
              {challenge.category && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                  <Building2 size={11} className="text-[#1A3A6B]" />
                  <span>{challenge.category}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {challenge.urgency && (
                <span
                  className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                    urgency === 'critical'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : urgency === 'high'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}
                >
                  {challenge.urgency}
                </span>
              )}
              <span
                className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  isOpen
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {isOpen ? 'Open for R&D' : 'Gov Review'}
              </span>
            </div>
          </div>

          {/* Title & Description */}
          <div>
            <h4 className="font-bold text-slate-900 text-[15px] leading-snug line-clamp-2 group-hover:text-[#1A3A6B] transition-colors">
              {challenge.title}
            </h4>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
              {challenge.description}
            </p>
          </div>

          {/* Directives / Remarks from Government */}
          {challenge.governmentNotes && (
            <div className="px-3 py-2 bg-amber-50/70 border-l-2 border-amber-400 rounded-r-lg text-xs text-amber-900">
              <span className="font-bold block text-[10px] uppercase tracking-wider text-amber-800">
                Official Guidelines
              </span>
              <p className="line-clamp-2 mt-0.5 text-[11px]">{challenge.governmentNotes}</p>
            </div>
          )}
        </div>

        <div className="space-y-3 pt-1">
          {/* Location & Date Strip */}
          <div className="flex items-center justify-between gap-2 bg-slate-50/90 border border-slate-100 rounded-xl px-3 py-2 text-[11px] text-slate-600">
            <span className="flex items-center gap-1.5 min-w-0 truncate">
              <MapPin size={13} className="text-red-500 flex-shrink-0" />
              <span className="truncate font-medium">
                {challenge.district}
                {challenge.block ? ` · ${challenge.block}` : ''}
              </span>
            </span>
            <span className="flex items-center gap-1 text-slate-400 font-medium flex-shrink-0">
              <Calendar size={12} />
              <span>{new Date(challenge.createdAt).toLocaleDateString()}</span>
            </span>
          </div>

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => onViewDetails(challenge)}
              className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-[#1A3A6B] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Eye size={13} />
              <span>View Details</span>
            </button>

            {isSubmitted ? (
              <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold flex items-center gap-1.5">
                <CheckCircle2 size={13} />
                <span>Proposal Submitted</span>
              </span>
            ) : challenge.myTeamId ? (
              <button
                type="button"
                onClick={() => onOpenTeam(challenge.myTeamId as string)}
                className="bg-[#FF6B00] hover:bg-[#E55F00] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
              >
                <Users size={13} />
                <span>Open Team</span>
              </button>
            ) : isOpen ? (
              <button
                type="button"
                onClick={() => onSubmitProposal(challenge)}
                className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
              >
                <Users size={13} />
                <span>Accept & Form Team</span>
              </button>
            ) : (
              <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                <Clock size={12} />
                <span>Awaiting validation</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
