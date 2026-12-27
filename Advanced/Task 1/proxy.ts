import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/session-cookie";

/**
 * Edge gate for the internal tool (Next 16 "proxy" convention, formerly
 * middleware): without a session cookie at all, bounce straight to the
 * sign-in page (no shell flash). Cookie validity is verified against the
 * database inside each /hq page's Suspense boundary.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasCookie = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/hq") && pathname !== "/hq/login" && !hasCookie) {
    const url = request.nextUrl.clone();
    url.pathname = "/hq/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (pathname === "/hq/login" && hasCookie) {
    // Already carrying a session — let the page verify it server-side.
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/hq/:path*"],
};
