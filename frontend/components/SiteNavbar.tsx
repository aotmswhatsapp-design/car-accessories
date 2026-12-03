import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { AccountFallbackDesktop, AccountFallbackMobile } from "@/components/auth/account-fallback";
import { AccountNavDesktopSlot, AccountNavMobileSlot } from "@/components/auth/account-slot";

/**
 * The navbar with a server-rendered account slot, plus the floating WhatsApp
 * handoff for the public site.
 *
 * Resolving the session here, rather than after hydration in the browser, is
 * what stops a signed-in visitor from being shown the "Sign in" pill on every
 * refresh. Each slot sits in its own Suspense boundary, so the pages stay
 * prerendered: the shell is served immediately and the account streams in.
 *
 * `currentPath` is passed by the page so the bar can highlight the right link
 * without reading the URL at render time (that blocks prerendering). The admin
 * screens do not use this component, which is what keeps the WhatsApp bubble
 * off the control panel.
 */
export default function SiteNavbar({ currentPath }: { currentPath?: string }) {
  return (
    <>
      <Navbar
        currentPath={currentPath}
        accountDesktop={
          <Suspense fallback={<AccountFallbackDesktop />}>
            <AccountNavDesktopSlot />
          </Suspense>
        }
        accountMobile={
          <Suspense fallback={<AccountFallbackMobile />}>
            <AccountNavMobileSlot />
          </Suspense>
        }
      />
      <WhatsAppButton />
    </>
  );
}
