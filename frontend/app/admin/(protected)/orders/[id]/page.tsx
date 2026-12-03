import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { InternalNotes } from "@/components/admin/internal-notes";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getOrder } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Booking | Hunterz Admin",
  robots: { index: false, follow: false },
};

/** wa.me wants digits with a country code; a 10-digit Indian number gets 91. */
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const action =
  "rounded-full border border-white/10 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-white/55 transition-colors duration-200 hover:border-flame-500/45 hover:text-flame-200";

export default function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="flex flex-col gap-8">
      <Suspense fallback={<BookingSkeleton />}>
        <Booking params={params} />
      </Suspense>
    </div>
  );
}

async function Booking({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrder(id);

  if (!order) {
    return (
      <div className="flex flex-col gap-4">
        <Notice>
          That booking could not be loaded. It may have been removed, or the API did not answer.
          Check the backend on port 4000 and reload.
        </Notice>
        <Link
          href="/admin/orders"
          className="text-[10px] uppercase tracking-[0.18em] text-flame-300/80 transition-colors hover:text-flame-200"
        >
          ← All bookings
        </Link>
      </div>
    );
  }

  const callHref = `tel:${order.phone.replace(/[^\d+]/g, "")}`;
  const whatsappHref = `https://wa.me/${whatsappNumber(order.phone)}?text=${encodeURIComponent(
    `Hi ${order.name}, this is Hunterz Car Accessories about your booking ${order.code}.`,
  )}`;
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const preTax = order.subtotal + order.fitting - order.discount;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Booking"
        title={order.code}
        description={`${order.name} · placed ${formatStoreTime(order.createdAt)} · ${itemCount} item${itemCount === 1 ? "" : "s"} · payment at the store`}
        action={
          <div className="flex flex-col items-end gap-2">
            <OrderStatusSelect id={order.id} status={order.status} />
            <Link
              href="/admin/orders"
              className="text-[9.5px] uppercase tracking-[0.18em] text-white/35 transition-colors hover:text-flame-200"
            >
              ← All bookings
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start">
        <div className="flex flex-col gap-4">
          <section className="rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
                Items
              </h2>
              <span className="text-[9px] uppercase tracking-[0.14em] text-white/25">
                Prices frozen at booking
              </span>
            </div>

            <ul className="mt-3 divide-y divide-white/[0.06]">
              {order.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13px] text-white/85">{item.name}</p>
                    <p className="text-[10.5px] text-white/35">
                      {formatPaise(item.price)} + {formatPaise(item.fittingCharge)} fitting · ×{" "}
                      {item.quantity}
                    </p>
                  </div>
                  <span className="font-display text-[13px] text-white/70">
                    {formatPaise((item.price + item.fittingCharge) * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-3 text-[12px]">
              <Line label="Parts" value={formatPaise(order.subtotal)} muted />
              {order.fitting > 0 && (
                <Line label="Fitting" value={formatPaise(order.fitting)} muted />
              )}
              {order.discount > 0 && (
                <Line
                  label={`Coupon ${order.couponCode ?? ""}`.trim()}
                  value={`− ${formatPaise(order.discount)}`}
                  tone="emerald"
                />
              )}
              {order.discount > 0 && (
                <Line label="Taxable amount" value={formatPaise(preTax)} muted />
              )}
              {order.taxRate > 0 && (
                <Line label={`GST ${order.taxRate}%`} value={formatPaise(order.tax)} muted />
              )}
              <div className="flex items-center justify-between border-t border-white/[0.07] pt-2">
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Total payable
                </dt>
                <dd className="font-display text-[20px] leading-none text-flame-300">
                  {formatPaise(order.total)}
                </dd>
              </div>
            </dl>
          </section>

          {order.notes && (
            <section className="rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
              <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
                Customer notes
              </h2>
              <p className="mt-2 whitespace-pre-line text-[12.5px] leading-relaxed text-white/65">
                {order.notes}
              </p>
            </section>
          )}

          <InternalNotes id={order.id} notes={order.internalNotes} />
        </div>

        <div className="flex flex-col gap-4">
          <section className="rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flame-500/15 font-display text-[13px] text-flame-200">
                {initials(order.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium text-white/90">{order.name}</p>
                <p className="truncate text-[11px] text-white/35">{order.email ?? "No email"}</p>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 text-[12px]">
              <p className="flex items-center justify-between gap-3">
                <span className="text-[9.5px] uppercase tracking-[0.16em] text-white/30">Phone</span>
                <a href={callHref} className="text-white/80 transition-colors hover:text-flame-300">
                  {order.phone}
                </a>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-[9.5px] uppercase tracking-[0.16em] text-white/30">
                  Vehicle
                </span>
                <span className="text-white/70">{order.vehicle ?? "—"}</span>
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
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

            <div className="mt-3 border-t border-white/[0.07] pt-3">
              <Link
                href={`/admin/orders?q=${encodeURIComponent(order.phone)}`}
                className="text-[9.5px] uppercase tracking-[0.16em] text-white/35 transition-colors hover:text-flame-200"
              >
                All bookings on this number ↗
              </Link>
            </div>
          </section>

          <section className="rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
            <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
              Booking record
            </h2>

            <dl className="mt-3 space-y-2 text-[12px]">
              <Meta label="Placed">{formatStoreTime(order.createdAt)}</Meta>
              <Meta label="Last update">{formatStoreTime(order.updatedAt)}</Meta>
              <Meta label="Handled by">{order.handledBy ?? "Not opened yet"}</Meta>
              <Meta label="Stock held">{order.stockReduced ? "Yes — units reserved" : "No"}</Meta>
              {order.couponCode && <Meta label="Coupon">{order.couponCode}</Meta>}
              <Meta label="GST rate">{order.taxRate > 0 ? `${order.taxRate}%` : "Off"}</Meta>
            </dl>

            <div className="mt-3 border-t border-white/[0.07] pt-3">
              <Link
                href="/admin/orders/new"
                className="text-[9.5px] uppercase tracking-[0.16em] text-flame-300/80 transition-colors hover:text-flame-200"
              >
                Add another booking ↗
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Line({
  label,
  value,
  muted = false,
  tone,
}: {
  label: string;
  value: string;
  muted?: boolean;
  tone?: "emerald";
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className={muted ? "text-white/40" : "text-white/70"}>{label}</dt>
      <dd
        className={
          tone === "emerald" ? "text-emerald-300/85" : muted ? "text-white/55" : "text-white/80"
        }
      >
        {value}
      </dd>
    </div>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-[9.5px] uppercase tracking-[0.16em] text-white/30">{label}</dt>
      <dd className="text-right text-white/70">{children}</dd>
    </div>
  );
}

function BookingSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden>
      <div className="h-20 animate-pulse rounded-xl border border-border bg-ink-900/40" />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="h-[380px] animate-pulse rounded-xl border border-border bg-ink-900/40" />
        <div className="h-[300px] animate-pulse rounded-xl border border-border bg-ink-900/40" />
      </div>
    </div>
  );
}
