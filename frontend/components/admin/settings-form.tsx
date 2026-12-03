"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_CARD,
  ADMIN_GLASS_INSET,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_OPTION,
  ADMIN_SECTION_HEADING,
} from "@/components/admin/admin-ui";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise } from "@/lib/format";
import type { StoreSettings } from "@/lib/types";
import { cn } from "@/lib/utils";

const TAX_RATES = [0, 5, 12, 18, 28];

export function SettingsForm({ settings }: { settings: StoreSettings }) {
  const router = useRouter();

  const [taxEnabled, setTaxEnabled] = React.useState(settings.tax.enabled);
  const [ratePercent, setRatePercent] = React.useState(settings.tax.ratePercent);
  const [store, setStore] = React.useState(settings.store);
  const [threshold, setThreshold] = React.useState(settings.inventory.lowStockThreshold);

  const [busy, setBusy] = React.useState(false);
  const [banner, setBanner] = React.useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBanner(null);
    setFieldErrors({});
    setBusy(true);

    try {
      await apiFetch("/admin/settings", {
        method: "PATCH",
        body: JSON.stringify({
          tax: { enabled: taxEnabled, ratePercent },
          store: {
            name: store.name.trim(),
            phone: store.phone.trim(),
            email: store.email.trim(),
            gstin: store.gstin.trim(),
          },
          inventory: { lowStockThreshold: threshold },
        }),
      });

      setBanner({
        kind: "ok",
        text: taxEnabled
          ? `Saved to database. New bookings now add ${ratePercent}% GST on top of prices and fitting.`
          : "Saved to database. New bookings will not charge GST until you switch it back on.",
      });
      router.refresh();
    } catch (caught) {
      if (caught instanceof ApiRequestError) {
        setFieldErrors(caught.fieldErrors());
        setBanner({ kind: "error", text: caught.message });
      } else {
        setBanner({ kind: "error", text: "Could not save the settings. Please try again." });
      }
    } finally {
      setBusy(false);
    }
  };

  const onRupees = 100_000;
  const previewTax = taxEnabled ? Math.round((onRupees * ratePercent) / 100) : 0;
  const thresholdValid = Number.isFinite(threshold) && threshold >= 1 && threshold <= 1000;

  return (
    <form onSubmit={save} className="flex flex-col gap-5">
      <section className={cn(ADMIN_GLASS_CARD, "overflow-hidden p-5 sm:p-6")}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/70 to-transparent"
        />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className={ADMIN_SECTION_HEADING}>GST Configuration</h2>
            <p className="mt-2.5 max-w-lg text-[14.5px] leading-relaxed text-white/70">
              Added on top of the product price and fitting charge. The active rate is frozen onto
              every new booking placed while set.
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/[0.16] bg-white/[0.06] px-4 py-2.5 transition-colors hover:border-flame-400/50">
            <input
              type="checkbox"
              checked={taxEnabled}
              onChange={(event) => setTaxEnabled(event.target.checked)}
              className="h-4 w-4 accent-flame-500"
            />
            <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-white/90">
              {taxEnabled ? "Charging GST" : "GST Off"}
            </span>
          </label>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-start">
          <div>
            <label htmlFor="s-rate" className={ADMIN_LABEL}>
              GST Rate
            </label>
            <select
              id="s-rate"
              value={ratePercent}
              onChange={(event) => setRatePercent(Number.parseInt(event.target.value, 10))}
              disabled={!taxEnabled}
              className={cn(ADMIN_INPUT, "mt-2 appearance-none")}
            >
              {TAX_RATES.map((rate) => (
                <option key={rate} value={rate} className={ADMIN_OPTION}>
                  {rate}%
                </option>
              ))}
            </select>
          </div>

          <div className={cn(ADMIN_GLASS_INSET, "px-4 py-3.5 text-[14px] leading-relaxed text-white/75")}>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-flame-300">
              On a {formatPaise(onRupees)} order
            </p>
            <p className="mt-2">
              Parts + fitting <span className="font-semibold text-white">{formatPaise(onRupees)}</span>
              {" + "}GST{" "}
              <span className="font-semibold text-white">
                {taxEnabled ? `${ratePercent}% · ${formatPaise(previewTax)}` : "off"}
              </span>
              {" = "}
              <span className="font-display text-[18px] font-bold text-flame-300">
                {formatPaise(onRupees + previewTax)}
              </span>{" "}
              payable at the store.
            </p>
          </div>
        </div>
      </section>

      <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
        <h2 className={ADMIN_SECTION_HEADING}>Inventory Alerts</h2>
        <p className="mt-2.5 max-w-lg text-[14.5px] leading-relaxed text-white/70">
          Counted products at or below this number are flagged as low stock on the Admin dashboard
          and Products list.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-start">
          <div>
            <label htmlFor="s-threshold" className={ADMIN_LABEL}>
              Minimum Stock
            </label>
            <input
              id="s-threshold"
              type="number"
              min={1}
              max={1000}
              step={1}
              inputMode="numeric"
              value={Number.isFinite(threshold) ? threshold : ""}
              onChange={(event) => setThreshold(Number.parseInt(event.target.value, 10))}
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {!thresholdValid && (
              <p className="mt-1.5 text-[12.5px] text-red-300">
                Enter a whole number between 1 and 1000.
              </p>
            )}
            {fieldErrors["inventory.lowStockThreshold"] && (
              <p className="mt-1.5 text-[12.5px] text-red-300">
                {fieldErrors["inventory.lowStockThreshold"]}
              </p>
            )}
          </div>

          <div className={cn(ADMIN_GLASS_INSET, "px-4 py-3.5 text-[14px] leading-relaxed text-white/75")}>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-flame-300">
              Threshold of {thresholdValid ? threshold : "—"} units
            </p>
            <p className="mt-2">
              Products with {thresholdValid ? threshold : "N"} or fewer units show an amber low-stock
              pill; at 0 they show a red out-of-stock pill until restocked.
            </p>
          </div>
        </div>
      </section>

      <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
        <h2 className={ADMIN_SECTION_HEADING}>Store Details</h2>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/70">
          Printed on booking confirmations and store invoices. Leave GSTIN blank if not registered.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="s-name" className={ADMIN_LABEL}>
              Store Name
            </label>
            <input
              id="s-name"
              required
              value={store.name}
              onChange={(event) => setStore((previous) => ({ ...previous, name: event.target.value }))}
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors["store.name"] && (
              <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors["store.name"]}</p>
            )}
          </div>

          <div>
            <label htmlFor="s-phone" className={ADMIN_LABEL}>
              Phone
            </label>
            <input
              id="s-phone"
              inputMode="tel"
              value={store.phone}
              onChange={(event) => setStore((previous) => ({ ...previous, phone: event.target.value }))}
              placeholder="+91 99598 95500"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
          </div>

          <div>
            <label htmlFor="s-email" className={ADMIN_LABEL}>
              Email
            </label>
            <input
              id="s-email"
              type="email"
              value={store.email}
              onChange={(event) => setStore((previous) => ({ ...previous, email: event.target.value }))}
              placeholder="shop@hunterz.in"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors["store.email"] && (
              <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors["store.email"]}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="s-gstin" className={ADMIN_LABEL}>
              GSTIN
            </label>
            <input
              id="s-gstin"
              value={store.gstin}
              onChange={(event) =>
                setStore((previous) => ({ ...previous, gstin: event.target.value.toUpperCase() }))
              }
              placeholder="37ABCDE1234F1Z5"
              className={cn(ADMIN_INPUT, "mt-2 uppercase tracking-[0.1em]")}
            />
            {fieldErrors["store.gstin"] && (
              <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors["store.gstin"]}</p>
            )}
          </div>
        </div>
      </section>

      {banner && (
        <p
          role="status"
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

      <button
        type="submit"
        disabled={busy || !thresholdValid}
        className={cn(ADMIN_BTN_PRIMARY, "w-full rounded-xl px-6 py-3.5 sm:w-fit")}
      >
        <span>{busy ? "Saving…" : "Save Settings"}</span>
        <span aria-hidden>→</span>
      </button>
    </form>
  );
}
