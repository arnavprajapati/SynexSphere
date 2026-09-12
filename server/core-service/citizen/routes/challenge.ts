import { Router } from "express";
import { isAuth } from "../middleware/isAuth.js";
import { uploadChallengeImages } from "../../middleware/upload.js";
import {
  createChallenge,
  getMyChallenges,
  getOneChallenge,
} from "../controllers/challenge.js";

const router = Router();

router.post("/", isAuth, uploadChallengeImages.array("images", 3), createChallenge);
router.get("/mine", isAuth, getMyChallenges);
router.get("/:id", isAuth, getOneChallenge);

export default router;

