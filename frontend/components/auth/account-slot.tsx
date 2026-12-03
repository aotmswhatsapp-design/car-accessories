import { getCurrentUser } from "@/lib/auth-server";
import { AccountNavDesktop, AccountNavMobile } from "./account-nav";

/**
 * Server half of the navbar's account slot.
 *
 * `getCurrentUser` forwards the session cookie to the API and is wrapped in
 * React's `cache()`, so the desktop and mobile slots share one lookup per
 * request. The resolved user is serialisable display data; the cookie itself
 * never reaches the browser.
 */
export async function AccountNavDesktopSlot() {
  const user = await getCurrentUser();

  return <AccountNavDesktop user={user} />;
}

export async function AccountNavMobileSlot() {
  const user = await getCurrentUser();

  return <AccountNavMobile user={user} />;
}
