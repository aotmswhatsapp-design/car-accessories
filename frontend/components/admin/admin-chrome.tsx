import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { getAdminSummary } from "@/lib/admin-api";
import type { PublicUser } from "@/lib/types";
import { cn } from "@/lib/utils";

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
 * account. The sidebar badge and the overview tiles read the same cached
 * summary, so they can never disagree.
 */
export async function AdminChrome({ user, children }: { user: PublicUser; children: ReactNode }) {
  const summary = await getAdminSummary();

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

          <AdminNav
            newEnquiries={summary?.enquiries.new ?? 0}
            newOrders={summary?.orders.new ?? 0}
            lowStock={summary?.inventory.low ?? 0}
          />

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
