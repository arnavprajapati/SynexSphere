import "dotenv/config";
import https from "https";

// ─── Simple Local Fallback (no hardcoded dictionaries) ──────────────────────
// Used ONLY when Pinecone is unreachable. Basic trigram cosine similarity.

export function calculateTrigramCosineSimilarity(textA: string, textB: string): number {
  const getTrigrams = (str: string): Map<string, number> => {
    const clean = `  ${str.toLowerCase().replace(/[^\w\s]/g, " ").trim()}  `;
    const counts = new Map<string, number>();
    for (let i = 0; i < clean.length - 2; i++) {
      const tri = clean.slice(i, i + 3);
      counts.set(tri, (counts.get(tri) || 0) + 1);
    }
    return counts;
  };

  const mapA = getTrigrams(textA);
  const mapB = getTrigrams(textB);

  let dotProduct = 0;
  let magA = 0;
  let magB = 0;

  mapA.forEach((val, key) => {
    magA += val * val;
    if (mapB.has(key)) {
      dotProduct += val * (mapB.get(key) || 0);
    }
  });

  mapB.forEach((val) => {
    magB += val * val;
  });

  if (magA === 0 || magB === 0) return 0;
  return dotProduct / (Math.sqrt(magA) * Math.sqrt(magB));
}

/**
 * Local fallback similarity:
 * Stage 1: District must match (enforced by controller query).
 * Stage 2: Block & Village proximity bonus (+0.15 for same Block, +0.10 for same Village).
 */
export function calculateLocalSimilarity(
  newText: string,
  existingText: string,
  newBlock = "",
  existingBlock = "",
  newVillage = "",
  existingVillage = ""
): number {
  const trigramScore = calculateTrigramCosineSimilarity(newText, existingText);

  const wordsA = new Set(
    newText.toLowerCase().replace(/[^\w\s]/g, " ").split(/\s+/).filter((w) => w.length > 3)
  );
  const wordsB = new Set(
    existingText.toLowerCase().replace(/[^\w\s]/g, " ").split(/\s+/).filter((w) => w.length > 3)
  );

  let common = 0;
  wordsA.forEach((w) => { if (wordsB.has(w)) common++; });
  const minSize = Math.min(wordsA.size, wordsB.size);
  const keywordScore = minSize > 0 ? common / minSize : 0;

  let localityBonus = 0;
  if (newBlock && existingBlock && newBlock.trim().toLowerCase() === existingBlock.trim().toLowerCase()) {
    localityBonus += 0.15; // Same Block/Tehsil bonus
  }
  if (newVillage && existingVillage && newVillage.trim().toLowerCase() === existingVillage.trim().toLowerCase()) {
    localityBonus += 0.10; // Same Village/Ward bonus
  }

  return Math.min(1, trigramScore * 0.45 + keywordScore * 0.45 + localityBonus);
}

// ─── Pinecone Host Helper ────────────────────────────────────────────────────

function getCleanPineconeHost(): string {
  let host = process.env.PINECONE_HOST?.trim() || "";
  host = host.replace(/^https?:\/\//i, "");
  host = host.replace(/\/+$/, "");
  return host;
}

// ─── Pinecone Document Upsert (llama-text-embed-v2 auto-embeds!) ────────────

/**
 * Upserts a challenge document into Pinecone.
 * Pinecone's integrated llama-text-embed-v2 automatically generates
 * multilingual embeddings (English, Hindi, Hinglish, 26 languages).
 */
export async function upsertDocumentToPinecone(
  challengeId: string,
  data: {
    title: string;
    description: string;
    district: string;
    category: string;
    block?: string;
    village?: string;
    referenceId: string;
  }
): Promise<boolean> {
  const pineconeKey = process.env.PINECONE_API_KEY?.trim();
  const pineconeHost = getCleanPineconeHost();

  if (!pineconeKey || !pineconeHost) return false;

  const chunkText = `${data.title}. ${data.description}. Location: ${data.village || ""} ${data.block || ""} ${data.district}`;

  const postData = JSON.stringify({
    documents: [
      {
        _id: challengeId,
        title: data.title || "",
        chunk_text: chunkText,
        district: data.district || "",
        block: data.block || "",
        village: data.village || "",
        category: data.category || "",
        referenceId: data.referenceId || "",
      },
    ],
  });

  return new Promise((resolve) => {
    const req = https.request(
      {
        hostname: pineconeHost,
        path: "/namespaces/default/documents/upsert",
        method: "POST",
        headers: {
          "Api-Key": pineconeKey,
          "Content-Type": "application/json",
          "X-Pinecone-API-Version": "2026-07",
          "Content-Length": Buffer.byteLength(postData),
        },
        timeout: 8000,
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => (raw += chunk));
        res.on("end", () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            console.log(`[PINECONE] Indexed challenge document: ${data.referenceId} (${challengeId})`);
            return resolve(true);
          }
          console.error(`[PINECONE] Upsert failed with status ${res.statusCode}:`, raw);
          resolve(false);
        });
      }
    );

    req.on("error", (err) => {
      console.error("[PINECONE] Upsert network error:", err.message);
      resolve(false);
    });
    req.on("timeout", () => { req.destroy(); resolve(false); });

    req.write(postData);
    req.end();
  });
}

// ─── Pinecone Multilingual Semantic Search ──────────────────────────────────

/**
 * Searches Pinecone using llama-text-embed-v2 integrated embeddings.
 * Matches across English, Hindi, and Hinglish.
 */
export async function searchPineconeDocuments(
  queryText: string
): Promise<{ matchId: string; score: number }[]> {
  const pineconeKey = process.env.PINECONE_API_KEY?.trim();
  const pineconeHost = getCleanPineconeHost();

  if (!pineconeKey || !pineconeHost || !queryText) return [];

  const postData = JSON.stringify({
    score_by: [
      {
        type: "embed",
        fields: ["chunk_text"],
        query: queryText.slice(0, 1000),
      },
    ],
    top_k: 5,
  });

  return new Promise((resolve) => {
    const req = https.request(
      {
        hostname: pineconeHost,
        path: "/namespaces/default/documents/search",
        method: "POST",
        headers: {
          "Api-Key": pineconeKey,
          "Content-Type": "application/json",
          "X-Pinecone-API-Version": "2026-07",
          "Content-Length": Buffer.byteLength(postData),
        },
        timeout: 8000,
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => (raw += chunk));
        res.on("end", () => {
          try {
            const data = JSON.parse(raw);
            if (data.matches && data.matches.length > 0) {
              const results = data.matches
                .filter((m: any) => m._score >= 0.28)
                .map((m: any) => ({ matchId: m._id, score: m._score }));
              console.log(`[PINECONE] Candidate matches found: ${results.length} candidates (top score: ${results[0]?.score})`);
              return resolve(results);
            }
            resolve([]);
          } catch {
            resolve([]);
          }
        });
      }
    );

    req.on("error", (err) => {
      console.warn("[PINECONE] Search network error:", err.message);
      resolve([]);
    });
    req.on("timeout", () => { req.destroy(); resolve([]); });

    req.write(postData);
    req.end();
  });
}

// ─── Gemini AI Confirmation (with Location Context) ─────────────────────────

export interface ReportLocationContext {
  title: string;
  description: string;
  district?: string;
  block?: string;
  village?: string;
}

/**
 * Uses Gemini to confirm if two civic grievances describe the same community problem,
 * taking location (District, Block, Village) into consideration.
 */
export async function confirmMatchWithGemini(
  newReport: ReportLocationContext,
  existingReport: ReportLocationContext
): Promise<{ isMatch: boolean; confidence: number } | null> {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (!geminiKey) return null;

  const prompt = `You are an AI civic grievance deduplication engine for the Indian Government .
Citizens report public infrastructure and civic issues in English, Hindi, or Hinglish.
Determine whether these two reports from the SAME district describe the EXACT SAME or closely related local community problem (e.g. same contaminated water source, same broken road stretch, same transformer failure, same streetlight outage).
Note: Citizens may occasionally select different domain categories in the dropdown by mistake (e.g., selecting Healthcare vs Water for waterborne illness, or Clean Energy vs Roads for streetlights). Focus primarily on the core physical problem and impact described in the text.

NEW CITIZEN REPORT:
District: ${newReport.district || "N/A"} | Block: ${newReport.block || "N/A"} | Village/Ward: ${newReport.village || "N/A"}
Title: ${newReport.title}
Description: ${newReport.description}

EXISTING ACTIVE REPORT:
District: ${existingReport.district || "N/A"} | Block: ${existingReport.block || "N/A"} | Village/Ward: ${existingReport.village || "N/A"}
Title: ${existingReport.title}
Description: ${existingReport.description}

Return ONLY valid JSON:
{"isMatch": true/false, "confidence": 0.0 to 1.0, "reason": "concise explanation"}`;

  const postData = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: "application/json" },
  });

  return new Promise((resolve) => {
    const req = https.request(
      {
        hostname: "generativelanguage.googleapis.com",
        path: `/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(postData),
        },
        timeout: 8000,
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => (raw += chunk));
        res.on("end", () => {
          try {
            const data = JSON.parse(raw);
            const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            const result = JSON.parse(text);
            console.log(`[GEMINI] Match confirmation: isMatch=${result.isMatch}, confidence=${result.confidence}`);
            return resolve({
              isMatch: !!result.isMatch,
              confidence: Number(result.confidence) || 0,
            });
          } catch {
            resolve(null);
          }
        });
      }
    );

    req.on("error", () => resolve(null));
    req.on("timeout", () => { req.destroy(); resolve(null); });

    req.write(postData);
    req.end();
  });
}
