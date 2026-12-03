"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise } from "@/lib/format";
import type { StoreSettings } from "@/lib/types";
import { cn } from "@/lib/utils";

const TAX_RATES = [0, 5, 12, 18, 28];

const field =
  "mt-2 w-full rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-200 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12.5px]";

const label = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

/**
 * GST, store details and the stock alert threshold. The GST rate is copied onto
 * each booking when it is placed, so changing it here never re-prices a booking
 * that already exists.
 */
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
          ? `Saved. New bookings now add ${ratePercent}% GST on top of prices and fitting.`
          : "Saved. New bookings will not charge GST until you switch it back on.",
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
    <form onSubmit={save} className="flex flex-col gap-4">
      <section className="relative overflow-hidden rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/45 to-transparent"
        />

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-[12px] uppercase tracking-[0.2em] text-white/80">
              GST
            </h2>
            <p className="mt-1.5 max-w-lg text-[11.5px] leading-relaxed text-white/35">
              Added on top of the product price and the fitting charge, on the discounted amount.
              The rate is frozen onto every booking placed while it is set.
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3 py-2 transition-colors hover:border-white/20">
            <input
              type="checkbox"
              checked={taxEnabled}
              onChange={(event) => setTaxEnabled(event.target.checked)}
              className="h-3.5 w-3.5 accent-flame-500"
            />
            <span className="text-[9.5px] uppercase tracking-[0.16em] text-white/60">
              {taxEnabled ? "Charging GST" : "GST off"}
            </span>
          </label>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-start">
          <div>
            <label htmlFor="s-rate" className={label}>
              Rate
            </label>
            <select
              id="s-rate"
              value={ratePercent}
              onChange={(event) => setRatePercent(Number.parseInt(event.target.value, 10))}
              disabled={!taxEnabled}
              className={cn(field, "appearance-none disabled:opacity-40")}
            >
              {TAX_RATES.map((rate) => (
                <option key={rate} value={rate}>
                  {rate}%
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-3 text-[11.5px] leading-relaxed text-white/45">
            <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
              On a {formatPaise(onRupees)} order
            </p>
            <p className="mt-1.5">
              Parts + fitting{" "}
              <span className="text-white/70">{formatPaise(onRupees)}</span>
              {" + "}
              GST{" "}
              <span className="text-white/70">
                {taxEnabled ? `${ratePercent}% · ${formatPaise(previewTax)}` : "off"}
              </span>
              {" = "}
              <span className="font-display text-[13px] text-flame-300">
                {formatPaise(onRupees + previewTax)}
              </span>
              {" "}payable at the store.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
        <h2 className="font-display text-[12px] uppercase tracking-[0.2em] text-white/80">
          Inventory alerts
        </h2>
        <p className="mt-1.5 max-w-lg text-[11.5px] leading-relaxed text-white/35">
          Counted products at or below this number are flagged as low stock on the dashboard and in
          the product list. Only products set to count stock are watched — made-to-order items are
          never flagged.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-start">
          <div>
            <label htmlFor="s-threshold" className={label}>
              Minimum stock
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
              className={field}
            />
            {!thresholdValid && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">
                Enter a whole number between 1 and 1000.
              </p>
            )}
            {fieldErrors["inventory.lowStockThreshold"] && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">
                {fieldErrors["inventory.lowStockThreshold"]}
              </p>
            )}
          </div>

          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-3 text-[11.5px] leading-relaxed text-white/45">
            <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
              With a threshold of {thresholdValid ? threshold : "—"}
            </p>
            <p className="mt-1.5">
              A product with {thresholdValid ? threshold : "N"} or fewer left shows an amber
              low-stock pill; at 0 it shows a red out-of-stock pill. Both appear in the dashboard
              stock alerts until restocked.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
        <h2 className="font-display text-[12px] uppercase tracking-[0.2em] text-white/80">
          Store details
        </h2>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/35">
          Shown on the booking confirmation and used on invoices. Keep the GSTIN empty until the
          shop is registered.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="s-name" className={label}>
              Store name
            </label>
            <input
              id="s-name"
              required
              value={store.name}
              onChange={(event) => setStore((previous) => ({ ...previous, name: event.target.value }))}
              className={field}
            />
            {fieldErrors["store.name"] && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors["store.name"]}</p>
            )}
          </div>

          <div>
            <label htmlFor="s-phone" className={label}>
              Phone
            </label>
            <input
              id="s-phone"
              inputMode="tel"
              value={store.phone}
              onChange={(event) =>
                setStore((previous) => ({ ...previous, phone: event.target.value }))
              }
              placeholder="+91 99598 95500"
              className={field}
            />
          </div>

          <div>
            <label htmlFor="s-email" className={label}>
              Email
            </label>
            <input
              id="s-email"
              type="email"
              value={store.email}
              onChange={(event) =>
                setStore((previous) => ({ ...previous, email: event.target.value }))
              }
              placeholder="shop@hunterz.in"
              className={field}
            />
            {fieldErrors["store.email"] && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors["store.email"]}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="s-gstin" className={label}>
              GSTIN
            </label>
            <input
              id="s-gstin"
              value={store.gstin}
              onChange={(event) =>
                setStore((previous) => ({ ...previous, gstin: event.target.value.toUpperCase() }))
              }
              placeholder="37ABCDE1234F1Z5"
              className={cn(field, "uppercase tracking-[0.08em]")}
            />
            {fieldErrors["store.gstin"] && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors["store.gstin"]}</p>
            )}
          </div>
        </div>
      </section>

      {banner && (
        <p
          role="status"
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

      <button
        type="submit"
        disabled={busy || !thresholdValid}
        className="flex w-full items-center justify-between rounded-lg bg-flame-500 px-4 py-3 text-left transition-colors duration-200 hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:justify-center sm:gap-3"
      >
        <span className="font-display text-[11px] font-medium uppercase tracking-[0.16em] text-ink-950">
          {busy ? "Saving…" : "Save settings"}
        </span>
        <span aria-hidden className="text-ink-950">
          →
        </span>
      </button>
    </form>
  );
}
