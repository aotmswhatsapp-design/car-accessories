import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ADMIN_BTN_GLASS,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_CARD_HOVER,
  ADMIN_GLASS_INSET,
  ADMIN_LINK_DECOR,
  ADMIN_PILL_ACTIVE,
  ADMIN_PILL_IDLE,
  ADMIN_SKELETON,
  ADMIN_TITLE_LINK,
} from "@/components/admin/admin-ui";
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
  title: "Orders | Hunterz Admin",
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

function isoDay(value: string | undefined): string | undefined {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
}

function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
}

export default function OrdersPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Storefront"
        title="Orders"
        description="Live storefront checkouts and walk-in counter bookings fetched directly from the database. Filter by date, code, customer, or stage."
        action={
          <Link href="/admin/orders/new" className={ADMIN_BTN_PRIMARY}>
            + New Booking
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
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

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
    <div className="flex flex-col gap-5">
      <OrderFilters current={{ q, from, to, status, sort }} />

      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = tab.key === status;

          return (
            <Link
              key={tab.label}
              href={tabHref(tab.key)}
              aria-current={active ? "page" : undefined}
              className={active ? ADMIN_PILL_ACTIVE : ADMIN_PILL_IDLE}
            >
              {tab.label}
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-bold leading-none",
                    active ? "bg-flame-400 text-[#12100e]" : "bg-white/15 text-white/80",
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
          <ul className="flex flex-col gap-3.5">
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

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className={cn(ADMIN_GLASS_CARD_HOVER, "p-5 sm:p-6")}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/admin/orders/${order.id}`}
              className="rounded-lg border border-flame-400/50 bg-flame-500/15 px-2.5 py-1 font-display text-[13px] font-bold tracking-[0.12em] text-flame-200 transition-colors hover:border-flame-300 hover:bg-flame-500/25"
            >
              {order.code}
            </Link>
            <h3 className="text-[18px] font-bold">
              <Link href={`/admin/orders/${order.id}`} className={ADMIN_TITLE_LINK}>
                {order.name}
              </Link>
            </h3>
            {order.vehicle && (
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white/75">
                {order.vehicle}
              </span>
            )}
          </div>

          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14.5px]">
            <a href={callHref} className={ADMIN_LINK_DECOR}>
              {order.phone}
            </a>
            {order.email && (
              <a href={`mailto:${order.email}`} className={cn(ADMIN_LINK_DECOR, "text-white/80")}>
                {order.email}
              </a>
            )}
          </p>
        </div>

        <OrderStatusSelect id={order.id} status={order.status} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[13px]">
        <span className="font-medium text-white/65">{formatStoreTime(order.createdAt)}</span>
        <span className="text-white/50">
          · {itemCount} item{itemCount === 1 ? "" : "s"}
        </span>
        {order.handledBy && <span className="text-white/55">· Handled by {order.handledBy}</span>}
        {order.stockReduced && (
          <span className="rounded-full border border-amber-400/45 bg-amber-400/15 px-2.5 py-0.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-amber-100">
            Stock held
          </span>
        )}
        {order.internalNotes && (
          <span className="rounded-full border border-sky-400/45 bg-sky-400/15 px-2.5 py-0.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-sky-100">
            Staff note
          </span>
        )}
      </div>

      <ul className={cn(ADMIN_GLASS_INSET, "mt-4 space-y-2 px-4 py-3.5")}>
        {order.items.slice(0, 4).map((item) => (
          <li key={item.id} className="flex items-baseline justify-between gap-3 text-[14.5px]">
            <span className="min-w-0 truncate text-white/90">
              {item.name}
              <span className="ml-2 text-white/55">× {item.quantity}</span>
            </span>
            <span className="shrink-0 font-semibold text-white/85">
              {formatPaise((item.price + item.fittingCharge) * item.quantity)}
            </span>
          </li>
        ))}
        {order.items.length > 4 && (
          <li className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-flame-300">
            + {order.items.length - 4} more line{order.items.length - 4 === 1 ? "" : "s"}
          </li>
        )}
      </ul>

      {(order.discount > 0 || order.taxRate > 0) && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-white/65">
          {order.discount > 0 && (
            <span className="font-semibold text-emerald-300">
              Coupon {order.couponCode}: − {formatPaise(order.discount)}
            </span>
          )}
          {order.taxRate > 0 && (
            <span>
              GST {order.taxRate}%:{" "}
              <span className="font-semibold text-white/85">{formatPaise(order.tax)}</span>
            </span>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.1] pt-4">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/65">
          Total{" "}
          <span className="ml-2 font-display text-[22px] font-bold normal-case tracking-normal text-flame-300">
            {formatPaise(order.total)}
          </span>
          {order.fitting > 0 && (
            <span className="ml-2 text-[12.5px] normal-case tracking-normal text-white/55">
              (incl. {formatPaise(order.fitting)} fitting)
            </span>
          )}
        </p>

        <div className="flex flex-wrap gap-2">
          <Link href={`/admin/orders/${order.id}`} className={ADMIN_BTN_GLASS}>
            Open Booking
          </Link>
          <a href={callHref} className={ADMIN_BTN_GLASS}>
            Call
          </a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={ADMIN_BTN_GLASS}>
            WhatsApp
          </a>
          {order.email && (
            <a href={`mailto:${order.email}`} className={ADMIN_BTN_GLASS}>
              Email
            </a>
          )}
        </div>
      </div>

      {order.notes && (
        <p className={cn(ADMIN_GLASS_INSET, "mt-4 px-4 py-3 text-[14px] leading-relaxed text-white/80")}>
          {order.notes}
        </p>
      )}
    </article>
  );
}

function BookingsSkeleton() {
  return (
    <div className="flex flex-col gap-3.5" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-20")} />
      <div className={cn(ADMIN_SKELETON, "h-10 w-96 rounded-full")} />
      {[0, 1, 2].map((row) => (
        <div key={row} className={cn(ADMIN_SKELETON, "h-[210px]")} />
      ))}
    </div>
  );
}
