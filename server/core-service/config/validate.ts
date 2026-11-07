import mongoose from "mongoose";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const isObjectId = (value: unknown): value is string =>
  typeof value === "string" && mongoose.isValidObjectId(value);

export const text = (value: unknown, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const email = (value: unknown): string => {
  const cleaned = text(value, 254).toLowerCase();
  return EMAIL_PATTERN.test(cleaned) ? cleaned : "";
};

export const amount = (value: unknown, max = 1_000_000_000_000): number => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return 0;
  return Math.min(Math.round(parsed), max);
};

export const httpUrl = (value: unknown): string => {
  const cleaned = text(value, 500);
  return /^https?:\/\//i.test(cleaned) ? cleaned : "";
};

export const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Challenge fields that are safe to show to universities, teams and industry.
// Citizen identity (submittedBy, linkedReports names/emails) is left out.
export const PUBLIC_CHALLENGE_FIELDS =
  "referenceId title category description urgency district block village pinCode images status assignedTo resolutionType governmentNotes isOpenForBidding proposalCount duplicateCount createdAt updatedAt";
