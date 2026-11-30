import { SignJWT, jwtVerify } from "jose";

/**
 * Session token helpers. This module never reads environment variables itself;
 * callers pass the secret in, so it can be shared by proxy.ts and server code.
 */

export const SESSION_IDLE_SECONDS = 30 * 60; // 30-minute idle timeout
export const SESSION_MAX_SECONDS = 12 * 60 * 60; // absolute lifetime
export const SESSION_COOKIE =
  process.env.NODE_ENV === "production" ? "__Host-ics_admin" : "ics_admin_dev";

export interface SessionPayload {
  /** Session version - must match AdminAccount.sessionVersion. */
  v: number;
  /** Must change password (signed in with a temporary password). */
  mc: boolean;
  /** Session start (seconds). */
  st: number;
}

const key = (secret: string) => new TextEncoder().encode(secret);

export async function signSession(payload: SessionPayload, secret: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const exp = Math.min(now + SESSION_IDLE_SECONDS, payload.st + SESSION_MAX_SECONDS);
  return new SignJWT({ v: payload.v, mc: payload.mc, st: payload.st })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject("admin")
    .setIssuedAt(now)
    .setExpirationTime(exp)
    .setAudience("ics-admin")
    .setIssuer("ics.lk")
    .sign(key(secret));
}

export async function verifySession(token: string | undefined, secret: string): Promise<SessionPayload | null> {
  if (!token || token.length > 2048) return null;
  try {
    const { payload } = await jwtVerify(token, key(secret), {
      algorithms: ["HS256"],
      audience: "ics-admin",
      issuer: "ics.lk",
      subject: "admin",
    });
    const { v, mc, st } = payload as Record<string, unknown>;
    if (typeof v !== "number" || typeof mc !== "boolean" || typeof st !== "number") return null;
    if (Math.floor(Date.now() / 1000) - st > SESSION_MAX_SECONDS) return null;
    return { v, mc, st };
  } catch {
    return null;
  }
}

export function sessionCookieOptions(maxAge = SESSION_IDLE_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge,
    priority: "high" as const,
  };
}
