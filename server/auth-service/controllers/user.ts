import { generateToken } from "../config/generateToken.js";
import { publishToQueue } from "../config/rabbitmq.js";
import TryCatch from "../config/TryCatch.js";
import { redisClient } from "../index.js";
import type { AuthenticatedRequest } from "../middleware/isAuth.js";
import { User, type UserRole } from "../model/User.js";
import { normalizeUsername, validateUsername } from "../config/username.js";
import { isAuthorisedGovernmentEmail } from "../config/governmentAccess.js";

const ALLOWED_ROLES: UserRole[] = ["citizen", "university", "industry", "government", "faculty", "student"];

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

// ─── Approved Jharkhand Universities (must match client/src/data/jharkhandData.ts) ───
const APPROVED_UNIVERSITIES = [
    "BIT Mesra (Birla Institute of Technology)",
    "NIT Jamshedpur (National Institute of Technology)",
    "IIT (ISM) Dhanbad",
    "Ranchi University (RU)",
    "AIIMS Deoghar",
    "XLRI Xavier School of Management",
    "Birsa Agricultural University (BAU Kanke)",
    "Central University of Jharkhand (CUJ)",
    "Jharkhand Rai University (JRU)",
    "Vinoba Bhave University (VBU Hazaribagh)",
    "Kolhan University Chaibasa",
];

const ALLOWED_COMPANY_TYPES = [
    "Private Limited (Pvt. Ltd.)",
    "Public Limited (Ltd.)",
    "LLP",
    "Startup (DPIIT Recognised)",
    "Partnership Firm",
    "NGO / Trust / Section 8",
    "Government PSU",
];

const ALLOWED_SECTORS = [
    "Information Technology",
    "Manufacturing & Hardware",
    "Healthcare & Pharma",
    "Agriculture & FoodTech",
    "Clean Energy & Renewables",
    "Education & EdTech",
    "Water & Environment",
    "Infrastructure & Construction",
    "Financial Services",
    "Telecommunications",
    "Research & Development",
    "Other",
];

const ALLOWED_SUPPORT_CAPABILITIES = [
    "funding",
    "technology",
    "mentorship",
    "prototyping",
    "co_development",
    "deployment",
];

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

const str = (val: unknown, maxLen = 200): string =>
    typeof val === "string" ? val.trim().slice(0, maxLen) : "";

// Sets the user's role once with professional registration data.
// University → institutional form; Industry → company form; others → basic.
export const setRole = TryCatch(async (req: AuthenticatedRequest, res) => {
    const { role } = req.body;

    if (typeof role !== "string" || !ALLOWED_ROLES.includes(role as UserRole)) {
        res.status(400).json({
            message: `Role must be one of: ${ALLOWED_ROLES.join(", ")}`,
        });
        return;
    }

    if (role === "government" && !isAuthorisedGovernmentEmail(req.user?.email)) {
        res.status(403).json({
            message: "This email is not authorised for a government account. Contact the platform administrator.",
        });
        return;
    }

    // ─── Build role-specific update payload ────────────────────────
    const updateFields: Record<string, unknown> = { role };

    if (role === "university") {
        const institutionName = str(req.body.institutionName, 200);
        const aisheCode = str(req.body.aisheCode, 20);
        const name = str(req.body.name, 120);
        const designation = str(req.body.designation, 120);
        const department = str(req.body.department, 200);
        const phone = str(req.body.phone, 30);

        if (!institutionName || !APPROVED_UNIVERSITIES.includes(institutionName)) {
            res.status(400).json({ message: "Please select a valid Jharkhand university from the approved list" });
            return;
        }
        if (!aisheCode || aisheCode.length < 3) {
            res.status(400).json({ message: "A valid AISHE Code is required for university registration" });
            return;
        }
        if (!name) {
            res.status(400).json({ message: "Registrant's full name is required" });
            return;
        }
        if (!designation) {
            res.status(400).json({ message: "Your designation is required" });
            return;
        }
        if (!department) {
            res.status(400).json({ message: "Department / Faculty is required" });
            return;
        }
        if (!phone || phone.replace(/\D/g, "").length < 10) {
            res.status(400).json({ message: "A valid contact number is required" });
            return;
        }

        Object.assign(updateFields, { institutionName, aisheCode, name, designation, department, phone });
    } else if (role === "industry") {
        const institutionName = str(req.body.institutionName, 200); // company name
        const companyType = str(req.body.companyType, 100);
        const sector = str(req.body.sector, 100);
        const name = str(req.body.name, 120);
        const designation = str(req.body.designation, 120);
        const phone = str(req.body.phone, 30);
        const gstin = str(req.body.gstin, 20).toUpperCase();
        const dpiitNumber = str(req.body.dpiitNumber, 40);
        const website = str(req.body.website, 200);
        const description = str(req.body.description, 500);
        const rawCapabilities: unknown[] = Array.isArray(req.body.supportCapabilities) ? req.body.supportCapabilities : [];
        const supportCapabilities = rawCapabilities
            .map((c) => str(c, 30))
            .filter((c) => ALLOWED_SUPPORT_CAPABILITIES.includes(c));

        if (!institutionName) {
            res.status(400).json({ message: "Company / Organisation name is required" });
            return;
        }
        if (!companyType || !ALLOWED_COMPANY_TYPES.includes(companyType)) {
            res.status(400).json({ message: "Please select a valid company type" });
            return;
        }
        if (!sector || !ALLOWED_SECTORS.includes(sector)) {
            res.status(400).json({ message: "Please select a valid industry sector" });
            return;
        }
        if (!name) {
            res.status(400).json({ message: "Contact person's name is required" });
            return;
        }
        if (!designation) {
            res.status(400).json({ message: "Your designation is required" });
            return;
        }
        if (!phone || phone.replace(/\D/g, "").length < 10) {
            res.status(400).json({ message: "A valid contact number is required" });
            return;
        }
        if (supportCapabilities.length === 0) {
            res.status(400).json({ message: "Select at least one support capability" });
            return;
        }
        if (!description || description.length < 20) {
            res.status(400).json({ message: "Please provide a brief description (at least 20 characters)" });
            return;
        }
        if (gstin && !GSTIN_REGEX.test(gstin)) {
            res.status(400).json({ message: "GSTIN format is invalid" });
            return;
        }

        Object.assign(updateFields, {
            institutionName, companyType, sector, name, designation, phone,
            supportCapabilities, description,
            ...(gstin ? { gstin } : {}),
            ...(dpiitNumber ? { dpiitNumber } : {}),
            ...(website ? { website } : {}),
        });
    } else {
        // citizen, faculty, student — basic fields
        const name = str(req.body.name, 120);
        if (name) updateFields.name = name;
        const institutionName = str(req.body.institutionName, 200);
        if (institutionName) updateFields.institutionName = institutionName;
    }

    const user = await User.findOneAndUpdate(
        { _id: req.user?._id, role: { $exists: false } },
        { $set: updateFields },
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

