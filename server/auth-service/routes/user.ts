import express from "express";
import {
    checkUsername,
    loginUser,
    myProfile,
    setRole,
    setUsername,
    updateName,
    verifyUser,
} from "../controllers/user.js";
import { isAuth } from "../middleware/isAuth.js";

const router = express.Router();

router.post("/login", loginUser);
router.post("/verify", verifyUser);
router.get("/me", isAuth, myProfile);
router.get("/username/check", isAuth, checkUsername);
router.post("/username/set", isAuth, setUsername);
router.post("/update/user", isAuth, updateName);
router.post("/role/set", isAuth, setRole);

export default router;