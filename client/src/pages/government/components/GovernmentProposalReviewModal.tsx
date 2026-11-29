import React, { useState } from 'react';
import {
  X,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import type { IGovernmentChallenge } from '../../../services/governmentService';
import type { IProposal } from '../../../services/universityService';
import { teamService } from '../../../services/teamService';
import type { SupportOffer, Team } from '../../../types/collaboration';
import { TeamRoster } from '../../../components/portal/TeamRoster';
import { ProgressTimeline, StageTracker } from '../../../components/portal/ProgressTimeline';
import { OfferSummary } from '../../../components/portal/TeamWorkspace';
import { OfferChat } from '../../../components/portal/OfferChat';

interface GovernmentProposalReviewModalProps {
  challenge: IGovernmentChallenge;
  proposals: IProposal[];
  loading: boolean;
  onClose: () => void;
  onDecision: (proposalId: string, decision: 'accepted' | 'rejected', feedback?: string) => Promise<void>;
  decisionLoading: boolean;
}

export const GovernmentProposalReviewModal: React.FC<GovernmentProposalReviewModalProps> = ({
  challenge,
  proposals,
  loading,
  onClose,
  onDecision,
  decisionLoading,
}) => {
  const [selectedProposal, setSelectedProposal] = useState<IProposal | null>(
    proposals.length > 0 ? proposals[0] : null
  );
  const [reviewFeedback, setReviewFeedback] = useState<string>('');

  React.useEffect(() => {
    if (proposals.length > 0 && !selectedProposal) {
      setSelectedProposal(proposals[0]);
    }
  }, [proposals, selectedProposal]);

  const [collaboration, setCollaboration] = useState<{ team: Team | null; offers: SupportOffer[] } | null>(null);
  const selectedId = selectedProposal?._id;
  const selectedStatus = selectedProposal?.status;

  React.useEffect(() => {
    let cancelled = false;
    setCollaboration(null);
    if (!selectedId) return;
    teamService
      .getCollaboration(selectedId)
      .then((data) => {
        if (!cancelled) setCollaboration(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [selectedId, selectedStatus]);

  const alreadyReviewed = selectedProposal?.status === 'accepted' || selectedProposal?.status === 'rejected';

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-white flex flex-col h-screen w-screen overflow-hidden"
    >
      <div className="bg-[#1A3A6B] text-white px-6 py-4 flex items-center justify-between shrink-0">
        <div>
          <span className="text-[10px] font-mono uppercase bg-white/20 px-2 py-0.5 rounded">
            {challenge.referenceId || 'CHALLENGE'}
          </span>
          <h3 className="font-bold text-base mt-1">
            University Proposals: {challenge.title}
          </h3>
        </div>
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white cursor-pointer p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden flex flex-col md:flex-row">
        {/* Left Column: Proposals List */}
        <div className="w-full md:w-80 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50 p-4 overflow-y-auto min-h-0 max-h-[30vh] md:max-h-none flex flex-col gap-2.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-700">
                Bids Received ({proposals.length})
              </span>
            </div>

            {loading ? (
              <div className="py-10 flex flex-col items-center justify-center text-slate-400 gap-2">
                <RefreshCw className="w-5 h-5 animate-spin text-[#1A3A6B]" />
                <span className="text-xs">Loading proposals...</span>
              </div>
            ) : proposals.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500 bg-white rounded-xl border border-slate-200">
                No university proposals submitted yet. All registered universities have been notified.
              </div>
            ) : (
              proposals.map((prop) => {
                const isSelected = selectedProposal?._id === prop._id;
                return (
                  <button
                    key={prop._id}
                    onClick={() => setSelectedProposal(prop)}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1 ${
                      isSelected
                        ? 'bg-white border-purple-600 shadow-xs ring-2 ring-purple-600/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 truncate">
                        {prop.universityName}
                      </span>
                      <span
                        className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                          prop.status === 'accepted'
                            ? 'bg-emerald-100 text-emerald-800'
                            : prop.status === 'rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {prop.status}
                      </span>
                    </div>
                    <h5 className="text-[11px] font-medium text-slate-600 line-clamp-1">
                      {prop.title}
                    </h5>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                      <span className="font-semibold text-slate-700">
                        ₹{(prop.budget?.totalBudget || 0).toLocaleString('en-IN')}
                      </span>
                      <span>{prop.estimatedDuration}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

        {/* Right Column: Proposal Inspection & Awarding */}
        <div className="flex-1 min-h-0 p-6 sm:p-8 overflow-y-auto">
          {selectedProposal ? (
            <div className="max-w-5xl mx-auto flex flex-col gap-4 text-xs sm:text-sm pb-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
                      {selectedProposal.universityName}
                    </span>
                    <span
                      className={`text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                        selectedProposal.status === 'accepted'
                          ? 'bg-emerald-100 text-emerald-800'
                          : selectedProposal.status === 'rejected'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      Status: {selectedProposal.status}
                    </span>
                  </div>
                  <h4 className="text-base font-black text-slate-900 mt-2">
                    {selectedProposal.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Lead Researcher: <span className="font-semibold text-slate-800">{selectedProposal.leadResearcher?.name}</span> ({selectedProposal.leadResearcher?.department || 'R&D'})
                  </p>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-800 block mb-1">Executive Summary:</span>
                  <p className="text-slate-600 leading-relaxed">
                    {selectedProposal.executiveSummary}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-slate-800 block mb-1">Proposed Methodology & Technology:</span>
                  <p className="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed whitespace-pre-wrap">
                    {selectedProposal.methodology}
                  </p>
                </div>

                {selectedProposal.mvpPlan?.milestones && selectedProposal.mvpPlan.milestones.length > 0 && (
                  <div>
                    <span className="font-bold text-slate-800 block mb-1.5">MVP Roadmap & Milestones:</span>
                    <div className="space-y-2">
                      {selectedProposal.mvpPlan.milestones.map((m, idx) => (
                        <div key={idx} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                            {idx + 1}
                          </span>
                          <div>
                            <div className="font-bold text-slate-800">{m.phase} ({m.duration})</div>
                            <div className="text-slate-600 mt-0.5">{m.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-200 text-xs">
                  <span className="font-bold text-emerald-900 block mb-2">Requested Budget & Timeline:</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="p-2 bg-white rounded border border-emerald-200">
                      <span className="text-slate-400 block text-[10px]">Total Funding</span>
                      <span className="font-extrabold text-emerald-700 text-sm">
                        ₹{(selectedProposal.budget?.totalBudget || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="p-2 bg-white rounded border border-emerald-200">
                      <span className="text-slate-400 block text-[10px]">Hardware / Materials</span>
                      <span className="font-bold text-slate-800">
                        ₹{(selectedProposal.budget?.hardwareCost || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="p-2 bg-white rounded border border-emerald-200">
                      <span className="text-slate-400 block text-[10px]">Fieldwork / Testing</span>
                      <span className="font-bold text-slate-800">
                        ₹{(selectedProposal.budget?.fieldTestingCost || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="p-2 bg-white rounded border border-emerald-200">
                      <span className="text-slate-400 block text-[10px]">Duration</span>
                      <span className="font-bold text-slate-800">
                        {selectedProposal.estimatedDuration}
                      </span>
                    </div>
                  </div>
                </div>

                {collaboration?.team && (
                  <div className="space-y-3">
                    <span className="font-bold text-slate-800 block">
                      Team: {collaboration.team.name} ({collaboration.team.members.length} members)
                    </span>
                    <TeamRoster members={collaboration.team.members} />
                  </div>
                )}

                {selectedProposal.status === 'accepted' && collaboration && (
                  <div className="space-y-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-800 block">Prototype & testing progress</span>
                    {collaboration.team ? (
                      <>
                        <StageTracker stage={collaboration.team.stage} started />
                        <ProgressTimeline updates={collaboration.team.progressUpdates} />
                      </>
                    ) : (
                      <p className="text-xs text-slate-500">This proposal was submitted without a team workspace.</p>
                    )}
                    <span className="font-bold text-slate-800 block pt-2">
                      Industry support offers ({collaboration.offers.length})
                    </span>
                    {collaboration.offers.length === 0 ? (
                      <p className="text-xs text-slate-500">No industry partner has offered support yet.</p>
                    ) : (
                      collaboration.offers.map((offer) => (
                        <div key={offer._id} className="p-3 bg-white rounded-xl border border-slate-200">
                          <OfferSummary offer={offer} showContact />
                          {offer.status === 'accepted' && (
                            <OfferChat offer={offer} canSend={false} />
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                <div className="pt-4 border-t border-slate-200 flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-700">
                    Official Decision & Grant Feedback:
                  </label>
                  <input
                    type="text"
                    value={reviewFeedback}
                    onChange={(e) => setReviewFeedback(e.target.value)}
                    placeholder="Provide grant allocation notes or feedback..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                  <div className="flex items-center justify-end gap-2 mt-1">
                    <button
                      onClick={() => onDecision(selectedProposal._id, 'rejected', reviewFeedback)}
                      disabled={decisionLoading || alreadyReviewed}
                      className="px-4 py-2 border border-red-300 text-red-700 hover:bg-red-50 rounded-lg text-xs font-bold cursor-pointer disabled:opacity-40"
                    >
                      Reject Proposal
                    </button>
                    <button
                      onClick={() => onDecision(selectedProposal._id, 'accepted', reviewFeedback)}
                      disabled={decisionLoading || alreadyReviewed}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-40"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Approve & Award Challenge to {selectedProposal.universityName}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-slate-400 text-xs">
                Select a university proposal from the left list to review details.
              </div>
            )}
        </div>
      </div>
    </div>
  );
};
