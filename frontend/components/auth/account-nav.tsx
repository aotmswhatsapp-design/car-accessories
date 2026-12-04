"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { isStaff, type PublicUser } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * The session lives in an HttpOnly cookie, so only the server can read it. Every
 * page renders this navbar, so resolving the account here — after hydration —
 * meant a signed-in visitor saw the "Sign in" pill until a round trip finished:
 * on a slow database that read as being signed out on every refresh.
 *
 * The account now arrives as a prop from `SiteNavbar`, which resolves it on the
 * server in a Suspense boundary. This module keeps the last rendered account in
 * module scope so a client-side route change can paint the chip immediately
 * instead of flashing a placeholder: the destination's slot starts as its
 * fallback and is replaced by the identical value a moment later.
 *
 * Module scope is only written from an effect, so the server render — where one
 * module instance serves every visitor — never observes a value.
 */
let cachedAccount: PublicUser | null | undefined;
const accountListeners = new Set<() => void>();

function subscribeAccount(listener: () => void): () => void {
  accountListeners.add(listener);
  return () => {
    accountListeners.delete(listener);
  };
}

function getClientAccountSnapshot(): PublicUser | null {
  return cachedAccount ?? null;
}

function getServerAccountSnapshot(): PublicUser | null {
  return null;
}

/** Last account the server resolved, or `undefined` before the first one. */
export function readCachedAccount(): PublicUser | null | undefined {
  return cachedAccount;
}

/**
 * Seeds the cache from a sign-in / sign-up / sign-out action and notifies every
 * mounted client navbar listener (`useAccountUser`) immediately, so the login
 * button disappears and the signed-in session chip appears on frame 1.
 */
export function rememberAccount(user: PublicUser | null): void {
  cachedAccount = user;
  accountListeners.forEach((listener) => listener());
}

function useRememberAccount(user: PublicUser | null) {
  React.useEffect(() => {
    rememberAccount(user);
  }, [user]);
}

/**
 * Clears the cookie server-side, notifies client navbars immediately, and asks
 * server components to re-render so every surface agrees in one pass.
 */
export function useSignOut(): () => Promise<void> {
  const router = useRouter();

  return React.useCallback(async () => {
    await apiFetch("/auth/logout", { method: "POST" }).catch(() => undefined);
    rememberAccount(null);
    router.refresh();
  }, [router]);
}

/**
 * Resolves the visitor's session for client-rendered navbars (such as the Hero
 * header). Uses `useSyncExternalStore` so SSR renders `null` cleanly while
 * client navigations immediately read any account seeded by login/signup with
 * zero flash, and stays live across sign-in/sign-out and `/auth/session` checks.
 */
export function useAccountUser(): {
  user: PublicUser | null;
  signOut: () => Promise<void>;
} {
  const pathname = usePathname();
  const signOut = useSignOut();
  const user = React.useSyncExternalStore(
    subscribeAccount,
    getClientAccountSnapshot,
    getServerAccountSnapshot,
  );

  React.useEffect(() => {
    let cancelled = false;

    apiFetch<{ user: PublicUser | null }>("/auth/session", { cache: "no-store" })
      .then((data) => {
        if (cancelled) return;
        rememberAccount(data.user ?? null);
      })
      .catch(() => {
        if (cancelled) return;
        if (readCachedAccount() === undefined) rememberAccount(null);
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return { user, signOut };
}

/* ---------------------------------------------------------------- helpers */

function firstNameOf(user: PublicUser): string {
  const first = user.name.trim().split(/\s+/)[0];
  return first || user.email.split("@")[0] || "Account";
}

function initialsOf(user: PublicUser): string {
  return firstNameOf(user).slice(0, 1).toUpperCase();
}

const PILL =
  "inline-flex items-center gap-2 rounded-full border border-white/10 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/70 transition-colors duration-300 hover:border-flame-500/45 hover:bg-flame-500/10 hover:text-white";

type AccountProps = {
  user: PublicUser | null;
};

/* --------------------------------------------------------------- desktop */

type MenuLink = { label: string; href: string };

/**
 * The signed-in pill. Customers get the plain sign-out menu; staff get the same
 * menu with a Dashboard entry on top, so the panel is one click from anywhere
 * on the storefront instead of a bare link that offered no way out.
 */
function AccountMenu({
  user,
  links = [],
  tone = "neutral",
  onSignOut,
}: {
  user: PublicUser;
  links?: MenuLink[];
  tone?: "neutral" | "staff";
  onSignOut: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  // Two slots (desktop and mobile) can mount at once during streaming, so the
  // control id has to be unique per instance rather than a fixed string.
  const menuId = React.useId();
  const staff = tone === "staff";

  React.useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative hidden md:block">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="menu"
        className={cn(
          "items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3.5 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 md:inline-flex",
          staff
            ? "border-flame-500/40 bg-flame-500/10 text-flame-300 hover:border-flame-500/60 hover:bg-flame-500/20 hover:text-white"
            : "border-white/10 bg-white/[0.03] text-white/75 hover:border-flame-500/45 hover:text-white",
          open && (staff ? "border-flame-500/60 text-white" : "border-flame-500/45 text-white"),
        )}
      >
        <span
          aria-hidden
          className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-flame-500/15 text-[9px] font-semibold text-flame-300"
        >
          {initialsOf(user)}
        </span>
        <span className="max-w-[7.5rem] truncate">{staff ? "Admin" : firstNameOf(user)}</span>
        <span
          aria-hidden
          className={cn(
            "text-[7px] leading-none text-white/30 transition-transform duration-300",
            open && "rotate-180",
          )}
        >
          ▼
        </span>
      </button>

      <div
        id={menuId}
        role="menu"
        inert={!open}
        className={cn(
          "absolute right-0 top-full z-50 mt-3 w-60 origin-top-right rounded-xl border border-white/10 bg-ink-950/95 p-1.5 shadow-[0_36px_90px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-[opacity,transform] duration-300",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
        )}
      >
        <div className="px-3 pb-2.5 pt-2">
          <p className="truncate text-[12px] text-white/85">{user.name}</p>
          <p className="mt-0.5 truncate text-[10.5px] text-white/35">{user.email}</p>
        </div>

        <div aria-hidden className="mx-1 h-px bg-white/[0.07]" />

        {links.length > 0 && (
          <div className="mt-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between rounded-lg px-3 py-2 font-display text-[10px] uppercase tracking-[0.16em] text-white/75 transition-colors duration-300 hover:bg-white/[0.04] hover:text-white"
              >
                {link.label}
                <span
                  aria-hidden
                  className="text-flame-400 transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        )}

        {links.length > 0 && <div aria-hidden className="mx-1 mt-1 h-px bg-white/[0.07]" />}

        <button
          type="button"
          role="menuitem"
          onClick={() => {
            setOpen(false);
            onSignOut();
          }}
          className="group mt-1 flex w-full items-center justify-between rounded-lg px-3 py-2 font-display text-[10px] uppercase tracking-[0.16em] text-white/55 transition-colors duration-300 hover:bg-white/[0.04] hover:text-white"
        >
          Sign out
          <span aria-hidden className="text-flame-400 transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </div>
    </div>
  );
}

/** Entry point in the desktop actions cluster, sitting left of the CTA. */
export function AccountNavDesktop({ user }: AccountProps) {
  const pathname = usePathname();
  const onSignOut = useSignOut();

  useRememberAccount(user);

  if (!user) {
    const next = encodeURIComponent(pathname || "/");

    return (
      <Link href={`/login?next=${next}`} className={cn(PILL, "hidden px-4 py-2.5 md:inline-flex")}>
        Sign in
        <span aria-hidden className="text-flame-400">
          →
        </span>
      </Link>
    );
  }

  if (isStaff(user)) {
    return (
      <AccountMenu
        user={user}
        tone="staff"
        links={[{ label: "Dashboard", href: "/admin" }]}
        onSignOut={onSignOut}
      />
    );
  }

  return (
    <AccountMenu
      user={user}
      links={[{ label: "My orders", href: "/account" }]}
      onSignOut={onSignOut}
    />
  );
}

/* ---------------------------------------------------------------- mobile */

const MOBILE_ROW =
  "flex w-full items-center justify-between rounded-full border border-white/10 px-5 py-3.5 font-display text-[12px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors duration-300 hover:border-flame-500/40 hover:text-white";

/** Same entry point, restyled for the mobile panel's action stack. */
export function AccountNavMobile({
  user,
  onNavigate,
}: AccountProps & { onNavigate?: () => void }) {
  const onSignOut = useSignOut();

  useRememberAccount(user);
  if (!user) {
    return (
      <Link href="/login" onClick={onNavigate} className={MOBILE_ROW}>
        Sign in
        <span aria-hidden className="text-flame-400">
          →
        </span>
      </Link>
    );
  }

  if (isStaff(user)) {
    return (
      <div className="flex flex-col gap-2">
        <Link href="/admin" onClick={onNavigate} className={MOBILE_ROW}>
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="grid h-6 w-6 place-items-center rounded-full bg-flame-500/15 text-[9px] font-semibold text-flame-300"
            >
              {initialsOf(user)}
            </span>
            Dashboard
          </span>
          <span aria-hidden className="text-flame-400">
            →
          </span>
        </Link>
        <button
          type="button"
          onClick={() => {
            void onSignOut();
            onNavigate?.();
          }}
          className={MOBILE_ROW}
        >
          Sign out
          <span aria-hidden className="text-[9px] tracking-[0.2em] text-white/40">
            ⎋
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <Link href="/account" onClick={onNavigate} className={MOBILE_ROW}>
        <span className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="grid h-6 w-6 place-items-center rounded-full bg-flame-500/15 text-[9px] font-semibold text-flame-300"
          >
            {initialsOf(user)}
          </span>
          My orders
        </span>
        <span aria-hidden className="text-flame-400">
          →
        </span>
      </Link>

      <button
        type="button"
        onClick={() => {
          void onSignOut();
          onNavigate?.();
        }}
        className={MOBILE_ROW}
      >
        <span className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="grid h-6 w-6 place-items-center rounded-full bg-white/[0.06] text-[9px] font-semibold text-white/45"
          >
            {initialsOf(user)}
          </span>
          {firstNameOf(user)}
        </span>
        <span aria-hidden className="text-[9px] tracking-[0.2em] text-white/40">
          Sign out
        </span>
      </button>
    </div>
  );
}
