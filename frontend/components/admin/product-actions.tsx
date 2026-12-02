"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import type { ProductStatus } from "@/lib/types";

/**
 * Publish/unpublish and delete. Delete is two-step on purpose: this is the one
 * action on the screen that cannot be undone from the UI.
 */
export function ProductActions({
  id,
  name,
  status,
}: {
  id: string;
  name: string;
  status: ProductStatus;
}) {
  const router = useRouter();
  const [busy, setBusy] = React.useState<"status" | "delete" | null>(null);
  const [confirming, setConfirming] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const nextStatus: ProductStatus = status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

  const toggle = async () => {
    setBusy("status");
    setError(null);

    try {
      await apiFetch(`/admin/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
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
      await apiFetch(`/admin/products/${id}`, { method: "DELETE" });
      router.refresh();
    } catch {
      setError("Could not delete. Try again.");
      setBusy(null);
      setConfirming(false);
    }
  };

  const button =
    "rounded-md border px-2.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="flex shrink-0 flex-col items-end gap-1.5">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={toggle}
          disabled={busy !== null}
          className={`${button} border-white/10 text-white/60 hover:border-flame-500/45 hover:text-flame-200`}
        >
          {busy === "status" ? "…" : nextStatus === "PUBLISHED" ? "Publish" : "Unpublish"}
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
            aria-label={`Delete ${name}`}
            className={`${button} border-white/10 text-white/35 hover:border-red-400/40 hover:text-red-200`}
          >
            Delete
          </button>
        )}
      </div>

      {error && <span className="text-[9.5px] text-red-300/85">{error}</span>}
    </div>
  );
}
