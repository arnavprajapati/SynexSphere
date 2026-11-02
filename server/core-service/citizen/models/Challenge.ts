import mongoose, { Schema, Document } from "mongoose";

export interface ILinkedCitizenReport {
  citizenId: mongoose.Types.ObjectId;
  citizenName?: string;
  citizenEmail?: string;
  title: string;
  description: string;
  village?: string;
  block?: string;
  images: string[];
  submittedAt: Date;
}

export interface IChallenge extends Document {
  referenceId: string;
  title: string;
  category: string;
  description: string;
  urgency: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | "low" | "medium" | "high" | "critical";
  district: string;
  block?: string;
  village?: string;
  pinCode?: string;
  images: string[];
  submittedBy: mongoose.Types.ObjectId;
  status: "pending" | "validated" | "open_for_bidding" | "assigned" | "in-progress" | "resolved";
  assignedTo?: string;
  resolutionType?: "GOVERNMENT" | "UNIVERSITY" | "OPEN_FOR_PROPOSALS" | null;
  assignedDepartment?: string;
  governmentNotes?: string;
  isOpenForBidding: boolean;
  biddingDeadline?: Date;
  proposalCount: number;
  isClusterMaster: boolean;
  duplicateCount: number;
  linkedReports: ILinkedCitizenReport[];
  similarityScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

const ChallengeSchema: Schema = new Schema(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 150,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Water & Sanitation",
        "Healthcare & Medicine",
        "Agriculture & Rural Economy",
        "Clean Energy & Power",
        "Quality Education",
        "Environment & Waste",
        "Infrastructure & Roads",
        "Digital Literacy & Public Services",
        "Agriculture",
        "Water",
        "Healthcare",
        "Education",
        "Environment",
        "Accessibility",
        "Rural Development",
        "Urban Infrastructure",
        "Energy",
        "Public Services",
        "Other",
      ],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    urgency: {
      type: String,
      enum: ["low", "medium", "high", "critical", "LOW", "MEDIUM", "HIGH", "CRITICAL"],
      default: "medium",
    },
    district: {
      type: String,
      required: [true, "District is required"],
    },
    block: {
      type: String,
      default: "",
    },
    village: {
      type: String,
      default: "",
    },
    pinCode: {
      type: String,
      default: "",
    },
    images: {
      type: [String],
      default: [],
      validate: [
        (val: string[]) => val.length <= 3,
        "{PATH} exceeds the limit of 3 images",
      ],
    },
    submittedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: [
        "pending",
        "validated",
        "open_for_bidding",
        "assigned",
        "in-progress",
        "resolved",
      ],
      default: "pending",
      index: true,
    },
    assignedTo: {
      type: String,
      default: null,
    },
    resolutionType: {
      type: String,
      enum: ["GOVERNMENT", "UNIVERSITY", "OPEN_FOR_PROPOSALS", null],
      default: null,
    },
    assignedDepartment: {
      type: String,
      default: null,
    },
    governmentNotes: {
      type: String,
      default: "",
    },
    isOpenForBidding: {
      type: Boolean,
      default: false,
      index: true,
    },
    biddingDeadline: {
      type: Date,
      default: null,
    },
    proposalCount: {
      type: Number,
      default: 0,
    },
    // Vector Deduplication Cluster Fields
    isClusterMaster: {
      type: Boolean,
      default: true,
      index: true,
    },
    duplicateCount: {
      type: Number,
      default: 0,
    },
    similarityScore: {
      type: Number,
      default: 0,
    },
    linkedReports: [
      {
        citizenId: {
          type: Schema.Types.ObjectId,
          ref: "User",
        },
        citizenName: { type: String, default: "" },
        citizenEmail: { type: String, default: "" },
        title: { type: String, required: true },
        description: { type: String, required: true },
        village: { type: String, default: "" },
        block: { type: String, default: "" },
        images: [{ type: String }],
        submittedAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Challenge = mongoose.model<IChallenge>("Challenge", ChallengeSchema);

