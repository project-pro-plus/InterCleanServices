import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { siteUrl } from "@/shared/site-url";

/** Best-effort client IP (first X-Forwarded-For entry set by the host's proxy). */
export async function clientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64);
  return (h.get("x-real-ip") ?? "unknown").slice(0, 64);
}

/** IPs are only stored as one-way hashes. */
export function hashIdentifier(value: string): string {
  return createHash("sha256").update(`ics:${value}`).digest("hex").slice(0, 32);
}

/**
 * Same-origin check for form posts (Next.js Server Actions also check this;
 * this is an explicit second layer). Accepts the request's own host and the
 * configured SITE_URL.
 */
export async function isSameOrigin(): Promise<boolean> {
  const h = await headers();
  const origin = h.get("origin");
  if (!origin) return false;
  let originHost: string;
  try {
    originHost = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const allowed = new Set<string>();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (host) allowed.add(host.split(",")[0].trim().toLowerCase());
  try {
    allowed.add(new URL(siteUrl()).host.toLowerCase());
  } catch {
    /* ignore */
  }
  return allowed.has(originHost);
}
