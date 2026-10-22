import { generateToken } from "../config/generateToken.js";
import { publishToQueue } from "../config/rabbitmq.js";
import TryCatch from "../config/TryCatch.js";
import { redisClient } from "../index.js";
import type { AuthenticatedRequest } from "../middleware/isAuth.js";
import { User, type UserRole } from "../model/User.js";
import { normalizeUsername, validateUsername } from "../config/username.js";

const ALLOWED_ROLES: UserRole[] = ["citizen", "university", "industry", "government"];

export const loginUser = TryCatch(async (req, res) => {
    const { email } = req.body;

    const rateLimitKey = `otp:ratelimit:${email}`;
    const rateLimit = await redisClient.get(rateLimitKey);
    if (rateLimit) {
        res.status(429).json({
            message: "Too may requests. Please wait before requesting new opt",
        });
        return;
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const otpKey = `otp:${email}`;
    await redisClient.set(otpKey, otp, {
        EX: 300,
    });

    await redisClient.set(rateLimitKey, "true", {
        EX: 60,
    });

    const message = {
        to: email,
        subject: "Your otp code",
        body: `Your OTP is ${otp}. It is valid for 5 minutes`,
    };

    await publishToQueue("send-otp", message);

    res.status(200).json({
        message: "OTP sent to your mail",
    });
});

export const verifyUser = TryCatch(async (req, res) => {
    const { email, otp: enteredOtp } = req.body;

    if (!email || !enteredOtp) {
        res.status(400).json({
            message: "Email and OTP Required",
        });
        return;
    }

    const otpKey = `otp:${email}`;

    const storedOtp = await redisClient.get(otpKey);

    if (!storedOtp || storedOtp !== enteredOtp) {
        res.status(400).json({
            message: "Invalid or expired OTP",
        });
        return;
    }

    await redisClient.del(otpKey);

    let user = await User.findOne({ email });
    const isNewUser = !user;

    if (!user) {
        const name = email.slice(0, 8);
        user = await User.create({ name, email });
    }

    const token = generateToken(user);

    res.json({
        message: "User Verified",
        isNewUser,
        user,
        token,
    });
});

export const myProfile = TryCatch(async (req: AuthenticatedRequest, res) => {
    const user = req.user;

    res.json(user);
});

export const updateName = TryCatch(async (req: AuthenticatedRequest, res) => {
    const user = await User.findById(req.user?._id);

    if (!user) {
        res.status(404).json({
            message: "Please login",
        });
        return;
    }

    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.institutionName !== undefined) user.institutionName = req.body.institutionName;
    if (req.body.department !== undefined) user.department = req.body.department;
    if (req.body.designation !== undefined) user.designation = req.body.designation;
    if (req.body.phone !== undefined) user.phone = req.body.phone;
    if (req.body.aisheCode !== undefined) user.aisheCode = req.body.aisheCode;

    await user.save();

    const token = generateToken(user);

    res.json({
        message: "User Updated",
        user,
        token,
    });
});

// Sets the user's role once. Role is chosen right after OTP verification
// for new users (Citizen / University / Industry). Same one-time-set
// pattern as setUsername below, using the field's absence as the guard.
export const setRole = TryCatch(async (req: AuthenticatedRequest, res) => {
    const { role, institutionName } = req.body;

    if (typeof role !== "string" || !ALLOWED_ROLES.includes(role as UserRole)) {
        res.status(400).json({
            message: `Role must be one of: ${ALLOWED_ROLES.join(", ")}`,
        });
        return;
    }

    const user = await User.findOneAndUpdate(
        { _id: req.user?._id, role: { $exists: false } },
        {
            $set: {
                role,
                ...(institutionName && typeof institutionName === "string" ? { institutionName: institutionName.trim() } : {})
            }
        },
        { new: true }
    );

    if (!user) {
        res.status(409).json({ message: "Role already set" });
        return;
    }

    res.json({
        message: "Role set",
        user,
        token: generateToken(user),
    });
});

export const checkUsername = TryCatch(async (req, res) => {
    const raw = req.query.username;

    if (typeof raw !== "string") {
        res.status(400).json({
            available: false,
            reason: "Username required",
        });
        return;
    }

    const { ok, reason } = validateUsername(raw);

    if (!ok) {
        res.json({ available: false, reason });
        return;
    }

    const existing = await User.findOne({ usernameLower: normalizeUsername(raw) });

    if (existing) {
        res.json({ available: false, reason: "Username already taken" });
        return;
    }

    res.json({ available: true });
});

export const setUsername = TryCatch(async (req: AuthenticatedRequest, res) => {
    const raw = req.body.username;

    if (typeof raw !== "string") {
        res.status(400).json({ message: "Username required" });
        return;
    }

    const { ok, reason } = validateUsername(raw);

    if (!ok) {
        res.status(400).json({ message: reason });
        return;
    }

    const username = raw.trim();
    const usernameLower = normalizeUsername(raw);

    try {
        // Conditional on the field being absent so a username can only ever be set once.
        const user = await User.findOneAndUpdate(
            { _id: req.user?._id, usernameLower: { $exists: false } },
            { $set: { username, usernameLower } },
            { new: true }
        );

        if (!user) {
            res.status(409).json({ message: "Username already set" });
            return;
        }

        res.json({
            message: "Username Updated",
            user,
            token: generateToken(user),
        });
    } catch (err: any) {
        // The unique index is what actually enforces uniqueness; the availability
        // check is only advisory. Translate the raw driver error into a clean message.
        if (err.code === 11000) {
            res.status(409).json({ message: "Username already taken" });
            return;
        }
        throw err;
    }
});

