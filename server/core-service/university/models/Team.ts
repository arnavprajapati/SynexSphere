import mongoose, { Schema, Document } from "mongoose";

export const TEAM_MEMBER_ROLES = ["faculty_mentor", "faculty", "student"] as const;
export const TEAM_STAGES = ["research", "design", "prototype", "testing", "pilot_ready"] as const;
export const SUPPORT_TYPES = [
  "funding",
  "technology",
  "mentorship",
  "prototyping",
  "co_development",
  "deployment",
] as const;

export type TeamMemberRole = (typeof TEAM_MEMBER_ROLES)[number];
export type TeamStage = (typeof TEAM_STAGES)[number];
export type SupportType = (typeof SUPPORT_TYPES)[number];
export type TeamStatus = "forming" | "proposal_submitted" | "active" | "not_selected" | "completed";

export interface ITeamMember {
  name: string;
  email: string;
  role: TeamMemberRole;
  discipline: string;
}

export interface IProgressUpdate {
  stage: TeamStage;
  title: string;
  note: string;
  percent: number;
  link: string;
  authorName: string;
  authorRole: string;
  createdAt: Date;
}

export type DraftStage = "student_draft" | "mentor_review" | "mentor_approved";
export type SupportNeedsStage = "student_draft" | "faculty_review" | "university_review" | "published";

export interface ITeam extends Document {
  challengeId: mongoose.Types.ObjectId;
  universityId: mongoose.Types.ObjectId;
  universityName: string;
  name: string;
  members: ITeamMember[];
  status: TeamStatus;
  proposalDraft: Record<string, unknown>;
  draftStage: DraftStage;
  proposalId?: mongoose.Types.ObjectId | null;
  stage: TeamStage;
  progressUpdates: IProgressUpdate[];
  supportNeeds: { types: SupportType[]; note: string };
  supportNeedsStage: SupportNeedsStage;
  createdAt: Date;
  updatedAt: Date;
}

const TeamSchema: Schema = new Schema(
  {
    challengeId: { type: Schema.Types.ObjectId, ref: "Challenge", required: true, index: true },
    universityId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    universityName: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    members: [
      {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, lowercase: true, trim: true },
        role: { type: String, enum: TEAM_MEMBER_ROLES, required: true },
        discipline: { type: String, default: "" },
      },
    ],
    status: {
      type: String,
      enum: ["forming", "proposal_submitted", "active", "not_selected", "completed"],
      default: "forming",
      index: true,
    },
    proposalDraft: { type: Schema.Types.Mixed, default: {} },
    draftStage: {
      type: String,
      enum: ["student_draft", "mentor_review", "mentor_approved"],
      default: "student_draft",
    },
    proposalId: { type: Schema.Types.ObjectId, ref: "Proposal", default: null, index: true },
    stage: { type: String, enum: TEAM_STAGES, default: "research" },
    progressUpdates: [
      {
        stage: { type: String, enum: TEAM_STAGES, required: true },
        title: { type: String, required: true },
        note: { type: String, default: "" },
        percent: { type: Number, default: 0, min: 0, max: 100 },
        link: { type: String, default: "" },
        authorName: { type: String, default: "" },
        authorRole: { type: String, default: "" },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    supportNeeds: {
      types: { type: [String], enum: SUPPORT_TYPES, default: [] },
      note: { type: String, default: "" },
    },
    supportNeedsStage: {
      type: String,
      enum: ["student_draft", "faculty_review", "university_review", "published"],
      default: "student_draft",
    },
  },
  { timestamps: true, minimize: false }
);

// One team per university per challenge, matching the one-proposal rule.
TeamSchema.index({ challengeId: 1, universityId: 1 }, { unique: true });
TeamSchema.index({ "members.email": 1 });

export const Team = mongoose.model<ITeam>("Team", TeamSchema);
