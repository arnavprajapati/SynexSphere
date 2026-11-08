import mongoose, { Schema, Document } from "mongoose";
import { SUPPORT_TYPES, type SupportType } from "../../university/models/Team.js";

export type SupportOfferStatus = "offered" | "accepted" | "declined" | "withdrawn";

export interface ISupportOfferMessage {
  senderName: string;
  senderRole: "industry" | "university" | "faculty";
  senderEmail: string;
  text: string;
  createdAt: Date;
}

export interface ISupportOffer extends Document {
  proposalId: mongoose.Types.ObjectId;
  challengeId: mongoose.Types.ObjectId;
  universityId: mongoose.Types.ObjectId;
  industryId: mongoose.Types.ObjectId;
  companyName: string;
  supportTypes: SupportType[];
  fundingAmount: number;
  description: string;
  contact: { name: string; email: string; phone: string };
  status: SupportOfferStatus;
  universityResponse: string;
  respondedAt?: Date | null;
  messages: ISupportOfferMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const SupportOfferSchema: Schema = new Schema(
  {
    proposalId: { type: Schema.Types.ObjectId, ref: "Proposal", required: true, index: true },
    challengeId: { type: Schema.Types.ObjectId, ref: "Challenge", required: true },
    universityId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    industryId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    companyName: { type: String, required: true, trim: true },
    supportTypes: { type: [String], enum: SUPPORT_TYPES, required: true },
    fundingAmount: { type: Number, default: 0, min: 0 },
    description: { type: String, required: true },
    contact: {
      name: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
    },
    status: {
      type: String,
      enum: ["offered", "accepted", "declined", "withdrawn"],
      default: "offered",
      index: true,
    },
    universityResponse: { type: String, default: "" },
    respondedAt: { type: Date, default: null },
    messages: [
      {
        senderName: { type: String, required: true, trim: true },
        senderRole: { type: String, enum: ["industry", "university", "faculty"], required: true },
        senderEmail: { type: String, default: "" },
        text: { type: String, required: true, trim: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// A company can have only one pending offer on a project at a time.
SupportOfferSchema.index(
  { proposalId: 1, industryId: 1 },
  { unique: true, partialFilterExpression: { status: "offered" } }
);

export const SupportOffer = mongoose.model<ISupportOffer>("SupportOffer", SupportOfferSchema);
