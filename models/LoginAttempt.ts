import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/**
 * Failed admin login tracking. One document per key ("ip:<hash>" or "account").
 * Documents expire automatically via the TTL index on expiresAt.
 */
const LoginAttemptSchema = new Schema(
  {
    key: { type: String, required: true },
    failures: { type: Number, required: true, default: 0 },
    lockedUntil: { type: Date, default: null },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true, strict: "throw" },
);

LoginAttemptSchema.index({ key: 1 }, { unique: true });
LoginAttemptSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type LoginAttemptDoc = InferSchemaType<typeof LoginAttemptSchema>;

export const LoginAttempt: Model<LoginAttemptDoc> =
  (mongoose.models.LoginAttempt as Model<LoginAttemptDoc>) || mongoose.model("LoginAttempt", LoginAttemptSchema);
