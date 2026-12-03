"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";

/**
 * Staff-only notes on a booking. Saving sends `internalNotes` alone, so the
 * status, stock hold and handled-by stamp are never disturbed by a note edit.
 */
export function InternalNotes({ id, notes }: { id: string; notes: string | null }) {
  const router = useRouter();
  const [draft, setDraft] = React.useState(notes ?? "");
  const [base, setBase] = React.useState(notes ?? "");
  const [busy, setBusy] = React.useState(false);
  const [banner, setBanner] = React.useState<{ kind: "ok" | "error"; text: string } | null>(null);

  // Adjusting state during render (the React-recommended pattern) keeps the
  // textarea honest after router.refresh() without an effect-driven cascade.
  if ((notes ?? "") !== base) {
    setBase(notes ?? "");
    setDraft(notes ?? "");
  }

  const saved = (notes ?? "").trim();
  const dirty = draft.trim() !== saved;

  const save = async () => {
    setBusy(true);
    setBanner(null);

    try {
      await apiFetch(`/admin/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ internalNotes: draft.trim() || null }),
      });

      setBanner({ kind: "ok", text: "Note saved. Only staff can see this." });
      router.refresh();
    } catch (caught) {
      setBanner({
        kind: "error",
        text: caught instanceof ApiRequestError ? caught.message : "Could not save the note.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="rounded-xl border border-sky-400/20 bg-sky-400/[0.03] p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-sky-200/90">
            Internal notes
          </h2>
          <p className="mt-1 text-[10.5px] leading-relaxed text-white/30">
            Fitment quirks, promised discounts, follow-ups. Never shown on the customer booking.
          </p>
        </div>
        <span className="text-[9px] uppercase tracking-[0.14em] text-white/25">
          {draft.length}/4000
        </span>
      </div>

      <textarea
        rows={4}
        maxLength={4000}
        value={draft}
        disabled={busy}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Called at 11, wants the fitting on Saturday…"
        aria-label="Internal notes"
        className="mt-3 w-full resize-y rounded-lg border border-white/10 bg-ink-950/60 px-3.5 py-2.5 text-[16px] leading-relaxed text-white placeholder:text-white/25 outline-none transition-colors duration-200 focus:border-sky-400/50 sm:text-[12.5px]"
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        {banner ? (
          <p
            role="status"
            className={cn(
              "rounded-lg border px-3 py-1.5 text-[11px] leading-relaxed",
              banner.kind === "ok"
                ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200/90"
                : "border-red-400/25 bg-red-400/[0.07] text-red-200/90",
            )}
          >
            {banner.text}
          </p>
        ) : (
          <span className="text-[10px] text-white/25">
            {dirty ? "Unsaved changes" : "Up to date"}
          </span>
        )}

        <button
          type="button"
          onClick={() => void save()}
          disabled={busy || !dirty}
          className="rounded-lg border border-sky-400/40 bg-sky-400/10 px-3 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] text-sky-100 transition-colors hover:bg-sky-400/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy ? "Saving…" : "Save note"}
        </button>
      </div>
    </section>
  );
}
