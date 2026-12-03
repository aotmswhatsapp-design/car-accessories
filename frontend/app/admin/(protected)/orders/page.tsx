import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { OrderFilters } from "@/components/admin/order-filters";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { EmptyState, Notice, PageHeader } from "@/components/admin/panel";
import { Pager } from "@/components/admin/pager";
import { getAdminSummary, getOrders } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import {
  ORDER_SORTS,
  ORDER_STATUSES,
  type Order,
  type OrderSort,
  type OrderStatus,
} from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bookings | Hunterz Admin",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

function oneOf<T extends string>(options: readonly T[], value: string | undefined): T | undefined {
  return options.find((option) => option === value);
}

/** Store-time day filter; anything else is ignored rather than rejected. */
function isoDay(value: string | undefined): string | undefined {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
}

/** wa.me wants digits with a country code; a 10-digit Indian number gets 91. */
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
}

export default function OrdersPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Storefront"
        title="Bookings"
        description="Every cart checked out on the website, plus walk-in bookings taken at the counter. Search by reference, name or phone, narrow by day, then move the booking along. Nothing here is charged online — payment happens at the store."
        action={
          <Link
            href="/admin/orders/new"
            className="rounded-full bg-flame-500 px-4 py-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-flame-400"
          >
            New booking
          </Link>
        }
      />

      <Suspense fallback={<BookingsSkeleton />}>
        <Bookings searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Bookings({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 80);
  const from = isoDay(first(params.from));
  const to = isoDay(first(params.to));
  const status = oneOf<OrderStatus>(ORDER_STATUSES, first(params.status));
  const sort = oneOf<OrderSort>(ORDER_SORTS, first(params.sort)) ?? "newest";
  const page = Math.max(1, Number.parseInt(first(params.page) ?? "1", 10) || 1);

  const [summary, result] = await Promise.all([
    getAdminSummary(),
    getOrders({ q, from, to, status, sort, page }),
  ]);

  if (!result) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  /** Status tabs keep the search and the date range the staff already set. */
  const tabHref = (next: OrderStatus | undefined) => {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (from) search.set("from", from);
    if (to) search.set("to", to);
    if (sort !== "newest") search.set("sort", sort);
    if (next) search.set("status", next);

    const encoded = search.toString();

    return encoded ? `/admin/orders?${encoded}` : "/admin/orders";
  };

  const tabs = [
    { key: undefined as OrderStatus | undefined, label: "All", count: summary?.orders.total },
    ...ORDER_STATUSES.map((value) => ({
      key: value as OrderStatus | undefined,
      label: value,
      count: summary?.orders.byStatus[value],
    })),
  ];

  const filtered = Boolean(q) || Boolean(from) || Boolean(to) || sort !== "newest";

  return (
    <div className="flex flex-col gap-4">
      <OrderFilters current={{ q, from, to, status, sort }} />

      <nav aria-label="Filter by status" className="flex flex-wrap gap-1.5">
        {tabs.map((tab) => {
          const active = tab.key === status;

          return (
            <Link
              key={tab.label}
              href={tabHref(tab.key)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200",
                active
                  ? "border-flame-500/45 bg-flame-500/15 text-flame-200"
                  : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/75",
              )}
            >
              {tab.label}
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[8.5px] leading-none",
                    active ? "bg-flame-500 text-ink-950" : "bg-white/10 text-white/50",
                  )}
                >
                  {tab.count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {result.total === 0 ? (
        <EmptyState
          title={
            filtered
              ? "No bookings match"
              : status
                ? `No ${status.toLowerCase()} bookings`
                : "No bookings yet"
          }
        >
          {filtered
            ? "Nothing in the queue fits that search. Widen the date range or clear the filters."
            : status
              ? "Nothing in this stage right now. Switch back to All to see the whole queue."
              : "When a customer checks out from the shop, the booking appears here with its items, total and contact number."}
        </EmptyState>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {result.orders.map((order) => (
              <li key={order.id}>
                <OrderCard order={order} />
              </li>
            ))}
          </ul>

          <Pager
            basePath="/admin/orders"
            params={{
              q,
              from,
              to,
              status,
              sort: sort === "newest" ? undefined : sort,
            }}
            page={result.page}
            pages={result.pages}
            total={result.total}
            noun="bookings"
          />
        </>
      )}
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const callHref = `tel:${order.phone.replace(/[^\d+]/g, "")}`;
  const whatsappHref = `https://wa.me/${whatsappNumber(order.phone)}?text=${encodeURIComponent(
    `Hi ${order.name}, this is Hunterz Car Accessories about your booking ${order.code}.`,
  )}`;

  const action =
    "rounded-full border border-white/10 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-white/55 transition-colors duration-200 hover:border-flame-500/45 hover:text-flame-200";

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className="rounded-xl border border-border bg-ink-900/50 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/admin/orders/${order.id}`}
              className="rounded border border-flame-500/30 bg-flame-500/[0.08] px-1.5 py-0.5 font-display text-[9.5px] tracking-[0.14em] text-flame-300 transition-colors hover:border-flame-500/60 hover:text-flame-200"
            >
              {order.code}
            </Link>
            <h3 className="text-[14px] font-medium text-white/90">
              <Link
                href={`/admin/orders/${order.id}`}
                className="transition-colors hover:text-flame-200"
              >
                {order.name}
              </Link>
            </h3>
            {order.vehicle && (
              <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-white/40">
                {order.vehicle}
              </span>
            )}
          </div>

          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px]">
            <a href={callHref} className="text-white/75 transition-colors hover:text-flame-300">
              {order.phone}
            </a>
            {order.email && (
              <a
                href={`mailto:${order.email}`}
                className="text-white/40 transition-colors hover:text-flame-300"
              >
                {order.email}
              </a>
            )}
          </p>
        </div>

        <OrderStatusSelect id={order.id} status={order.status} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[9.5px] uppercase tracking-[0.14em] text-white/30">
          {formatStoreTime(order.createdAt)}
        </span>
        <span className="text-[9.5px] uppercase tracking-[0.14em] text-white/20">
          · {itemCount} item{itemCount === 1 ? "" : "s"}
        </span>
        {order.handledBy && (
          <span className="text-[9.5px] uppercase tracking-[0.14em] text-white/25">
            · handled by {order.handledBy}
          </span>
        )}
        {order.stockReduced && (
          <span className="rounded border border-amber-400/30 bg-amber-400/[0.08] px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-amber-200/85">
            stock held
          </span>
        )}
        {order.internalNotes && (
          <span className="rounded border border-sky-400/30 bg-sky-400/[0.08] px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-sky-200/85">
            staff note
          </span>
        )}
      </div>

      <ul className="mt-3 space-y-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5">
        {order.items.slice(0, 4).map((item) => (
          <li key={item.id} className="flex items-baseline justify-between gap-3 text-[12px]">
            <span className="min-w-0 truncate text-white/70">
              {item.name}
              <span className="ml-1.5 text-white/35">× {item.quantity}</span>
            </span>
            <span className="shrink-0 text-white/55">
              {formatPaise((item.price + item.fittingCharge) * item.quantity)}
            </span>
          </li>
        ))}
        {order.items.length > 4 && (
          <li className="text-[10.5px] uppercase tracking-[0.14em] text-white/30">
            + {order.items.length - 4} more line{order.items.length - 4 === 1 ? "" : "s"}
          </li>
        )}
      </ul>

      {(order.discount > 0 || order.taxRate > 0) && (
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] text-white/35">
          {order.discount > 0 && (
            <span className="text-emerald-300/80">
              Coupon {order.couponCode}: − {formatPaise(order.discount)}
            </span>
          )}
          {order.taxRate > 0 && (
            <span>
              GST {order.taxRate}%: <span className="text-white/55">{formatPaise(order.tax)}</span>
            </span>
          )}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <p className="text-[11px] uppercase tracking-[0.14em] text-white/35">
          Total{" "}
          <span className="ml-1.5 font-display text-[15px] normal-case tracking-normal text-flame-300">
            {formatPaise(order.total)}
          </span>
          {order.fitting > 0 && (
            <span className="ml-2 text-[9px] text-white/25">
              incl. {formatPaise(order.fitting)} fitting
            </span>
          )}
        </p>

        <div className="flex flex-wrap gap-2">
          <Link href={`/admin/orders/${order.id}`} className={action}>
            Open booking
          </Link>
          <a href={callHref} className={action}>
            Call
          </a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={action}>
            WhatsApp
          </a>
          {order.email && (
            <a href={`mailto:${order.email}`} className={action}>
              Email
            </a>
          )}
        </div>
      </div>

      {order.notes && (
        <p className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-[12px] leading-relaxed text-white/65">
          {order.notes}
        </p>
      )}
    </article>
  );
}

function BookingsSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      <div className="h-16 animate-pulse rounded-lg bg-white/[0.04]" />
      <div className="h-8 w-80 animate-pulse rounded-full bg-white/[0.04]" />
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          className="h-[168px] animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}
