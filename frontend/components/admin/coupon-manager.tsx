"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise, rupeesToPaise } from "@/lib/format";
import type { Coupon, DiscountType } from "@/lib/types";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-200 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12px]";

const label = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

const button =
  "rounded-md border px-2.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

type FormState = {
  code: string;
  description: string;
  type: DiscountType;
  percentOff: string;
  amountOff: string;
  minSubtotal: string;
  maxRedemptions: string;
  startsAt: string;
  expiresAt: string;
  active: boolean;
};

const EMPTY_FORM: FormState = {
  code: "",
  description: "",
  type: "PERCENT",
  percentOff: "",
  amountOff: "",
  minSubtotal: "",
  maxRedemptions: "",
  startsAt: "",
  expiresAt: "",
  active: true,
};

const DAY = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

function day(iso: string): string {
  return DAY.format(new Date(iso));
}

/** `<input type="date">` wants yyyy-mm-dd, the API speaks ISO. */
function inputDay(iso: string | null): string {
  return iso ? iso.slice(0, 10) : "";
}

function value(coupon: Coupon): string {
  if (coupon.type === "PERCENT") return `${coupon.percentOff ?? 0}% off`;
  return `${formatPaise(coupon.amountOff ?? 0)} off`;
}

function fromCoupon(coupon: Coupon): FormState {
  return {
    code: coupon.code,
    description: coupon.description ?? "",
    type: coupon.type,
    percentOff: coupon.percentOff === null ? "" : String(coupon.percentOff),
    amountOff: coupon.amountOff === null ? "" : String(coupon.amountOff / 100),
    minSubtotal: coupon.minSubtotal > 0 ? String(coupon.minSubtotal / 100) : "",
    maxRedemptions: coupon.maxRedemptions === null ? "" : String(coupon.maxRedemptions),
    startsAt: inputDay(coupon.startsAt),
    expiresAt: inputDay(coupon.expiresAt),
    active: coupon.active,
  };
}

/**
 * Discount codes. The rate is validated again when a booking is placed, so a
 * coupon edited or paused here cannot be applied by a cart that was already
 * open — the cart only ever previews.
 */
export function CouponManager({ coupons }: { coupons: Coupon[] }) {
  const router = useRouter();

  const [form, setForm] = React.useState<FormState>(EMPTY_FORM);
  const [editing, setEditing] = React.useState<Coupon | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [banner, setBanner] = React.useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  const set = <K extends keyof FormState>(key: K, next: FormState[K]) =>
    setForm((previous) => ({ ...previous, [key]: next }));

  const startEdit = (coupon: Coupon) => {
    setEditing(coupon);
    setForm(fromCoupon(coupon));
    setBanner(null);
    setFieldErrors({});
  };

  const cancelEdit = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setBanner(null);
    setFieldErrors({});
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBanner(null);
    setFieldErrors({});

    const money = (raw: string) => (raw.trim() ? rupeesToPaise(raw) : 0);
    const minSubtotal = money(form.minSubtotal);
    const amountOff = money(form.amountOff);
    const percentOff = form.percentOff.trim() ? Number.parseInt(form.percentOff, 10) : null;
    const maxRedemptions = form.maxRedemptions.trim()
      ? Number.parseInt(form.maxRedemptions, 10)
      : null;

    if (minSubtotal === null) {
      setFieldErrors({ minSubtotal: "Enter the minimum order in rupees." });
      return;
    }

    if (form.type === "FLAT" && amountOff === null) {
      setFieldErrors({ amountOff: "Enter the amount off in rupees." });
      return;
    }

    if (form.type === "PERCENT" && (percentOff === null || !Number.isFinite(percentOff))) {
      setFieldErrors({ percentOff: "Enter the percentage off." });
      return;
    }

    setBusy(true);

    const shared = {
      code: form.code.trim().toUpperCase(),
      description: form.description.trim() || null,
      type: form.type,
      percentOff: form.type === "PERCENT" ? percentOff : null,
      amountOff: form.type === "FLAT" ? amountOff : null,
      minSubtotal,
      maxRedemptions: maxRedemptions !== null && Number.isFinite(maxRedemptions) ? maxRedemptions : null,
      startsAt: form.startsAt ? new Date(`${form.startsAt}T00:00:00+05:30`).toISOString() : null,
      expiresAt: form.expiresAt ? new Date(`${form.expiresAt}T23:59:00+05:30`).toISOString() : null,
      active: form.active,
    };

    try {
      if (editing) {
        await apiFetch(`/admin/coupons/${editing.id}`, {
          method: "PATCH",
          body: JSON.stringify(shared),
        });
      } else {
        await apiFetch("/admin/coupons", {
          method: "POST",
          body: JSON.stringify({
            ...shared,
            description: shared.description ?? undefined,
            percentOff: shared.percentOff ?? undefined,
            amountOff: shared.amountOff ?? undefined,
            maxRedemptions: shared.maxRedemptions ?? undefined,
            startsAt: shared.startsAt ?? undefined,
            expiresAt: shared.expiresAt ?? undefined,
          }),
        });
      }

      setBanner({
        kind: "ok",
        text: editing
          ? `${shared.code} updated. Open carts will read the new value on their next check.`
          : `${shared.code} is live. Customers can apply it in the cart.`,
      });
      setEditing(null);
      setForm(EMPTY_FORM);
      router.refresh();
    } catch (caught) {
      if (caught instanceof ApiRequestError) {
        setFieldErrors(caught.fieldErrors());
        setBanner({ kind: "error", text: caught.message });
      } else {
        setBanner({ kind: "error", text: "Could not save the coupon. Please try again." });
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start">
      <div className="order-2 flex flex-col gap-2 xl:order-1">
        {coupons.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 bg-ink-900/30 px-6 py-10 text-center">
            <p className="font-display text-[13px] uppercase tracking-[0.18em] text-white/60">
              No coupons yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-[12px] leading-relaxed text-white/35">
              Create one on the right — a percentage off for a launch, or a flat ₹500 off above a
              minimum order.
            </p>
          </div>
        ) : (
          coupons.map((coupon) => (
            <CouponRow
              key={coupon.id}
              coupon={coupon}
              editing={editing?.id === coupon.id}
              onEdit={() => startEdit(coupon)}
            />
          ))
        )}
      </div>

      <form
        onSubmit={submit}
        className="relative order-1 overflow-hidden rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5 xl:order-2 xl:sticky xl:top-6"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/45 to-transparent"
        />

        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-[12px] uppercase tracking-[0.2em] text-white/80">
            {editing ? `Edit ${editing.code}` : "New coupon"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-[9px] uppercase tracking-[0.16em] text-white/35 hover:text-white/70"
            >
              Cancel edit
            </button>
          )}
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor="cp-code" className={label}>
              Code
            </label>
            <input
              id="cp-code"
              required
              value={form.code}
              onChange={(event) => set("code", event.target.value.toUpperCase())}
              placeholder="LAUNCH10"
              className={`${field} mt-2 uppercase tracking-[0.12em]`}
            />
            {fieldErrors.code && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.code}</p>
            )}
          </div>

          <div>
            <label htmlFor="cp-desc" className={label}>
              Note for the team
            </label>
            <input
              id="cp-desc"
              value={form.description}
              onChange={(event) => set("description", event.target.value)}
              placeholder="Launch offer — Instagram"
              className={`${field} mt-2`}
            />
          </div>

          <fieldset>
            <legend className={label}>Discount</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["PERCENT", "FLAT"] as const).map((type) => (
                <label
                  key={type}
                  className={cn(
                    "flex cursor-pointer items-center justify-center rounded-lg border px-2 py-2 text-[9.5px] uppercase tracking-[0.14em] transition-colors",
                    form.type === type
                      ? "border-flame-500/50 bg-flame-500/10 text-flame-200"
                      : "border-white/10 text-white/45 hover:border-white/20 hover:text-white/70",
                  )}
                >
                  <input
                    type="radio"
                    name="cp-type"
                    value={type}
                    checked={form.type === type}
                    onChange={() => set("type", type)}
                    className="sr-only"
                  />
                  {type === "PERCENT" ? "Percent" : "Flat ₹"}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3">
            {form.type === "PERCENT" ? (
              <div>
                <label htmlFor="cp-percent" className={label}>
                  Percent off
                </label>
                <input
                  id="cp-percent"
                  required
                  inputMode="numeric"
                  value={form.percentOff}
                  onChange={(event) => set("percentOff", event.target.value)}
                  placeholder="10"
                  className={`${field} mt-2`}
                />
                {fieldErrors.percentOff && (
                  <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.percentOff}</p>
                )}
              </div>
            ) : (
              <div>
                <label htmlFor="cp-amount" className={label}>
                  Amount off (₹)
                </label>
                <input
                  id="cp-amount"
                  required
                  inputMode="decimal"
                  value={form.amountOff}
                  onChange={(event) => set("amountOff", event.target.value)}
                  placeholder="500"
                  className={`${field} mt-2`}
                />
                {fieldErrors.amountOff && (
                  <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.amountOff}</p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="cp-min" className={label}>
                Minimum order (₹)
              </label>
              <input
                id="cp-min"
                inputMode="decimal"
                value={form.minSubtotal}
                onChange={(event) => set("minSubtotal", event.target.value)}
                placeholder="0"
                className={`${field} mt-2`}
              />
              {fieldErrors.minSubtotal && (
                <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.minSubtotal}</p>
              )}
            </div>

            <div>
              <label htmlFor="cp-max" className={label}>
                Max uses
              </label>
              <input
                id="cp-max"
                inputMode="numeric"
                value={form.maxRedemptions}
                onChange={(event) => set("maxRedemptions", event.target.value)}
                placeholder="Unlimited"
                className={`${field} mt-2`}
              />
              {fieldErrors.maxRedemptions && (
                <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.maxRedemptions}</p>
              )}
            </div>

            <div>
              <label htmlFor="cp-from" className={label}>
                Starts
              </label>
              <input
                id="cp-from"
                type="date"
                value={form.startsAt}
                onChange={(event) => set("startsAt", event.target.value)}
                className={`${field} mt-2`}
              />
            </div>

            <div className="col-span-2">
              <label htmlFor="cp-to" className={label}>
                Expires
              </label>
              <input
                id="cp-to"
                type="date"
                value={form.expiresAt}
                onChange={(event) => set("expiresAt", event.target.value)}
                className={`${field} mt-2`}
              />
              {fieldErrors.expiresAt && (
                <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.expiresAt}</p>
              )}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-white/10 px-3 py-2.5 transition-colors hover:border-white/20">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) => set("active", event.target.checked)}
              className="h-3.5 w-3.5 accent-flame-500"
            />
            <span className="text-[10px] uppercase tracking-[0.16em] text-white/70">
              Active — allowed in the cart
            </span>
          </label>
        </div>

        {banner && (
          <p
            role="status"
            className={cn(
              "mt-4 rounded-lg border px-3 py-2 text-[11.5px] leading-relaxed",
              banner.kind === "ok"
                ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200/90"
                : "border-red-400/25 bg-red-400/[0.07] text-red-200/90",
            )}
          >
            {banner.text}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="mt-4 flex w-full items-center justify-between rounded-lg bg-flame-500 px-4 py-3 text-left transition-colors duration-200 hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="font-display text-[11px] font-medium uppercase tracking-[0.16em] text-ink-950">
            {busy ? "Saving…" : editing ? "Save coupon" : "Create coupon"}
          </span>
          <span aria-hidden className="text-ink-950">
            →
          </span>
        </button>
      </form>
    </div>
  );
}

function CouponRow({
  coupon,
  editing,
  onEdit,
}: {
  coupon: Coupon;
  editing: boolean;
  onEdit: () => void;
}) {
  const router = useRouter();
  const [busy, setBusy] = React.useState<"active" | "delete" | null>(null);
  const [confirming, setConfirming] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const expired = coupon.expiresAt !== null && new Date(coupon.expiresAt) < new Date();
  const exhausted = coupon.maxRedemptions !== null && coupon.usedCount >= coupon.maxRedemptions;

  const toggle = async () => {
    setBusy("active");
    setError(null);

    try {
      await apiFetch(`/admin/coupons/${coupon.id}`, {
        method: "PATCH",
        body: JSON.stringify({ active: !coupon.active }),
      });
      router.refresh();
    } catch {
      setError("Could not update. Try again.");
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setBusy("delete");
    setError(null);

    try {
      await apiFetch(`/admin/coupons/${coupon.id}`, { method: "DELETE" });
      router.refresh();
    } catch (caught) {
      setError(caught instanceof ApiRequestError ? caught.message : "Could not delete. Try again.");
      setBusy(null);
      setConfirming(false);
    }
  };

  return (
    <article
      className={cn(
        "rounded-xl border bg-ink-900/50 p-3.5 transition-colors sm:p-4",
        editing ? "border-flame-500/45" : "border-border",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-flame-500/30 bg-flame-500/[0.08] px-2 py-0.5 font-display text-[11px] tracking-[0.14em] text-flame-300">
              {coupon.code}
            </span>
            <span className="text-[12.5px] font-medium text-white/85">{value(coupon)}</span>
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em]",
                coupon.active && !expired && !exhausted
                  ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-200"
                  : "border-white/15 bg-white/[0.04] text-white/40",
              )}
            >
              {expired ? "Expired" : exhausted ? "Used up" : coupon.active ? "Active" : "Paused"}
            </span>
          </div>

          {coupon.description && (
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/40">
              {coupon.description}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] text-white/40">
            <span>
              {coupon.minSubtotal > 0
                ? `Min order ${formatPaise(coupon.minSubtotal)}`
                : "No minimum"}
            </span>
            <span>
              {coupon.usedCount} used
              {coupon.maxRedemptions !== null ? ` of ${coupon.maxRedemptions}` : ""}
            </span>
            {coupon.startsAt && <span>From {day(coupon.startsAt)}</span>}
            <span>{coupon.expiresAt ? `Until ${day(coupon.expiresAt)}` : "No expiry"}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={onEdit}
              className={`${button} border-white/10 text-white/60 hover:border-flame-500/45 hover:text-flame-200`}
            >
              Edit
            </button>

            <button
              type="button"
              onClick={toggle}
              disabled={busy !== null}
              className={`${button} border-white/10 text-white/55 hover:border-flame-500/45 hover:text-flame-200`}
            >
              {busy === "active" ? "…" : coupon.active ? "Pause" : "Activate"}
            </button>

            {confirming ? (
              <>
                <button
                  type="button"
                  onClick={remove}
                  disabled={busy !== null}
                  className={`${button} border-red-400/40 bg-red-400/10 text-red-200 hover:bg-red-400/20`}
                >
                  {busy === "delete" ? "Deleting…" : "Confirm"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  disabled={busy !== null}
                  className={`${button} border-white/10 text-white/45 hover:text-white/70`}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                disabled={busy !== null}
                aria-label={`Delete coupon ${coupon.code}`}
                className={`${button} border-white/10 text-white/35 hover:border-red-400/40 hover:text-red-200`}
              >
                Delete
              </button>
            )}
          </div>

          {error && <span className="text-[9.5px] text-red-300/85">{error}</span>}
        </div>
      </div>
    </article>
  );
}
