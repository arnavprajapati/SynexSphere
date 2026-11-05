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

  // ─── HIERARCHICAL DEDUPLICATION PIPELINE (LOCATION-FIRST) ─────────────────
  // STAGE 1: Strict Geographic Gate (Same District)
  // STAGE 2: Locality & Proximity Check (Same Block/Village bonus)
  // STAGE 3: Multilingual Semantic AI Check (Pinecone + Gemini)
  // STAGE 4: Clustering Decision & Master Card Update

  const newProblemText = `${title || ""} ${description || ""}`;
  let matchedMasterChallenge: any = null;
  let highestSimilarity = 0;

  // ── STAGE 1: Check if any active Master Challenges exist in this District ──
  const activeDistrictCount = await Challenge.countDocuments({
    district: { $regex: new RegExp(`^${district?.trim()}$`, "i") },
    isClusterMaster: true,
    status: { $ne: "resolved" },
  });

  // If there are existing active challenges in the same district, run AI matching
  if (activeDistrictCount > 0) {
    // ── STAGE 2 & 3: Pinecone Multilingual Semantic Search ──
    try {
      const pineconeMatches = await searchPineconeDocuments(newProblemText);

      for (const pm of pineconeMatches) {
        if (matchedMasterChallenge) break;

        const candidate = await Challenge.findById(pm.matchId);
        if (!candidate || !candidate.isClusterMaster || candidate.status === "resolved") continue;

        // 1. Validate district boundary
        if (candidate.district?.trim().toLowerCase() !== district?.trim().toLowerCase()) continue;

        // 2. Validate block / tehsil boundary
        if (block && candidate.block && candidate.block.trim().toLowerCase() !== block.trim().toLowerCase()) {
          continue;
        }

        // 3. Validate village / ward / PIN boundary
        if (village && candidate.village && candidate.village.trim().toLowerCase() !== village.trim().toLowerCase()) {
          continue;
        }

        // Location verified; evaluate semantic similarity
        if (pm.score >= 0.40) {
          matchedMasterChallenge = candidate;
          highestSimilarity = pm.score;
          console.log(
            `[DEDUP] Pinecone high-confidence match: ${candidate.referenceId} (score: ${highestSimilarity})`
          );
        }
        // Borderline score; request secondary AI verification with location context
        else if (pm.score >= 0.28) {
          console.log(`[DEDUP] Evaluating borderline match with Gemini AI: ${pm.score}, consulting Gemini AI with location...`);
          const geminiResult = await confirmMatchWithGemini(
            { title: title || "", description: description || "", district, block, village },
            {
              title: candidate.title || "",
              description: candidate.description || "",
              district: candidate.district,
              block: candidate.block,
              village: candidate.village,
            }
          );

          if (geminiResult && geminiResult.isMatch && geminiResult.confidence >= 0.65) {
            matchedMasterChallenge = candidate;
            highestSimilarity = pm.score;
            console.log(
              `[DEDUP] Gemini confirmed match: ${candidate.referenceId} (AI confidence: ${geminiResult.confidence})`
            );
          } else {
            console.log(`[DEDUP] Match rejected by Gemini for ${candidate.referenceId}`);
          }
        }
      }
    } catch (err) {
      console.warn("[DEDUP] Pinecone search error, falling back to local:", err);
    }

    // ── Local Trigram & Locality Fallback (if Pinecone returned no candidates) ──
    if (!matchedMasterChallenge) {
      const candidates = await Challenge.find({
        district: { $regex: new RegExp(`^${district?.trim()}$`, "i") },
        isClusterMaster: true,
        status: { $ne: "resolved" },
      })
        .sort({ createdAt: -1 })
        .limit(20);

      for (const existing of candidates) {
        // Enforce block and village/ward/PIN matching in fallback
        if (block && existing.block && existing.block.trim().toLowerCase() !== block.trim().toLowerCase()) continue;
        if (village && existing.village && existing.village.trim().toLowerCase() !== village.trim().toLowerCase()) continue;

        const existingText = `${existing.title || ""} ${existing.description || ""}`;
        const score = calculateLocalSimilarity(
          newProblemText,
          existingText,
          block || "",
          existing.block || "",
          village || "",
          existing.village || ""
        );

        if (score >= 0.48 && score > highestSimilarity) {
          highestSimilarity = score;
          matchedMasterChallenge = existing;
        }
      }
    }
  }

  // ── STAGE 4: Cluster into Master Challenge ──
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
      message: `A similar issue is already recorded in ${district} (${matchedMasterChallenge.referenceId}). Your report and evidence have been linked to strengthen community priority!`,
      challenge: matchedMasterChallenge,
      similarityScore: highestSimilarity,
    });
    return;
  }

  // ── Create new Master Challenge ──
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
    isClusterMaster: true,
    duplicateCount: 0,
    linkedReports: [],
  });

  // Async non-blocking upsert to Pinecone
  upsertDocumentToPinecone(challenge._id.toString(), {
    title,
    description,
    district,
    category,
    block,
    village,
    referenceId,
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
