import type { Response } from "express";
import type { AuthenticatedRequest } from "../../citizen/middleware/isAuth.js";
import { Challenge } from "../../citizen/models/Challenge.js";
import { Proposal } from "../../university/models/Proposal.js";
import TryCatch from "../../config/TryCatch.js";
import { Team } from "../../university/models/Team.js";
import { SupportOffer } from "../../industry/models/SupportOffer.js";
import { isObjectId, text } from "../../config/validate.js";

/**
 * Fetch all challenges reported by citizens across Jharkhand
 */
export const getAllChallenges = TryCatch(async (req: any, res: Response) => {
  const { status, district, category, urgency } = req.query;

  const query: Record<string, any> = {};

  if (status && status !== "ALL") {
    if (status === "open_for_bidding") {
      query.$or = [{ status: "open_for_bidding" }, { isOpenForBidding: true }];
    } else {
      query.status = status;
    }
  }
  if (district && district !== "ALL") {
    query.district = district;
  }
  if (category && category !== "ALL") {
    query.category = category;
  }
  if (urgency && urgency !== "ALL") {
    query.urgency = urgency;
  }

  const challenges = await Challenge.find(query).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: challenges.length,
    challenges,
  });
});

/**
 * Fetch single challenge details along with its submitted proposals
 */
export const getChallengeDetails = TryCatch(async (req: any, res: Response) => {
  const challenge = await Challenge.findById(req.params.id);

  if (!challenge) {
    res.status(404).json({ message: "Challenge not found" });
    return;
  }

  const proposals = await Proposal.find({ challengeId: challenge._id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    challenge,
    proposals,
  });
});

/**
 * Take Action: 
 * Option 1: Direct Govt Action (GOVERNMENT) -> Assigns to Govt Dept & marks in-progress
 * Option 2: Open for University R&D Proposals (OPEN_FOR_PROPOSALS) -> Opens call for all universities to bid
 */
export const handleChallengeAction = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  if (!user) {
    res.status(401).json({ message: "Authentication required to take allocation action" });
    return;
  }

  const { id } = req.params;
  const {
    actionType, // "GOVERNMENT" | "OPEN_FOR_PROPOSALS" | "UNIVERSITY"
    assignedDepartment,
    governmentNotes,
    status,
  } = req.body;

  const challenge = await Challenge.findById(id);
  if (!challenge) {
    res.status(404).json({ message: "Challenge not found" });
    return;
  }

  if (actionType === "GOVERNMENT") {
    const dept = assignedDepartment?.trim() || "District Administration";
    challenge.resolutionType = "GOVERNMENT";
    challenge.assignedDepartment = dept;
    challenge.assignedTo = dept;
    challenge.status = status || "in-progress";
    challenge.isOpenForBidding = false;
    challenge.governmentNotes = governmentNotes?.trim() || "Direct departmental resolution initiated.";
  } else if (actionType === "OPEN_FOR_PROPOSALS" || actionType === "UNIVERSITY") {
    // Open for all registered universities to submit solution proposals
    challenge.resolutionType = "OPEN_FOR_PROPOSALS";
    challenge.isOpenForBidding = true;
    challenge.status = "open_for_bidding";
    challenge.assignedDepartment = undefined;
    challenge.governmentNotes = governmentNotes?.trim() || "Open for academic R&D proposals from all registered universities.";
  } else {
    res.status(400).json({ message: "Invalid actionType. Must be 'GOVERNMENT' or 'OPEN_FOR_PROPOSALS'" });
    return;
  }

  await challenge.save();

  res.status(200).json({
    success: true,
    message: actionType === "GOVERNMENT"
      ? `Challenge taken under direct departmental resolution by ${challenge.assignedTo}`
      : `Challenge successfully opened for R&D proposals to all partner universities!`,
    challenge,
  });
});

/**
 * Fetch all university proposals submitted for a specific challenge
 */
export const getProposalsForChallenge = TryCatch(async (req: any, res: Response) => {
  const id = req.params.challengeId ?? req.params.id;
  const proposals = await Proposal.find({ challengeId: id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: proposals.length,
    proposals,
  });
});

/**
 * Government reviews and decides on a University proposal (Accept or Reject)
 */
export const reviewProposal = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  if (!user) {
    res.status(401).json({ message: "Authentication required to review proposals" });
    return;
  }

  const { proposalId } = req.params;
  const { decision, feedback } = req.body; // decision: "accepted" | "rejected"

  if (decision !== "accepted" && decision !== "rejected") {
    res.status(400).json({ message: "Decision must be 'accepted' or 'rejected'" });
    return;
  }

  if (!isObjectId(proposalId)) {
    res.status(400).json({ message: "Invalid proposal id" });
    return;
  }

  const proposal = await Proposal.findById(proposalId);
  if (!proposal) {
    res.status(404).json({ message: "Proposal not found" });
    return;
  }

  if (proposal.status === "accepted" || proposal.status === "rejected") {
    res.status(409).json({ message: "This proposal has already been reviewed" });
    return;
  }

  const challenge = await Challenge.findById(proposal.challengeId);
  if (!challenge) {
    res.status(404).json({ message: "Associated challenge not found" });
    return;
  }

  if (decision === "accepted" && (!challenge.isOpenForBidding || challenge.status !== "open_for_bidding")) {
    res.status(409).json({ message: "This challenge is no longer open for proposals" });
    return;
  }

  proposal.status = decision;
  proposal.governmentFeedback = text(feedback, 2000) || (decision === "accepted" ? "Proposal approved for R&D grant." : "Proposal not selected at this time.");
  proposal.reviewedBy = user._id as any;
  proposal.reviewedAt = new Date();
  await proposal.save();

  if (decision === "accepted") {
    // Assign the challenge to this winning university
    challenge.resolutionType = "UNIVERSITY";
    challenge.assignedTo = proposal.universityName;
    challenge.status = "assigned";
    challenge.isOpenForBidding = false;
    challenge.governmentNotes = `Awarded to ${proposal.universityName} (${proposal.title}) with approved budget ₹${proposal.budget.totalBudget.toLocaleString('en-IN')}.`;
    await challenge.save();

    // Reject other pending proposals for this challenge
    await Proposal.updateMany(
      { challengeId: challenge._id, _id: { $ne: proposal._id }, status: "submitted" },
      {
        $set: {
          status: "rejected",
          governmentFeedback: "Another university proposal was selected for this challenge.",
          reviewedAt: new Date(),
        },
      }
    );

    // Keep team workspaces in step with the decision.
    await Team.updateOne({ proposalId: proposal._id }, { $set: { status: "active" } });
    await Team.updateMany(
      { challengeId: challenge._id, proposalId: { $ne: proposal._id }, status: { $in: ["forming", "proposal_submitted"] } },
      { $set: { status: "not_selected" } }
    );
  } else {
    await Team.updateOne({ proposalId: proposal._id }, { $set: { status: "not_selected" } });
  }

  res.status(200).json({
    success: true,
    message: decision === "accepted"
      ? `Proposal approved! Challenge assigned to ${proposal.universityName} for R&D execution.`
      : `Proposal rejected with feedback.`,
    proposal,
    challenge,
  });
});


/**
 * Read-only view of what happens after selection: team roster, prototype and
 * testing progress, and industry support offers for a proposal.
 */
export const getProposalCollaboration = TryCatch(async (req: any, res: Response) => {
  const { proposalId } = req.params;

  if (!isObjectId(proposalId)) {
    res.status(400).json({ message: "Invalid proposal id" });
    return;
  }

  const [team, offers] = await Promise.all([
    Team.findOne({ proposalId }).select("name members status stage progressUpdates supportNeeds universityName"),
    SupportOffer.find({ proposalId, status: { $ne: "withdrawn" } })
      .select("companyName supportTypes fundingAmount description status universityResponse createdAt respondedAt")
      .sort({ createdAt: -1 }),
  ]);

  res.status(200).json({ success: true, team, offers });
});
