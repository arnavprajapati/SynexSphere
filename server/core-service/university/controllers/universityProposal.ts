import type { Response } from "express";
import type { AuthenticatedRequest } from "../../citizen/middleware/isAuth.js";
import { Challenge } from "../../citizen/models/Challenge.js";
import { Proposal } from "../models/Proposal.js";
import TryCatch from "../../config/TryCatch.js";
import { Team } from "../models/Team.js";
import { SupportOffer } from "../../industry/models/SupportOffer.js";
import { createProposal, sanitizeProposalInput } from "../services/proposalService.js";
import { isGovernmentUser } from "../../middleware/requireRole.js";
import { PUBLIC_CHALLENGE_FIELDS, escapeRegex, isObjectId, text } from "../../config/validate.js";

/**
 * Fetch all challenges open for University R&D proposals across Jharkhand
 */
export const getOpenChallenges = TryCatch(async (req: any, res: Response) => {
  const { district, category, urgency, search } = req.query;
  const user = (req as AuthenticatedRequest).user;

  const query: Record<string, any> = {
    // Only show challenges explicitly published by Government for University R&D
    $or: [
      { isOpenForBidding: true },
      { status: "open_for_bidding" },
    ],
  };

  if (district && district !== "ALL") {
    query.district = district;
  }
  if (category && category !== "ALL") {
    query.category = category;
  }
  if (urgency && urgency !== "ALL") {
    query.urgency = urgency;
  }

  if (search && typeof search === "string" && search.trim()) {
    const s = escapeRegex(search.trim().slice(0, 100));
    query.$and = [
      {
        $or: [
          { title: { $regex: s, $options: "i" } },
          { description: { $regex: s, $options: "i" } },
          { referenceId: { $regex: s, $options: "i" } },
          { district: { $regex: s, $options: "i" } },
        ],
      },
    ];
  }

  const challenges = await Challenge.find(query).select(PUBLIC_CHALLENGE_FIELDS).sort({ createdAt: -1 });

  // If university user is authenticated, check which challenges they already submitted a bid for
  let myProposalsMap: Record<string, string> = {};
  if (user && user._id) {
    const userProposals = await Proposal.find({ universityId: user._id }).select("challengeId status");
    userProposals.forEach((p) => {
      myProposalsMap[p.challengeId.toString()] = p.status;
    });
  }

  const myTeamsMap: Record<string, string> = {};
  if (user && user._id) {
    const teams = await Team.find({ universityId: user._id }).select("challengeId");
    teams.forEach((t) => {
      myTeamsMap[t.challengeId.toString()] = String(t._id);
    });
  }

  const enhancedChallenges = challenges.map((ch) => ({
    ...ch.toObject(),
    myProposalStatus: myProposalsMap[ch._id.toString()] || null,
    myTeamId: myTeamsMap[ch._id.toString()] || null,
  }));

  res.status(200).json({
    success: true,
    count: enhancedChallenges.length,
    challenges: enhancedChallenges,
  });
});

/**
 * Submit a Research & Solution Proposal for a Challenge (university accounts only)
 */
export const submitProposal = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { challengeId } = req.params;

  if (!isObjectId(challengeId)) {
    res.status(400).json({ message: "Invalid challenge id" });
    return;
  }

  const team = await Team.findOne({ challengeId, universityId: user._id }).select("_id");
  if (team) {
    res.status(409).json({
      message: "Your university has a team on this challenge. Submit the proposal from the team workspace.",
    });
    return;
  }

  const proposal = await createProposal({
    challengeId,
    universityId: user._id,
    universityName: text(user.institutionName, 160) || text(user.name, 160),
    input: sanitizeProposalInput(req.body),
    fallbackLead: { name: user.name, email: user.email },
  });

  res.status(201).json({
    success: true,
    message: `Proposal "${proposal.title}" successfully submitted to Government for review!`,
    proposal,
  });
});

/**
 * Fetch all proposals submitted by the logged-in university
 */
export const getMyProposals = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  if (!user || user.role !== "university") {
    res.status(403).json({ message: "Only university accounts can access their proposal archive" });
    return;
  }

  const proposals = await Proposal.find({ universityId: user._id })
    .populate("challengeId", PUBLIC_CHALLENGE_FIELDS)
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: proposals.length,
    proposals,
  });
});

/**
 * Fetch single proposal details. Only the owning university and verified
 * government users may read a proposal.
 */
export const getProposalDetails = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;

  if (!isObjectId(req.params.id)) {
    res.status(400).json({ message: "Invalid proposal id" });
    return;
  }

  const proposal = await Proposal.findById(req.params.id).populate("challengeId", PUBLIC_CHALLENGE_FIELDS);

  // Same response for "missing" and "not yours" so ids cannot be probed.
  const isOwner = user.role === "university" && String(proposal?.universityId) === String(user._id);
  if (!proposal || !(isOwner || isGovernmentUser(user))) {
    res.status(404).json({ message: "Proposal not found" });
    return;
  }

  res.status(200).json({
    success: true,
    proposal,
  });
});

/**
 * Industry support offers received by this university's awarded projects
 */
export const getSupportOffers = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;

  const offers = await SupportOffer.find({ universityId: user._id, status: { $ne: "withdrawn" } })
    .select("-industryId")
    .populate("proposalId", "title")
    .populate("challengeId", "referenceId title")
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: offers.length, offers });
});

/**
 * University accepts or declines an industry support offer
 */
export const respondToSupportOffer = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user!;
  const { decision } = req.body ?? {};

  if (!isObjectId(req.params.id)) {
    res.status(400).json({ message: "Invalid offer id" });
    return;
  }
  if (decision !== "accepted" && decision !== "declined") {
    res.status(400).json({ message: "Decision must be 'accepted' or 'declined'" });
    return;
  }

  const offer = await SupportOffer.findOneAndUpdate(
    { _id: req.params.id, universityId: user._id, status: "offered" },
    { $set: { status: decision, universityResponse: text(req.body?.note, 1000), respondedAt: new Date() } },
    { new: true }
  ).select("-industryId");

  if (!offer) {
    res.status(404).json({ message: "Pending offer not found" });
    return;
  }

  res.status(200).json({
    success: true,
    message: decision === "accepted" ? `Support from ${offer.companyName} accepted` : "Offer declined",
    offer,
  });
});
