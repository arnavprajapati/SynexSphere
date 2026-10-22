import { Router } from "express";
import { isAuth } from "../../citizen/middleware/isAuth.js";
import {
  getAllChallenges,
  getChallengeDetails,
  handleChallengeAction,
  getProposalsForChallenge,
  reviewProposal,
} from "../controllers/governmentChallenge.js";

const router = Router();

router.get("/", isAuth, getAllChallenges);
router.get("/:id", isAuth, getChallengeDetails);

// Action pathways (support both POST and PATCH)
router.post("/:id/action", isAuth, handleChallengeAction);
router.patch("/:id/action", isAuth, handleChallengeAction);

// University Proposals for a challenge
router.get("/:challengeId/proposals", isAuth, getProposalsForChallenge);

// Proposal Review endpoints (support direct and nested paths)
router.post("/proposals/:proposalId/review", isAuth, reviewProposal);
router.post("/challenges/proposals/:proposalId/review", isAuth, reviewProposal);

export default router;
