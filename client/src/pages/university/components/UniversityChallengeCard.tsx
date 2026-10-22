import React from 'react';
import { MapPin, Building2, Calendar, Eye, Send, CheckCircle2 } from 'lucide-react';
import type { IOpenChallenge } from '../../../services/universityService';

interface UniversityChallengeCardProps {
  challenge: IOpenChallenge;
  onViewDetails: (challenge: IOpenChallenge) => void;
  onSubmitProposal: (challenge: IOpenChallenge) => void;
}

export const UniversityChallengeCard: React.FC<UniversityChallengeCardProps> = ({
  challenge,
  onViewDetails,
  onSubmitProposal,
}) => {
  const isSubmitted = challenge.myProposalStatus !== null && challenge.myProposalStatus !== undefined;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-[#1A3A6B]/40 hover:shadow-md transition-all p-5 flex flex-col justify-between">
      <div className="space-y-3">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
            {challenge.referenceId || challenge._id.slice(-6).toUpperCase()}
          </span>

          <div className="flex items-center gap-1.5">
            {challenge.urgency && (
              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  challenge.urgency.toLowerCase() === 'critical'
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : challenge.urgency.toLowerCase() === 'high'
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                }`}
              >
                {challenge.urgency}
              </span>
            )}
            <span className="text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full">
              Open for R&D Bids
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h4 className="font-bold text-slate-900 text-sm line-clamp-2 hover:text-[#1A3A6B]">
            {challenge.title}
          </h4>
          <p className="text-xs text-slate-500 mt-1 line-clamp-3">
            {challenge.description}
          </p>
        </div>

        {/* Directives / Remarks from Government */}
        {challenge.governmentNotes && (
          <div className="p-2.5 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs text-amber-900">
            <span className="font-bold block text-[11px] text-amber-800">
              Official Directorate Guidelines:
            </span>
            <p className="line-clamp-2 mt-0.5">{challenge.governmentNotes}</p>
          </div>
        )}

        {/* Geotag & Category Meta */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1 border-t border-slate-100">
          <span className="flex items-center gap-1">
            <MapPin size={13} className="text-red-500" />
            <span>
              {challenge.district} {challenge.block && `(${challenge.block})`}
            </span>
          </span>
          <span className="flex items-center gap-1">
            <Building2 size={13} className="text-[#1A3A6B]" />
            <span>{challenge.category}</span>
          </span>
          <span className="flex items-center gap-1 ml-auto text-slate-400 font-medium">
            <Calendar size={13} />
            <span>{new Date(challenge.createdAt).toLocaleDateString()}</span>
          </span>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <button
          onClick={() => onViewDetails(challenge)}
          className="text-xs font-bold text-slate-600 hover:text-[#1A3A6B] flex items-center gap-1 cursor-pointer"
        >
          <Eye size={14} />
          <span>View Details & Evidence</span>
        </button>

        {isSubmitted ? (
          <span className="px-3.5 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1.5">
            <CheckCircle2 size={14} />
            <span>Proposal Submitted</span>
          </span>
        ) : (
          <button
            onClick={() => onSubmitProposal(challenge)}
            className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
          >
            <Send size={13} />
            <span>Submit Solution Proposal</span>
          </button>
        )}
      </div>
    </div>
  );
};

