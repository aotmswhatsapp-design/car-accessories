import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { AdminRefreshButton } from "@/components/admin/admin-refresh-button";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { getAdminSummary, getDatabaseHealth } from "@/lib/admin-api";
import { formatStoreTime } from "@/lib/format";
import type { PublicUser } from "@/lib/types";
import { cn } from "@/lib/utils";
import styles from "./AdminShell.module.css";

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
 * account. Reads live Prisma database summary & health so the sidebar badges
 * and top live telemetry bar always reflect real database data.
 */
export async function AdminChrome({ user, children }: { user: PublicUser; children: ReactNode }) {
  const [summary, health] = await Promise.all([getAdminSummary(), getDatabaseHealth()]);
  const dbOnline = health?.database === "up" || summary !== null;

  return (
    <div className={styles.root}>
      {/* Warm Charcoal Showroom Grey Backdrop + Flame-Orange Glass Orbs */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.greyWash} />
        <div className={styles.studioGrid} />
        <div className={styles.orbOrangeTop} />
        <div className={styles.orbAmberRight} />
        <div className={styles.orbSilverBottom} />
      </div>

      <div className="mx-auto flex w-full max-w-[1560px] flex-col lg:flex-row">
        {/* ── Frosted Glass Sidebar ──────────────────────────────────── */}
        <aside className={cn(styles.sidebar, "flex flex-col lg:min-h-screen lg:w-[292px] lg:shrink-0")}>
          <div className="flex items-center justify-between gap-4 px-5 py-5 lg:flex-col lg:items-start lg:px-6 lg:py-7">
            <Link href="/admin" className="group inline-flex items-center gap-3.5">
              <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/[0.18] bg-black/35 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_24px_-10px_rgba(255,106,18,0.45)]">
                <Image
                  src="/hunterz-logo.png"
                  alt="Hunterz Car Accessories"
                  width={882}
                  height={784}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="bg-gradient-to-b from-white to-flame-200 bg-clip-text font-display text-[17px] font-bold uppercase tracking-[0.14em] text-transparent">
                  Hunterz Admin
                </span>
                <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-flame-300/90">
                  Studio Control Panel
                </span>
              </span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-white/[0.06] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-flame-200 underline decoration-flame-400/70 decoration-2 underline-offset-[4px] backdrop-blur-md transition-all hover:border-flame-400/55 hover:bg-flame-500/15 hover:text-white lg:mt-5 lg:w-full lg:justify-center"
            >
              View storefront ↗
            </Link>
          </div>

          <AdminNav
            newEnquiries={summary?.enquiries.new ?? 0}
            newOrders={summary?.orders.new ?? 0}
            lowStock={summary?.inventory.low ?? 0}
          />

          <div className="mt-auto hidden px-4 pb-6 pt-4 lg:block">
            <div className="rounded-2xl border border-white/[0.15] bg-black/25 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-flame-400/50 bg-gradient-to-br from-flame-500/35 to-flame-600/20 font-display text-[14px] font-bold text-flame-100 shadow-[0_0_16px_rgba(255,106,18,0.35)]">
                  {initials(user.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold text-white">
                    {user.name}
                  </span>
                  <span className="mt-0.5 block truncate text-[12.5px] text-white/60">
                    {user.email}
                  </span>
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.1] pt-3">
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]",
                    user.role === "ADMIN"
                      ? "border-flame-400/50 bg-flame-500/20 text-flame-200"
                      : "border-white/20 bg-white/10 text-white/75",
                  )}
                >
                  {user.role}
                </span>
                <SignOutButton />
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main Content Stage ─────────────────────────────────────── */}
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-8 sm:py-7 lg:px-10 lg:py-8">
          {/* Top Frosted Glass Live Database Telemetry Bar */}
          <div
            className={cn(
              styles.topbar,
              "mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5",
            )}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold text-white">
                <span className="relative flex h-2.5 w-2.5">
                  <span
                    className={cn(
                      "absolute inline-flex h-full w-full rounded-full opacity-75",
                      dbOnline ? "animate-ping bg-emerald-400" : "bg-amber-400",
                    )}
                  />
                  <span
                    className={cn(
                      "relative inline-flex h-2.5 w-2.5 rounded-full",
                      dbOnline ? "bg-emerald-400" : "bg-amber-400",
                    )}
                  />
                </span>
                {dbOnline ? "Live Database Connected" : "Database Offline"}
              </span>

              {summary ? (
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-white/75">
                  <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5">
                    {summary.products.total} Products
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5">
                    {summary.orders.total} Orders
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5">
                    {summary.enquiries.total} Enquiries
                  </span>
                  <span className="hidden text-white/50 sm:inline">
                    Synced {formatStoreTime(summary.generatedAt)}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="flex items-center gap-3">
              <AdminRefreshButton />
              <div className="flex items-center gap-2 lg:hidden">
                <span className="text-[13px] font-medium text-white/80">{user.name}</span>
                <SignOutButton />
              </div>
            </div>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminChrome;
