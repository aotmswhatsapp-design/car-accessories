"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise } from "@/lib/format";
import type { Order, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

const field =
  "mt-1.5 w-full rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-200 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12.5px]";

const label = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

const panel = "rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5";

type Line = { key: number; productId: string; quantity: number };

/**
 * Counter booking. The browser never sends money: products, fitting and GST
 * are priced again by the API when the booking is written, exactly like the
 * storefront cart. `CONFIRMED` also reserves the stock immediately.
 */
export function ManualOrderForm({
  products,
  taxRate,
}: {
  products: Product[];
  taxRate: number;
}) {
  const router = useRouter();
  const nextKey = React.useRef(2);

  const [customer, setCustomer] = React.useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    notes: "",
    internalNotes: "",
  });
  const [status, setStatus] = React.useState<"NEW" | "CONFIRMED">("NEW");
  const [lines, setLines] = React.useState<Line[]>([{ key: 1, productId: "", quantity: 1 }]);
  const [busy, setBusy] = React.useState(false);
  const [banner, setBanner] = React.useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  const setCustomerField =
    (key: keyof typeof customer) =>
    (value: string) =>
      setCustomer((previous) => ({ ...previous, [key]: value }));

  const addLine = () => {
    const key = nextKey.current;
    nextKey.current += 1;
    setLines((previous) => [...previous, { key, productId: "", quantity: 1 }]);
  };

  const removeLine = (key: number) => {
    setLines((previous) => (previous.length === 1 ? previous : previous.filter((line) => line.key !== key)));
  };

  const patchLine = (key: number, patch: Partial<Pick<Line, "productId" | "quantity">>) => {
    setLines((previous) =>
      previous.map((line) => (line.key === key ? { ...line, ...patch } : line)),
    );
  };

  const byId = React.useMemo(() => new Map(products.map((product) => [product.id, product])), [products]);

  const priced = React.useMemo(
    () =>
      lines.flatMap((line) => {
        const product = byId.get(line.productId);
        return product ? [{ product, quantity: Math.max(1, line.quantity) }] : [];
      }),
    [lines, byId],
  );

  const subtotal = priced.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const fitting = priced.reduce((sum, line) => sum + line.product.fittingCharge * line.quantity, 0);
  const tax = Math.round(((subtotal + fitting) * taxRate) / 100);
  const total = subtotal + fitting + tax;
  const unitCount = priced.reduce((sum, line) => sum + line.quantity, 0);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBanner(null);
    setFieldErrors({});

    if (customer.name.trim().length < 2) {
      setFieldErrors({ name: "Tell us the customer's name." });
      return;
    }

    if (!/^\+?[0-9][0-9\s-]{5,18}$/.test(customer.phone.trim())) {
      setFieldErrors({ phone: "Use digits only, with an optional +country code." });
      return;
    }

    if (priced.length === 0) {
      setFieldErrors({ items: "Add at least one product." });
      return;
    }

    setBusy(true);

    try {
      const data = await apiFetch<{ order: Order }>("/admin/orders", {
        method: "POST",
        body: JSON.stringify({
          name: customer.name.trim(),
          phone: customer.phone.trim(),
          ...(customer.email.trim() ? { email: customer.email.trim() } : {}),
          ...(customer.vehicle.trim() ? { vehicle: customer.vehicle.trim() } : {}),
          ...(customer.notes.trim() ? { notes: customer.notes.trim() } : {}),
          ...(customer.internalNotes.trim() ? { internalNotes: customer.internalNotes.trim() } : {}),
          status,
          items: priced.map((line) => ({
            productId: line.product.id,
            quantity: line.quantity,
          })),
        }),
      });

      router.push(`/admin/orders/${data.order.id}`);
      router.refresh();
    } catch (caught) {
      if (caught instanceof ApiRequestError) {
        setFieldErrors(caught.fieldErrors());
        setBanner({ kind: "error", text: caught.message });
      } else {
        setBanner({ kind: "error", text: "Could not save the booking. Please try again." });
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex max-w-3xl flex-col gap-4">
      <section className={panel}>
        <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
          Customer
        </h2>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="m-name" className={label}>
              Name
            </label>
            <input
              id="m-name"
              required
              value={customer.name}
              onChange={(event) => setCustomerField("name")(event.target.value)}
              placeholder="Walk-in customer"
              className={field}
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="m-phone" className={label}>
              Phone
            </label>
            <input
              id="m-phone"
              required
              inputMode="tel"
              value={customer.phone}
              onChange={(event) => setCustomerField("phone")(event.target.value)}
              placeholder="+91 99598 95500"
              className={field}
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="m-email" className={label}>
              Email <span className="normal-case tracking-normal text-white/20">optional</span>
            </label>
            <input
              id="m-email"
              type="email"
              value={customer.email}
              onChange={(event) => setCustomerField("email")(event.target.value)}
              placeholder="customer@example.com"
              className={field}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="m-vehicle" className={label}>
              Vehicle <span className="normal-case tracking-normal text-white/20">optional</span>
            </label>
            <input
              id="m-vehicle"
              value={customer.vehicle}
              onChange={(event) => setCustomerField("vehicle")(event.target.value)}
              placeholder="Thar LX 2024"
              className={field}
            />
          </div>
        </div>
      </section>

      <section className={panel}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
            Items
          </h2>
          <button
            type="button"
            onClick={addLine}
            className="rounded-md border border-white/10 px-2.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] text-white/50 transition-colors hover:border-flame-500/45 hover:text-flame-200"
          >
            + Add line
          </button>
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {lines.map((line) => {
            const product = byId.get(line.productId);
            const overStock =
              product && product.trackStock && line.quantity > product.stock;

            return (
              <div key={line.key} className="flex flex-wrap items-start gap-2">
                <div className="min-w-44 flex-1">
                  <select
                    value={line.productId}
                    aria-label="Product"
                    onChange={(event) => patchLine(line.key, { productId: event.target.value })}
                    className={cn(field, "mt-0 appearance-none")}
                  >
                    <option value="">Choose a product…</option>
                    {products.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name} — {formatPaise(option.price)}
                        {option.trackStock ? ` · ${option.stock} in stock` : " · made to order"}
                      </option>
                    ))}
                  </select>
                  {overStock && (
                    <p className="mt-1 text-[10px] text-amber-200/80">
                      Only {product.stock} in stock — the server will refuse this quantity.
                    </p>
                  )}
                </div>

                <input
                  type="number"
                  min={1}
                  max={99}
                  value={line.quantity}
                  aria-label="Quantity"
                  onChange={(event) =>
                    patchLine(line.key, {
                      quantity: Math.min(99, Math.max(1, Number.parseInt(event.target.value, 10) || 1)),
                    })
                  }
                  className={cn(field, "mt-0 w-20")}
                />

                <button
                  type="button"
                  onClick={() => removeLine(line.key)}
                  disabled={lines.length === 1}
                  aria-label="Remove line"
                  className="mt-1 rounded-md border border-white/10 px-2.5 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-white/35 transition-colors hover:border-red-400/40 hover:text-red-200 disabled:opacity-30"
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        {fieldErrors.items && (
          <p className="mt-2 text-[10.5px] text-red-300/90">{fieldErrors.items}</p>
        )}
      </section>

      <section className={panel}>
        <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
          Notes
        </h2>

        <div className="mt-3 grid gap-3">
          <div>
            <label htmlFor="m-notes" className={label}>
              Customer notes <span className="normal-case tracking-normal text-white/20">printed on the booking</span>
            </label>
            <textarea
              id="m-notes"
              rows={2}
              maxLength={1000}
              value={customer.notes}
              onChange={(event) => setCustomerField("notes")(event.target.value)}
              placeholder="Wants the fitting done this week…"
              className={cn(field, "resize-none leading-relaxed")}
            />
          </div>

          <div>
            <label htmlFor="m-internal" className={label}>
              Internal notes <span className="normal-case tracking-normal text-white/20">staff only</span>
            </label>
            <textarea
              id="m-internal"
              rows={2}
              maxLength={4000}
              value={customer.internalNotes}
              onChange={(event) => setCustomerField("internalNotes")(event.target.value)}
              placeholder="Walked in with the part, agreed ₹2,000 fitting…"
              className={cn(field, "resize-none leading-relaxed")}
            />
          </div>
        </div>
      </section>

      <section className={panel}>
        <div className="grid gap-3 sm:grid-cols-2">
          <fieldset>
            <legend className={label}>After saving</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {(["NEW", "CONFIRMED"] as const).map((option) => (
                <label
                  key={option}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center rounded-lg border px-2 py-2.5 text-[9.5px] uppercase tracking-[0.14em] transition-colors",
                    status === option
                      ? "border-flame-500/50 bg-flame-500/10 text-flame-200"
                      : "border-white/10 text-white/45 hover:border-white/20 hover:text-white/70",
                  )}
                >
                  <input
                    type="radio"
                    name="manual-status"
                    value={option}
                    checked={status === option}
                    onChange={() => setStatus(option)}
                    className="sr-only"
                  />
                  {option === "NEW" ? "New enquiry" : "Confirmed"}
                </label>
              ))}
            </div>
            <p className="mt-1.5 text-[10px] leading-relaxed text-white/25">
              {status === "CONFIRMED"
                ? "Stock for counted items is reserved now."
                : "Nothing is reserved until someone confirms the booking."}
            </p>
          </fieldset>

          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-3 text-[11.5px] leading-relaxed text-white/45">
            <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
              Estimate · {unitCount} unit{unitCount === 1 ? "" : "s"}
            </p>
            <p className="mt-1.5 flex justify-between gap-3">
              <span>Parts</span>
              <span className="text-white/70">{formatPaise(subtotal)}</span>
            </p>
            <p className="mt-1 flex justify-between gap-3">
              <span>Fitting</span>
              <span className="text-white/70">{formatPaise(fitting)}</span>
            </p>
            <p className="mt-1 flex justify-between gap-3">
              <span>GST {taxRate > 0 ? `${taxRate}%` : "off"}</span>
              <span className="text-white/70">{formatPaise(tax)}</span>
            </p>
            <p className="mt-2 flex items-baseline justify-between gap-3 border-t border-white/[0.07] pt-2">
              <span className="text-[9px] uppercase tracking-[0.18em] text-white/35">Total</span>
              <span className="font-display text-[16px] text-flame-300">{formatPaise(total)}</span>
            </p>
            <p className="mt-2 text-[10px] text-white/25">
              Final prices are read from the catalogue and settings when you save.
            </p>
          </div>
        </div>
      </section>

      {banner && (
        <p
          role="alert"
          className={cn(
            "rounded-lg border px-3.5 py-2.5 text-[11.5px] leading-relaxed",
            banner.kind === "ok"
              ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200/90"
              : "border-red-400/25 bg-red-400/[0.07] text-red-200/90",
          )}
        >
          {banner.text}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/orders"
          className="text-[9.5px] uppercase tracking-[0.18em] text-white/35 transition-colors hover:text-flame-200"
        >
          ← All bookings
        </Link>

        <button
          type="submit"
          disabled={busy}
          className="flex items-center gap-3 rounded-lg bg-flame-500 px-4 py-3 transition-colors duration-200 hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="font-display text-[11px] font-medium uppercase tracking-[0.16em] text-ink-950">
            {busy ? "Saving booking…" : "Create booking"}
          </span>
          <span aria-hidden className="text-ink-950">
            →
          </span>
        </button>
      </div>
    </form>
  );
}
