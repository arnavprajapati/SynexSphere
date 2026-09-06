import mongoose, { Document, Schema } from "mongoose";

export type UserRole = "citizen" | "university" | "industry";

export interface IUser extends Document {
    name: string;
    email: string;
    username?: string;
    usernameLower?: string;
    role?: UserRole;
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
            enum: ["citizen", "university", "industry"],
        },
    },
    {
        timestamps: true,
    }
);

schema.index({ usernameLower: 1 }, { unique: true, sparse: true });

export const User = mongoose.model<IUser>("User", schema);