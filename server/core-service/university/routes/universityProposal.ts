import { Router } from "express";
import { isAuth } from "../../citizen/middleware/isAuth.js";
import {
  getOpenChallenges,
  submitProposal,
  getMyProposals,
  getProposalDetails,
} from "../controllers/universityProposal.js";

const router = Router();

// Public/Authenticated list of challenges for universities
router.get("/challenges/open", isAuth, getOpenChallenges);

// Submit proposal for a challenge
router.post("/challenges/:challengeId/proposals", isAuth, submitProposal);

// Get all proposals submitted by this university
router.get("/proposals/mine", isAuth, getMyProposals);

// Get single proposal details
router.get("/proposals/:id", isAuth, getProposalDetails);

export default router;

