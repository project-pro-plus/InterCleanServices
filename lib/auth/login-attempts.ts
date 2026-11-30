import "server-only";
import { connectDB, op } from "@/lib/db";
import { LoginAttempt } from "@/models/LoginAttempt";

export const LOCK_MINUTES = 15;
/** Per IP address: 5 failed attempts -> 15-minute lock (as required). */
export const MAX_FAILURES_PER_IP = 5;
/** Whole account: safety net against distributed guessing from many IPs. */
export const MAX_FAILURES_ACCOUNT = 25;

const LOCK_MS = LOCK_MINUTES * 60_000;

export const ipKey = (ipHash: string) => `ip:${ipHash}`;
export const ACCOUNT_KEY = "account";

/** Returns the lock end time if any of the keys is currently locked. */
export async function lockedUntil(keys: string[]): Promise<Date | null> {
  await connectDB();
  const now = new Date();
  const locked = await LoginAttempt.find({ key: op({ $in: keys }), lockedUntil: op({ $gt: now }) })
    .select("lockedUntil")
    .lean<{ lockedUntil: Date }[]>();
  if (!locked.length) return null;
  return new Date(Math.max(...locked.map((l) => new Date(l.lockedUntil).getTime())));
}

/** Records one failure; locks the key when the threshold is reached. */
export async function recordFailure(key: string, maxFailures: number): Promise<void> {
  await connectDB();
  const now = Date.now();
  const doc = await LoginAttempt.findOneAndUpdate(
    { key },
    { $inc: { failures: 1 }, $set: { expiresAt: new Date(now + LOCK_MS) } },
    { upsert: true, returnDocument: "after" },
  ).lean<{ failures: number }>();
  if (doc && doc.failures >= maxFailures) {
    const until = new Date(now + LOCK_MS);
    await LoginAttempt.updateOne({ key }, { $set: { lockedUntil: until, failures: 0, expiresAt: new Date(until.getTime() + 60_000) } });
  }
}

export async function clearFailures(keys: string[]): Promise<void> {
  await connectDB();
  await LoginAttempt.deleteMany({ key: op({ $in: keys }) });
}
