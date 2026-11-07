import { Router } from "express";
import { isAuth } from "../../citizen/middleware/isAuth.js";
import { requireRole } from "../../middleware/requireRole.js";
import {
  getOpenChallenges,
  submitProposal,
  getMyProposals,
  getProposalDetails,
  getSupportOffers,
  respondToSupportOffer,
} from "../controllers/universityProposal.js";

const router = Router();

router.use(isAuth);

router.get("/challenges/open", requireRole("university"), getOpenChallenges);

router.post("/challenges/:challengeId/proposals", requireRole("university"), submitProposal);

router.get("/proposals/mine", requireRole("university"), getMyProposals);

// Ownership is checked in the controller: owning university or government.
router.get("/proposals/:id", requireRole("university", "government"), getProposalDetails);

router.get("/support-offers", requireRole("university"), getSupportOffers);
router.post("/support-offers/:id/respond", requireRole("university"), respondToSupportOffer);

export default router;
