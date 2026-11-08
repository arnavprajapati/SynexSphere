import { Router } from "express";
import { isAuth } from "../../citizen/middleware/isAuth.js";
import { requireRole } from "../../middleware/requireRole.js";
import {
  addProgressUpdate,
  advanceDraftStage,
  advanceSupportNeedsStage,
  createTeam,
  getMyTeams,
  getTeam,
  postOfferMessage,
  saveDraft,
  submitTeamProposal,
  updateSupportNeeds,
  updateTeam,
} from "../controllers/team.js";

const router = Router();

router.use(isAuth);

// Role gates here; ownership / membership is checked per team in the controller.
const workspace = requireRole("university", "faculty", "student");

router.post("/", requireRole("university"), createTeam);
router.get("/mine", workspace, getMyTeams);
router.get("/:id", requireRole("university", "faculty", "student", "government"), getTeam);
router.patch("/:id", requireRole("university", "faculty"), updateTeam);
router.put("/:id/draft", workspace, saveDraft);
router.post("/:id/draft-stage", workspace, advanceDraftStage);
router.post("/:id/submit", requireRole("university"), submitTeamProposal);
router.post("/:id/updates", workspace, addProgressUpdate);
router.patch("/:id/support-needs", workspace, updateSupportNeeds);
router.post("/:id/support-needs-stage", workspace, advanceSupportNeedsStage);
router.post("/offers/:offerId/messages", requireRole("university", "faculty", "industry"), postOfferMessage);

export default router;
