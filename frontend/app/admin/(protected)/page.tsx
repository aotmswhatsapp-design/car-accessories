import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminSummary, getEnquiries, getOrders } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import { SUMMARY_RANGES, type EnquiryStatus, type OrderStatus, type SummaryRange } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Overview | Hunterz Admin",
  robots: { index: false, follow: false },
};

const ENQUIRY_TONE: Record<EnquiryStatus, string> = {
  NEW: "border-flame-500/40 bg-flame-500/10 text-flame-200",
  CONTACTED: "border-sky-400/35 bg-sky-400/10 text-sky-200",
  QUOTED: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  WON: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  LOST: "border-white/15 bg-white/[0.04] text-white/40",
};

const ORDER_TONE: Record<OrderStatus, string> = {
  NEW: "border-flame-500/40 bg-flame-500/10 text-flame-200",
  CONFIRMED: "border-sky-400/35 bg-sky-400/10 text-sky-200",
  READY: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  COMPLETED: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  CANCELLED: "border-red-400/30 bg-red-400/10 text-red-200",
};

const RANGE_LABELS: Record<SummaryRange, string> = {
  today: "Today",
  week: "Last 7 days",
  month: "This month",
  all: "All time",
};

/** `en-CA` renders ISO-style `YYYY-MM-DD`, which is what the booking filter wants. */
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
        eyebrow="Control panel"
        title="Overview"
        description="What came in, what sold and what is running out. Website enquiries and storefront bookings land here the moment they are sent."
        action={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/orders/new"
              className="rounded-full bg-flame-500 px-4 py-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-flame-400"
            >
              New booking
            </Link>
            <Link
              href="/admin/products"
              className="rounded-full border border-white/12 px-4 py-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
            >
              Add a product
            </Link>
            <Link
              href="/admin/enquiries"
              className="rounded-full border border-white/12 px-4 py-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
            >
              Open inbox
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

  // One summary for the tiles and alerts; two small slices of the booking queue
  // for the panels. The sidebar reads the same cached summary.
  const [summary, pending, latestOrders, enquiries] = await Promise.all([
    getAdminSummary(range),
    getOrders({ status: "NEW", perPage: 4, sort: "oldest" }),
    getOrders({ perPage: 4 }),
    getEnquiries(),
  ]);

  if (!summary) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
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
      label: `${period.label} bookings`,
      value: period.orders.total,
      note: `${period.orders.new} new · ${period.orders.cancelled} cancelled`,
      href: periodOrdersHref,
      tone: "plain",
    },
    {
      label: `${period.label} revenue`,
      value: formatPaise(period.orders.value),
      note: "Cancelled bookings excluded",
      href: periodOrdersHref,
      tone: "plain",
    },
    {
      label: `${period.label} enquiries`,
      value: period.enquiries.total,
      note: `${period.enquiries.new} not contacted yet`,
      href: "/admin/enquiries",
      tone: period.enquiries.new > 0 ? "flame" : "plain",
    },
    {
      label: "Pending bookings",
      value: summary.orders.open,
      note: `${summary.orders.new} waiting on the first call`,
      href: "/admin/orders",
      tone: summary.orders.open > 0 ? "flame" : "plain",
    },
    {
      label: "Low stock",
      value: inventory.low,
      note: `At or below ${inventory.threshold} units`,
      href: "/admin/products?stock=low",
      tone: inventory.low > 0 ? "amber" : "plain",
    },
    {
      label: "Out of stock",
      value: inventory.out,
      note: "Counted products at zero",
      href: "/admin/products?stock=out",
      tone: inventory.out > 0 ? "danger" : "plain",
    },
  ];

  const recentEnquiries = (enquiries ?? []).slice(0, 4);
  const pendingOrders = pending?.orders ?? [];
  const recentOrders = latestOrders?.orders ?? [];

  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Statistics period" className="flex flex-wrap gap-1.5">
        {RANGES.map((option) => {
          const active = option.key === range;
          const href = option.key === "all" ? "/admin" : `/admin?range=${option.key}`;

          return (
            <Link
              key={option.key}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-full border px-3 py-1.5 font-display text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200",
                active
                  ? "border-flame-500/45 bg-flame-500/15 text-flame-200"
                  : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/75",
              )}
            >
              {option.label}
            </Link>
          );
        })}
        <span className="ml-auto self-center text-[9.5px] uppercase tracking-[0.14em] text-white/25">
          Totals are all-time · tiles follow the period
        </span>
      </nav>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className={cn(
              "group rounded-xl border bg-ink-900/50 p-4 transition-colors duration-200",
              tile.tone === "flame" && "border-flame-500/35 hover:border-flame-500/60",
              tile.tone === "amber" && "border-amber-400/30 hover:border-amber-400/55",
              tile.tone === "danger" && "border-red-400/30 hover:border-red-400/55",
              tile.tone === "plain" && "border-border hover:border-flame-500/25",
            )}
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
              {tile.label}
            </p>
            <p
              className={cn(
                "mt-3 font-display leading-none",
                typeof tile.value === "string" ? "text-[22px]" : "text-3xl",
                tile.tone === "flame" && "text-flame-300",
                tile.tone === "amber" && "text-amber-200",
                tile.tone === "danger" && "text-red-200",
                tile.tone === "plain" && "text-white/85",
              )}
            >
              {tile.value}
            </p>
            <p className="mt-2 text-[10px] leading-relaxed text-white/25">{tile.note}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <section className="flex flex-col rounded-xl border border-border bg-ink-900/40 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Waiting on a call
            </h2>
            <Link
              href="/admin/orders"
              className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-flame-300/80 transition-colors hover:text-flame-200"
            >
              All bookings ↗
            </Link>
          </div>

          {pendingOrders.length === 0 ? (
            <p className="mt-4 text-[12px] leading-relaxed text-white/35">
              Nothing new. Every booking in the queue has been opened by staff.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {pendingOrders.map((order) => (
                <li key={order.id} className="flex items-start justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="truncate text-[12.5px] text-white/80 transition-colors hover:text-flame-200"
                    >
                      <span className="mr-1.5 font-display text-[10px] tracking-[0.1em] text-flame-300/85">
                        {order.code}
                      </span>
                      {order.name}
                    </Link>
                    <p className="truncate text-[10.5px] text-white/35">
                      {order.phone} · {formatPaise(order.total)} · {formatStoreTime(order.createdAt)}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em]",
                      ORDER_TONE[order.status],
                    )}
                  >
                    {order.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col rounded-xl border border-border bg-ink-900/40 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Stock alerts
            </h2>
            <Link
              href="/admin/products?stock=low"
              className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-flame-300/80 transition-colors hover:text-flame-200"
            >
              Catalogue ↗
            </Link>
          </div>

          {inventory.items.length === 0 ? (
            <p className="mt-4 text-[12px] leading-relaxed text-white/35">
              Every counted product is above {inventory.threshold} units.{" "}
              {inventory.threshold === 1 ? "" : "Nothing to restock right now."}
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {inventory.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] text-white/80">{item.name}</p>
                    <p className="truncate text-[10.5px] text-white/35">
                      {item.category ?? "Uncategorised"}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em]",
                      item.stock === 0
                        ? "border-red-400/30 bg-red-400/10 text-red-200"
                        : "border-amber-400/35 bg-amber-400/10 text-amber-200",
                    )}
                  >
                    {item.stock === 0 ? "Out" : `${item.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col rounded-xl border border-border bg-ink-900/40 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Latest enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-flame-300/80 transition-colors hover:text-flame-200"
            >
              View all ↗
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <p className="mt-4 text-[12px] leading-relaxed text-white/35">
              Nothing yet. As soon as someone sends the enquiry form on the website it appears
              here.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {recentEnquiries.map((enquiry) => (
                <li key={enquiry.id} className="flex items-start justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] text-white/80">{enquiry.name}</p>
                    <p className="truncate text-[10.5px] text-white/35">
                      {enquiry.service} · {formatStoreTime(enquiry.createdAt)}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em]",
                      ENQUIRY_TONE[enquiry.status],
                    )}
                  >
                    {enquiry.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col rounded-xl border border-border bg-ink-900/40 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Latest bookings
            </h2>
            <Link
              href="/admin/orders"
              className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-flame-300/80 transition-colors hover:text-flame-200"
            >
              View all ↗
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="mt-4 text-[12px] leading-relaxed text-white/35">
              Nothing yet. A cart checked out from the shop lands here with its items, total and
              contact number.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {recentOrders.map((order) => {
                const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

                return (
                  <li key={order.id} className="flex items-start justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="truncate text-[12.5px] text-white/80 transition-colors hover:text-flame-200"
                      >
                        <span className="mr-1.5 font-display text-[10px] tracking-[0.1em] text-flame-300/85">
                          {order.code}
                        </span>
                        {order.name}
                      </Link>
                      <p className="truncate text-[10.5px] text-white/35">
                        {formatPaise(order.total)} · {itemCount} item{itemCount === 1 ? "" : "s"} ·{" "}
                        {formatStoreTime(order.createdAt)}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em]",
                        ORDER_TONE[order.status],
                      )}
                    >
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
    <div className="flex flex-col gap-4" aria-hidden>
      <div className="h-8 w-96 animate-pulse rounded-full bg-white/[0.04]" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((tile) => (
          <div
            key={tile}
            className="h-[104px] animate-pulse rounded-xl border border-border bg-ink-900/40"
          />
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {[0, 1, 2, 3].map((panel) => (
          <div
            key={panel}
            className="h-[188px] animate-pulse rounded-xl border border-border bg-ink-900/40"
          />
        ))}
      </div>
    </div>
  );
}
