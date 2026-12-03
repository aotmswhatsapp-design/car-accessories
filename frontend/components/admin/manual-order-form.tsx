"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ADMIN_BTN_COMPACT,
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_CARD,
  ADMIN_GLASS_INSET,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_LINK_DECOR,
  ADMIN_OPTION,
  ADMIN_SECTION_HEADING,
} from "@/components/admin/admin-ui";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise } from "@/lib/format";
import type { Order, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

type Line = { key: number; productId: string; quantity: number };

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

  const setCustomerField = (key: keyof typeof customer) => (value: string) =>
    setCustomer((previous) => ({ ...previous, [key]: value }));

  const addLine = () => {
    const key = nextKey.current;
    nextKey.current += 1;
    setLines((previous) => [...previous, { key, productId: "", quantity: 1 }]);
  };

  const removeLine = (key: number) => {
    setLines((previous) =>
      previous.length === 1 ? previous : previous.filter((line) => line.key !== key),
    );
  };

  const patchLine = (key: number, patch: Partial<Pick<Line, "productId" | "quantity">>) => {
    setLines((previous) =>
      previous.map((line) => (line.key === key ? { ...line, ...patch } : line)),
    );
  };

  const byId = React.useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );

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
    <form onSubmit={onSubmit} className="flex max-w-3xl flex-col gap-5">
      <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
        <h2 className={ADMIN_SECTION_HEADING}>Customer</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="m-name" className={ADMIN_LABEL}>
              Name
            </label>
            <input
              id="m-name"
              required
              value={customer.name}
              onChange={(event) => setCustomerField("name")(event.target.value)}
              placeholder="Walk-in customer"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors.name && <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.name}</p>}
          </div>

          <div>
            <label htmlFor="m-phone" className={ADMIN_LABEL}>
              Phone
            </label>
            <input
              id="m-phone"
              required
              inputMode="tel"
              value={customer.phone}
              onChange={(event) => setCustomerField("phone")(event.target.value)}
              placeholder="+91 99598 95500"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors.phone && (
              <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="m-email" className={ADMIN_LABEL}>
              Email <span className="normal-case tracking-normal text-white/45">(optional)</span>
            </label>
            <input
              id="m-email"
              type="email"
              value={customer.email}
              onChange={(event) => setCustomerField("email")(event.target.value)}
              placeholder="customer@example.com"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors.email && (
              <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="m-vehicle" className={ADMIN_LABEL}>
              Vehicle <span className="normal-case tracking-normal text-white/45">(optional)</span>
            </label>
            <input
              id="m-vehicle"
              value={customer.vehicle}
              onChange={(event) => setCustomerField("vehicle")(event.target.value)}
              placeholder="Thar LX 2024"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
          </div>
        </div>
      </section>

      <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
        <div className="flex items-center justify-between gap-3">
          <h2 className={ADMIN_SECTION_HEADING}>Items</h2>
          <button type="button" onClick={addLine} className={ADMIN_BTN_COMPACT}>
            + Add Line
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {lines.map((line) => {
            const product = byId.get(line.productId);
            const overStock = product && product.trackStock && line.quantity > product.stock;

            return (
              <div key={line.key} className="flex flex-wrap items-start gap-2.5">
                <div className="min-w-52 flex-1">
                  <select
                    value={line.productId}
                    aria-label="Product"
                    onChange={(event) => patchLine(line.key, { productId: event.target.value })}
                    className={cn(ADMIN_INPUT, "appearance-none")}
                  >
                    <option value="" className={ADMIN_OPTION}>
                      Choose a product…
                    </option>
                    {products.map((option) => (
                      <option key={option.id} value={option.id} className={ADMIN_OPTION}>
                        {option.name} — {formatPaise(option.price)}
                        {option.trackStock ? ` · ${option.stock} in stock` : " · made to order"}
                      </option>
                    ))}
                  </select>
                  {overStock && (
                    <p className="mt-1.5 text-[12.5px] text-amber-200">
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
                  className={cn(ADMIN_INPUT, "w-24")}
                />

                <button
                  type="button"
                  onClick={() => removeLine(line.key)}
                  disabled={lines.length === 1}
                  aria-label="Remove line"
                  className={cn(ADMIN_BTN_DANGER, "h-[46px] rounded-xl px-4")}
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        {fieldErrors.items && <p className="mt-2.5 text-[12.5px] text-red-300">{fieldErrors.items}</p>}
      </section>

      <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
        <h2 className={ADMIN_SECTION_HEADING}>Notes</h2>

        <div className="mt-4 grid gap-4">
          <div>
            <label htmlFor="m-notes" className={ADMIN_LABEL}>
              Customer notes{" "}
              <span className="normal-case tracking-normal text-white/45">(printed on booking)</span>
            </label>
            <textarea
              id="m-notes"
              rows={2}
              maxLength={1000}
              value={customer.notes}
              onChange={(event) => setCustomerField("notes")(event.target.value)}
              placeholder="Wants the fitting done this week…"
              className={cn(ADMIN_INPUT, "mt-2 resize-none leading-relaxed")}
            />
          </div>

          <div>
            <label htmlFor="m-internal" className={ADMIN_LABEL}>
              Internal notes{" "}
              <span className="normal-case tracking-normal text-white/45">(staff only)</span>
            </label>
            <textarea
              id="m-internal"
              rows={2}
              maxLength={4000}
              value={customer.internalNotes}
              onChange={(event) => setCustomerField("internalNotes")(event.target.value)}
              placeholder="Walked in with the part, agreed ₹2,000 fitting…"
              className={cn(ADMIN_INPUT, "mt-2 resize-none leading-relaxed")}
            />
          </div>
        </div>
      </section>

      <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset>
            <legend className={ADMIN_LABEL}>After Saving</legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {(["NEW", "CONFIRMED"] as const).map((option) => (
                <label
                  key={option}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center rounded-xl border px-3 py-3 text-[13px] font-semibold uppercase tracking-[0.12em] transition-all",
                    status === option
                      ? "border-flame-400/65 bg-flame-500/20 text-flame-100"
                      : "border-white/[0.14] bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white",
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
                  {option === "NEW" ? "New Enquiry" : "Confirmed"}
                </label>
              ))}
            </div>
            <p className="mt-2.5 text-[13px] leading-relaxed text-white/60">
              {status === "CONFIRMED"
                ? "Stock for counted items is reserved immediately."
                : "Nothing is reserved until someone confirms the booking."}
            </p>
          </fieldset>

          <div className={cn(ADMIN_GLASS_INSET, "px-4 py-4 text-[14px] leading-relaxed text-white/75")}>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-flame-300">
              Estimate · {unitCount} unit{unitCount === 1 ? "" : "s"}
            </p>
            <p className="mt-2 flex justify-between gap-3">
              <span>Parts</span>
              <span className="font-semibold text-white">{formatPaise(subtotal)}</span>
            </p>
            <p className="mt-1 flex justify-between gap-3">
              <span>Fitting</span>
              <span className="font-semibold text-white">{formatPaise(fitting)}</span>
            </p>
            <p className="mt-1 flex justify-between gap-3">
              <span>GST {taxRate > 0 ? `${taxRate}%` : "off"}</span>
              <span className="font-semibold text-white">{formatPaise(tax)}</span>
            </p>
            <p className="mt-3 flex items-baseline justify-between gap-3 border-t border-white/[0.12] pt-3">
              <span className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-white/75">
                Total
              </span>
              <span className="font-display text-[22px] font-bold text-flame-300">
                {formatPaise(total)}
              </span>
            </p>
            <p className="mt-2 text-[12px] text-white/55">
              Final prices are read from the database when you save.
            </p>
          </div>
        </div>
      </section>

      {banner && (
        <p
          role="alert"
          className={cn(
            "rounded-xl border px-4 py-3 text-[14px] leading-relaxed",
            banner.kind === "ok"
              ? "border-emerald-400/35 bg-emerald-400/[0.1] text-emerald-100"
              : "border-red-400/35 bg-red-500/[0.12] text-red-200",
          )}
        >
          {banner.text}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/admin/orders" className={cn(ADMIN_LINK_DECOR, "text-[13.5px] uppercase tracking-[0.12em]")}>
          ← All Orders
        </Link>

        <button type="submit" disabled={busy} className={cn(ADMIN_BTN_PRIMARY, "rounded-xl px-6 py-3.5")}>
          <span>{busy ? "Saving booking…" : "Create Booking"}</span>
          <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}
