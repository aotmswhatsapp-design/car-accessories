import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isStaff, type PublicUser } from "./types";
import { SESSION_COOKIE } from "./session-cookie";
import { internalApi } from "./api-origin";

/**
 * Wrapped in `cache()` so the layout and the page share one lookup per request
 * instead of hitting the API twice.
 *
 * Must be called inside a `<Suspense>` boundary — with `cacheComponents` the
 * cookie read is request data and cannot be prerendered into the static shell.
 */
export const getCurrentUser = cache(async (): Promise<PublicUser | null> => {
  const cookieHeader = (await cookies()).toString();

  if (!cookieHeader.includes(`${SESSION_COOKIE}=`)) return null;

  try {
    const response = await fetch(internalApi("/auth/me"), {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });

    if (!response.ok) return null;

    const data = (await response.json()) as { user?: PublicUser };
    return data.user ?? null;
  } catch {
    // API down or unreachable: treat as signed out rather than crashing the route.
    return null;
  }
});

/** Guard for the admin segment. Customers are bounced to the storefront. */
export async function requireStaff(next = "/admin"): Promise<PublicUser> {
  const user = await getCurrentUser();

  if (!user) redirect(`/admin/login?next=${encodeURIComponent(next)}`);
  if (!isStaff(user)) redirect("/");

  return user;
}
