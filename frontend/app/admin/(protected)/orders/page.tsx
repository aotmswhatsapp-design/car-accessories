import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { EmptyState, Notice, PageHeader } from "@/components/admin/panel";
import { getAdminSummary, getOrders } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import { ORDER_STATUSES, type Order, type OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Bookings | Hunterz Admin",
  robots: { index: false, follow: false },
};

/** wa.me wants digits with a country code; a 10-digit Indian number gets 91. */
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
}

function isStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && (ORDER_STATUSES as readonly string[]).includes(value);
}

export default function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Storefront"
        title="Bookings"
        description="Every cart that was checked out on the website. Ring the customer, confirm the fitment, then move the booking along. Nothing here is charged online — payment happens at the store."
      />

      <Suspense fallback={<BookingsSkeleton />}>
        <Bookings searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Bookings({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.status) ? params.status[0] : params.status;
  const status = isStatus(raw) ? raw : undefined;

  const [summary, orders] = await Promise.all([getAdminSummary(), getOrders(status)]);

  if (!orders) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  const tabs = [
    { key: undefined as OrderStatus | undefined, label: "All", count: summary?.orders.total },
    ...ORDER_STATUSES.map((value) => ({
      key: value as OrderStatus | undefined,
      label: value,
      count: summary?.orders.byStatus[value],
    })),
  ];

  return (
    <div className="flex flex-col gap-5">
      <nav aria-label="Filter by status" className="flex flex-wrap gap-1.5">
        {tabs.map((tab) => {
          const active = tab.key === status;
          const href = tab.key ? `/admin/orders?status=${tab.key}` : "/admin/orders";

          return (
            <Link
              key={tab.label}
              href={href}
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

      {orders.length === 0 ? (
        <EmptyState title={status ? `No ${status.toLowerCase()} bookings` : "No bookings yet"}>
          {status
            ? "Nothing in this stage right now. Switch back to All to see the whole queue."
            : "When a customer checks out from the shop, the booking appears here with its items, total and contact number."}
        </EmptyState>
      ) : (
        <ul className="flex flex-col gap-2">
          {orders.map((order) => (
            <li key={order.id}>
              <OrderCard order={order} />
            </li>
          ))}
        </ul>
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
            <span className="rounded border border-flame-500/30 bg-flame-500/[0.08] px-1.5 py-0.5 font-display text-[9.5px] tracking-[0.14em] text-flame-300">
              {order.code}
            </span>
            <h3 className="text-[14px] font-medium text-white/90">{order.name}</h3>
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
      </div>

      <ul className="mt-3 space-y-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5">
        {order.items.map((item) => (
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
            <span className="ml-2 text-[9px] text-white/25">incl. {formatPaise(order.fitting)} fitting</span>
          )}
        </p>

        <div className="flex flex-wrap gap-2">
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
