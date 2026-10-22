import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/isAuth.js";
import { Challenge } from "../models/Challenge.js";
import TryCatch from "../../config/TryCatch.js";
import { uploadToCloudinary } from "../../config/cloudinary.js";

export const createChallenge = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  if (!user || user.role !== "citizen") {
    res.status(403).json({ message: "Only citizens can submit challenges" });
    return;
  }

  const { title, category, description, urgency, district, block, village, pinCode } = req.body;

  let imageUrls: string[] = [];

  // If files were uploaded, upload up to 3 images to Cloudinary
  if (req.files && Array.isArray(req.files) && req.files.length > 0) {
    const files = (req.files as Express.Multer.File[]).slice(0, 3);
    const uploadPromises = files.map((file) => uploadToCloudinary(file.buffer));
    try {
      imageUrls = await Promise.all(uploadPromises);
    } catch (uploadError: any) {
      console.error("Cloudinary upload failed:", uploadError);
      res.status(500).json({
        message: `Failed to upload images to Cloudinary: ${uploadError?.message || "Please check configuration"}`,
      });
      return;
    }
  }

  const count = await Challenge.countDocuments();
  const referenceId = `JH-CH-${String(count + 1).padStart(3, "0")}`;

  const challenge = await Challenge.create({
    referenceId,
    title,
    category,
    description,
    urgency,
    district,
    block,
    village,
    pinCode,
    images: imageUrls,
    submittedBy: user._id,
  });

  res.status(201).json({ message: "Challenge submitted successfully", challenge });
});

export const getMyChallenges = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  const challenges = await Challenge.find({ submittedBy: user?._id }).sort({ createdAt: -1 });

  res.status(200).json({ challenges });
});

export const getOneChallenge = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  const challenge = await Challenge.findOne({
    _id: req.params.id,
    submittedBy: user?._id,
  });

  if (!challenge) {
    res.status(404).json({ message: "Challenge not found" });
    return;
  }

  res.status(200).json({ challenge });
});

