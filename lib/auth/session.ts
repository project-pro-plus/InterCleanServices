import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authEnv } from "@/lib/env";
import { connectDB } from "@/lib/db";
import { AdminAccount } from "@/models/AdminAccount";
import { SESSION_COOKIE, sessionCookieOptions, signSession, verifySession, type SessionPayload } from "./jwt";
import { adminBase } from "./admin-path";

/** Current admin account document (created on first use). */
export async function getAdminAccount() {
  await connectDB();
  const existing = await AdminAccount.findOne({ key: "admin" });
  if (existing) return existing;
  const created = await AdminAccount.findOneAndUpdate(
    { key: "admin" },
    { $setOnInsert: { key: "admin", sessionVersion: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return created!;
}

/** Issues a fresh session cookie. Only callable from Server Actions / Route Handlers. */
export async function startSession(version: number, mustChange: boolean): Promise<void> {
  const { SESSION_SECRET } = authEnv();
  const token = await signSession({ v: version, mc: mustChange, st: Math.floor(Date.now() / 1000) }, SESSION_SECRET);
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions());
}

export async function endSession(): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, "", { ...sessionCookieOptions(0), maxAge: 0 });
}

/** Verifies the cookie signature, expiry AND that the session version is current. */
export async function getSession(): Promise<SessionPayload | null> {
  const { SESSION_SECRET } = authEnv();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const payload = await verifySession(token, SESSION_SECRET);
  if (!payload) return null;
  try {
    const account = await getAdminAccount();
    return account.sessionVersion === payload.v ? payload : null;
  } catch (err) {
    console.error("[auth] session check failed:", err instanceof Error ? err.message : "unknown error");
    return null;
  }
}

/**
 * Guard used at the top of EVERY admin page, Server Action and Route Handler.
 * Redirects to the login page when there is no valid session, and to the
 * change-password page when a temporary password was used.
 */
export async function requireAdmin(options: { allowMustChange?: boolean } = {}): Promise<SessionPayload> {
  const base = adminBase();
  const session = await getSession();
  if (!session) redirect(`${base}/login?expired=1`);
  if (session.mc && !options.allowMustChange) redirect(`${base}/change-password`);
  return session;
}
