import mongoose, { Document, Schema } from "mongoose";

export type UserRole = "citizen" | "university" | "industry" | "government";

export interface IUser extends Document {
    name: string;
    email: string;
    username?: string;
    usernameLower?: string;
    role?: UserRole;
    institutionName?: string;
    department?: string;
    designation?: string;
    phone?: string;
    aisheCode?: string;
}

const schema: Schema<IUser> = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        username: {
            type: String,
        },
        usernameLower: {
            type: String,
        },
        role: {
            type: String,
            enum: ["citizen", "university", "industry", "government"],
        },
        institutionName: {
            type: String,
            default: "",
        },
        department: {
            type: String,
            default: "",
        },
        designation: {
            type: String,
            default: "",
        },
        phone: {
            type: String,
            default: "",
        },
        aisheCode: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

schema.index({ usernameLower: 1 }, { unique: true, sparse: true });

export const User = mongoose.model<IUser>("User", schema);