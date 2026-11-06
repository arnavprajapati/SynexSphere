import mongoose, { Document, Schema } from "mongoose";

export type UserRole = "citizen" | "university" | "industry" | "government" | "faculty" | "student";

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
    // Industry-specific fields
    companyType?: string;
    sector?: string;
    gstin?: string;
    dpiitNumber?: string;
    website?: string;
    supportCapabilities?: string[];
    description?: string;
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
            enum: ["citizen", "university", "industry", "government", "faculty", "student"],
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
        // Industry-specific fields
        companyType: {
            type: String,
            default: "",
        },
        sector: {
            type: String,
            default: "",
        },
        gstin: {
            type: String,
            default: "",
        },
        dpiitNumber: {
            type: String,
            default: "",
        },
        website: {
            type: String,
            default: "",
        },
        supportCapabilities: {
            type: [String],
            default: [],
        },
        description: {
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
