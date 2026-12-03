"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Pill colours per stage, matching the bookings screen. */
const TONE: Record<OrderStatus, string> = {
  NEW: "border-flame-500/40 bg-flame-500/10 text-flame-200",
  CONFIRMED: "border-sky-400/35 bg-sky-400/10 text-sky-200",
  READY: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  COMPLETED: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  CANCELLED: "border-red-400/30 bg-red-400/10 text-red-200",
};

/**
 * Same optimistic pattern as the enquiry stage select: the server value stays
 * authoritative, so a failed PATCH simply drops the override.
 */
export function OrderStatusSelect({ id, status }: { id: string; status: OrderStatus }) {
  const router = useRouter();
  const [optimistic, setOptimistic] = React.useState<OrderStatus | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(false);
  const value = optimistic ?? status;

  const onChange = async (next: OrderStatus) => {
    setOptimistic(next);
    setBusy(true);
    setError(false);

    try {
      await apiFetch(`/admin/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      router.refresh();
    } catch {
      setOptimistic(null);
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <span className="flex items-center gap-2">
      {error && <span className="text-[9.5px] text-red-300/85">Not saved</span>}
      <span className="relative inline-flex items-center">
        <select
          value={value}
          disabled={busy}
          aria-label="Booking status"
          onChange={(event) => void onChange(event.target.value as OrderStatus)}
          className={cn(
            "cursor-pointer appearance-none rounded-full border py-1.5 pl-3 pr-7 font-display text-[9.5px] font-medium uppercase tracking-[0.14em] outline-none transition-colors duration-200 disabled:opacity-60",
            TONE[value],
          )}
        >
          {ORDER_STATUSES.map((option) => (
            <option key={option} value={option} className="bg-ink-900 text-white">
              {option}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-2.5 text-[7px] opacity-60">
          ▾
        </span>
      </span>
    </span>
  );
}
