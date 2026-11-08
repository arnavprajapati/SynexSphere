import type { Response } from "express";
import type { AuthenticatedRequest } from "../../citizen/middleware/isAuth.js";
import { Proposal } from "../../university/models/Proposal.js";
import { SUPPORT_TYPES, Team, type SupportType } from "../../university/models/Team.js";
import { SupportOffer } from "../models/SupportOffer.js";
import TryCatch from "../../config/TryCatch.js";
import { PUBLIC_CHALLENGE_FIELDS, amount, email, isObjectId, text } from "../../config/validate.js";

/**
 * Awarded projects that industry / startup partners may optionally support (step 11)
 */
export const getProjects = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { category, district, supportType } = req.query;
  const search = text(req.query.search, 100).toLowerCase();

  const proposals = await Proposal.find({ status: "accepted" })
    .select(
      "challengeId universityId universityName title executiveSummary mvpPlan.techStack budget.totalBudget estimatedDuration expectedImpact reviewedAt leadResearcher"
    )
    .populate("challengeId", PUBLIC_CHALLENGE_FIELDS)
    .sort({ reviewedAt: -1 })
    .lean();

  const proposalIds = proposals.map((p) => p._id);
  const [teams, myOffers] = await Promise.all([
    Team.find({ proposalId: { $in: proposalIds } })
      .select("proposalId name stage supportNeeds supportNeedsStage members")
      .lean(),
    SupportOffer.find({ industryId: user._id, proposalId: { $in: proposalIds } })
      .select("proposalId status")
      .sort({ createdAt: 1 })
      .lean(),
  ]);

  const teamByProposal = new Map(teams.map((t) => [String(t.proposalId), t]));
  const offerByProposal = new Map(myOffers.map((o) => [String(o.proposalId), o.status]));

  const projects = proposals
    .map((p) => {
      const challenge = p.challengeId as any;
      const team = teamByProposal.get(String(p._id));
      const supportPublished = (team as any)?.supportNeedsStage === "published";
      return {
        proposalId: p._id,
        title: p.title,
        summary: p.executiveSummary,
        universityName: p.universityName,
        leadResearcher: p.leadResearcher ?? null,
        universityContact: p.leadResearcher
          ? {
              name: p.leadResearcher.name ?? "",
              email: p.leadResearcher.email ?? "",
              phone: p.leadResearcher.phone ?? "",
            }
          : null,
        techStack: p.mvpPlan?.techStack ?? [],
        totalBudget: p.budget?.totalBudget ?? 0,
        estimatedDuration: p.estimatedDuration,
        expectedImpact: p.expectedImpact,
        awardedAt: p.reviewedAt,
        challenge: challenge
          ? {
              referenceId: challenge.referenceId,
              title: challenge.title,
              category: challenge.category,
              district: challenge.district,
              urgency: challenge.urgency,
              status: challenge.status,
            }
          : null,
        team: team
          ? {
              name: team.name,
              stage: team.stage,
              size: team.members.length,
              members: team.members ?? [],
              supportNeeds: supportPublished ? team.supportNeeds : { types: [], note: "" },
            }
          : null,
        myOfferStatus: offerByProposal.get(String(p._id)) ?? null,
      };
    })
    .filter((project) => {
      if (!project.challenge) return false;
      if (category && category !== "ALL" && project.challenge.category !== category) return false;
      if (district && district !== "ALL" && project.challenge.district !== district) return false;
      if (
        supportType &&
        supportType !== "ALL" &&
        !project.team?.supportNeeds?.types?.includes(supportType as SupportType)
      ) {
        return false;
      }
      if (search) {
        const haystack = `${project.title} ${project.summary} ${project.universityName} ${project.challenge.title} ${project.challenge.referenceId}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });

  res.status(200).json({ success: true, count: projects.length, projects });
});

/**
 * Industry offers support to an awarded project
 */
export const createOffer = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { proposalId } = req.params;

  if (!isObjectId(proposalId)) {
    res.status(400).json({ message: "Invalid project id" });
    return;
  }

  const companyName = text(user.institutionName, 160);
  if (!companyName) {
    res.status(400).json({ message: "Add your company name to your profile before offering support" });
    return;
  }

  const rawTypes: unknown[] = Array.isArray(req.body?.supportTypes) ? req.body.supportTypes : [];
  const supportTypes = [...new Set(rawTypes)] as SupportType[];
  if (supportTypes.length === 0 || !supportTypes.every((t) => SUPPORT_TYPES.includes(t))) {
    res.status(400).json({ message: "Choose at least one valid type of support" });
    return;
  }

  const description = text(req.body?.description, 3000);
  if (description.length < 20) {
    res.status(400).json({ message: "Describe your offer in at least 20 characters" });
    return;
  }

  const fundingAmount = supportTypes.includes("funding") ? amount(req.body?.fundingAmount) : 0;
  if (supportTypes.includes("funding") && fundingAmount <= 0) {
    res.status(400).json({ message: "Enter the funding amount you are offering" });
    return;
  }

  const proposal = await Proposal.findOne({ _id: proposalId, status: "accepted" }).select("challengeId universityId");
  if (!proposal) {
    res.status(404).json({ message: "Awarded project not found" });
    return;
  }

  const pending = await SupportOffer.exists({ proposalId, industryId: user._id, status: "offered" });
  if (pending) {
    res.status(409).json({ message: "You already have a pending offer on this project" });
    return;
  }

  const offer = await SupportOffer.create({
    proposalId,
    challengeId: proposal.challengeId,
    universityId: proposal.universityId,
    industryId: user._id,
    companyName,
    supportTypes,
    fundingAmount,
    description,
    contact: {
      name: text(req.body?.contact?.name, 120) || text(user.name, 120),
      email: email(req.body?.contact?.email) || email(user.email),
      phone: text(req.body?.contact?.phone, 30) || text(user.phone, 30),
    },
  });

  res.status(201).json({ success: true, message: "Support offer sent to the university", offer });
});

/**
 * Offers made by the logged-in industry partner
 */
export const getMyOffers = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;

  const offers = await SupportOffer.find({ industryId: user._id })
    .populate("proposalId", "title universityName")
    .populate("challengeId", "referenceId title district category")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: offers.length, offers });
});

/**
 * Industry withdraws an offer the university has not answered yet
 */
export const withdrawOffer = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;

  if (!isObjectId(req.params.id)) {
    res.status(400).json({ message: "Invalid offer id" });
    return;
  }

  const offer = await SupportOffer.findOneAndUpdate(
    { _id: req.params.id, industryId: user._id, status: "offered" },
    { $set: { status: "withdrawn" } },
    { new: true }
  );

  if (!offer) {
    res.status(404).json({ message: "Pending offer not found" });
    return;
  }

  res.status(200).json({ success: true, message: "Offer withdrawn", offer });
});
