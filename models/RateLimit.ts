import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/**
 * Fixed-window rate limit counters (contact form, forgot password, ...).
 * The key already contains the window number, so each window is its own
 * document; old windows are removed by the TTL index.
 */
const RateLimitSchema = new Schema(
  {
    key: { type: String, required: true },
    count: { type: Number, required: true, default: 0 },
    expiresAt: { type: Date, required: true },
  },
  { strict: "throw" },
);

RateLimitSchema.index({ key: 1 }, { unique: true });
RateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type RateLimitDoc = InferSchemaType<typeof RateLimitSchema>;

export const RateLimit: Model<RateLimitDoc> =
  (mongoose.models.RateLimit as Model<RateLimitDoc>) || mongoose.model("RateLimit", RateLimitSchema);
