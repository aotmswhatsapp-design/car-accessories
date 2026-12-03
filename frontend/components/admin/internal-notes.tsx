"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ADMIN_GLASS_CARD, ADMIN_INPUT, ADMIN_SECTION_HEADING } from "@/components/admin/admin-ui";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { cn } from "@/lib/utils";

export function InternalNotes({ id, notes }: { id: string; notes: string | null }) {
  const router = useRouter();
  const [draft, setDraft] = React.useState(notes ?? "");
  const [base, setBase] = React.useState(notes ?? "");
  const [busy, setBusy] = React.useState(false);
  const [banner, setBanner] = React.useState<{ kind: "ok" | "error"; text: string } | null>(null);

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

      setBanner({ kind: "ok", text: "Note saved to database. Only staff can see this." });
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
    <section className={cn(ADMIN_GLASS_CARD, "border-sky-400/30 p-5 sm:p-6")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className={ADMIN_SECTION_HEADING}>Internal Notes</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-white/65">
            Fitment quirks, promised discounts, follow-ups. Never shown to the customer.
          </p>
        </div>
        <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-white/55">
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
        className={cn(ADMIN_INPUT, "mt-4 resize-y leading-relaxed")}
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {banner ? (
          <p
            role="status"
            className={cn(
              "rounded-xl border px-3.5 py-2 text-[13.5px] leading-relaxed",
              banner.kind === "ok"
                ? "border-emerald-400/35 bg-emerald-400/[0.1] text-emerald-100"
                : "border-red-400/35 bg-red-500/[0.12] text-red-200",
            )}
          >
            {banner.text}
          </p>
        ) : (
          <span className="text-[13px] font-medium text-white/55">
            {dirty ? "Unsaved changes" : "Up to date"}
          </span>
        )}

        <button
          type="button"
          onClick={() => void save()}
          disabled={busy || !dirty}
          className="rounded-xl border border-sky-400/50 bg-sky-400/20 px-4 py-2 text-[13px] font-bold uppercase tracking-[0.12em] text-sky-100 backdrop-blur-md transition-all hover:bg-sky-400/30 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy ? "Saving…" : "Save Note"}
        </button>
      </div>
    </section>
  );
}
