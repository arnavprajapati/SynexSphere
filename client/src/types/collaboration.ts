import type { IChallenge } from '../services/challengeService';
import type { IProposal } from '../services/universityService';

export type TeamMemberRole = 'faculty_mentor' | 'faculty' | 'student';
export type TeamStage = 'research' | 'design' | 'prototype' | 'testing' | 'pilot_ready';
export type TeamStatus = 'forming' | 'proposal_submitted' | 'active' | 'not_selected' | 'completed';
export type SupportType =
  | 'funding'
  | 'technology'
  | 'mentorship'
  | 'prototyping'
  | 'co_development'
  | 'deployment';
export type OfferStatus = 'offered' | 'accepted' | 'declined' | 'withdrawn';

export const MEMBER_ROLE_LABELS: Record<TeamMemberRole, string> = {
  faculty_mentor: 'Faculty Mentor',
  faculty: 'Faculty',
  student: 'Student',
};

export const STAGES: { value: TeamStage; label: string }[] = [
  { value: 'research', label: 'Research' },
  { value: 'design', label: 'Design' },
  { value: 'prototype', label: 'Prototype' },
  { value: 'testing', label: 'Testing' },
  { value: 'pilot_ready', label: 'Pilot Ready' },
];

export const SUPPORT_TYPES: { value: SupportType; label: string }[] = [
  { value: 'funding', label: 'Funding / CSR' },
  { value: 'technology', label: 'Technology' },
  { value: 'mentorship', label: 'Mentorship' },
  { value: 'prototyping', label: 'Prototyping' },
  { value: 'co_development', label: 'Co-development' },
  { value: 'deployment', label: 'Deployment' },
];

export const supportLabel = (type: SupportType): string =>
  SUPPORT_TYPES.find((s) => s.value === type)?.label ?? type;

export const TEAM_STATUS_META: Record<TeamStatus, { label: string; className: string }> = {
  forming: { label: 'Drafting proposal', className: 'bg-blue-50 text-blue-700 border-blue-200' },
  proposal_submitted: { label: 'Under government review', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  active: { label: 'Awarded - in development', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  not_selected: { label: 'Not selected', className: 'bg-rose-50 text-rose-700 border-rose-200' },
  completed: { label: 'Completed', className: 'bg-slate-100 text-slate-700 border-slate-200' },
};

export const OFFER_STATUS_META: Record<OfferStatus, { label: string; className: string }> = {
  offered: { label: 'Awaiting university', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  accepted: { label: 'Accepted', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  declined: { label: 'Declined', className: 'bg-rose-50 text-rose-700 border-rose-200' },
  withdrawn: { label: 'Withdrawn', className: 'bg-slate-100 text-slate-600 border-slate-200' },
};

export interface TeamMember {
  name: string;
  email: string;
  role: TeamMemberRole;
  discipline: string;
}

export interface ProgressUpdate {
  _id?: string;
  stage: TeamStage;
  title: string;
  note: string;
  percent: number;
  link: string;
  authorName: string;
  authorRole: string;
  createdAt: string;
}

export interface ProposalDraft {
  title: string;
  executiveSummary: string;
  leadResearcher: { name: string; designation: string; email: string; phone: string; department: string };
  methodology: string;
  mvpPlan: {
    techStack: string[];
    prototypeDescription: string;
    milestones: { phase: string; duration: string; description: string }[];
  };
  budget: {
    totalBudget: number;
    hardwareCost: number;
    softwareCost: number;
    fieldTestingCost: number;
    manpowerCost: number;
    justification: string;
  };
  estimatedDuration: string;
  expectedImpact: string;
}

export const emptyDraft = (): ProposalDraft => ({
  title: '',
  executiveSummary: '',
  leadResearcher: { name: '', designation: '', email: '', phone: '', department: '' },
  methodology: '',
  mvpPlan: { techStack: [], prototypeDescription: '', milestones: [] },
  budget: { totalBudget: 0, hardwareCost: 0, softwareCost: 0, fieldTestingCost: 0, manpowerCost: 0, justification: '' },
  estimatedDuration: '',
  expectedImpact: '',
});

// Fills gaps so a partially saved draft is always safe to render.
export const normalizeDraft = (raw?: Partial<ProposalDraft> | null): ProposalDraft => {
  const base = emptyDraft();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    leadResearcher: { ...base.leadResearcher, ...raw.leadResearcher },
    mvpPlan: { ...base.mvpPlan, ...raw.mvpPlan },
    budget: { ...base.budget, ...raw.budget },
  };
};

export interface Team {
  _id: string;
  challengeId: string | IChallenge;
  universityId: string;
  universityName: string;
  name: string;
  members: TeamMember[];
  status: TeamStatus;
  proposalDraft?: Partial<ProposalDraft>;
  proposalId?: string | null;
  stage: TeamStage;
  progressUpdates: ProgressUpdate[];
  supportNeeds: { types: SupportType[]; note: string };
  createdAt: string;
  updatedAt: string;
}

export type SupportNeedsStage = 'student_draft' | 'faculty_review' | 'university_review' | 'published';

export interface TeamAccess {
  isOwner: boolean;
  memberRole: TeamMemberRole | null;
  canEditDraft: boolean;
  canSubmit: boolean;
  canManageTeam: boolean;
  canPostUpdate: boolean;
  canEditSupportNeeds: boolean;
  supportNeedsStage?: SupportNeedsStage;
  canSendSupportToFaculty?: boolean;
  canApproveSupportAsFaculty?: boolean;
  canApproveSupportAsUniversity?: boolean;
  canResetSupportNeeds?: boolean;
  draftStage: 'student_draft' | 'mentor_review' | 'mentor_approved';
  canSendToMentor: boolean;
  canApproveDraft: boolean;
  canResetDraft: boolean;
}

export interface OfferMessage {
  _id?: string;
  senderName: string;
  senderRole: 'industry' | 'university' | 'faculty';
  senderEmail?: string;
  text: string;
  createdAt: string;
}

export interface SupportOffer {
  _id: string;
  proposalId: string | { _id: string; title: string; universityName?: string };
  challengeId: string | { _id: string; referenceId: string; title: string; district?: string; category?: string };
  companyName: string;
  supportTypes: SupportType[];
  fundingAmount: number;
  description: string;
  contact?: { name: string; email: string; phone: string };
  status: OfferStatus;
  universityResponse?: string;
  respondedAt?: string | null;
  messages?: OfferMessage[];
  createdAt: string;
}

export interface TeamDetail {
  team: Team;
  challenge: IChallenge | null;
  proposal: IProposal | null;
  acceptedOffers: SupportOffer[];
  pendingOffers?: SupportOffer[];
  access: TeamAccess;
}

export interface IndustryProject {
  proposalId: string;
  title: string;
  summary: string;
  universityName: string;
  leadResearcher?: {
    name: string;
    designation?: string;
    email?: string;
    phone?: string;
    department?: string;
  } | null;
  universityContact?: {
    name: string;
    email: string;
    phone: string;
  } | null;
  techStack: string[];
  totalBudget: number;
  estimatedDuration: string;
  expectedImpact: string;
  awardedAt?: string;
  challenge: {
    referenceId: string;
    title: string;
    category: string;
    district: string;
    urgency: string;
    status: string;
  };
  team: {
    name: string;
    stage: TeamStage;
    size: number;
    members?: TeamMember[];
    supportNeeds: { types: SupportType[]; note: string };
  } | null;
  myOfferStatus: OfferStatus | null;
}

export const formatINR = (value?: number): string => `\u20B9${(value || 0).toLocaleString('en-IN')}`;

export const apiError = (err: unknown, fallback: string): string =>
  (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
  (err as Error)?.message ||
  fallback;
