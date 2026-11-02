import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/isAuth.js";
import { Challenge } from "../models/Challenge.js";
import TryCatch from "../../config/TryCatch.js";
import { uploadToCloudinary } from "../../config/cloudinary.js";
import {
  calculateLocalSimilarity,
  upsertDocumentToPinecone,
  searchPineconeDocuments,
  confirmMatchWithGemini,
} from "../../config/vectorSimilarity.js";

export const createChallenge = TryCatch(async (req: any, res: Response) => {
  const user = (req as AuthenticatedRequest).user;

  if (!user || user.role !== "citizen") {
    res.status(403).json({ message: "Only citizens can submit challenges" });
    return;
  }

  const { title, category, description, urgency, district, block, village, pinCode } = req.body;

  let imageUrls: string[] = [];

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


  const newProblemText = `${title || ""} ${description || ""}`;
  let matchedMasterChallenge: any = null;
  let highestSimilarity = 0;

  try {
    const pineconeMatches = await searchPineconeDocuments(newProblemText);

    for (const pm of pineconeMatches) {
      if (matchedMasterChallenge) break;

      const candidate = await Challenge.findById(pm.matchId);
      if (!candidate || !candidate.isClusterMaster || candidate.status === "resolved") continue;

      if (candidate.district?.toLowerCase() !== district?.toLowerCase()) continue;

      if (pm.score >= 0.50) {
        matchedMasterChallenge = candidate;
        highestSimilarity = pm.score;
        console.log(`[DEDUP] ✅ Pinecone high-confidence match: ${candidate.referenceId} (${highestSimilarity})`);
      }
      else if (pm.score >= 0.30) {
        console.log(`[DEDUP] 🤔 Borderline Pinecone score ${pm.score}, asking Gemini AI...`);
        const geminiResult = await confirmMatchWithGemini(
          title || "",
          description || "",
          candidate.title || "",
          candidate.description || ""
        );

        if (geminiResult && geminiResult.isMatch && geminiResult.confidence >= 0.65) {
          matchedMasterChallenge = candidate;
          highestSimilarity = pm.score;
          console.log(`[DEDUP] ✅ Gemini confirmed match: ${candidate.referenceId} (AI confidence: ${geminiResult.confidence})`);
        } else {
          console.log(`[DEDUP] ❌ Gemini rejected match for ${candidate.referenceId}`);
        }
      }
    }
  } catch (err) {
    console.warn("[DEDUP] Pinecone search error, falling back to local:", err);
  }

  if (!matchedMasterChallenge) {
    const candidates = await Challenge.find({
      district, category,
      isClusterMaster: true,
      status: { $ne: "resolved" },
    }).sort({ createdAt: -1 }).limit(20);

    for (const existing of candidates) {
      const existingText = `${existing.title || ""} ${existing.description || ""}`;
      const score = calculateLocalSimilarity(newProblemText, existingText, block || "", existing.block || "");

      if (score >= 0.55 && score > highestSimilarity) {
        highestSimilarity = score;
        matchedMasterChallenge = existing;
      }
    }
  }

  if (matchedMasterChallenge) {
    matchedMasterChallenge.duplicateCount = (matchedMasterChallenge.duplicateCount || 0) + 1;
    matchedMasterChallenge.similarityScore = highestSimilarity;

    matchedMasterChallenge.linkedReports.push({
      citizenId: user._id,
      citizenName: user.name || "Verified Citizen",
      citizenEmail: user.email || "",
      title: title?.trim(),
      description: description?.trim(),
      village: village?.trim() || "",
      block: block?.trim() || "",
      images: imageUrls,
      submittedAt: new Date(),
    });

    if (imageUrls.length > 0 && matchedMasterChallenge.images.length < 8) {
      matchedMasterChallenge.images.push(...imageUrls);
    }

    await matchedMasterChallenge.save();

    res.status(200).json({
      success: true,
      isClustered: true,
      message: `Similar issue already active in ${district} (${matchedMasterChallenge.referenceId}). Your report & evidence have been linked to amplify community priority!`,
      challenge: matchedMasterChallenge,
      similarityScore: highestSimilarity,
    });
    return;
  }

  const count = await Challenge.countDocuments();
  const referenceId = `JH-CH-${String(count + 1).padStart(3, "0")}`;

  const challenge = await Challenge.create({
    referenceId, title, category, description, urgency,
    district, block, village, pinCode,
    images: imageUrls,
    submittedBy: user._id,
    isClusterMaster: true,
    duplicateCount: 0,
    linkedReports: [],
  });

  upsertDocumentToPinecone(challenge._id.toString(), {
    title, description, district, category, block, referenceId,
  }).catch((err) => console.error("[PINECONE] Sync failed:", err));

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
