import { Router } from "express";
import { isAuth } from "../../citizen/middleware/isAuth.js";
import { requireRole } from "../../middleware/requireRole.js";
import { createOffer, getMyOffers, getProjects, withdrawOffer } from "../controllers/industry.js";

const router = Router();

router.use(isAuth, requireRole("industry"));

router.get("/projects", getProjects);
router.post("/projects/:proposalId/offers", createOffer);
router.get("/offers/mine", getMyOffers);
router.patch("/offers/:id/withdraw", withdrawOffer);

export default router;
