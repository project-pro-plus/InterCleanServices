import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/**
 * Single-document collection holding the admin's mutable credentials.
 * The username always comes from ADMIN_USERNAME. Until the admin changes the
 * password, `passwordHash` is null and ADMIN_PASSWORD is used instead.
 */
const AdminAccountSchema = new Schema(
  {
    key: { type: String, required: true, default: "admin" },
    /** bcrypt hash; when set it replaces ADMIN_PASSWORD. */
    passwordHash: { type: String, default: null },
    passwordChangedAt: { type: Date, default: null },
    /** Incremented on every password change; sessions carrying an older value are rejected. */
    sessionVersion: { type: Number, required: true, default: 1 },
    /** Forgot-password temporary password (bcrypt hash only). */
    tempPasswordHash: { type: String, default: null },
    tempPasswordExpiresAt: { type: Date, default: null },
  },
  { timestamps: true, strict: "throw" },
);

AdminAccountSchema.index({ key: 1 }, { unique: true });

export type AdminAccountDoc = InferSchemaType<typeof AdminAccountSchema>;

export const AdminAccount: Model<AdminAccountDoc> =
  (mongoose.models.AdminAccount as Model<AdminAccountDoc>) || mongoose.model("AdminAccount", AdminAccountSchema);
