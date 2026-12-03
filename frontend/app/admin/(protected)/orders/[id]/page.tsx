import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import {
  ADMIN_BTN_GLASS,
  ADMIN_GLASS_CARD,
  ADMIN_LINK_DECOR,
  ADMIN_SECTION_HEADING,
  ADMIN_SKELETON,
} from "@/components/admin/admin-ui";
import { InternalNotes } from "@/components/admin/internal-notes";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getOrder } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Booking | Hunterz Admin",
  robots: { index: false, follow: false },
};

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
        <Link href="/admin/orders" className={cn(ADMIN_LINK_DECOR, "text-[14px] uppercase tracking-[0.12em]")}>
          ← All Orders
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
        eyebrow="Order Details"
        title={order.code}
        description={`${order.name} · placed ${formatStoreTime(order.createdAt)} · ${itemCount} item${itemCount === 1 ? "" : "s"} · payment at the store`}
        action={
          <div className="flex flex-col items-end gap-3">
            <OrderStatusSelect id={order.id} status={order.status} />
            <Link
              href="/admin/orders"
              className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.14em]")}
            >
              ← All Orders
            </Link>
          </div>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-start">
        <div className="flex flex-col gap-5">
          <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
            <div className="flex items-center justify-between gap-3">
              <h2 className={ADMIN_SECTION_HEADING}>Items</h2>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
                Prices frozen at booking
              </span>
            </div>

            <ul className="mt-4 divide-y divide-white/[0.1]">
              {order.items.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[16px] font-semibold text-white">{item.name}</p>
                    <p className="mt-0.5 text-[13.5px] text-white/60">
                      {formatPaise(item.price)} + {formatPaise(item.fittingCharge)} fitting · ×{" "}
                      {item.quantity}
                    </p>
                  </div>
                  <span className="font-display text-[16px] font-bold text-white/90">
                    {formatPaise((item.price + item.fittingCharge) * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 border-t border-white/[0.12] pt-4 text-[14.5px]">
              <Line label="Parts" value={formatPaise(order.subtotal)} muted />
              {order.fitting > 0 && <Line label="Fitting" value={formatPaise(order.fitting)} muted />}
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
              <div className="flex items-center justify-between border-t border-white/[0.12] pt-3">
                <dt className="text-[13px] font-bold uppercase tracking-[0.16em] text-white/75">
                  Total payable
                </dt>
                <dd className="font-display text-[26px] font-bold leading-none text-flame-300">
                  {formatPaise(order.total)}
                </dd>
              </div>
            </dl>
          </section>

          {order.notes && (
            <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
              <h2 className={ADMIN_SECTION_HEADING}>Customer Notes</h2>
              <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-white/80">
                {order.notes}
              </p>
            </section>
          )}

          <InternalNotes id={order.id} notes={order.internalNotes} />
        </div>

        <div className="flex flex-col gap-5">
          <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
            <div className="flex items-center gap-3.5">
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full border border-flame-400/50 bg-flame-500/20 font-display text-[16px] font-bold text-flame-100">
                {initials(order.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[17px] font-bold text-white">{order.name}</p>
                <p className="truncate text-[13.5px] text-white/60">{order.email ?? "No email"}</p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-[14.5px]">
              <p className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/55">
                  Phone
                </span>
                <a href={callHref} className={ADMIN_LINK_DECOR}>
                  {order.phone}
                </a>
              </p>
              <p className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/55">
                  Vehicle
                </span>
                <span className="font-medium text-white/85">{order.vehicle ?? "—"}</span>
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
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

            <div className="mt-4 border-t border-white/[0.1] pt-3.5">
              <Link
                href={`/admin/orders?q=${encodeURIComponent(order.phone)}`}
                className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.12em]")}
              >
                All bookings on this number ↗
              </Link>
            </div>
          </section>

          <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
            <h2 className={ADMIN_SECTION_HEADING}>Booking Record</h2>

            <dl className="mt-4 space-y-2.5 text-[14px]">
              <Meta label="Placed">{formatStoreTime(order.createdAt)}</Meta>
              <Meta label="Last update">{formatStoreTime(order.updatedAt)}</Meta>
              <Meta label="Handled by">{order.handledBy ?? "Not opened yet"}</Meta>
              <Meta label="Stock held">{order.stockReduced ? "Yes — units reserved" : "No"}</Meta>
              {order.couponCode && <Meta label="Coupon">{order.couponCode}</Meta>}
              <Meta label="GST rate">{order.taxRate > 0 ? `${order.taxRate}%` : "Off"}</Meta>
            </dl>

            <div className="mt-4 border-t border-white/[0.1] pt-3.5">
              <Link
                href="/admin/orders/new"
                className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.12em]")}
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
      <dt className={muted ? "text-white/65" : "text-white/90"}>{label}</dt>
      <dd
        className={
          tone === "emerald"
            ? "font-semibold text-emerald-300"
            : muted
              ? "font-medium text-white/80"
              : "font-semibold text-white"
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
      <dt className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/55">{label}</dt>
      <dd className="text-right font-medium text-white/90">{children}</dd>
    </div>
  );
}

function BookingSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-24")} />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className={cn(ADMIN_SKELETON, "h-[420px]")} />
        <div className={cn(ADMIN_SKELETON, "h-[340px]")} />
      </div>
    </div>
  );
}
