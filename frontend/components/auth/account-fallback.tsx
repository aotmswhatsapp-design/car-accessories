"use client";

import { AccountNavDesktop, AccountNavMobile, readCachedAccount } from "./account-nav";

/**
 * What the navbar shows while the server is still resolving the session.
 *
 * Rendering a "Sign in" pill here would be a lie for a signed-in visitor, so
 * the first visit gets a neutral placeholder instead. On a client-side route
 * change the account is already known from the previous page, and the fallback
 * paints that same chip — so moving between pages shows no account flicker at
 * all, and the streamed value simply replaces it.
 */
export function AccountFallbackDesktop() {
  const cached = readCachedAccount();

  if (cached !== undefined) return <AccountNavDesktop user={cached} />;

  return (
    <span
      aria-hidden
      className="hidden h-[38px] w-[104px] animate-pulse rounded-full border border-white/10 bg-white/[0.04] md:inline-block"
    />
  );
}

export function AccountFallbackMobile() {
  const cached = readCachedAccount();

  if (cached !== undefined) return <AccountNavMobile user={cached} />;

  return (
    <span
      aria-hidden
      className="block h-[50px] w-full animate-pulse rounded-full border border-white/10 bg-white/[0.04]"
    />
  );
}
