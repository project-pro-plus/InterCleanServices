import "server-only";
import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";

export const BCRYPT_ROUNDS = 12;

/** Constant-time string comparison (hashing first makes lengths equal). */
export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a, "utf8").digest();
  const hb = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(ha, hb);
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export function verifyHash(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// A throw-away bcrypt hash used to keep response timing similar when there is
// no stored hash to compare against (created once per server instance).
let dummyHash: Promise<string> | null = null;
export async function dummyVerify(password: string): Promise<void> {
  dummyHash ??= bcrypt.hash("ics-timing-equaliser", BCRYPT_ROUNDS);
  await bcrypt.compare(password, await dummyHash).catch(() => false);
}

/** Random temporary password like "Kx7m-Qp2v-Rt9w" (no look-alike characters). */
export function generateTempPassword(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const group = () => Array.from({ length: 4 }, () => alphabet[randomInt(alphabet.length)]).join("");
  return `${group()}-${group()}-${group()}`;
}
