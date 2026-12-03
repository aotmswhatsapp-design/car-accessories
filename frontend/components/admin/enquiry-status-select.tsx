"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Pill colours per stage, so the inbox is scannable without reading labels. */
const TONE: Record<EnquiryStatus, string> = {
  NEW: "border-flame-500/40 bg-flame-500/10 text-flame-200",
  CONTACTED: "border-sky-400/35 bg-sky-400/10 text-sky-200",
  QUOTED: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  WON: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  LOST: "border-white/15 bg-white/[0.04] text-white/40",
};

/**
 * The whole workflow is one select: moving off NEW also stamps the handler and
 * the first-response time on the server, which is what the dashboard reports.
 */
export function EnquiryStatusSelect({ id, status }: { id: string; status: EnquiryStatus }) {
  const router = useRouter();
  // Optimistic only: the server value stays the source of truth, so a failed
  // save just drops the override and the select snaps back on its own.
  const [optimistic, setOptimistic] = React.useState<EnquiryStatus | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState(false);
  const value = optimistic ?? status;

  const onChange = async (next: EnquiryStatus) => {
    setOptimistic(next);
    setBusy(true);
    setError(false);

    try {
      await apiFetch(`/admin/enquiries/${id}`, {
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
          aria-label="Enquiry status"
          onChange={(event) => void onChange(event.target.value as EnquiryStatus)}
          className={cn(
            "cursor-pointer appearance-none rounded-full border py-1.5 pl-3 pr-7 font-display text-[9.5px] font-medium uppercase tracking-[0.14em] outline-none transition-colors duration-200 disabled:opacity-60",
            TONE[value],
          )}
        >
          {ENQUIRY_STATUSES.map((option) => (
            <option key={option} value={option} className="bg-ink-900 text-white">
              {option}
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-2.5 text-[7px] opacity-60"
        >
          ▾
        </span>
      </span>
    </span>
  );
}
