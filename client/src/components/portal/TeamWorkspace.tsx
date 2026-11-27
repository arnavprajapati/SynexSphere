import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Building2, CheckCircle2, ChevronRight, MapPin, RefreshCw, RotateCcw, Save, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { teamService } from '../../services/teamService';
import {
  OFFER_STATUS_META,
  STAGES,
  SUPPORT_TYPES,
  TEAM_STATUS_META,
  apiError,
  formatINR,
  normalizeDraft,
  supportLabel,
  type ProposalDraft,
  type SupportOffer,
  type SupportType,
  type TeamDetail,
  type TeamMember,
  type TeamStage,
} from '../../types/collaboration';
import { Badge, Card, accentButton, ghostButton, inputClass, labelClass, primaryButton } from './PortalShell';
import { ProposalEditor } from './ProposalEditor';
import { ProgressTimeline, StageTracker } from './ProgressTimeline';
import { TeamMembersEditor, TeamRoster, validateMembers } from './TeamRoster';
import { OfferChat } from './OfferChat';
import CustomSelect from '../common/CustomSelect';

type WorkspaceTab = 'brief' | 'team' | 'proposal' | 'progress' | 'support';

const TABS: { id: WorkspaceTab; label: string }[] = [
  { id: 'brief', label: 'Brief' },
  { id: 'team', label: 'Team' },
  { id: 'proposal', label: 'Proposal' },
  { id: 'progress', label: 'Progress' },
  { id: 'support', label: 'Industry Support' },
];

interface TeamWorkspaceProps {
  teamId: string;
  onBack: () => void;
  onChanged?: () => void;
}

const offerProposalId = (offer: SupportOffer): string =>
  typeof offer.proposalId === 'string' ? offer.proposalId : offer.proposalId._id;

export const TeamWorkspace: React.FC<TeamWorkspaceProps> = ({ teamId, onBack, onChanged }) => {
  const [detail, setDetail] = useState<TeamDetail | null>(null);
  const [offers, setOffers] = useState<SupportOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<WorkspaceTab>('brief');

  const [draft, setDraft] = useState<ProposalDraft>(normalizeDraft({
    title: 'Low-cost Solar Water Purification for Tribal Hamlets',
    executiveSummary: 'We propose a solar-powered groundwater purification system using IoT-enabled quality monitoring for tribal hamlets in Kanke, Ranchi. The system will provide real-time water quality data and affordable clean water to over 2,000 residents.',
    methodology: 'Phase 1: Groundwater sampling and analysis across 5 sites. Phase 2: Prototype installation with LoRa-based IoT sensors. Phase 3: Community pilot with 100 households, iterating on feedback.',
    estimatedDuration: '8 months',
    mvpPlan: {
      techStack: ['IoT Sensors', 'LoRa', 'React', 'Node.js', 'MongoDB'],
      prototypeDescription: 'Solar-powered filtration unit with GSM-enabled water quality sensor reporting pH, TDS, and turbidity in real time to a web dashboard.',
      milestones: [
        { phase: 'Site Survey & Analysis', duration: '1 month', description: 'Groundwater sampling, soil analysis, stakeholder mapping' },
        { phase: 'Prototype Build', duration: '2 months', description: 'Fabricate filtration unit, integrate IoT sensors and LoRa gateway' },
        { phase: 'Field Pilot', duration: '3 months', description: 'Deploy at 3 hamlets, collect quality data, refine system' },
        { phase: 'Scale & Documentation', duration: '2 months', description: 'Scale to 10 sites, publish open-source schematics and cost model' },
      ],
    },
    budget: { totalBudget: 850000, hardwareCost: 350000, softwareCost: 80000, fieldTestingCost: 120000, manpowerCost: 300000, justification: 'Hardware covers 3 prototype units; manpower includes 4-member team for 8 months at stipend rates.' },
    expectedImpact: 'Clean drinking water for ~2,000 tribal residents; 60% reduction in water-borne disease incidence; replicable model for 200+ similar hamlets across Jharkhand.',
  }));
  const [draftDirty, setDraftDirty] = useState(false);
  const [editingRoster, setEditingRoster] = useState(false);
  const [rosterName, setRosterName] = useState('');
  const [rosterMembers, setRosterMembers] = useState<TeamMember[]>([]);
  const [update, setUpdate] = useState({
    stage: 'research' as TeamStage,
    title: 'Field water sampling & baseline sensor calibration completed',
    note: 'Collected 15 groundwater samples across Sukuruhutu & Kanke hamlets. Baseline TDS and turbidity sensors calibrated with LoRa node transmitting reliably.',
    percent: 35,
    link: 'https://github.com/synexsphere/water-iot-field-report',
  });
  const [needs, setNeeds] = useState<{ types: SupportType[]; note: string }>({
    types: ['funding', 'prototyping'],
    note: 'Looking for fabrication lab access, LoRa sensor modules, and seed prototyping support for 3 field units.',
  });
  const [responseNotes, setResponseNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    try {
      const data = await teamService.getTeam(teamId);
      setDetail(data);
      // Only apply demo draft if server has no data yet (title is blank)
      const serverDraft = normalizeDraft(data.team.proposalDraft);
      if (!serverDraft.title) {
        // keep the pre-filled demo draft
        setDraftDirty(true); // mark dirty so it gets saved on first action
      } else {
        setDraft(serverDraft);
        setDraftDirty(false);
      }
      setRosterName(data.team.name);
      setRosterMembers(data.team.members);
      if (data.team.supportNeeds?.types?.length || data.team.supportNeeds?.note) {
        setNeeds({ types: data.team.supportNeeds?.types ?? [], note: data.team.supportNeeds?.note ?? '' });
      }
      setUpdate((prev) => ({ ...prev, stage: data.team.stage }));
      if (data.access.isOwner && data.team.proposalId) {
        const all = await teamService.getUniversityOffers();
        setOffers(all.filter((offer) => offerProposalId(offer) === data.team.proposalId));
      } else {
        setOffers(data.pendingOffers ?? []);
      }
    } catch (err) {
      toast.error(apiError(err, 'Unable to load the team workspace'));
    } finally {
      setLoading(false);
    }
  }, [teamId]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action: () => Promise<string | void>, fallbackError: string) => {
    setBusy(true);
    try {
      const message = await action();
      if (message) toast.success(message);
      await load();
      onChanged?.();
    } catch (err) {
      toast.error(apiError(err, fallbackError));
    } finally {
      setBusy(false);
    }
  };

  if (loading || !detail) {
    return (
      <Card className="p-12 text-center space-y-3">
        <RefreshCw size={26} className="animate-spin text-[#1A3A6B] mx-auto" aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-700">Loading team workspace...</p>
      </Card>
    );
  }

  const { team, challenge, proposal, acceptedOffers, access } = detail;
  const status = TEAM_STATUS_META[team.status];

  const saveDraft = () =>
    run(async () => {
      await teamService.saveDraft(team._id, draft);
      return 'Draft saved';
    }, 'Could not save the draft');

  const submit = () => {
    if (!window.confirm('Submit this proposal to the Government? It cannot be edited afterwards.')) return;
    run(async () => {
      // Always save draft before submitting to ensure server has latest data
      await teamService.saveDraft(team._id, draft);
      return (await teamService.submitProposal(team._id)).message;
    }, 'Could not submit the proposal');
  };

  const saveRoster = () => {
    const error = validateMembers(rosterMembers);
    if (!rosterName.trim()) return toast.error('Team name is required');
    if (error) return toast.error(error);
    run(async () => {
      await teamService.updateTeam(team._id, { name: rosterName.trim(), members: rosterMembers });
      setEditingRoster(false);
      return 'Team updated';
    }, 'Could not update the team');
  };

  const postUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!update.title.trim()) return toast.error('Give the update a title');
    run(async () => {
      await teamService.addUpdate(team._id, update);
      setUpdate((prev) => ({ ...prev, title: '', note: '', percent: 0, link: '' }));
      return 'Progress update posted';
    }, 'Could not post the update');
  };

  const saveNeeds = () =>
    run(async () => {
      await teamService.updateSupportNeeds(team._id, needs);
      return 'Support needs updated';
    }, 'Could not update support needs');

  const respond = (offer: SupportOffer, decision: 'accepted' | 'declined') =>
    run(
      async () => (await teamService.respondToOffer(offer._id, decision, responseNotes[offer._id] ?? '')).message,
      'Could not respond to the offer'
    );

  const pendingOffers = (detail.pendingOffers && detail.pendingOffers.length > 0
    ? detail.pendingOffers
    : offers.filter((offer) => offer.status === 'offered'));

  return (
    <div className="space-y-4">
      <Card className="p-5">
        <button type="button" onClick={onBack} className="text-xs font-bold text-slate-600 hover:text-[#1A3A6B] inline-flex items-center gap-1 cursor-pointer">
          <ArrowLeft size={14} aria-hidden="true" />
          All teams
        </button>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-100">
              {challenge?.referenceId ?? 'CHALLENGE'}
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 mt-2 text-balance">{team.name}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {team.universityName} - {challenge?.title}
            </p>
          </div>
          <Badge className={status.className}>{status.label}</Badge>
        </div>
        <div className="mt-4 flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl w-fit max-w-full" role="tablist" aria-label="Workspace sections">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                tab === item.id ? 'bg-white text-[#1A3A6B] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
              {item.id === 'support' && pendingOffers.length > 0 ? ` (${pendingOffers.length})` : ''}
            </button>
          ))}
        </div>
      </Card>

      {tab === 'brief' && challenge && (
        <Card className="p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">{challenge.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{challenge.description}</p>
          <div className="flex flex-wrap gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <MapPin size={13} className="text-red-500" aria-hidden="true" />
              {[challenge.village, challenge.block, challenge.district].filter(Boolean).join(', ')}
            </span>
            <span className="inline-flex items-center gap-1">
              <Building2 size={13} className="text-[#1A3A6B]" aria-hidden="true" />
              {challenge.category}
            </span>
            <span className="font-bold uppercase">Urgency: {challenge.urgency}</span>
          </div>
          {challenge.governmentNotes && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
              <span className="font-bold block">Government notes</span>
              <p className="mt-0.5 leading-relaxed">{challenge.governmentNotes}</p>
            </div>
          )}
          {challenge.images && challenge.images.length > 0 && (
            <div>
              <span className={labelClass}>Evidence from citizens</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {challenge.images.map((src, index) => (
                  <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={`Citizen evidence photo ${index + 1}`}
                      className="w-full h-28 object-cover rounded-xl border border-slate-200"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}

      {tab === 'team' && (
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-slate-900">Multidisciplinary team ({team.members.length})</h3>
            {access.canManageTeam && !editingRoster && team.status !== 'not_selected' && team.status !== 'completed' && (
              <button type="button" className={ghostButton} onClick={() => setEditingRoster(true)}>
                Edit team
              </button>
            )}
          </div>
          {editingRoster ? (
            <div className="space-y-3">
              <div>
                <label className={labelClass} htmlFor="roster-name">Team name</label>
                <input id="roster-name" className={inputClass} value={rosterName} onChange={(e) => setRosterName(e.target.value)} />
              </div>
              <TeamMembersEditor members={rosterMembers} onChange={setRosterMembers} />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className={ghostButton}
                  onClick={() => {
                    setEditingRoster(false);
                    setRosterName(team.name);
                    setRosterMembers(team.members);
                  }}
                >
                  Cancel
                </button>
                <button type="button" className={primaryButton} disabled={busy} onClick={saveRoster}>
                  <Save size={13} aria-hidden="true" />
                  Save team
                </button>
              </div>
            </div>
          ) : (
            <TeamRoster members={team.members} />
          )}
        </Card>
      )}

      {tab === 'proposal' && (
        <Card className="p-5 space-y-4">
          {proposal ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">Submitted proposal</h3>
                <Badge
                  className={
                    proposal.status === 'accepted'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : proposal.status === 'rejected'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }
                >
                  {proposal.status === 'accepted' ? 'Awarded' : proposal.status === 'rejected' ? 'Not selected' : 'Under review'}
                </Badge>
              </div>
              {proposal.governmentFeedback && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700">
                  <span className="font-bold block">Government feedback</span>
                  <p className="mt-0.5 leading-relaxed">{proposal.governmentFeedback}</p>
                </div>
              )}
              <ProposalEditor value={normalizeDraft(proposal as unknown as Partial<ProposalDraft>)} onChange={() => undefined} readOnly />
            </>
          ) : (
            <>
              {/* ── Draft Stage Progress Bar ── */}
              <div className="flex items-center gap-1 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                {[
                  { key: 'student_draft', label: 'Student Draft', desc: 'Write & save' },
                  { key: 'mentor_review', label: 'Mentor Review', desc: 'Sent to mentor' },
                  { key: 'mentor_approved', label: 'Mentor Approved', desc: 'Ready to submit' },
                ].map((step, i) => {
                  const stages = ['student_draft', 'mentor_review', 'mentor_approved'];
                  const currentIdx = stages.indexOf(access.draftStage ?? 'student_draft');
                  const stepIdx = stages.indexOf(step.key);
                  const done = stepIdx < currentIdx;
                  const active = stepIdx === currentIdx;
                  return (
                    <React.Fragment key={step.key}>
                      <div className="flex flex-col items-center gap-0.5 min-w-0">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${done ? 'bg-emerald-500 text-white' : active ? 'bg-[#1A3A6B] text-white' : 'bg-slate-200 text-slate-500'}`}>
                          {done ? <CheckCircle2 size={12} /> : i + 1}
                        </div>
                        <span className={`text-[10px] font-semibold text-center leading-tight ${active ? 'text-[#1A3A6B]' : done ? 'text-emerald-600' : 'text-slate-400'}`}>{step.label}</span>
                        <span className="text-[9px] text-slate-400 text-center">{step.desc}</span>
                      </div>
                      {i < 2 && <ChevronRight size={12} className="text-slate-300 shrink-0 mx-0.5" />}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* ── Role-based status banner ── */}
              {access.draftStage === 'mentor_review' && access.memberRole === 'student' && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-center gap-2">
                  <Send size={12} className="shrink-0" />
                  <span>Your draft is with the <strong>Faculty Mentor</strong> for review. Wait for their approval or feedback.</span>
                </div>
              )}
              {access.draftStage === 'mentor_approved' && !access.isOwner && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 size={12} className="shrink-0" />
                  <span>Proposal <strong>approved by mentor</strong>. The University will now submit it to the Government.</span>
                </div>
              )}
              {access.draftStage === 'mentor_approved' && access.isOwner && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 size={12} className="shrink-0" />
                  <span>Proposal <strong>approved by Faculty Mentor</strong>. Ready to submit to the Government.</span>
                </div>
              )}
              {access.draftStage === 'mentor_review' && access.canApproveDraft && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800 flex items-center gap-2">
                  <Send size={12} className="shrink-0" />
                  <span>The team has sent this proposal for <strong>your review</strong>. Read through and approve or send back for revision.</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">Proposal draft</h3>
                {!access.canEditDraft && <span className="text-xs text-slate-500">Read only</span>}
              </div>

              <ProposalEditor
                value={draft}
                readOnly={!access.canEditDraft}
                onChange={(next) => {
                  setDraft(next);
                  setDraftDirty(true);
                }}
              />

              {/* ── Action buttons based on role + stage ── */}
              <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-100">
                {/* Student/faculty: save + send to mentor */}
                {access.canEditDraft && (
                  <button type="button" className={ghostButton} disabled={busy || !draftDirty} onClick={saveDraft}>
                    <Save size={13} aria-hidden="true" />
                    Save draft
                  </button>
                )}
                {access.canSendToMentor && (
                  <button
                    type="button"
                    className={accentButton}
                    disabled={busy}
                    onClick={() => run(async () => { if (draftDirty) await teamService.saveDraft(team._id, draft); await teamService.advanceDraftStage(team._id, 'send_to_mentor'); return 'Draft sent to mentor for review'; }, 'Could not send to mentor')}
                  >
                    <Send size={13} aria-hidden="true" />
                    Send to Mentor
                  </button>
                )}
                {/* Student can also send directly to mentor even without full send_to_mentor flow (direct note) */}
                {access.canEditDraft && !access.canSendToMentor && access.memberRole === 'student' && (
                  <button
                    type="button"
                    className={ghostButton}
                    disabled={busy}
                    onClick={() => run(async () => { if (draftDirty) await teamService.saveDraft(team._id, draft); await teamService.advanceDraftStage(team._id, 'send_to_mentor'); return 'Draft sent to mentor for review'; }, 'Could not send to mentor')}
                  >
                    <Send size={13} aria-hidden="true" />
                    Forward to Mentor
                  </button>
                )}
                {/* Mentor: approve or send back */}
                {access.canApproveDraft && (
                  <>
                    <button
                      type="button"
                      className={ghostButton}
                      disabled={busy}
                      onClick={() => run(async () => { await teamService.advanceDraftStage(team._id, 'reset'); return 'Sent back to team for revision'; }, 'Could not reset draft')}
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      Send back for revision
                    </button>
                    <button
                      type="button"
                      className={accentButton}
                      disabled={busy}
                      onClick={() => run(async () => { await teamService.advanceDraftStage(team._id, 'approve'); return 'Proposal approved — University can now submit to Government'; }, 'Could not approve')}
                    >
                      <CheckCircle2 size={13} aria-hidden="true" />
                      Approve & Forward to University
                    </button>
                  </>
                )}
                {/* University/mentor: reset if needed */}
                {access.canResetDraft && access.draftStage !== 'student_draft' && !access.canApproveDraft && (
                  <button
                    type="button"
                    className={ghostButton}
                    disabled={busy}
                    onClick={() => run(async () => { await teamService.advanceDraftStage(team._id, 'reset'); return 'Sent back for revision'; }, 'Could not reset')}
                  >
                    <RotateCcw size={13} aria-hidden="true" />
                    Send back for revision
                  </button>
                )}
                {/* University: final submit */}
                {access.canSubmit && (
                  <button type="button" className={accentButton} disabled={busy} onClick={submit}>
                    <Send size={13} aria-hidden="true" />
                    Submit to Government
                  </button>
                )}
              </div>
            </>
          )}
        </Card>
      )}

      {tab === 'progress' && (
        <Card className="p-5 space-y-5">
          <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] font-semibold text-slate-600">
            <span className="px-2 py-0.5 rounded-md bg-[#1A3A6B] text-white">1. Student (Post Progress)</span>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#1A3A6B] border border-blue-200">2. Research / Mentor Review</span>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">3. University Oversight</span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Prototype and testing progress</h3>
            <StageTracker stage={team.stage} started={team.status === 'active' || team.status === 'completed'} />
          </div>
          {team.status !== 'active' && team.status !== 'completed' && (
            <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-3">
              Progress tracking opens once the Government awards this proposal.
            </p>
          )}
          {access.canPostUpdate && (
            <form onSubmit={postUpdate} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-800">Post an update</h4>
              <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3">
                <div>
                  <label className={labelClass}>Stage</label>
                  <CustomSelect
                    value={update.stage}
                    onChange={(val) => setUpdate({ ...update, stage: val as TeamStage })}
                    options={STAGES.map((stage) => ({
                      value: stage.value,
                      label: stage.label,
                    }))}
                    compact
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="update-title">Title</label>
                  <input
                    id="update-title"
                    className={inputClass}
                    maxLength={160}
                    value={update.title}
                    onChange={(e) => setUpdate({ ...update, title: e.target.value })}
                    placeholder="e.g. First field test completed in Khunti"
                  />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="update-note">Details</label>
                <textarea
                  id="update-note"
                  rows={3}
                  className={inputClass}
                  value={update.note}
                  onChange={(e) => setUpdate({ ...update, note: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass} htmlFor="update-percent">Stage completion: {update.percent}%</label>
                  <input
                    id="update-percent"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    className="w-full accent-[#1A3A6B]"
                    value={update.percent}
                    onChange={(e) => setUpdate({ ...update, percent: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="update-link">Evidence link (optional)</label>
                  <input
                    id="update-link"
                    type="url"
                    className={inputClass}
                    value={update.link}
                    onChange={(e) => setUpdate({ ...update, link: e.target.value })}
                    placeholder="https://"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className={primaryButton} disabled={busy}>
                  Post update
                </button>
              </div>
            </form>
          )}
          <ProgressTimeline updates={team.progressUpdates} />
        </Card>
      )}

      {tab === 'support' && (() => {
        const needsStage = access.supportNeedsStage ?? 'student_draft';
        const stages = [
          { key: 'student_draft', label: '1. Student Draft' },
          { key: 'faculty_review', label: '2. Faculty Approval' },
          { key: 'university_review', label: '3. University Approval' },
          { key: 'published', label: '4. Live for Industry' },
        ] as const;
        const currentIdx = stages.findIndex((s) => s.key === needsStage);

        return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5 p-3 bg-white border border-slate-200 rounded-xl text-[11px] font-semibold">
            {stages.map((s, idx) => {
              const done = idx < currentIdx || (s.key === 'published' && needsStage === 'published');
              const active = idx === currentIdx && needsStage !== 'published';
              return (
                <React.Fragment key={s.key}>
                  <span
                    className={`px-2.5 py-1 rounded-lg border ${
                      done
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : active
                        ? 'bg-[#1A3A6B] text-white border-[#1A3A6B]'
                        : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}
                  >
                    {s.label}
                  </span>
                  {idx < stages.length - 1 && <ChevronRight size={13} className="text-slate-300" />}
                </React.Fragment>
              );
            })}
          </div>

          <Card className="p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">Support requested from industry</h3>
              <Badge
                className={
                  needsStage === 'published'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : needsStage === 'university_review'
                    ? 'bg-purple-50 text-purple-700 border-purple-200'
                    : needsStage === 'faculty_review'
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }
              >
                {needsStage === 'published'
                  ? 'Published to Industry'
                  : needsStage === 'university_review'
                  ? 'Awaiting University Approval'
                  : needsStage === 'faculty_review'
                  ? 'Awaiting Faculty Approval'
                  : 'Student Draft (Not visible to Industry)'}
              </Badge>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Student prepares the support request → Faculty approves → University publishes it to Industry partners.
            </p>
            {access.canEditSupportNeeds ? (
              <>
                <div className="flex flex-wrap gap-2">
                  {SUPPORT_TYPES.map((type) => {
                    const checked = needs.types.includes(type.value);
                    return (
                      <label
                        key={type.value}
                        className={`px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer ${
                          checked ? 'bg-[#1A3A6B] text-white border-[#1A3A6B]' : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() =>
                            setNeeds({
                              ...needs,
                              types: checked ? needs.types.filter((t) => t !== type.value) : [...needs.types, type.value],
                            })
                          }
                        />
                        {type.label}
                      </label>
                    );
                  })}
                </div>
                <label className="sr-only" htmlFor="needs-note">What the team needs</label>
                <textarea
                  id="needs-note"
                  rows={2}
                  className={inputClass}
                  value={needs.note}
                  onChange={(e) => setNeeds({ ...needs, note: e.target.value })}
                  placeholder="Describe what would help, e.g. access to a fabrication lab"
                />
                <div className="flex flex-wrap justify-end gap-2">
                  <button type="button" className={ghostButton} disabled={busy} onClick={saveNeeds}>
                    <Save size={13} aria-hidden="true" />
                    Save draft
                  </button>
                  {access.canSendSupportToFaculty && (
                    <button
                      type="button"
                      className={accentButton}
                      disabled={busy}
                      onClick={() =>
                        run(async () => {
                          await teamService.updateSupportNeeds(team._id, needs);
                          await teamService.advanceSupportNeedsStage(team._id, 'send_to_faculty');
                          return 'Sent to Faculty for approval';
                        }, 'Could not send to faculty')
                      }
                    >
                      <Send size={13} aria-hidden="true" />
                      Save & Send to Faculty
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="space-y-3">
                {team.supportNeeds?.types?.length ? (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {team.supportNeeds.types.map((type) => (
                        <Badge key={type} className="bg-blue-50 text-blue-700 border-blue-200">
                          {supportLabel(type)}
                        </Badge>
                      ))}
                    </div>
                    {team.supportNeeds.note && <p className="text-xs text-slate-600">{team.supportNeeds.note}</p>}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    {team.status === 'active'
                      ? 'No support needs listed yet.'
                      : 'Support needs can be listed once the proposal is awarded.'}
                  </p>
                )}

                <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-slate-100">
                  {access.canResetSupportNeeds && (
                    <button
                      type="button"
                      className={ghostButton}
                      disabled={busy}
                      onClick={() =>
                        run(async () => {
                          await teamService.advanceSupportNeedsStage(team._id, 'reset');
                          return 'Sent back to student for revision';
                        }, 'Could not send back')
                      }
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      Send back to Student
                    </button>
                  )}
                  {access.canApproveSupportAsFaculty && (
                    <button
                      type="button"
                      className={accentButton}
                      disabled={busy}
                      onClick={() =>
                        run(async () => {
                          await teamService.advanceSupportNeedsStage(team._id, 'faculty_approve');
                          return 'Approved and forwarded to University';
                        }, 'Could not approve')
                      }
                    >
                      <CheckCircle2 size={13} aria-hidden="true" />
                      Approve & Forward to University
                    </button>
                  )}
                  {access.canApproveSupportAsUniversity && (
                    <button
                      type="button"
                      className={accentButton}
                      disabled={busy}
                      onClick={() =>
                        run(async () => {
                          await teamService.advanceSupportNeedsStage(team._id, 'university_publish');
                          return 'Approved and published to Industry partners';
                        }, 'Could not publish')
                      }
                    >
                      <CheckCircle2 size={13} aria-hidden="true" />
                      Approve & Publish to Industry
                    </button>
                  )}
                </div>
              </div>
            )}
          </Card>

          {pendingOffers.length > 0 && (
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  {access.isOwner ? 'Offers awaiting your decision' : 'Industry offers under review'}
                </h3>
                {!access.isOwner && (
                  <Badge className="bg-amber-50 text-amber-700 border-amber-200">
                    Forwarded to University for approval
                  </Badge>
                )}
              </div>
              {pendingOffers.map((offer) => (
                <div key={offer._id} className="p-4 border border-amber-200 bg-amber-50/50 rounded-xl space-y-2">
                  <OfferSummary offer={offer} />
                  {access.isOwner && (
                    <>
                      <label className="sr-only" htmlFor={`note-${offer._id}`}>Reply to {offer.companyName}</label>
                      <input
                        id={`note-${offer._id}`}
                        className={inputClass}
                        value={responseNotes[offer._id] ?? ''}
                        onChange={(e) => setResponseNotes({ ...responseNotes, [offer._id]: e.target.value })}
                        placeholder="Optional note to the company"
                      />
                      <div className="flex justify-end gap-2">
                        <button type="button" className={ghostButton} disabled={busy} onClick={() => respond(offer, 'declined')}>
                          Decline
                        </button>
                        <button type="button" className={primaryButton} disabled={busy} onClick={() => respond(offer, 'accepted')}>
                          Accept support
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </Card>
          )}

          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Industry partners on this project</h3>
            {acceptedOffers.length === 0 ? (
              <p className="text-xs text-slate-500">No industry partner has joined this project yet.</p>
            ) : (
              acceptedOffers.map((offer) => {
                const canSeeChat =
                  access.isOwner || access.memberRole === 'faculty_mentor' || access.memberRole === 'faculty';
                return (
                  <div key={offer._id} className="p-4 border border-emerald-200 bg-emerald-50/40 rounded-xl">
                    <OfferSummary offer={offer} showContact />
                    {canSeeChat && <OfferChat offer={offer} canSend onSent={load} />}
                  </div>
                );
              })
            )}
          </Card>
        </div>
        );
      })()}
    </div>
  );
};

export const OfferSummary: React.FC<{ offer: SupportOffer; showContact?: boolean }> = ({ offer, showContact }) => (
  <div className="space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-base font-extrabold text-slate-900">{offer.companyName}</span>
      <Badge className={OFFER_STATUS_META[offer.status].className}>{OFFER_STATUS_META[offer.status].label}</Badge>
    </div>
    <div className="flex flex-wrap gap-1.5">
      {offer.supportTypes.map((type) => (
        <Badge key={type} className="bg-white text-slate-700 border-slate-300">
          {supportLabel(type)}
        </Badge>
      ))}
      {offer.fundingAmount > 0 && (
        <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">{formatINR(offer.fundingAmount)}</Badge>
      )}
    </div>
    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{offer.description}</p>
    {showContact && offer.contact && (
      <p className="text-xs sm:text-sm text-slate-700">
        <span className="font-bold">Contact:</span> {[offer.contact.name, offer.contact.email, offer.contact.phone].filter(Boolean).join(' · ')}
      </p>
    )}
  </div>
);
