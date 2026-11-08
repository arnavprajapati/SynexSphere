import type { Response } from "express";
import type { AuthenticatedRequest } from "../../citizen/middleware/isAuth.js";
import { Challenge } from "../../citizen/models/Challenge.js";
import { Proposal } from "../../university/models/Proposal.js";
import {
  SUPPORT_TYPES,
  TEAM_MEMBER_ROLES,
  TEAM_STAGES,
  Team,
  type DraftStage,
  type ITeam,
  type ITeamMember,
  type SupportType,
  type TeamMemberRole,
  type TeamStage,
} from "../../university/models/Team.js";
import { SupportOffer } from "../../industry/models/SupportOffer.js";
import {
  createProposal,
  isChallengeOpen,
  sanitizeProposalInput,
} from "../../university/services/proposalService.js";
import { isGovernmentUser } from "../../middleware/requireRole.js";
import TryCatch from "../../config/TryCatch.js";
import { HttpError, PUBLIC_CHALLENGE_FIELDS, email, httpUrl, isObjectId, text } from "../../config/validate.js";

type User = NonNullable<AuthenticatedRequest["user"]>;

const MAX_MEMBERS = 12;

const userEmail = (user: User): string => email(user.email);

const sanitizeMembers = (raw: unknown): ITeamMember[] => {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new HttpError(400, "Add at least one team member");
  }
  if (raw.length > MAX_MEMBERS) {
    throw new HttpError(400, `A team can have at most ${MAX_MEMBERS} members`);
  }

  const seen = new Set<string>();
  const members = raw.map((item: any) => {
    const member = {
      name: text(item?.name, 120),
      email: email(item?.email),
      role: item?.role as TeamMemberRole,
      discipline: text(item?.discipline, 120),
    };
    if (!member.name) throw new HttpError(400, "Every team member needs a name");
    if (!member.email) throw new HttpError(400, `A valid email is required for ${member.name}`);
    if (!TEAM_MEMBER_ROLES.includes(member.role)) throw new HttpError(400, `Invalid role for ${member.name}`);
    if (seen.has(member.email)) throw new HttpError(400, `${member.email} is added more than once`);
    seen.add(member.email);
    return member;
  });

  if (!members.some((m) => m.role === "faculty_mentor")) {
    throw new HttpError(400, "A team needs at least one faculty mentor");
  }
  return members;
};

interface TeamAccess {
  isOwner: boolean;
  isGovernment: boolean;
  memberRole: TeamMemberRole | null;
}

// Membership is tied to the member's email, which is OTP-verified at login.
// Only faculty and student accounts are matched against the roster.
const resolveAccess = (team: ITeam, user: User): TeamAccess => {
  const isOwner = user.role === "university" && String(team.universityId) === String(user._id);
  const isGovernment = isGovernmentUser(user);
  const mail = userEmail(user);
  const member =
    (user.role === "faculty" || user.role === "student") && mail
      ? team.members.find((m) => m.email === mail)
      : undefined;
  // A student account can never act as a mentor, whatever the roster says.
  const memberRole = member ? (user.role === "student" ? "student" : member.role) : null;
  return { isOwner, isGovernment, memberRole };
};

const loadTeam = async (id: unknown, user: User): Promise<{ team: ITeam; access: TeamAccess }> => {
  if (!isObjectId(id)) throw new HttpError(400, "Invalid team id");
  const team = await Team.findById(id);
  const access = team ? resolveAccess(team, user) : null;
  // Same answer for "missing" and "not yours" so ids cannot be probed.
  if (!team || !access || !(access.isOwner || access.isGovernment || access.memberRole)) {
    throw new HttpError(404, "Team not found");
  }
  return { team, access };
};

const canEdit = (access: TeamAccess) => access.isOwner || access.memberRole !== null;
const canLead = (access: TeamAccess) => access.isOwner || access.memberRole === "faculty_mentor";

/**
 * University accepts a challenge and forms its team (workflow steps 7 and 8)
 */
export const createTeam = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { challengeId } = req.body ?? {};

  if (!isObjectId(challengeId)) {
    res.status(400).json({ message: "Invalid challenge id" });
    return;
  }

  const name = text(req.body?.name, 120);
  if (!name) {
    res.status(400).json({ message: "Team name is required" });
    return;
  }
  const members = sanitizeMembers(req.body?.members);

  const challenge = await Challenge.findById(challengeId).select("status isOpenForBidding");
  if (!challenge) {
    res.status(404).json({ message: "Challenge not found" });
    return;
  }
  if (!isChallengeOpen(challenge)) {
    res.status(409).json({ message: "This challenge is not open for universities yet" });
    return;
  }

  const [existingTeam, existingProposal] = await Promise.all([
    Team.exists({ challengeId, universityId: user._id }),
    Proposal.exists({ challengeId, universityId: user._id }),
  ]);
  if (existingTeam || existingProposal) {
    res.status(409).json({ message: "Your university has already accepted this challenge" });
    return;
  }

  const team = await Team.create({
    challengeId,
    universityId: user._id,
    universityName: text(user.institutionName, 160) || text(user.name, 160) || "Partner University",
    name,
    members,
  });

  res.status(201).json({ success: true, message: "Challenge accepted and team formed", team });
});

/**
 * Teams of the logged-in university, or teams a faculty/student belongs to
 */
export const getMyTeams = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;

  let filter: Record<string, unknown>;
  if (user.role === "university") {
    filter = { universityId: user._id };
  } else {
    const mail = userEmail(user);
    if (!mail) {
      res.status(200).json({ success: true, count: 0, teams: [] });
      return;
    }
    filter = { "members.email": mail };
  }

  const teams = await Team.find(filter)
    .select("-proposalDraft")
    .populate("challengeId", PUBLIC_CHALLENGE_FIELDS)
    .sort({ updatedAt: -1 });

  res.status(200).json({ success: true, count: teams.length, teams });
});

/**
 * Full team workspace: brief, roster, draft, proposal, progress and accepted industry support
 */
export const getTeam = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  const [challenge, proposal, offers, pendingOffers] = await Promise.all([
    Challenge.findById(team.challengeId).select(PUBLIC_CHALLENGE_FIELDS),
    team.proposalId ? Proposal.findById(team.proposalId) : null,
    team.proposalId
      ? SupportOffer.find({ proposalId: team.proposalId, status: "accepted" })
          .select("companyName supportTypes fundingAmount description contact status respondedAt createdAt messages")
          .sort({ respondedAt: -1 })
      : [],
    team.proposalId && (access.isOwner || access.memberRole)
      ? SupportOffer.find({ proposalId: team.proposalId, status: "offered" })
          .select("companyName supportTypes fundingAmount description contact status createdAt")
          .sort({ createdAt: -1 })
      : [],
  ]);

  const needsStage = team.supportNeedsStage ?? "student_draft";

  res.status(200).json({
    success: true,
    team,
    challenge,
    proposal,
    acceptedOffers: offers,
    pendingOffers,
    access: {
      isOwner: access.isOwner,
      memberRole: access.memberRole,
      canEditDraft: canEdit(access) && team.status === "forming" && team.draftStage === "student_draft",
      canSubmit: access.isOwner && team.status === "forming" && team.draftStage === "mentor_approved",
      canManageTeam: canLead(access),
      canPostUpdate: canEdit(access) && team.status === "active",
      canEditSupportNeeds: canEdit(access) && team.status === "active" && needsStage === "student_draft",
      supportNeedsStage: needsStage,
      canSendSupportToFaculty: canEdit(access) && team.status === "active" && needsStage === "student_draft",
      canApproveSupportAsFaculty:
        (access.memberRole === "faculty_mentor" || access.memberRole === "faculty") &&
        team.status === "active" &&
        needsStage === "faculty_review",
      canApproveSupportAsUniversity: access.isOwner && team.status === "active" && needsStage === "university_review",
      canResetSupportNeeds:
        canLead(access) &&
        team.status === "active" &&
        (needsStage === "faculty_review" || needsStage === "university_review"),
      draftStage: team.draftStage ?? "student_draft",
      canSendToMentor: access.memberRole === "student" && team.status === "forming" && team.draftStage === "student_draft",
      canApproveDraft: access.memberRole === "faculty_mentor" && team.status === "forming" && team.draftStage === "mentor_review",
      canResetDraft: canLead(access) && team.status === "forming",
    },
  });
});

/**
 * University edits team name / roster
 */
export const updateTeam = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  if (!canLead(access)) {
    res.status(403).json({ message: "Only the university or faculty mentor can manage the team" });
    return;
  }
  if (team.status === "not_selected" || team.status === "completed") {
    res.status(409).json({ message: "This team is closed and can no longer be edited" });
    return;
  }

  if (req.body?.name !== undefined) {
    const name = text(req.body.name, 120);
    if (!name) {
      res.status(400).json({ message: "Team name is required" });
      return;
    }
    team.name = name;
  }
  if (req.body?.members !== undefined) {
    team.members = sanitizeMembers(req.body.members);
  }

  await team.save();
  res.status(200).json({ success: true, message: "Team updated", team });
});

/**
 * Team members save the proposal draft before submission
 */
export const saveDraft = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  if (!canEdit(access)) {
    res.status(403).json({ message: "Only team members can edit the proposal" });
    return;
  }
  if (team.status !== "forming") {
    res.status(409).json({ message: "The proposal has already been submitted" });
    return;
  }

  team.proposalDraft = sanitizeProposalInput(req.body) as unknown as Record<string, unknown>;
  team.markModified("proposalDraft");
  await team.save();

  res.status(200).json({ success: true, message: "Draft saved", proposalDraft: team.proposalDraft });
});

/**
 * Faculty mentor or university submits the team's proposal to government (step 9)
 */
export const submitTeamProposal = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  if (!access.isOwner) {
    res.status(403).json({ message: "Only the university can submit the proposal to the Government" });
    return;
  }
  if (team.status !== "forming") {
    res.status(409).json({ message: "The proposal has already been submitted" });
    return;
  }

  const mentor = team.members.find((m) => m.role === "faculty_mentor");
  const proposal = await createProposal({
    challengeId: team.challengeId,
    universityId: team.universityId,
    universityName: team.universityName,
    input: sanitizeProposalInput(team.proposalDraft),
    teamId: team._id as any,
    fallbackLead: { name: mentor?.name, email: mentor?.email },
  });

  team.proposalId = proposal._id as any;
  team.status = "proposal_submitted";
  await team.save();

  res.status(201).json({
    success: true,
    message: `Proposal "${proposal.title}" submitted to Government for review`,
    team,
    proposal,
  });
});

/**
 * Prototype & testing progress, available once the proposal is awarded (step 12)
 */
export const addProgressUpdate = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  if (!canEdit(access)) {
    res.status(403).json({ message: "Only team members can post progress" });
    return;
  }
  if (team.status !== "active") {
    res.status(409).json({ message: "Progress can be posted once the proposal is awarded" });
    return;
  }

  const stage = req.body?.stage as TeamStage;
  const title = text(req.body?.title, 160);
  if (!TEAM_STAGES.includes(stage)) {
    res.status(400).json({ message: "Invalid stage" });
    return;
  }
  if (!title) {
    res.status(400).json({ message: "A title is required" });
    return;
  }

  const percent = Math.min(100, Math.max(0, Math.round(Number(req.body?.percent) || 0)));
  const mail = userEmail(user);
  const member = team.members.find((m) => m.email === mail);

  team.progressUpdates.push({
    stage,
    title,
    note: text(req.body?.note, 3000),
    percent,
    link: httpUrl(req.body?.link),
    authorName: member?.name || text(user.name, 120) || team.universityName,
    authorRole: access.isOwner ? "university" : access.memberRole || "",
    createdAt: new Date(),
  });
  team.stage = stage;
  await team.save();

  // The first update moves the citizen-facing status from "assigned" to "in-progress".
  await Challenge.updateOne({ _id: team.challengeId, status: "assigned" }, { $set: { status: "in-progress" } });

  res.status(201).json({ success: true, message: "Progress update posted", team });
});

/**
 * What the team would like from industry partners (shown on the industry portal)
 */
export const updateSupportNeeds = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  if (!canEdit(access)) {
    res.status(403).json({ message: "Only team members can update support needs" });
    return;
  }
  if (team.status !== "active") {
    res.status(409).json({ message: "Support needs can be set once the proposal is awarded" });
    return;
  }
  if ((team.supportNeedsStage ?? "student_draft") !== "student_draft") {
    res.status(409).json({ message: "Support request is locked after submission or approval" });
    return;
  }

  const types: unknown[] = Array.isArray(req.body?.types) ? req.body.types : [];
  if (!types.every((t) => SUPPORT_TYPES.includes(t as SupportType))) {
    res.status(400).json({ message: "Invalid support type" });
    return;
  }

  team.supportNeeds = { types: [...new Set(types)] as SupportType[], note: text(req.body?.note, 1000) };
  await team.save();

  res.status(200).json({ success: true, message: "Support needs updated", team });
});


/**
 * Student sends draft to mentor for review, mentor approves it, university can reset.
 * POST /teams/:id/draft-stage  body: { action: "send_to_mentor" | "approve" | "reset" }
 */
export const advanceDraftStage = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  if (team.status !== "forming") {
    res.status(409).json({ message: "Proposal already submitted" });
    return;
  }

  const action = req.body?.action as string;

  if (action === "send_to_mentor") {
    // Any team member (student, faculty) can send to mentor for review
    if (!access.memberRole && !access.isOwner) {
      res.status(403).json({ message: "Not a team member" });
      return;
    }
    if (team.draftStage !== "student_draft") {
      res.status(409).json({ message: "Draft is already with the mentor or approved" });
      return;
    }
    team.draftStage = "mentor_review";
  } else if (action === "approve") {
    // Only faculty_mentor can approve
    if (access.memberRole !== "faculty_mentor") {
      res.status(403).json({ message: "Only the faculty mentor can approve the proposal" });
      return;
    }
    if (team.draftStage !== "mentor_review") {
      res.status(409).json({ message: "Proposal is not awaiting mentor review" });
      return;
    }
    team.draftStage = "mentor_approved";
  } else if (action === "reset") {
    // Faculty mentor or university can send back for revision
    if (!canLead(access)) {
      res.status(403).json({ message: "Only the mentor or university can reset for revision" });
      return;
    }
    team.draftStage = "student_draft";
  } else {
    res.status(400).json({ message: "Invalid action. Use send_to_mentor, approve, or reset" });
    return;
  }

  await team.save();
  res.status(200).json({ success: true, draftStage: team.draftStage });
});

/**
 * Student -> Faculty -> University approval flow for Industry Support Needs.
 * POST /teams/:id/support-needs-stage  body: { action: "send_to_faculty" | "faculty_approve" | "university_publish" | "reset" }
 */
export const advanceSupportNeedsStage = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { team, access } = await loadTeam(req.params.id, user);

  if (team.status !== "active") {
    res.status(409).json({ message: "Support needs can only be managed once the proposal is awarded" });
    return;
  }

  const currentStage = team.supportNeedsStage ?? "student_draft";
  const action = req.body?.action as string;

  if (action === "send_to_faculty") {
    if (!canEdit(access)) {
      res.status(403).json({ message: "Only team members can send support needs for review" });
      return;
    }
    if (currentStage !== "student_draft") {
      res.status(409).json({ message: "Support needs have already been submitted for review" });
      return;
    }
    team.supportNeedsStage = "faculty_review";
  } else if (action === "faculty_approve") {
    if (access.memberRole !== "faculty_mentor" && access.memberRole !== "faculty") {
      res.status(403).json({ message: "Only a faculty member or mentor can approve at this stage" });
      return;
    }
    if (currentStage !== "faculty_review") {
      res.status(409).json({ message: "Support needs are not awaiting faculty approval" });
      return;
    }
    team.supportNeedsStage = "university_review";
  } else if (action === "university_publish") {
    if (!access.isOwner) {
      res.status(403).json({ message: "Only the university can publish support needs to industry" });
      return;
    }
    if (currentStage !== "university_review") {
      res.status(409).json({ message: "Support needs are not awaiting university approval" });
      return;
    }
    team.supportNeedsStage = "published";
  } else if (action === "reset") {
    if (!canLead(access)) {
      res.status(403).json({ message: "Only the faculty mentor or university can send back for revision" });
      return;
    }
    if (currentStage === "published") {
      res.status(409).json({ message: "Published support request cannot be reverted" });
      return;
    }
    team.supportNeedsStage = "student_draft";
  } else {
    res.status(400).json({ message: "Invalid action" });
    return;
  }

  await team.save();
  res.status(200).json({ success: true, supportNeedsStage: team.supportNeedsStage });
});

/**
 * Chat between Industry Partner, Faculty/Research, and University on an accepted support offer.
 * Students cannot send messages.
 * POST /teams/offers/:offerId/messages
 */
export const postOfferMessage = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { offerId } = req.params;

  if (!isObjectId(offerId)) {
    res.status(400).json({ message: "Invalid offer id" });
    return;
  }

  const messageText = text(req.body?.text, 2000);
  if (!messageText) {
    res.status(400).json({ message: "Message cannot be empty" });
    return;
  }

  const offer = await SupportOffer.findById(offerId);
  if (!offer) {
    res.status(404).json({ message: "Offer not found" });
    return;
  }
  if (offer.status !== "accepted") {
    res.status(409).json({ message: "Chat opens once the support offer is accepted" });
    return;
  }

  let senderRole: "industry" | "university" | "faculty" | null = null;
  let senderName = text(user.name, 120);

  if (user.role === "industry" && String(offer.industryId) === String(user._id)) {
    senderRole = "industry";
    senderName = offer.companyName || senderName || "Industry Partner";
  } else if (user.role === "university" && String(offer.universityId) === String(user._id)) {
    senderRole = "university";
    senderName = text(user.institutionName, 160) || senderName || "University";
  } else if (user.role === "faculty") {
    const mail = userEmail(user);
    const team = await Team.findOne({ proposalId: offer.proposalId }).select("members");
    const member = mail && team ? team.members.find((m) => m.email === mail) : undefined;
    if (member && (member.role === "faculty_mentor" || member.role === "faculty")) {
      senderRole = "faculty";
      senderName = member.name || senderName || "Faculty Researcher";
    }
  }

  if (!senderRole) {
    res.status(403).json({ message: "Only Industry Partner, Faculty/Research, and University can send messages" });
    return;
  }

  offer.messages.push({
    senderName,
    senderRole,
    senderEmail: userEmail(user),
    text: messageText,
    createdAt: new Date(),
  });
  await offer.save();

  res.status(201).json({ success: true, messages: offer.messages });
});