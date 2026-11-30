import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, sessionCookieOptions, signSession, verifySession } from "@/lib/auth/jwt";
import { ADMIN_PATH } from "@/shared/admin-path";

/**
 * proxy.ts (formerly middleware.ts) - runs on the Node.js runtime.
 *
 * 1. Forces HTTPS in production.
 * 2. Maps the admin URL (/admin/...) to the internal /icsadm routes, and hides
 *    /icsadm itself (404) so the admin is only reachable at /admin.
 * 3. Adds noindex / no-store headers to admin responses and slides the
 *    30-minute idle timeout forward on each admin request.
 *
 * This is only the first line of defence: every admin page, Server Action and
 * Route Handler verifies the session again on the server (lib/auth/session.ts).
 */

const INTERNAL_ADMIN = "/icsadm";

function isLocalHost(host: string) {
  return /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host);
}

function notFound(request: NextRequest) {
  // Rewriting to a route that does not exist renders the normal 404 page.
  return NextResponse.rewrite(new URL("/_not-found-internal", request.url));
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";

  // 1. HTTPS only (hosts such as Vercel already redirect; this covers other Node hosts)
  if (
    process.env.NODE_ENV === "production" &&
    request.headers.get("x-forwarded-proto") === "http" &&
    !isLocalHost(host)
  ) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = host;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  // 2. Internal admin routes are never directly reachable
  if (pathname === INTERNAL_ADMIN || pathname.startsWith(`${INTERNAL_ADMIN}/`)) {
    return notFound(request);
  }

  const base = ADMIN_PATH;
  if (!(pathname === `/${base}` || pathname.startsWith(`/${base}/`))) {
    return NextResponse.next();
  }

  // 3. Admin request
  const sub = pathname.slice(base.length + 1).replace(/\/+$/, "");
  const isLogin = sub === "/login";
  const secret = process.env.SESSION_SECRET ?? "";
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = secret.length >= 32 ? await verifySession(token, secret) : null;
  const isGet = request.method === "GET" || request.method === "HEAD";

  if (isGet && !session && !isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = `/${base}/login`;
    url.search = token ? "?expired=1" : "";
    return withAdminHeaders(NextResponse.redirect(url, 303));
  }
  if (isGet && isLogin && request.nextUrl.searchParams.has("expired")) {
    // The server rejected this session (e.g. password changed elsewhere): drop the cookie.
    const response = NextResponse.rewrite(new URL(`${INTERNAL_ADMIN}${sub}${search}`, request.url));
    response.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions(0), maxAge: 0 });
    return withAdminHeaders(response);
  }
  if (isGet && session && isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = `/${base}`;
    url.search = "";
    return withAdminHeaders(NextResponse.redirect(url, 303));
  }

  const target = new URL(`${INTERNAL_ADMIN}${sub}${search}`, request.url);
  const response = NextResponse.rewrite(target);

  // Sliding idle timeout: re-issue the cookie with a fresh 30-minute expiry.
  // Only on GET, so it never competes with cookies set or cleared by Server Actions.
  if (session && isGet) {
    const refreshed = await signSession(session, secret);
    response.cookies.set(SESSION_COOKIE, refreshed, sessionCookieOptions());
  }
  return withAdminHeaders(response);
}

function withAdminHeaders(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}

export const config = {
  matcher: [
    // Everything except static assets and image optimisation
    "/((?!_next/static|_next/image|images/|brand/|favicon.ico|icon.svg|apple-icon.png|robots.txt|sitemap.xml).*)",
  ],
};
