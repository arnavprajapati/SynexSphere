import type { Response } from "express";
import type { AuthenticatedRequest } from "../../citizen/middleware/isAuth.js";
import { Challenge } from "../../citizen/models/Challenge.js";
import { Proposal } from "../models/Proposal.js";
import TryCatch from "../../config/TryCatch.js";

/**
 * Fetch all challenges open for University R&D proposals across Jharkhand
 */
export const getOpenChallenges = TryCatch(async (req: any, res: Response) => {
  const { district, category, urgency, search } = req.query;
  const user = (req as AuthenticatedRequest).user;

  const query: Record<string, any> = {
    // Open for bidding or pending/validated state
    $or: [
      { isOpenForBidding: true },
      { status: "open_for_bidding" },
      { status: "pending" },
      { status: "validated" },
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
    const s = search.trim();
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

  const challenges = await Challenge.find(query).sort({ createdAt: -1 });

  // If university user is authenticated, check which challenges they already submitted a bid for
  let myProposalsMap: Record<string, string> = {};
  if (user && user._id) {
    const userProposals = await Proposal.find({ universityId: user._id }).select("challengeId status");
    userProposals.forEach((p) => {
      myProposalsMap[p.challengeId.toString()] = p.status;
    });
  }

  const enhancedChallenges = challenges.map((ch) => ({
    ...ch.toObject(),
    myProposalStatus: myProposalsMap[ch._id.toString()] || null,
  }));

  res.status(200).json({
    success: true,
    count: enhancedChallenges.length,
    challenges: enhancedChallenges,
  });
});

/**
 * Submit a Research & Solution Proposal for a Challenge
 */
export const submitProposal = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  if (!user || user.role !== "university") {
    res.status(403).json({ message: "Only registered universities can submit solution proposals" });
    return;
  }

  const { challengeId } = req.params;
  const {
    title,
    executiveSummary,
    leadResearcher,
    methodology,
    mvpPlan,
    budget,
    estimatedDuration,
    expectedImpact,
    universityName,
  } = req.body;

  if (!title || !executiveSummary || !methodology || !estimatedDuration || !expectedImpact) {
    res.status(400).json({ message: "All core proposal fields (Title, Summary, Methodology, Duration, Impact) are required" });
    return;
  }

  if (!budget || !budget.totalBudget) {
    res.status(400).json({ message: "Budget details and total estimated funding are required" });
    return;
  }

  const challenge = await Challenge.findById(challengeId);
  if (!challenge) {
    res.status(404).json({ message: "Challenge not found" });
    return;
  }

  // Check if university already submitted a proposal
  const existingProposal = await Proposal.findOne({
    challengeId: challenge._id,
    universityId: user._id,
  });

  if (existingProposal) {
    res.status(400).json({
      message: "Your university has already submitted a proposal for this challenge. You can review it in 'My Proposals'.",
    });
    return;
  }

  const univName = universityName?.trim() || user.name || "Partner University";

  const newProposal = await Proposal.create({
    challengeId: challenge._id,
    universityId: user._id,
    universityName: univName,
    title: title.trim(),
    executiveSummary: executiveSummary.trim(),
    leadResearcher: {
      name: leadResearcher?.name?.trim() || user.name || "Lead Investigator",
      designation: leadResearcher?.designation?.trim() || "Professor / R&D Lead",
      email: leadResearcher?.email?.trim() || user.email || "",
      phone: leadResearcher?.phone?.trim() || "",
      department: leadResearcher?.department?.trim() || "Department of Engineering & R&D",
    },
    methodology: methodology.trim(),
    mvpPlan: {
      techStack: Array.isArray(mvpPlan?.techStack) ? mvpPlan.techStack : [],
      prototypeDescription: mvpPlan?.prototypeDescription?.trim() || "",
      milestones: Array.isArray(mvpPlan?.milestones) ? mvpPlan.milestones : [],
    },
    budget: {
      totalBudget: Number(budget.totalBudget) || 0,
      hardwareCost: Number(budget.hardwareCost) || 0,
      softwareCost: Number(budget.softwareCost) || 0,
      fieldTestingCost: Number(budget.fieldTestingCost) || 0,
      manpowerCost: Number(budget.manpowerCost) || 0,
      justification: budget.justification?.trim() || "",
    },
    estimatedDuration: estimatedDuration.trim(),
    expectedImpact: expectedImpact.trim(),
    status: "submitted",
  });

  // Update proposal count and ensure open_for_bidding
  const count = await Proposal.countDocuments({ challengeId: challenge._id });
  challenge.proposalCount = count;
  if (!challenge.isOpenForBidding) {
    challenge.isOpenForBidding = true;
  }
  await challenge.save();

  res.status(201).json({
    success: true,
    message: `Proposal "${newProposal.title}" successfully submitted to Government for review!`,
    proposal: newProposal,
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
    .populate("challengeId")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: proposals.length,
    proposals,
  });
});

/**
 * Fetch single proposal details
 */
export const getProposalDetails = TryCatch(async (req: any, res: Response) => {
  const proposal = await Proposal.findById(req.params.id).populate("challengeId");

  if (!proposal) {
    res.status(404).json({ message: "Proposal not found" });
    return;
  }

  res.status(200).json({
    success: true,
    proposal,
  });
});

