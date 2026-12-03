"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ADMIN_OPTION } from "@/components/admin/admin-ui";
import { apiFetch } from "@/lib/api";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const TONE: Record<OrderStatus, string> = {
  NEW: "border-flame-400/60 bg-flame-500/20 text-flame-100",
  CONFIRMED: "border-sky-400/50 bg-sky-400/15 text-sky-100",
  READY: "border-amber-400/50 bg-amber-400/15 text-amber-100",
  COMPLETED: "border-emerald-400/50 bg-emerald-400/15 text-emerald-100",
  CANCELLED: "border-red-400/45 bg-red-500/15 text-red-200",
};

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
    <span className="flex items-center gap-2.5">
      {error && <span className="text-[12.5px] font-medium text-red-300">Not saved</span>}
      <span className="relative inline-flex items-center">
        <select
          value={value}
          disabled={busy}
          aria-label="Booking status"
          onChange={(event) => void onChange(event.target.value as OrderStatus)}
          className={cn(
            "cursor-pointer appearance-none rounded-full border py-2 pl-4 pr-9 font-display text-[12px] font-bold uppercase tracking-[0.12em] backdrop-blur-md outline-none transition-all duration-200 disabled:opacity-60",
            TONE[value],
          )}
        >
          {ORDER_STATUSES.map((option) => (
            <option key={option} value={option} className={ADMIN_OPTION}>
              {option}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-3 text-[11px] opacity-80">
          ▾
        </span>
      </span>
    </span>
  );
}
