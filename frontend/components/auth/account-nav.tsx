"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { isStaff, type PublicUser } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * The session lives in an HttpOnly cookie, so only the API can read it. The
 * Navbar is shared by the home page and all eight service pages, and reading
 * the cookie in a shared layout would turn every one of those prerendered pages
 * dynamic — so the chip resolves the session here, on the client, through the
 * same first-party `/api/v1` proxy the auth forms use.
 *
 * `undefined` means "not resolved yet". It renders exactly what the server
 * rendered (the signed-out pill), so hydration matches and a signed-in visitor
 * sees their chip appear a moment later.
 */
export function useAccountUser() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = React.useState<PublicUser | null | undefined>(undefined);

  // Re-resolve on every route change: a successful sign-in replaces the route,
  // so the first paint after landing already knows who the visitor is.
  //
  // `/auth/session` answers 200 with a null user for anonymous visitors, unlike
  // `/auth/me` which 401s — the navbar asks on every page, so a 401 here would
  // log a failed request in the console of every anonymous page view.
  React.useEffect(() => {
    let cancelled = false;

    apiFetch<{ user: PublicUser | null }>("/auth/session", { cache: "no-store" })
      .then((data) => {
        if (!cancelled) setUser(data.user ?? null);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  const signOut = React.useCallback(async () => {
    await apiFetch("/auth/logout", { method: "POST" }).catch(() => undefined);
    setUser(null);
    // Staff chrome is rendered by server components, so ask them to re-run.
    router.refresh();
  }, [router]);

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
  user: PublicUser | null | undefined;
  onSignOut: () => void;
};

/* --------------------------------------------------------------- desktop */

function CustomerChip({ user, onSignOut }: { user: PublicUser; onSignOut: () => void }) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement | null>(null);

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
        aria-controls="account-menu"
        aria-haspopup="menu"
        className={cn(
          "items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-3.5 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors duration-300 hover:border-flame-500/45 hover:text-white md:inline-flex",
          open && "border-flame-500/45 text-white",
        )}
      >
        <span
          aria-hidden
          className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-flame-500/15 text-[9px] font-semibold text-flame-300"
        >
          {initialsOf(user)}
        </span>
        <span className="max-w-[7.5rem] truncate">{firstNameOf(user)}</span>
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
        id="account-menu"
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

        <button
          type="button"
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
export function AccountNavDesktop({ user, onSignOut }: AccountProps) {
  const pathname = usePathname();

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
      <Link
        href="/admin"
        className="hidden items-center gap-2 rounded-full border border-flame-500/40 bg-flame-500/10 px-4 py-2.5 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-flame-300 transition-colors duration-300 hover:bg-flame-500/20 hover:text-white md:inline-flex"
      >
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-flame-400" />
        Admin
      </Link>
    );
  }

  return <CustomerChip user={user} onSignOut={onSignOut} />;
}

/* ---------------------------------------------------------------- mobile */

const MOBILE_ROW =
  "flex w-full items-center justify-between rounded-full border border-white/10 px-5 py-3.5 font-display text-[12px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors duration-300 hover:border-flame-500/40 hover:text-white";

/** Same entry point, restyled for the mobile panel's action stack. */
export function AccountNavMobile({
  user,
  onSignOut,
  onNavigate,
}: AccountProps & { onNavigate?: () => void }) {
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
      <Link href="/admin" onClick={onNavigate} className={MOBILE_ROW}>
        <span className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="grid h-6 w-6 place-items-center rounded-full bg-flame-500/15 text-[9px] font-semibold text-flame-300"
          >
            {initialsOf(user)}
          </span>
          Admin panel
        </span>
        <span aria-hidden className="text-flame-400">
          →
        </span>
      </Link>
    );
  }

  return (
    <button type="button" onClick={onSignOut} className={MOBILE_ROW}>
      <span className="flex items-center gap-2.5">
        <span
          aria-hidden
          className="grid h-6 w-6 place-items-center rounded-full bg-flame-500/15 text-[9px] font-semibold text-flame-300"
        >
          {initialsOf(user)}
        </span>
        {firstNameOf(user)}
      </span>
      <span aria-hidden className="text-[9px] tracking-[0.2em] text-white/40">
        Sign out
      </span>
    </button>
  );
}
