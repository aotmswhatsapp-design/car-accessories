import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session-cookie";

/**
 * Optimistic gate in front of `/admin`.
 *
 * Why this exists even though the segment has its own guard: `/admin` is a
 * partially prerendered route, so the page segment gets serialised into the
 * flight payload (`self.__next_f`) regardless of whether the layout's guard
 * redirects. An anonymous visitor therefore received the dashboard's markup,
 * just not painted. Redirecting here means the segment is never rendered.
 *
 * The check is intentionally shallow — cookie presence, not validity. Verifying
 * means calling the API, and Proxy runs on every matched request including
 * prefetches, so a round trip here would be paid constantly. The authoritative
 * check stays in `requireStaff()`, which validates the token and the role.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // The sign-in page must stay reachable, otherwise this loop never ends.
  if (pathname === "/admin/login") return NextResponse.next();

  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next();

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("next", `${pathname}${search}`);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
