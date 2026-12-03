"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { useCart } from "@/lib/cart";
import { formatPaise } from "@/lib/format";
import type { Order, PublicUser } from "@/lib/types";

const field =
  "w-full border border-white/10 bg-white/[0.02] px-3.5 py-3 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-300 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12.5px]";

const labelClass = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

const EMPTY_FORM = { name: "", phone: "", email: "", vehicle: "", notes: "" };

/** What the API answered when the cart asked about a code. `base` freezes the
 * cart total it was priced against, so a quantity change invalidates it. */
type AppliedCoupon = {
  code: string;
  description: string | null;
  discount: number;
  base: number;
};

/**
 * Cart + booking form. The cart lives in localStorage and stays open to anyone;
 * placing the order needs an account, which is what files the booking under
 * "My orders" and tells the shop who to call. The order itself is written by
 * the API, which re-reads every price. On success the cart is cleared and the
 * customer lands on `/booking/<code>`.
 */
export function CartView({ viewer }: { viewer: PublicUser | null }) {
  const router = useRouter();
  const { items, count, subtotal, fitting, total, setQuantity, remove, clear } = useCart();

  // A signed-in shopper should not retype what the account already knows.
  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    name: viewer?.name ?? "",
    phone: viewer?.phone ?? "",
    email: viewer?.email ?? "",
  }));
  /** Set when the API refuses the booking: the session ended mid-checkout. */
  const [needsAuth, setNeedsAuth] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  /** Names of the lines the catalogue dropped; shown, never dropped silently. */
  const [removed, setRemoved] = useState<string[]>([]);

  const [taxRate, setTaxRate] = useState(0);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [couponBusy, setCouponBusy] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);

  // The GST rate lives in the admin settings; the cart only mirrors it so the
  // customer sees the same total the API will charge.
  useEffect(() => {
    let alive = true;

    apiFetch<{ tax: { enabled: boolean; ratePercent: number } }>("/settings/storefront")
      .then((data) => {
        if (alive && data.tax.enabled) setTaxRate(data.tax.ratePercent);
      })
      .catch(() => {
        // A missing rate shows no GST line; the booking still prices itself.
      });

    return () => {
      alive = false;
    };
  }, []);

  /**
   * The cart is a copy in localStorage, so a product the shop deletes (or
   * unpublishes) stays in it until it is compared with the live table. Runs
   * whenever the line-up changes; an API failure leaves the cart untouched
   * because checkout re-checks every id before it writes the booking.
   */
  const checkedRef = useRef("");

  useEffect(() => {
    const lineUp = items.map((item) => item.productId).join(",");

    if (!lineUp || checkedRef.current === lineUp) return;
    checkedRef.current = lineUp;

    let alive = true;

    apiFetch<{ available: string[] }>("/products/availability", {
      method: "POST",
      body: JSON.stringify({ ids: lineUp.split(",") }),
    })
      .then((data) => {
        if (!alive) return;

        const available = new Set(data.available);
        const gone = items.filter((item) => !available.has(item.productId));
        if (gone.length === 0) return;

        for (const item of gone) remove(item.productId);
        setRemoved((previous) => [...new Set([...previous, ...gone.map((item) => item.name)])]);
      })
      .catch(() => {
        // Offline or API down: keep the cart as it is.
      });

    return () => {
      alive = false;
    };
  }, [items, remove]);

  const applied = coupon && coupon.base === total ? coupon : null;
  const discount = applied?.discount ?? 0;
  const taxable = Math.max(0, total - discount);
  const tax = taxRate > 0 ? Math.round((taxable * taxRate) / 100) : 0;
  const payable = taxable + tax;

  const applyCoupon = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (couponBusy) return;

    const code = couponInput.trim();
    if (!code) return;

    setCouponBusy(true);
    setCouponError(null);

    try {
      const data = await apiFetch<{
        coupon: { code: string; description: string | null; discount: number };
      }>("/coupons/validate", {
        method: "POST",
        body: JSON.stringify({ code, base: total }),
      });

      setCoupon({ ...data.coupon, base: total });
      setCouponInput("");
    } catch (caught) {
      setCouponError(
        caught instanceof ApiRequestError
          ? caught.message
          : "Could not check that code. Try again.",
      );
    } finally {
      setCouponBusy(false);
    }
  };

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((previous) => ({ ...previous, [key]: event.target.value }));

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving || items.length === 0) return;

    setSaving(true);
    setError(null);
    setFieldErrors({});

    try {
      const { order } = await apiFetch<{ order: Order }>("/orders", {
        method: "POST",
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          ...(form.email.trim() ? { email: form.email.trim() } : {}),
          ...(form.vehicle.trim() ? { vehicle: form.vehicle.trim() } : {}),
          ...(form.notes.trim() ? { notes: form.notes.trim() } : {}),
          ...(applied ? { couponCode: applied.code } : {}),
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        }),
      });

      clear();
      router.push(`/booking/${order.code}`);
    } catch (caught) {
      // The cookie expired while the cart sat open. The API is the authority on
      // who may book, so the fix is to ask them to sign in again, not to retry.
      if (caught instanceof ApiRequestError && caught.status === 401) {
        setNeedsAuth(true);
        setSaving(false);
        return;
      }

      if (caught instanceof ApiRequestError) {
        setError(caught.message);
        setFieldErrors(caught.fieldErrors());
      } else {
        setError("Something went wrong while placing the booking. Please try again.");
      }
      setSaving(false);
    }
  };

  if (count === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-8 text-center sm:p-12">
        {removed.length > 0 && (
          <div className="mb-6 text-left">
            <RemovedNotice names={removed} />
          </div>
        )}
        <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
          Your cart is empty
        </p>
        <h2 className="font-display mt-4 text-[clamp(1.6rem,3vw,2.4rem)] font-medium uppercase leading-[0.95]">
          Nothing booked <span className="text-flame-500">yet</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[12.5px] leading-relaxed text-white/45">
          Browse the shop, add what your car needs, then come back here to pick a fitting slot.
          Every product can be fitted in our Vijayawada workshop.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-flame-500 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-ink-950 transition-colors duration-300 hover:bg-flame-400"
          >
            Browse the shop →
          </Link>
          <Link
            href="/#enquiry"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 hover:border-flame-500/45 hover:text-flame-200"
          >
            Ask for a recommendation
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        {removed.length > 0 && (
          <div className="mb-4">
            <RemovedNotice names={removed} />
          </div>
        )}

        <ul className="divide-y divide-white/[0.07] border-y border-white/10">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-4 py-4">
              <Link
                href={`/shop/${item.slug}`}
                className="relative h-24 w-20 shrink-0 overflow-hidden border border-white/10 bg-ink-900"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <span className="absolute inset-0 grid place-items-center">
                    <Image
                      src="/hunterz-logo.png"
                      alt=""
                      width={882}
                      height={784}
                      className="h-8 w-auto opacity-25"
                    />
                  </span>
                )}
              </Link>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-[12.5px] font-medium uppercase leading-snug tracking-[0.05em] text-white/85">
                      <Link href={`/shop/${item.slug}`} className="hover:text-white">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-white/30">
                      {item.fittingCharge > 0
                        ? `+ ${formatPaise(item.fittingCharge)} fitting each`
                        : "Fitting included"}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => remove(item.productId)}
                    className="shrink-0 text-[9px] uppercase tracking-[0.16em] text-white/30 transition-colors hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-full border border-white/12">
                    <button
                      type="button"
                      aria-label={`One less ${item.name}`}
                      onClick={() => setQuantity(item.productId, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="grid h-8 w-8 place-items-center text-white/55 transition-colors hover:text-flame-300 disabled:opacity-30"
                    >
                      −
                    </button>
                    <span className="min-w-7 text-center font-display text-[12px] text-white/85">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`One more ${item.name}`}
                      onClick={() => setQuantity(item.productId, item.quantity + 1)}
                      disabled={item.quantity >= item.maxQuantity}
                      className="grid h-8 w-8 place-items-center text-white/55 transition-colors hover:text-flame-300 disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-display text-[14px] text-flame-300">
                    {formatPaise((item.price + item.fittingCharge) * item.quantity)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/shop"
            className="font-display text-[10px] font-medium uppercase tracking-[0.22em] text-white/50 transition-colors duration-300 hover:text-flame-300"
          >
            ← Keep shopping
          </Link>
          <button
            type="button"
            onClick={clear}
            className="text-[9px] uppercase tracking-[0.18em] text-white/30 transition-colors hover:text-red-300"
          >
            Empty the cart
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-white/[0.08] bg-ink-900/40 p-4 text-[11px] leading-relaxed text-white/40">
          Fitting happens at Siddhartha Nagar, Vijayawada. We call you to confirm the slot, the
          vehicle match and the final price before opening any box.
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-ink-800/70 via-ink-900/60 to-ink-950/50 p-5 sm:p-6">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent"
            />

            <h2 className="text-[9px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
              Booking summary
            </h2>

            <dl className="mt-5 space-y-2.5 text-[12px]">
              <div className="flex items-baseline justify-between gap-3 text-white/55">
                <dt>Subtotal</dt>
                <dd className="text-white/80">{formatPaise(subtotal)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-white/55">
                <dt>Fitting</dt>
                <dd className="text-white/80">{fitting > 0 ? formatPaise(fitting) : "Included"}</dd>
              </div>
              {discount > 0 && (
                <div className="flex items-baseline justify-between gap-3 text-emerald-300/85">
                  <dt>Coupon {applied?.code}</dt>
                  <dd>− {formatPaise(discount)}</dd>
                </div>
              )}
              {taxRate > 0 && (
                <div className="flex items-baseline justify-between gap-3 text-white/55">
                  <dt>GST {taxRate}%</dt>
                  <dd className="text-white/80">{formatPaise(tax)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-3 border-t border-white/10 pt-3">
                <dt className="font-display text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Total payable
                </dt>
                <dd className="font-display text-[20px] leading-none text-flame-300">
                  {formatPaise(payable)}
                </dd>
              </div>
            </dl>

            {applied ? (
              <div className="mt-4 flex items-start justify-between gap-3 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.06] px-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-[9.5px] uppercase tracking-[0.16em] text-emerald-200/90">
                    {applied.code} applied
                  </p>
                  {applied.description && (
                    <p className="mt-1 text-[10.5px] leading-relaxed text-white/40">
                      {applied.description}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCoupon(null);
                    setCouponError(null);
                  }}
                  className="shrink-0 text-[9px] uppercase tracking-[0.14em] text-white/35 transition-colors hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={applyCoupon} className="mt-4">
                <label htmlFor="cart-coupon" className={labelClass}>
                  Coupon code
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="cart-coupon"
                    value={couponInput}
                    onChange={(event) => setCouponInput(event.target.value.toUpperCase())}
                    placeholder="LAUNCH10"
                    autoComplete="off"
                    className={`${field} uppercase tracking-[0.12em]`}
                  />
                  <button
                    type="submit"
                    disabled={couponBusy || !couponInput.trim()}
                    className="shrink-0 border border-flame-500/45 bg-flame-500/10 px-4 text-[9.5px] font-medium uppercase tracking-[0.14em] text-flame-200 transition-colors duration-300 hover:bg-flame-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {couponBusy ? "…" : "Apply"}
                  </button>
                </div>
                {couponError && (
                  <p role="alert" className="mt-1.5 text-[9.5px] text-red-300/85">
                    {couponError}
                  </p>
                )}
                {coupon && !applied && (
                  <p className="mt-1.5 text-[9.5px] text-amber-200/80">
                    The cart changed — apply {coupon.code} again to refresh the discount.
                  </p>
                )}
              </form>
            )}

            <p className="mt-3 text-[9.5px] leading-relaxed text-white/30">
              No online payment — pay at the store after the fitment is confirmed. GST is added on
              the amount after any coupon.
            </p>

            {viewer && !needsAuth && (
              <p className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-[9px] uppercase tracking-[0.16em] text-white/30">
                <span className="min-w-0 truncate">Booking as {viewer.email}</span>
                <Link
                  href="/account"
                  className="shrink-0 text-flame-300/85 transition-colors hover:text-flame-200"
                >
                  My orders →
                </Link>
              </p>
            )}

            {!viewer || needsAuth ? (
              <SignInToOrder expired={needsAuth} />
            ) : (
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="cart-name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="cart-name"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Enter your name"
                  className={`${field} mt-2`}
                  aria-invalid={Boolean(fieldErrors.name)}
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-[9.5px] text-red-300/85">{fieldErrors.name}</p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cart-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="cart-phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+91 …"
                    className={`${field} mt-2`}
                    aria-invalid={Boolean(fieldErrors.phone)}
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-[9.5px] text-red-300/85">{fieldErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cart-vehicle" className={labelClass}>
                    Vehicle
                  </label>
                  <input
                    id="cart-vehicle"
                    name="vehicle"
                    value={form.vehicle}
                    onChange={update("vehicle")}
                    placeholder="e.g. Mahindra Thar"
                    className={`${field} mt-2`}
                    aria-invalid={Boolean(fieldErrors.vehicle)}
                  />
                  {fieldErrors.vehicle && (
                    <p className="mt-1 text-[9.5px] text-red-300/85">{fieldErrors.vehicle}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="cart-email" className={labelClass}>
                  Email <span className="normal-case tracking-normal text-white/20">(optional)</span>
                </label>
                <input
                  id="cart-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  className={`${field} mt-2`}
                  aria-invalid={Boolean(fieldErrors.email)}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-[9.5px] text-red-300/85">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="cart-notes" className={labelClass}>
                  Anything we should know?{" "}
                  <span className="normal-case tracking-normal text-white/20">(optional)</span>
                </label>
                <textarea
                  id="cart-notes"
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={update("notes")}
                  placeholder="Colour preference, preferred day, existing audio setup…"
                  className={`${field} mt-2 resize-none leading-relaxed`}
                  aria-invalid={Boolean(fieldErrors.notes)}
                />
                {fieldErrors.notes && (
                  <p className="mt-1 text-[9.5px] text-red-300/85">{fieldErrors.notes}</p>
                )}
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2.5 text-[11px] leading-relaxed text-red-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={saving}
                className="group relative flex w-full items-center justify-between overflow-hidden bg-flame-500 px-5 py-3.5 text-left transition-colors duration-300 hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative font-display text-[11.5px] font-medium uppercase tracking-[0.16em] text-ink-950">
                  {saving ? "Placing booking…" : "Confirm booking"}
                </span>
                <span className="relative text-[13px] text-ink-950">
                  {saving ? "…" : "→"}
                </span>
              </button>

              <p className="text-center text-[9px] leading-relaxed text-white/25">
                One tap books the fitting slot. The Hunterz team calls you back to confirm.
              </p>
            </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Where the booking form would be, for a visitor without an account — or a
 * customer whose session expired while the cart sat open. Filling the cart and
 * the summary above stay usable; only the last step needs an identity.
 */
function SignInToOrder({ expired }: { expired: boolean }) {
  const next = encodeURIComponent("/cart");

  return (
    <div className="mt-6 rounded-xl border border-flame-500/30 bg-flame-500/[0.05] p-4">
      <p className="text-[8.5px] font-semibold uppercase tracking-[0.3em] text-flame-300/90">
        One step before booking
      </p>
      <h3 className="font-display mt-2.5 text-[17px] uppercase leading-none tracking-[0.04em] text-white/90">
        Sign in to place this order
      </h3>
      <p className="mt-3 text-[11.5px] leading-relaxed text-white/45">
        {expired
          ? "Your session ended while the cart was open. Sign in again to confirm — nothing in your cart was lost."
          : "Browse and fill the cart freely. Placing the order needs an account, so the booking follows you into My orders and the shop knows who to call."}
      </p>

      <div className="mt-4 flex flex-col gap-2">
        <Link
          href={`/login?next=${next}`}
          className="flex items-center justify-between rounded-lg bg-flame-500 px-4 py-3 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-950 transition-colors duration-300 hover:bg-flame-400"
        >
          Sign in
          <span aria-hidden>→</span>
        </Link>
        <Link
          href={`/signup?next=${next}`}
          className="flex items-center justify-between rounded-lg border border-white/12 px-4 py-3 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/65 transition-colors duration-300 hover:border-flame-500/45 hover:text-flame-200"
        >
          Create an account
          <span aria-hidden>+</span>
        </Link>
      </div>

      <p className="mt-3 text-center text-[9px] leading-relaxed text-white/25">
        Your cart is saved on this device and will still be here afterwards.
      </p>
    </div>
  );
}

/**
 * Says which lines left the cart and why. A cart that quietly loses an item
 * reads as a glitch; naming the product reads as the shop being straight.
 */
function RemovedNotice({ names }: { names: string[] }) {
  const single = names.length === 1;

  return (
    <p
      role="status"
      className="rounded-lg border border-amber-400/25 bg-amber-400/[0.07] px-3 py-2.5 text-[11px] leading-relaxed text-amber-100/85"
    >
      {names.join(", ")} {single ? "is" : "are"} no longer sold and {single ? "was" : "were"}{" "}
      removed from your cart.
    </p>
  );
}
