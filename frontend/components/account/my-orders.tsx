import Image from "next/image";
import Link from "next/link";
import { formatPaise, formatStoreTime } from "@/lib/format";
import type { Order, OrderStatus, PublicUser } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Customer-facing wording: "NEW" says nothing to the person who booked. */
const STATUS: Record<OrderStatus, { label: string; tone: string }> = {
  NEW: { label: "Placed", tone: "border-flame-500/40 bg-flame-500/10 text-flame-200" },
  CONFIRMED: { label: "Confirmed", tone: "border-sky-400/35 bg-sky-400/10 text-sky-200" },
  READY: { label: "Ready for fitting", tone: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200" },
  COMPLETED: { label: "Completed", tone: "border-white/15 bg-white/[0.04] text-white/55" },
  CANCELLED: { label: "Cancelled", tone: "border-red-400/35 bg-red-400/10 text-red-200" },
};

function itemCount(order: Order): number {
  return order.items.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * The account screen's body: who is signed in, and every booking they placed.
 *
 * Each booking is a `<details>` so the list stays scannable — reference, status,
 * date and total in the row — while everything the customer might check
 * (products, quantities, fitting charge, coupon, GST) is one click away, with
 * no client JavaScript involved.
 */
export function MyOrders({
  user,
  orders,
}: {
  user: PublicUser;
  orders: Order[] | null;
}) {
  const first = user.name.trim().split(/\s+/)[0] || "there";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.09] bg-ink-900/40 px-4 py-3.5">
        <div className="min-w-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/30">
            Signed in as
          </p>
          <p className="mt-1 truncate text-[12.5px] text-white/80">
            {user.name} · <span className="text-white/45">{user.email}</span>
          </p>
        </div>
        <Link
          href="/shop"
          className="rounded-full border border-white/12 px-4 py-2 font-display text-[9.5px] font-medium uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
        >
          Keep shopping →
        </Link>
      </div>

      {orders === null ? (
        <p className="rounded-xl border border-amber-400/25 bg-amber-400/[0.05] px-4 py-3 text-[12px] leading-relaxed text-amber-100/80">
          We could not load your orders just now. Refresh the page in a moment — nothing has been
          lost.
        </p>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-8 text-center sm:p-12">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
            No orders yet
          </p>
          <h2 className="font-display mt-4 text-[clamp(1.5rem,2.8vw,2.2rem)] font-medium uppercase leading-[0.95]">
            Nothing booked <span className="text-flame-500">yet</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[12.5px] leading-relaxed text-white/45">
            Thanks for signing in, {first}. Anything you book from the shop lands here with its
            products, fitting charges and status.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-flame-500 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-ink-950 transition-colors duration-300 hover:bg-flame-400"
          >
            Browse the shop →
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-[15px] uppercase tracking-[0.12em] text-white/85">
              Order history
            </h2>
            <span className="text-[9.5px] uppercase tracking-[0.16em] text-white/30">
              {orders.length} booking{orders.length === 1 ? "" : "s"} · newest first
            </span>
          </div>

          <ul className="flex flex-col gap-2.5">
            {orders.map((order) => (
              <li key={order.id}>
                <OrderCard order={order} />
              </li>
            ))}
          </ul>

          <p className="text-[10px] leading-relaxed text-white/25">
            Payment is collected at the shop after fitment. The Hunterz team calls you to confirm
            the slot before anything is opened.
          </p>
        </>
      )}
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const status = STATUS[order.status];
  const count = itemCount(order);

  return (
    <details className="group rounded-xl border border-white/[0.09] bg-ink-900/40 transition-colors open:border-flame-500/30">
      <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-3 p-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-[14px] tracking-[0.1em] text-flame-300">
              {order.code}
            </span>
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.16em]",
                status.tone,
              )}
            >
              {status.label}
            </span>
            {order.couponCode && (
              <span className="rounded border border-emerald-400/25 bg-emerald-400/[0.07] px-1.5 py-0.5 text-[8px] uppercase tracking-[0.14em] text-emerald-200/90">
                {order.couponCode}
              </span>
            )}
          </span>

          <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-white/35">
            <span>{formatStoreTime(order.createdAt)}</span>
            <span aria-hidden>·</span>
            <span>
              {count} item{count === 1 ? "" : "s"}
            </span>
            {order.vehicle && (
              <>
                <span aria-hidden>·</span>
                <span className="truncate">{order.vehicle}</span>
              </>
            )}
          </span>
        </span>

        {order.items.length > 0 && (
          <span aria-hidden className="hidden items-center gap-1 sm:flex">
            {order.items.slice(0, 3).map((item) => (
              <span
                key={item.id}
                className="relative h-9 w-8 shrink-0 overflow-hidden rounded border border-white/10 bg-ink-950"
              >
                {item.image ? (
                  <Image src={item.image} alt="" fill sizes="32px" className="object-cover" />
                ) : null}
              </span>
            ))}
            {order.items.length > 3 && (
              <span className="text-[9px] uppercase tracking-[0.14em] text-white/30">
                +{order.items.length - 3}
              </span>
            )}
          </span>
        )}

        <span className="flex shrink-0 items-center gap-3">
          <span className="text-right">
            <span className="block text-[8px] uppercase tracking-[0.2em] text-white/25">Total</span>
            <span className="font-display text-[14px] text-white/85">{formatPaise(order.total)}</span>
          </span>
          <span
            aria-hidden
            className="text-[9px] text-white/30 transition-transform duration-300 group-open:rotate-180"
          >
            ▼
          </span>
        </span>
      </summary>

      <div className="border-t border-white/[0.07] p-4">
        <h3 className="text-[8.5px] font-semibold uppercase tracking-[0.26em] text-white/30">
          Products in this order
        </h3>

        <ul className="mt-2 divide-y divide-white/[0.06]">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-2.5">
              <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded border border-white/10 bg-ink-950">
                {item.image ? (
                  <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center">
                    <Image
                      src="/hunterz-logo.png"
                      alt=""
                      width={882}
                      height={784}
                      className="h-6 w-auto opacity-25"
                    />
                  </span>
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] text-white/80">{item.name}</span>
                <span className="mt-0.5 block text-[9.5px] uppercase tracking-[0.14em] text-white/30">
                  {formatPaise(item.price)} × {item.quantity}
                  {item.fittingCharge > 0
                    ? ` · + ${formatPaise(item.fittingCharge)} fitting each`
                    : " · fitting included"}
                </span>
              </span>

              <span className="shrink-0 font-display text-[13px] text-flame-300">
                {formatPaise((item.price + item.fittingCharge) * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-3 text-[11.5px]">
          <div className="flex justify-between text-white/45">
            <dt>Products</dt>
            <dd className="text-white/70">{formatPaise(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between text-white/45">
            <dt>Fitting</dt>
            <dd className="text-white/70">
              {order.fitting > 0 ? formatPaise(order.fitting) : "Included"}
            </dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-300/85">
              <dt>Coupon {order.couponCode}</dt>
              <dd>− {formatPaise(order.discount)}</dd>
            </div>
          )}
          {order.tax > 0 && (
            <div className="flex justify-between text-white/45">
              <dt>GST {order.taxRate}%</dt>
              <dd className="text-white/70">{formatPaise(order.tax)}</dd>
            </div>
          )}
          <div className="flex items-baseline justify-between border-t border-white/10 pt-2 text-white/60">
            <dt className="font-display text-[9.5px] uppercase tracking-[0.2em]">Total payable</dt>
            <dd className="font-display text-[16px] text-flame-300">{formatPaise(order.total)}</dd>
          </div>
        </dl>

        {order.notes && (
          <p className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[11px] leading-relaxed text-white/45">
            “{order.notes}”
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Link
            href={`/booking/${order.code}`}
            className="rounded-full border border-white/12 px-4 py-2 font-display text-[9.5px] font-medium uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
          >
            Open booking →
          </Link>
          <a
            href={`https://wa.me/919959895500?text=${encodeURIComponent(
              `Hi Hunterz, this is about my order ${order.code}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/12 px-4 py-2 font-display text-[9.5px] font-medium uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
          >
            Ask on WhatsApp ↗
          </a>
        </div>
      </div>
    </details>
  );
}

/** Anonymous visitor: an order history needs an account to hang it on. */
export function SignedOutPanel() {
  const next = encodeURIComponent("/account");

  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-8 sm:p-10">
      <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
        Your account
      </p>
      <h2 className="font-display mt-4 text-[clamp(1.5rem,2.8vw,2.2rem)] font-medium uppercase leading-[0.95]">
        Sign in to see <span className="text-flame-500">your orders</span>
      </h2>
      <p className="mt-4 max-w-lg text-[12.5px] leading-relaxed text-white/45">
        Orders are filed under your account, so signing in is how we show the products you booked,
        what each fitting cost and where the job stands. Your cart stays saved on this device either
        way.
      </p>

      <ul className="mt-5 grid gap-2 text-[11px] text-white/40 sm:grid-cols-3">
        {[
          "Every booking with its products",
          "Fitting status, updated by the shop",
          "No retyping details next time",
        ].map((line) => (
          <li key={line} className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
            {line}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link
          href={`/login?next=${next}`}
          className="inline-flex items-center gap-2 rounded-full bg-flame-500 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-ink-950 transition-colors duration-300 hover:bg-flame-400"
        >
          Sign in →
        </Link>
        <Link
          href={`/signup?next=${next}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 hover:border-flame-500/45 hover:text-flame-200"
        >
          Create an account
        </Link>
      </div>
    </div>
  );
}

export function OrdersSkeleton() {
  return (
    <div className="flex flex-col gap-2.5" aria-hidden>
      <div className="h-16 animate-pulse rounded-xl border border-border bg-ink-900/40" />
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          className="h-[86px] animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}
