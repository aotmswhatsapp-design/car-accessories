"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ADMIN_BADGE,
  ADMIN_BTN_COMPACT,
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_CARD,
  ADMIN_GLASS_CARD_HOVER,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_LINK_DECOR,
  ADMIN_SECTION_HEADING,
} from "@/components/admin/admin-ui";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise, rupeesToPaise } from "@/lib/format";
import type { Coupon, DiscountType } from "@/lib/types";
import { cn } from "@/lib/utils";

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
          ? `${shared.code} updated in the database.`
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
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_410px] xl:items-start">
      <div className="order-2 flex flex-col gap-3.5 xl:order-1">
        {coupons.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.04] px-7 py-12 text-center backdrop-blur-xl">
            <p className="inline-block font-display text-[17px] font-semibold uppercase tracking-[0.14em] text-white/90 underline decoration-flame-400/70 decoration-2 underline-offset-[6px]">
              No coupons yet
            </p>
            <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-white/65">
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
        className={cn(
          ADMIN_GLASS_CARD,
          "order-1 overflow-hidden p-5 sm:p-6 xl:order-2 xl:sticky xl:top-6",
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/70 to-transparent"
        />

        <div className="flex items-center justify-between gap-3">
          <h2 className={ADMIN_SECTION_HEADING}>
            {editing ? `Edit ${editing.code}` : "New Coupon"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={cancelEdit}
              className={cn(ADMIN_LINK_DECOR, "text-[12.5px] uppercase tracking-[0.12em]")}
            >
              Cancel edit
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="cp-code" className={ADMIN_LABEL}>
              Code
            </label>
            <input
              id="cp-code"
              required
              value={form.code}
              onChange={(event) => set("code", event.target.value.toUpperCase())}
              placeholder="LAUNCH10"
              className={cn(ADMIN_INPUT, "mt-2 font-display uppercase tracking-[0.12em]")}
            />
            {fieldErrors.code && <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.code}</p>}
          </div>

          <div>
            <label htmlFor="cp-desc" className={ADMIN_LABEL}>
              Note for the team
            </label>
            <input
              id="cp-desc"
              value={form.description}
              onChange={(event) => set("description", event.target.value)}
              placeholder="Launch offer — Instagram"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
          </div>

          <fieldset>
            <legend className={ADMIN_LABEL}>Discount Type</legend>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {(["PERCENT", "FLAT"] as const).map((type) => (
                <label
                  key={type}
                  className={cn(
                    "flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-all",
                    form.type === type
                      ? "border-flame-400/65 bg-flame-500/20 text-flame-100"
                      : "border-white/[0.14] bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white",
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
                  {type === "PERCENT" ? "Percent %" : "Flat ₹"}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3.5">
            {form.type === "PERCENT" ? (
              <div>
                <label htmlFor="cp-percent" className={ADMIN_LABEL}>
                  Percent off
                </label>
                <input
                  id="cp-percent"
                  required
                  inputMode="numeric"
                  value={form.percentOff}
                  onChange={(event) => set("percentOff", event.target.value)}
                  placeholder="10"
                  className={cn(ADMIN_INPUT, "mt-2")}
                />
                {fieldErrors.percentOff && (
                  <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.percentOff}</p>
                )}
              </div>
            ) : (
              <div>
                <label htmlFor="cp-amount" className={ADMIN_LABEL}>
                  Amount off (₹)
                </label>
                <input
                  id="cp-amount"
                  required
                  inputMode="decimal"
                  value={form.amountOff}
                  onChange={(event) => set("amountOff", event.target.value)}
                  placeholder="500"
                  className={cn(ADMIN_INPUT, "mt-2")}
                />
                {fieldErrors.amountOff && (
                  <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.amountOff}</p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="cp-min" className={ADMIN_LABEL}>
                Min order (₹)
              </label>
              <input
                id="cp-min"
                inputMode="decimal"
                value={form.minSubtotal}
                onChange={(event) => set("minSubtotal", event.target.value)}
                placeholder="0"
                className={cn(ADMIN_INPUT, "mt-2")}
              />
              {fieldErrors.minSubtotal && (
                <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.minSubtotal}</p>
              )}
            </div>

            <div>
              <label htmlFor="cp-max" className={ADMIN_LABEL}>
                Max uses
              </label>
              <input
                id="cp-max"
                inputMode="numeric"
                value={form.maxRedemptions}
                onChange={(event) => set("maxRedemptions", event.target.value)}
                placeholder="Unlimited"
                className={cn(ADMIN_INPUT, "mt-2")}
              />
              {fieldErrors.maxRedemptions && (
                <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.maxRedemptions}</p>
              )}
            </div>

            <div>
              <label htmlFor="cp-from" className={ADMIN_LABEL}>
                Starts
              </label>
              <input
                id="cp-from"
                type="date"
                value={form.startsAt}
                onChange={(event) => set("startsAt", event.target.value)}
                className={cn(ADMIN_INPUT, "mt-2")}
              />
            </div>

            <div className="col-span-2">
              <label htmlFor="cp-to" className={ADMIN_LABEL}>
                Expires
              </label>
              <input
                id="cp-to"
                type="date"
                value={form.expiresAt}
                onChange={(event) => set("expiresAt", event.target.value)}
                className={cn(ADMIN_INPUT, "mt-2")}
              />
              {fieldErrors.expiresAt && (
                <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.expiresAt}</p>
              )}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.14] bg-white/[0.04] px-3.5 py-3 transition-colors hover:border-flame-400/40">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) => set("active", event.target.checked)}
              className="h-4 w-4 accent-flame-500"
            />
            <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-white/90">
              Active — allowed in the cart
            </span>
          </label>
        </div>

        {banner && (
          <p
            role="status"
            className={cn(
              "mt-4 rounded-xl border px-4 py-3 text-[13.5px] leading-relaxed",
              banner.kind === "ok"
                ? "border-emerald-400/35 bg-emerald-400/[0.1] text-emerald-100"
                : "border-red-400/35 bg-red-500/[0.12] text-red-200",
            )}
          >
            {banner.text}
          </p>
        )}

        <button type="submit" disabled={busy} className={cn(ADMIN_BTN_PRIMARY, "mt-5 w-full rounded-xl py-3.5")}>
          <span>{busy ? "Saving…" : editing ? "Save Coupon" : "Create Coupon"}</span>
          <span aria-hidden>→</span>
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
      className={cn(ADMIN_GLASS_CARD_HOVER, "p-5 sm:p-6", editing && "border-flame-400/65")}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg border border-flame-400/50 bg-flame-500/20 px-3 py-1 font-display text-[14px] font-bold tracking-[0.14em] text-flame-200">
              {coupon.code}
            </span>
            <span className="text-[17px] font-bold text-white underline decoration-flame-400/50 decoration-[1.5px] underline-offset-[4px]">
              {value(coupon)}
            </span>
            <span
              className={cn(
                ADMIN_BADGE,
                coupon.active && !expired && !exhausted
                  ? "border-emerald-400/45 bg-emerald-400/15 text-emerald-100"
                  : "border-white/20 bg-white/[0.08] text-white/60",
              )}
            >
              {expired ? "Expired" : exhausted ? "Used up" : coupon.active ? "Active" : "Paused"}
            </span>
          </div>

          {coupon.description && (
            <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{coupon.description}</p>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-white/65">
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

        <div className="flex flex-col items-end gap-2">
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button type="button" onClick={onEdit} className={ADMIN_BTN_COMPACT}>
              Edit
            </button>

            <button
              type="button"
              onClick={toggle}
              disabled={busy !== null}
              className={ADMIN_BTN_COMPACT}
            >
              {busy === "active" ? "…" : coupon.active ? "Pause" : "Activate"}
            </button>

            {confirming ? (
              <>
                <button
                  type="button"
                  onClick={remove}
                  disabled={busy !== null}
                  className={ADMIN_BTN_DANGER}
                >
                  {busy === "delete" ? "Deleting…" : "Confirm"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  disabled={busy !== null}
                  className={ADMIN_BTN_COMPACT}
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
                className={ADMIN_BTN_DANGER}
              >
                Delete
              </button>
            )}
          </div>

          {error && <span className="text-[12.5px] text-red-300">{error}</span>}
        </div>
      </div>
    </article>
  );
}
