import mongoose, { Schema, Document } from "mongoose";

export interface IProposalMilestone {
  phase: string;
  duration: string;
  description: string;
}

export interface IProposalBudget {
  totalBudget: number;
  hardwareCost?: number;
  softwareCost?: number;
  fieldTestingCost?: number;
  manpowerCost?: number;
  justification?: string;
}

export interface ILeadResearcher {
  name: string;
  designation?: string;
  email?: string;
  phone?: string;
  department?: string;
}

export interface IProposal extends Document {
  challengeId: mongoose.Types.ObjectId;
  universityId: mongoose.Types.ObjectId;
  universityName: string;
  teamId?: mongoose.Types.ObjectId | null;
  title: string;
  executiveSummary: string;
  leadResearcher: ILeadResearcher;
  methodology: string;
  mvpPlan: {
    techStack: string[];
    prototypeDescription: string;
    milestones: IProposalMilestone[];
  };
  budget: IProposalBudget;
  estimatedDuration: string;
  expectedImpact: string;
  status: "submitted" | "under_review" | "accepted" | "rejected";
  governmentFeedback?: string;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProposalSchema: Schema = new Schema(
  {
    challengeId: {
      type: Schema.Types.ObjectId,
      ref: "Challenge",
      required: true,
      index: true,
    },
    universityId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    universityName: {
      type: String,
      required: true,
      trim: true,
    },
    teamId: {
      type: Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },
    title: {
      type: String,
      required: [true, "Solution Title is required"],
      trim: true,
    },
    executiveSummary: {
      type: String,
      required: [true, "Executive Summary is required"],
    },
    leadResearcher: {
      name: { type: String, required: true },
      designation: { type: String, default: "Principal Investigator / Professor" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      department: { type: String, default: "R&D / Engineering" },
    },
    methodology: {
      type: String,
      required: [true, "Methodology is required"],
    },
    mvpPlan: {
      techStack: {
        type: [String],
        default: [],
      },
      prototypeDescription: {
        type: String,
        default: "",
      },
      milestones: [
        {
          phase: { type: String, required: true },
          duration: { type: String, required: true },
          description: { type: String, required: true },
        },
      ],
    },
    budget: {
      totalBudget: {
        type: Number,
        required: [true, "Total budget estimation is required"],
      },
      hardwareCost: { type: Number, default: 0 },
      softwareCost: { type: Number, default: 0 },
      fieldTestingCost: { type: Number, default: 0 },
      manpowerCost: { type: Number, default: 0 },
      justification: { type: String, default: "" },
    },
    estimatedDuration: {
      type: String,
      required: [true, "Estimated duration is required"],
    },
    expectedImpact: {
      type: String,
      required: [true, "Expected impact is required"],
    },
    status: {
      type: String,
      enum: ["submitted", "under_review", "accepted", "rejected"],
      default: "submitted",
      index: true,
    },
    governmentFeedback: {
      type: String,
      default: "",
    },
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate proposals by the same university on the same challenge
ProposalSchema.index({ challengeId: 1, universityId: 1 }, { unique: true });

export const Proposal = mongoose.model<IProposal>("Proposal", ProposalSchema);

