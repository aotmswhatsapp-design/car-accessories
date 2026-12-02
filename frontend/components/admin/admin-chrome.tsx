import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SignOutButton } from "@/components/admin/sign-out-button";
import type { PublicUser } from "@/lib/types";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href?: string;
  icon: ReactNode;
  /** Rendered as a muted chip when the screen does not exist yet. */
  soon?: boolean;
};

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-4 w-4",
};

const nav: NavItem[] = [
  {
    label: "Overview",
    href: "/admin",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
      </svg>
    ),
  },
  {
    label: "Products",
    soon: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
        <path d="M12 3.5 20 8v8l-8 4.5L4 16V8l8-4.5Z" />
        <path d="M4 8l8 4.5L20 8M12 12.5V20.5" />
      </svg>
    ),
  },
  {
    label: "Orders",
    soon: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
        <path d="M6 3.5h12v17l-2.4-1.6-1.6 1.6-2-1.6-2 1.6-1.6-1.6L6 20.5v-17Z" />
        <path d="M9 8.5h6M9 12.5h6" />
      </svg>
    ),
  },
  {
    label: "Categories",
    soon: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
        <path d="M4 6.5h16M4 12h16M4 17.5h10" />
      </svg>
    ),
  },
  {
    label: "Settings",
    soon: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden {...iconProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4 6 18M18 18l-1.6-1.6M7.6 7.6 6 6" />
      </svg>
    ),
  },
];

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Admin chrome. Sits behind the auth guard, so `user` is always a real staff
 * account. Sections that are not built yet are rendered as disabled chips
 * rather than links, so nothing here can 404.
 */
export function AdminChrome({ user, children }: { user: PublicUser; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row">
        {/* ── Sidebar ─────────────────────────────────────────────── */}
        <aside className="border-b border-border lg:min-h-screen lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-4 px-5 py-4 lg:flex-col lg:items-start lg:px-6 lg:py-7">
            <Link href="/admin" className="inline-flex items-center gap-2.5">
              <Image
                src="/hunterz-logo.png"
                alt="Hunterz Car Accessories"
                width={882}
                height={784}
                className="h-9 w-auto object-contain"
              />
              <span className="hidden flex-col leading-none lg:flex">
                <span className="font-display text-[11px] uppercase tracking-[0.22em] text-white/80">
                  Admin
                </span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-flame-400/80">
                  Control panel
                </span>
              </span>
            </Link>

            <Link
              href="/"
              className="text-[10px] uppercase tracking-[0.22em] text-white/35 transition-colors hover:text-flame-300 lg:mt-6"
            >
              View storefront ↗
            </Link>
          </div>

          <nav aria-label="Admin sections" className="px-3 pb-4 lg:px-3">
            <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
              {nav.map((item) =>
                item.href ? (
                  <li key={item.label} className="shrink-0">
                    <Link
                      href={item.href}
                      aria-current="page"
                      className="flex items-center gap-2.5 rounded-md bg-flame-500/10 px-3 py-2.5 text-[12.5px] font-medium text-flame-200 ring-1 ring-inset ring-flame-500/25"
                    >
                      {item.icon}
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.label} className="shrink-0">
                    <span className="flex items-center gap-2.5 rounded-md px-3 py-2.5 text-[12.5px] text-white/30">
                      {item.icon}
                      {item.label}
                      <span className="ml-auto hidden rounded border border-white/10 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.12em] text-white/30 lg:inline">
                        Soon
                      </span>
                    </span>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="hidden px-4 pb-6 lg:block">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-ink-900/60 p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-flame-500/15 text-[11px] font-semibold text-flame-200">
                {initials(user.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] font-medium text-white/85">
                  {user.name}
                </span>
                <span className="mt-0.5 block truncate text-[10px] text-white/35">{user.email}</span>
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em]",
                  user.role === "ADMIN"
                    ? "bg-flame-500/15 text-flame-300"
                    : "bg-white/10 text-white/50",
                )}
              >
                {user.role}
              </span>
              <SignOutButton />
            </div>
          </div>
        </aside>

        {/* ── Content ─────────────────────────────────────────────── */}
        <main className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-8">
          <div className="mb-6 flex items-center justify-between gap-4 lg:hidden">
            <span className="text-[12px] text-white/60">
              {user.name}
              <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] text-white/50">
                {user.role}
              </span>
            </span>
            <SignOutButton />
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminChrome;
