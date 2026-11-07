import { Router } from "express";
import { isAuth } from "../../citizen/middleware/isAuth.js";
import { requireRole } from "../../middleware/requireRole.js";
import {
  getAllChallenges,
  getChallengeDetails,
  handleChallengeAction,
  getProposalsForChallenge,
  reviewProposal,
  getProposalCollaboration,
} from "../controllers/governmentChallenge.js";

const router = Router();

// Every government route requires a verified government account.
router.use(isAuth, requireRole("government"));

router.get("/", getAllChallenges);

// Proposal Review endpoints (support direct and nested paths)
router.post("/proposals/:proposalId/review", reviewProposal);
router.post("/challenges/proposals/:proposalId/review", reviewProposal);

router.get("/proposals/:proposalId/collaboration", getProposalCollaboration);

router.get("/:id", getChallengeDetails);

// Action pathways (support both POST and PATCH)
router.post("/:id/action", handleChallengeAction);
router.patch("/:id/action", handleChallengeAction);

// University Proposals for a challenge
router.get("/:challengeId/proposals", getProposalsForChallenge);

export default router;
