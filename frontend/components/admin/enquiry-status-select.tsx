"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ADMIN_OPTION } from "@/components/admin/admin-ui";
import { apiFetch } from "@/lib/api";
import { ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const TONE: Record<EnquiryStatus, string> = {
  NEW: "border-flame-400/60 bg-flame-500/20 text-flame-100",
  CONTACTED: "border-sky-400/50 bg-sky-400/15 text-sky-100",
  QUOTED: "border-amber-400/50 bg-amber-400/15 text-amber-100",
  WON: "border-emerald-400/50 bg-emerald-400/15 text-emerald-100",
  LOST: "border-white/20 bg-white/[0.08] text-white/65",
};

export function EnquiryStatusSelect({ id, status }: { id: string; status: EnquiryStatus }) {
  const router = useRouter();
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
    <span className="flex items-center gap-2.5">
      {error && <span className="text-[12.5px] font-medium text-red-300">Not saved</span>}
      <span className="relative inline-flex items-center">
        <select
          value={value}
          disabled={busy}
          aria-label="Enquiry status"
          onChange={(event) => void onChange(event.target.value as EnquiryStatus)}
          className={cn(
            "cursor-pointer appearance-none rounded-full border py-2 pl-4 pr-9 font-display text-[12px] font-bold uppercase tracking-[0.12em] backdrop-blur-md outline-none transition-all duration-200 disabled:opacity-60",
            TONE[value],
          )}
        >
          {ENQUIRY_STATUSES.map((option) => (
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
