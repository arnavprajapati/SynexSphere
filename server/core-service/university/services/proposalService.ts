import type mongoose from "mongoose";
import { Challenge, type IChallenge } from "../../citizen/models/Challenge.js";
import { Proposal } from "../models/Proposal.js";
import { HttpError, amount, email, text } from "../../config/validate.js";

export interface ProposalInput {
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

// Normalises untrusted proposal fields. Used for drafts (nothing required) and
// for submission (see assertSubmittable).
export const sanitizeProposalInput = (body: any): ProposalInput => {
  const mvp = body?.mvpPlan ?? {};
  const budget = body?.budget ?? {};
  const lead = body?.leadResearcher ?? {};

  return {
    title: text(body?.title, 200),
    executiveSummary: text(body?.executiveSummary, 5000),
    leadResearcher: {
      name: text(lead.name, 120),
      designation: text(lead.designation, 120),
      email: email(lead.email),
      phone: text(lead.phone, 30),
      department: text(lead.department, 160),
    },
    methodology: text(body?.methodology, 10000),
    mvpPlan: {
      techStack: Array.isArray(mvp.techStack)
        ? mvp.techStack.map((item: unknown) => text(item, 60)).filter(Boolean).slice(0, 25)
        : [],
      prototypeDescription: text(mvp.prototypeDescription, 5000),
      milestones: Array.isArray(mvp.milestones)
        ? mvp.milestones
            .slice(0, 15)
            .map((m: any) => ({
              phase: text(m?.phase, 160),
              duration: text(m?.duration, 80),
              description: text(m?.description, 2000),
            }))
            .filter((m: { phase: string; duration: string; description: string }) => m.phase && m.duration && m.description)
        : [],
    },
    budget: {
      totalBudget: amount(budget.totalBudget),
      hardwareCost: amount(budget.hardwareCost),
      softwareCost: amount(budget.softwareCost),
      fieldTestingCost: amount(budget.fieldTestingCost),
      manpowerCost: amount(budget.manpowerCost),
      justification: text(budget.justification, 3000),
    },
    estimatedDuration: text(body?.estimatedDuration, 80),
    expectedImpact: text(body?.expectedImpact, 5000),
  };
};

const assertSubmittable = (input: ProposalInput): void => {
  if (!input.title || !input.executiveSummary || !input.methodology || !input.estimatedDuration || !input.expectedImpact) {
    throw new HttpError(400, "Title, summary, methodology, duration and expected impact are required");
  }
  if (input.budget.totalBudget <= 0) {
    throw new HttpError(400, "A total budget greater than zero is required");
  }
};

export const isChallengeOpen = (challenge: Pick<IChallenge, "isOpenForBidding" | "status">): boolean =>
  challenge.isOpenForBidding === true && challenge.status === "open_for_bidding";

interface CreateProposalArgs {
  challengeId: string | mongoose.Types.ObjectId;
  universityId: string | mongoose.Types.ObjectId;
  universityName: string;
  input: ProposalInput;
  teamId?: mongoose.Types.ObjectId;
  fallbackLead?: { name?: string; email?: string };
}

// Single entry point for creating a proposal, shared by the direct university
// route and the team workspace so both apply the same rules.
export const createProposal = async ({
  challengeId,
  universityId,
  universityName,
  input,
  teamId,
  fallbackLead,
}: CreateProposalArgs) => {
  assertSubmittable(input);

  const challenge = await Challenge.findById(challengeId);
  if (!challenge) throw new HttpError(404, "Challenge not found");

  if (!isChallengeOpen(challenge)) {
    throw new HttpError(409, "This challenge is not open for university proposals");
  }

  const existing = await Proposal.exists({ challengeId: challenge._id, universityId });
  if (existing) {
    throw new HttpError(409, "Your university has already submitted a proposal for this challenge");
  }

  const proposal = await Proposal.create({
    ...input,
    challengeId: challenge._id,
    universityId,
    universityName: universityName || "Partner University",
    teamId: teamId ?? null,
    leadResearcher: {
      ...input.leadResearcher,
      name: input.leadResearcher.name || fallbackLead?.name || "Lead Investigator",
      email: input.leadResearcher.email || fallbackLead?.email || "",
    },
    status: "submitted",
  });

  challenge.proposalCount = await Proposal.countDocuments({ challengeId: challenge._id });
  await challenge.save();

  return proposal;
};
