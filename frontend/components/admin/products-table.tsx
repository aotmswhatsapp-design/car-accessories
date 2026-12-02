"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ProductEditor } from "@/components/admin/product-editor";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import type { Category, Product, ProductStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_TONE: Record<ProductStatus, string> = {
  PUBLISHED: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  DRAFT: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  ARCHIVED: "border-white/15 bg-white/[0.04] text-white/40",
};

const button =
  "rounded-md border px-2.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

/** Uploads store a display WebP and a derived `-thumb.webp` next to it. */
function thumbOf(url: string): string {
  return url.endsWith(".webp") ? url.replace(/\.webp$/, "-thumb.webp") : url;
}

/**
 * The catalogue table. Client-side only because selection lives here: the bulk
 * delete needs to know exactly which rows are ticked, and a server component
 * cannot hold that state between clicks.
 */
export function ProductsTable({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const router = useRouter();
  const [selected, setSelected] = React.useState<string[]>([]);
  const [confirming, setConfirming] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const allSelected = selected.length > 0 && selected.length === products.length;

  const toggle = (id: string) => {
    setNotice(null);
    setSelected((previous) =>
      previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id],
    );
  };

  const toggleAll = () => {
    setNotice(null);
    setSelected(allSelected ? [] : products.map((product) => product.id));
  };

  const bulkDelete = async () => {
    setBusy(true);
    setError(null);

    try {
      const result = await apiFetch<{ deleted: number }>("/admin/products/bulk-delete", {
        method: "POST",
        body: JSON.stringify({ ids: selected }),
      });

      setSelected([]);
      setConfirming(false);
      setNotice(
        `${result.deleted} product${result.deleted === 1 ? "" : "s"} deleted permanently. Their photos stay in storage.`,
      );
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof ApiRequestError ? caught.message : "Could not delete. Try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
        <label className="flex cursor-pointer items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-white/45">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={toggleAll}
            aria-label="Select every product"
            className="h-3.5 w-3.5 accent-flame-500"
          />
          {selected.length > 0 ? `${selected.length} selected` : "Select all"}
        </label>

        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          {confirming ? (
            <>
              <span className="text-[9.5px] uppercase tracking-[0.14em] text-red-200/80">
                Delete {selected.length} permanently?
              </span>
              <button
                type="button"
                onClick={bulkDelete}
                disabled={busy}
                className={`${button} border-red-400/40 bg-red-400/10 text-red-200 hover:bg-red-400/20`}
              >
                {busy ? "Deleting…" : "Confirm delete"}
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                disabled={busy}
                className={`${button} border-white/10 text-white/45 hover:text-white/70`}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              disabled={selected.length === 0 || busy}
              className={`${button} border-white/10 text-white/50 hover:border-red-400/40 hover:text-red-200`}
            >
              Delete selected
            </button>
          )}
        </div>
      </div>

      {notice && (
        <p
          role="status"
          className="rounded-lg border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-2 text-[11.5px] leading-relaxed text-emerald-200/90"
        >
          {notice}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-400/25 bg-red-400/[0.07] px-3 py-2 text-[11.5px] leading-relaxed text-red-200/90"
        >
          {error}
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {products.map((product) => (
          <li key={product.id}>
            <ProductRow
              product={product}
              categories={categories}
              selected={selected.includes(product.id)}
              onToggle={() => toggle(product.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductRow({
  product,
  categories,
  selected,
  onToggle,
}: {
  product: Product;
  categories: Category[];
  selected: boolean;
  onToggle: () => void;
}) {
  const router = useRouter();
  const [busy, setBusy] = React.useState<"status" | "featured" | "delete" | null>(null);
  const [confirming, setConfirming] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const cover = product.images[0];
  const nextStatus: ProductStatus = product.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

  const patch = async (
    kind: "status" | "featured",
    body: Record<string, unknown>,
  ) => {
    setBusy(kind);
    setError(null);

    try {
      await apiFetch(`/admin/products/${product.id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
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
      await apiFetch(`/admin/products/${product.id}`, { method: "DELETE" });
      router.refresh();
    } catch {
      setError("Could not delete. Try again.");
      setBusy(null);
      setConfirming(false);
    }
  };

  return (
    <article
      className={cn(
        "flex gap-4 rounded-xl border bg-ink-900/50 p-3.5 transition-colors duration-200 sm:p-4",
        selected ? "border-flame-500/45" : "border-border hover:border-flame-500/20",
      )}
    >
      <label className="flex shrink-0 items-start pt-1">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          aria-label={`Select ${product.name}`}
          className="h-3.5 w-3.5 accent-flame-500"
        />
      </label>

      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
        {cover ? (
          <Image src={thumbOf(cover)} alt="" fill sizes="64px" className="object-cover" />
        ) : (
          <span aria-hidden className="grid h-full place-items-center text-[16px] text-white/15">
            ▢
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-[13.5px] font-medium text-white/90">{product.name}</h3>
          <span
            className={`rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] ${STATUS_TONE[product.status]}`}
          >
            {product.status}
          </span>
          {product.category && (
            <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-white/40">
              {product.category}
            </span>
          )}
          {product.featured && (
            <span className="rounded border border-flame-500/35 bg-flame-500/10 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-flame-200">
              Landing strip
            </span>
          )}
        </div>

        {product.summary && (
          <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-white/40">
            {product.summary}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-white/45">
          <span className="font-medium text-white/85">{formatPaise(product.price)}</span>
          {product.fittingCharge > 0 && <span>+ {formatPaise(product.fittingCharge)} fitting</span>}
          <span>{product.stock} in stock</span>
          <span className="truncate text-white/25">/{product.slug}</span>
        </div>

        <p className="mt-1 text-[10px] text-white/25">
          Added {formatStoreTime(product.createdAt)}
          {product.createdBy ? ` by ${product.createdBy}` : ""}
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <ProductEditor product={product} categories={categories} />

          <button
            type="button"
            onClick={() => patch("featured", { featured: !product.featured })}
            disabled={busy !== null}
            aria-pressed={product.featured}
            aria-label={product.featured ? `Remove ${product.name} from the landing strip` : `Feature ${product.name} on the landing strip`}
            className={cn(
              button,
              product.featured
                ? "border-flame-500/45 bg-flame-500/10 text-flame-200 hover:bg-flame-500/20"
                : "border-white/10 text-white/40 hover:border-flame-500/45 hover:text-flame-200",
            )}
          >
            {busy === "featured" ? "…" : product.featured ? "★ Featured" : "☆ Feature"}
          </button>

          <button
            type="button"
            onClick={() => patch("status", { status: nextStatus })}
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
                {busy === "delete" ? "Deleting…" : "Delete forever"}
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
              aria-label={`Delete ${product.name}`}
              className={`${button} border-white/10 text-white/35 hover:border-red-400/40 hover:text-red-200`}
            >
              Delete
            </button>
          )}
        </div>

        {error && <span className="text-[9.5px] text-red-300/85">{error}</span>}
      </div>
    </article>
  );
}
