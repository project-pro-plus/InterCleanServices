import "server-only";
import { connectDB } from "./db";
import { RateLimit } from "@/models/RateLimit";

export interface RateLimitRule {
  /** Short bucket name, e.g. "contact-ip". */
  bucket: string;
  /** Maximum hits allowed per window. */
  limit: number;
  /** Window length in milliseconds. */
  windowMs: number;
}

/**
 * Fixed-window counter stored in MongoDB (works across serverless instances).
 * Returns true when the request is allowed. The increment is a single atomic
 * upsert, so parallel requests cannot slip past the limit.
 */
export async function hit(rule: RateLimitRule, id: string): Promise<{ allowed: boolean; count: number }> {
  await connectDB();
  const now = Date.now();
  const windowNo = Math.floor(now / rule.windowMs);
  const key = `${rule.bucket}:${id}:${windowNo}`;
  const doc = await RateLimit.findOneAndUpdate(
    { key },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((windowNo + 1) * rule.windowMs + 60_000) } },
    { upsert: true, returnDocument: "after", projection: { count: 1 } },
  ).lean<{ count: number }>();
  const count = doc?.count ?? 1;
  return { allowed: count <= rule.limit, count };
}

/** Checks several rules; all must pass. */
export async function hitAll(rules: { rule: RateLimitRule; id: string }[]): Promise<boolean> {
  const results = await Promise.all(rules.map(({ rule, id }) => hit(rule, id)));
  return results.every((r) => r.allowed);
}

export const RULES = {
  contactPerIp: { bucket: "contact-ip", limit: 5, windowMs: 15 * 60_000 },
  contactPerIpDaily: { bucket: "contact-ip-day", limit: 20, windowMs: 24 * 60 * 60_000 },
  contactGlobalDaily: { bucket: "contact-all-day", limit: 200, windowMs: 24 * 60 * 60_000 },
  forgotPassword: { bucket: "forgot-password", limit: 3, windowMs: 60 * 60_000 },
} satisfies Record<string, RateLimitRule>;
