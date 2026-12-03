import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ADMIN_BADGE,
  ADMIN_BTN_GLASS,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_CARD,
  ADMIN_GLASS_CARD_HOVER,
  ADMIN_LINK_DECOR,
  ADMIN_PILL_ACTIVE,
  ADMIN_PILL_IDLE,
  ADMIN_SECTION_HEADING,
  ADMIN_SKELETON,
  ADMIN_TITLE_LINK,
} from "@/components/admin/admin-ui";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminSummary, getEnquiries, getOrders } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import { SUMMARY_RANGES, type EnquiryStatus, type OrderStatus, type SummaryRange } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin | Hunterz Admin",
  robots: { index: false, follow: false },
};

const ENQUIRY_TONE: Record<EnquiryStatus, string> = {
  NEW: "border-flame-400/55 bg-flame-500/20 text-flame-200",
  CONTACTED: "border-sky-400/45 bg-sky-400/15 text-sky-100",
  QUOTED: "border-amber-400/45 bg-amber-400/15 text-amber-100",
  WON: "border-emerald-400/45 bg-emerald-400/15 text-emerald-100",
  LOST: "border-white/20 bg-white/[0.08] text-white/60",
};

const ORDER_TONE: Record<OrderStatus, string> = {
  NEW: "border-flame-400/55 bg-flame-500/20 text-flame-200",
  CONFIRMED: "border-sky-400/45 bg-sky-400/15 text-sky-100",
  READY: "border-amber-400/45 bg-amber-400/15 text-amber-100",
  COMPLETED: "border-emerald-400/45 bg-emerald-400/15 text-emerald-100",
  CANCELLED: "border-red-400/45 bg-red-500/15 text-red-200",
};

const RANGE_LABELS: Record<SummaryRange, string> = {
  today: "Today",
  week: "Last 7 days",
  month: "This month",
  all: "All time",
};

const IST_DAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function istDay(iso: string): string {
  return IST_DAY.format(new Date(iso));
}

function rangeOf(value: string | string[] | undefined): SummaryRange {
  const raw = Array.isArray(value) ? value[0] : value;
  return SUMMARY_RANGES.find((range) => range === raw) ?? "all";
}

export default function AdminOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string | string[] }>;
}) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Control Panel"
        title="Admin Dashboard"
        description="Live showroom telemetry from the database — bookings, revenue, incoming website enquiries, and real-time inventory alerts."
        action={
          <div className="flex flex-wrap gap-2.5">
            <Link href="/admin/orders/new" className={ADMIN_BTN_PRIMARY}>
              + New Booking
            </Link>
            <Link href="/admin/products" className={ADMIN_BTN_GLASS}>
              Add Product
            </Link>
            <Link href="/admin/enquiries" className={ADMIN_BTN_GLASS}>
              Open Inbox
            </Link>
          </div>
        }
      />

      <Suspense fallback={<OverviewSkeleton />}>
        <Live searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Live({
  searchParams,
}: {
  searchParams: Promise<{ range?: string | string[] }>;
}) {
  const range = rangeOf((await searchParams).range);

  const [summary, pending, latestOrders, enquiries] = await Promise.all([
    getAdminSummary(range),
    getOrders({ status: "NEW", perPage: 5, sort: "oldest" }),
    getOrders({ perPage: 5 }),
    getEnquiries(),
  ]);

  if (!summary) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  const { period, inventory } = summary;
  const today = istDay(new Date().toISOString());
  const periodOrdersHref = period.from
    ? `/admin/orders?from=${istDay(period.from)}&to=${today}`
    : "/admin/orders";

  const tiles: {
    label: string;
    value: number | string;
    note: string;
    href: string;
    tone: "plain" | "flame" | "amber" | "danger";
  }[] = [
    {
      label: `${period.label} Bookings`,
      value: period.orders.total,
      note: `${period.orders.new} new · ${period.orders.cancelled} cancelled`,
      href: periodOrdersHref,
      tone: "plain",
    },
    {
      label: `${period.label} Revenue`,
      value: formatPaise(period.orders.value),
      note: `All-time booked: ${formatPaise(summary.orders.value)}`,
      href: periodOrdersHref,
      tone: "flame",
    },
    {
      label: `${period.label} Enquiries`,
      value: period.enquiries.total,
      note: `${period.enquiries.new} waiting for first contact`,
      href: "/admin/enquiries",
      tone: period.enquiries.new > 0 ? "flame" : "plain",
    },
    {
      label: "Pending Bookings",
      value: summary.orders.open,
      note: `${summary.orders.new} waiting on first call`,
      href: "/admin/orders",
      tone: summary.orders.open > 0 ? "flame" : "plain",
    },
    {
      label: "Catalogue Products",
      value: summary.products.total,
      note: `${summary.products.published} live · ${summary.products.draft} draft`,
      href: "/admin/products",
      tone: "plain",
    },
    {
      label: "Stock Alerts",
      value: `${inventory.low} / ${inventory.out}`,
      note: `${inventory.low} low (≤${inventory.threshold}) · ${inventory.out} out of stock`,
      href: inventory.out > 0 ? "/admin/products?stock=out" : "/admin/products?stock=low",
      tone: inventory.out > 0 ? "danger" : inventory.low > 0 ? "amber" : "plain",
    },
  ];

  const recentEnquiries = (enquiries ?? []).slice(0, 5);
  const pendingOrders = pending?.orders ?? [];
  const recentOrders = latestOrders?.orders ?? [];

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Statistics period" className="flex flex-wrap items-center gap-2">
        {RANGES.map((option) => {
          const active = option.key === range;
          const href = option.key === "all" ? "/admin" : `/admin?range=${option.key}`;

          return (
            <Link
              key={option.key}
              href={href}
              aria-current={active ? "page" : undefined}
              className={active ? ADMIN_PILL_ACTIVE : ADMIN_PILL_IDLE}
            >
              {option.label}
            </Link>
          );
        })}
        <span className="ml-auto text-[12.5px] font-medium uppercase tracking-[0.12em] text-white/55">
          Live database totals · tiles follow selected period
        </span>
      </nav>

      {/* ── KPI Glass Tiles ─────────────────────────────────────────── */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className={cn(
              ADMIN_GLASS_CARD_HOVER,
              "group flex flex-col justify-between p-5 sm:p-6",
              tile.tone === "flame" && "border-flame-400/45",
              tile.tone === "amber" && "border-amber-400/40",
              tile.tone === "danger" && "border-red-400/40",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-white/75 underline decoration-flame-400/50 decoration-[1.5px] underline-offset-[5px]">
                {tile.label}
              </p>
              <span
                aria-hidden
                className="text-[16px] text-white/35 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-flame-300"
              >
                ↗
              </span>
            </div>

            <p
              className={cn(
                "mt-4 font-display font-bold leading-none tabular-nums",
                typeof tile.value === "string" ? "text-[32px] sm:text-[36px]" : "text-[38px] sm:text-[42px]",
                tile.tone === "flame" &&
                  "bg-gradient-to-b from-white via-flame-200 to-flame-400 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(255,106,18,0.45)]",
                tile.tone === "amber" && "text-amber-200",
                tile.tone === "danger" && "text-red-200",
                tile.tone === "plain" && "text-white",
              )}
            >
              {tile.value}
            </p>

            <p className="mt-3 text-[13.5px] leading-relaxed text-white/65">{tile.note}</p>
          </Link>
        ))}
      </div>

      {/* ── Live Queue & Activity Glass Panels ──────────────────────── */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className={cn(ADMIN_GLASS_CARD, "flex flex-col p-6")}>
          <div className="flex items-center justify-between gap-3">
            <h2 className={ADMIN_SECTION_HEADING}>Waiting on a Call</h2>
            <Link href="/admin/orders" className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.12em]")}>
              All Orders ↗
            </Link>
          </div>

          {pendingOrders.length === 0 ? (
            <p className="mt-5 text-[14.5px] leading-relaxed text-white/60">
              Nothing new right now. Every booking in the database has been opened by staff.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.1]">
              {pendingOrders.map((order) => (
                <li key={order.id} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className={cn(ADMIN_TITLE_LINK, "block truncate text-[15.5px]")}
                    >
                      <span className="mr-2 font-display text-[13px] tracking-[0.1em] text-flame-300">
                        {order.code}
                      </span>
                      {order.name}
                    </Link>
                    <p className="mt-1 truncate text-[13.5px] text-white/60">
                      {order.phone} · {formatPaise(order.total)} · {formatStoreTime(order.createdAt)}
                    </p>
                  </div>
                  <span className={cn(ADMIN_BADGE, "shrink-0", ORDER_TONE[order.status])}>
                    {order.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={cn(ADMIN_GLASS_CARD, "flex flex-col p-6")}>
          <div className="flex items-center justify-between gap-3">
            <h2 className={ADMIN_SECTION_HEADING}>Stock Alerts</h2>
            <Link
              href="/admin/products?stock=low"
              className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.12em]")}
            >
              Catalogue ↗
            </Link>
          </div>

          {inventory.items.length === 0 ? (
            <p className="mt-5 text-[14.5px] leading-relaxed text-white/60">
              Every counted product is above {inventory.threshold} units. Nothing to restock right
              now.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.1]">
              {inventory.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[15.5px] font-semibold text-white">{item.name}</p>
                    <p className="mt-0.5 truncate text-[13.5px] text-white/60">
                      {item.category ?? "Uncategorised"}
                    </p>
                  </div>
                  <span
                    className={cn(
                      ADMIN_BADGE,
                      "shrink-0",
                      item.stock === 0
                        ? "border-red-400/45 bg-red-500/20 text-red-200"
                        : "border-amber-400/45 bg-amber-400/15 text-amber-100",
                    )}
                  >
                    {item.stock === 0 ? "Out" : `${item.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={cn(ADMIN_GLASS_CARD, "flex flex-col p-6")}>
          <div className="flex items-center justify-between gap-3">
            <h2 className={ADMIN_SECTION_HEADING}>Latest Enquiries</h2>
            <Link
              href="/admin/enquiries"
              className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.12em]")}
            >
              View All ↗
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <p className="mt-5 text-[14.5px] leading-relaxed text-white/60">
              No enquiries yet. As soon as a customer submits the website form it appears live here.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.1]">
              {recentEnquiries.map((enquiry) => (
                <li key={enquiry.id} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[15.5px] font-semibold text-white">
                      {enquiry.name}
                    </p>
                    <p className="mt-0.5 truncate text-[13.5px] text-white/60">
                      {enquiry.service} · {formatStoreTime(enquiry.createdAt)}
                    </p>
                  </div>
                  <span className={cn(ADMIN_BADGE, "shrink-0", ENQUIRY_TONE[enquiry.status])}>
                    {enquiry.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={cn(ADMIN_GLASS_CARD, "flex flex-col p-6")}>
          <div className="flex items-center justify-between gap-3">
            <h2 className={ADMIN_SECTION_HEADING}>Latest Orders</h2>
            <Link
              href="/admin/orders"
              className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.12em]")}
            >
              View All ↗
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="mt-5 text-[14.5px] leading-relaxed text-white/60">
              No orders yet. Storefront checkouts and walk-in counter bookings land here live.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.1]">
              {recentOrders.map((order) => {
                const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

                return (
                  <li key={order.id} className="flex items-start justify-between gap-3 py-3.5">
                    <div className="min-w-0">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className={cn(ADMIN_TITLE_LINK, "block truncate text-[15.5px]")}
                      >
                        <span className="mr-2 font-display text-[13px] tracking-[0.1em] text-flame-300">
                          {order.code}
                        </span>
                        {order.name}
                      </Link>
                      <p className="mt-1 truncate text-[13.5px] text-white/60">
                        {formatPaise(order.total)} · {itemCount} item{itemCount === 1 ? "" : "s"} ·{" "}
                        {formatStoreTime(order.createdAt)}
                      </p>
                    </div>
                    <span className={cn(ADMIN_BADGE, "shrink-0", ORDER_TONE[order.status])}>
                      {order.status}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

const RANGES: { key: SummaryRange; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "week", label: "Last 7 days" },
  { key: "month", label: "This month" },
  { key: "all", label: RANGE_LABELS.all },
];

function OverviewSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-10 w-96 rounded-full")} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((tile) => (
          <div key={tile} className={cn(ADMIN_SKELETON, "h-[146px]")} />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {[0, 1, 2, 3].map((panel) => (
          <div key={panel} className={cn(ADMIN_SKELETON, "h-[240px]")} />
        ))}
      </div>
    </div>
  );
}
