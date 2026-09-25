import { Router } from "express";
import { isAuth } from "../../citizen/middleware/isAuth.js";
import {
  getAllChallenges,
  getChallengeDetails,
  handleChallengeAction,
} from "../controllers/governmentChallenge.js";

const router = Router();

router.get("/", isAuth, getAllChallenges);
router.get("/:id", isAuth, getChallengeDetails);
router.patch("/:id/action", isAuth, handleChallengeAction);

export default router;
