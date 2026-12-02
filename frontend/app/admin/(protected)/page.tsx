import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminSummary, getEnquiries, getOrders } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import type { EnquiryStatus, OrderStatus } from "@/lib/types";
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

const live = [
  "Website enquiries land here the moment the form is sent",
  "The storefront cart checks out into a real booking",
  "Bookings queue with items, totals and one-tap call or WhatsApp",
  "Move each enquiry and each booking through its stages",
  "Add products with price, fitting charge and up to 8 photos",
  "Staff sign-in, role checks and an audit trail on every change",
];

const next = [
  "Edit an existing product and reorder its photos",
  "Choose which products sit in the landing-page shop strip",
  "Razorpay online payment on a booking",
  "Stock countdown as bookings are confirmed",
];

export default function AdminOverviewPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Control panel"
        title="Overview"
        description="What came in, what sold and what is on the shelf. Website enquiries and storefront bookings land here the moment they are sent."
        action={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/products"
              className="rounded-full bg-flame-500 px-4 py-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-flame-400"
            >
              Add a product
            </Link>
            <Link
              href="/admin/orders"
              className="rounded-full border border-white/12 px-4 py-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
            >
              Bookings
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
        <Live />
      </Suspense>

      <div className="grid gap-3 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-ink-900/40 p-5">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-emerald-300/80">
            Working now
          </h2>
          <ul className="mt-4 space-y-3">
            {live.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-white/65"
              >
                <span
                  aria-hidden
                  className="mt-1.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-[8px] text-emerald-300"
                >
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-ink-900/40 p-5">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-flame-400/80">
            Next up
          </h2>
          <ul className="mt-4 space-y-3">
            {next.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-white/45"
              >
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/25" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

async function Live() {
  const [summary, enquiries, orders] = await Promise.all([
    getAdminSummary(),
    getEnquiries(),
    getOrders(),
  ]);

  if (!summary) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  const tiles: {
    label: string;
    value: number | string;
    note: string;
    href: string;
    highlight: boolean;
  }[] = [
    {
      label: "New bookings",
      value: summary.orders.new,
      note: summary.orders.new > 0 ? "Waiting on a call" : "Nothing to confirm",
      href: "/admin/orders?status=NEW",
      highlight: summary.orders.new > 0,
    },
    {
      label: "New enquiries",
      value: summary.enquiries.new,
      note: summary.enquiries.new > 0 ? "Not contacted yet" : "Inbox is clear",
      href: "/admin/enquiries?status=NEW",
      highlight: summary.enquiries.new > 0,
    },
    {
      label: "Booked value",
      value: formatPaise(summary.orders.value),
      note: `${summary.orders.total} booking${summary.orders.total === 1 ? "" : "s"} all-time`,
      href: "/admin/orders",
      highlight: false,
    },
    {
      label: "Published products",
      value: summary.products.published,
      note: `${summary.products.draft} draft${summary.products.draft === 1 ? "" : "s"} hidden`,
      href: "/admin/products",
      highlight: false,
    },
  ];

  const recentEnquiries = (enquiries ?? []).slice(0, 4);
  const recentOrders = (orders ?? []).slice(0, 4);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className={cn(
              "group rounded-xl border bg-ink-900/50 p-4 transition-colors duration-200",
              tile.highlight
                ? "border-flame-500/35 hover:border-flame-500/60"
                : "border-border hover:border-flame-500/25",
            )}
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
              {tile.label}
            </p>
            <p
              className={cn(
                "mt-3 font-display leading-none",
                typeof tile.value === "string" ? "text-[22px]" : "text-3xl",
                tile.highlight ? "text-flame-300" : "text-white/85",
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
                      <p className="truncate text-[12.5px] text-white/80">
                        <span className="mr-1.5 font-display text-[10px] tracking-[0.1em] text-flame-300/85">
                          {order.code}
                        </span>
                        {order.name}
                      </p>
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

function OverviewSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((tile) => (
          <div
            key={tile}
            className="h-[104px] animate-pulse rounded-xl border border-border bg-ink-900/40"
          />
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {[0, 1].map((panel) => (
          <div
            key={panel}
            className="h-[188px] animate-pulse rounded-xl border border-border bg-ink-900/40"
          />
        ))}
      </div>
    </div>
  );
}
