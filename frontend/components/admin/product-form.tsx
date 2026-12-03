"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { apiFetch, apiUpload, ApiRequestError } from "@/lib/api";
import { rupeesToPaise } from "@/lib/format";
import type { Category, ProductStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const MAX_PHOTOS = 8;

const field =
  "mt-2 w-full rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-200 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12.5px]";

const label = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

/**
 * Add-product form. Photos are uploaded first through the existing admin media
 * pipeline (WebP + thumbnail on the backend) and only the resulting public URLs
 * are attached to the product, so a failed save never leaves a broken image
 * record behind — at worst an unreferenced object in the bucket.
 *
 * The category suggestions come from the managed list, but the field stays free
 * text: typing a new name adds it to the vocabulary on save.
 *
 * The categories screen mounts this same form inside a category, where
 * `defaultCategory` pre-files the product and `embedded` drops the panel look so
 * it sits inside the card instead of on top of it.
 */
export function ProductForm({
  categories,
  defaultCategory,
  heading = "Add product",
  embedded = false,
}: {
  categories: Category[];
  defaultCategory?: string;
  heading?: string;
  embedded?: boolean;
}) {
  const router = useRouter();

  const [form, setForm] = React.useState({
    name: "",
    category: defaultCategory ?? "",
    price: "",
    fittingCharge: "",
    stock: "0",
    trackStock: true,
    summary: "",
    description: "",
    status: "DRAFT" as ProductStatus,
    featured: false,
  });

  const [files, setFiles] = React.useState<File[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [statusLine, setStatusLine] = React.useState<string | null>(null);
  const [banner, setBanner] = React.useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)].slice(0, MAX_PHOTOS);
    setFiles(next);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, position) => position !== index));
  };

  const reset = () => {
    setForm({
      name: "",
      category: defaultCategory ?? "",
      price: "",
      fittingCharge: "",
      stock: "0",
      trackStock: true,
      summary: "",
      description: "",
      status: "DRAFT",
      featured: false,
    });
    setFiles([]);
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBanner(null);
    setFieldErrors({});

    const price = rupeesToPaise(form.price);
    if (price === null) {
      setFieldErrors({ price: "Enter the price in rupees, digits only." });
      return;
    }

    const fittingCharge = form.fittingCharge.trim() ? rupeesToPaise(form.fittingCharge) : 0;
    if (fittingCharge === null) {
      setFieldErrors({ fittingCharge: "Enter the fitting charge in rupees, digits only." });
      return;
    }

    const stock = Number.parseInt(form.stock || "0", 10);
    const name = form.name.trim();

    setBusy(true);
    setStatusLine(files.length > 0 ? "Uploading photos…" : "Saving…");

    try {
      let images: string[] = [];

      if (files.length > 0) {
        const uploaded = await apiUpload(files, "products");
        images = uploaded.map((image) => image.url);
        setStatusLine("Saving…");
      }

      await apiFetch("/admin/products", {
        method: "POST",
        body: JSON.stringify({
          name,
          price,
          fittingCharge,
          stock: Number.isFinite(stock) ? Math.max(0, stock) : 0,
          trackStock: form.trackStock,
          status: form.status,
          featured: form.featured,
          images,
          ...(form.category.trim() ? { category: form.category.trim() } : {}),
          ...(form.summary.trim() ? { summary: form.summary.trim() } : {}),
          ...(form.description.trim() ? { description: form.description.trim() } : {}),
        }),
      });

      reset();
      setBanner({
        kind: "ok",
        text:
          form.status === "PUBLISHED"
            ? `"${name}" is live in the catalogue.`
            : `"${name}" saved as a draft. Publish it when the photos are ready.`,
      });
      router.refresh();
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setFieldErrors(error.fieldErrors());
        setBanner({ kind: "error", text: error.message });
      } else {
        setBanner({ kind: "error", text: "Could not add the product. Please try again." });
      }
    } finally {
      setBusy(false);
      setStatusLine(null);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "relative overflow-hidden rounded-xl border",
        embedded
          ? "border-white/10 bg-ink-950/45 p-3.5"
          : "border-border bg-ink-900/50 p-4 sm:p-5",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/45 to-transparent"
      />

      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-[12px] uppercase tracking-[0.2em] text-white/80">
          {heading}
        </h2>
        <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.14em] text-white/35">
          {form.status === "PUBLISHED" ? "Goes live" : "Draft"}
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="p-name" className={label}>
            Product name
          </label>
          <input
            id="p-name"
            required
            value={form.name}
            onChange={(event) => set("name")(event.target.value)}
            placeholder="e.g. Ambient Light Kit"
            className={field}
          />
          {fieldErrors.name && <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="p-price" className={label}>
              Price (₹)
            </label>
            <input
              id="p-price"
              required
              inputMode="decimal"
              value={form.price}
              onChange={(event) => set("price")(event.target.value)}
              placeholder="4499"
              className={field}
            />
            {fieldErrors.price && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.price}</p>
            )}
          </div>

          <div>
            <label htmlFor="p-fitting" className={label}>
              Fitting (₹)
            </label>
            <input
              id="p-fitting"
              inputMode="decimal"
              value={form.fittingCharge}
              onChange={(event) => set("fittingCharge")(event.target.value)}
              placeholder="500"
              className={field}
            />
            {fieldErrors.fittingCharge && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.fittingCharge}</p>
            )}
          </div>

          <div>
            <label htmlFor="p-stock" className={label}>
              Stock
            </label>
            <input
              id="p-stock"
              inputMode="numeric"
              value={form.stock}
              disabled={!form.trackStock}
              onChange={(event) => set("stock")(event.target.value)}
              className={cn(field, "disabled:opacity-40")}
            />
          </div>

          <div>
            <label htmlFor="p-category" className={label}>
              Category
            </label>
            <input
              id="p-category"
              list="p-category-options"
              value={form.category}
              onChange={(event) => set("category")(event.target.value)}
              placeholder="Interior"
              className={field}
            />
            <datalist id="p-category-options">
              {categories.map((category) => (
                <option key={category.id} value={category.name} />
              ))}
            </datalist>
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-white/10 px-3 py-2.5 transition-colors hover:border-white/20">
          <input
            type="checkbox"
            checked={form.trackStock}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, trackStock: event.target.checked }))
            }
            className="mt-0.5 h-3.5 w-3.5 accent-flame-500"
          />
          <span>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">
              Count this stock
            </span>
            <span className="mt-1 block text-[10px] leading-relaxed text-white/30">
              Untick for made-to-order services such as paint protection or ceramic coating — they
              are booked, never counted, and never run out.
            </span>
          </span>
        </label>

        <div>
          <label htmlFor="p-summary" className={label}>
            One-line summary
          </label>
          <input
            id="p-summary"
            value={form.summary}
            onChange={(event) => set("summary")(event.target.value)}
            placeholder="Shown under the name on the product card"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="p-description" className={label}>
            Description
          </label>
          <textarea
            id="p-description"
            rows={3}
            value={form.description}
            onChange={(event) => set("description")(event.target.value)}
            placeholder="Fitting notes, warranty, compatibility…"
            className={cn(field, "resize-none leading-relaxed")}
          />
        </div>

        <div>
          <span className={label}>Photos</span>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {files.map((file, index) => (
              <span
                key={`${file.name}-${index}`}
                className="group relative inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-2.5 pr-1.5 text-[10px] text-white/60"
              >
                {file.name.length > 22 ? `${file.name.slice(0, 20)}…` : file.name}
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label={`Remove ${file.name}`}
                  className="grid h-4 w-4 place-items-center rounded-full bg-white/10 text-[9px] text-white/70 hover:bg-flame-500 hover:text-ink-950"
                >
                  ×
                </button>
              </span>
            ))}

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-white/45 transition-colors hover:border-flame-500/50 hover:text-flame-300">
              + Add photos
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                multiple
                onChange={(event) => {
                  addFiles(event.target.files);
                  event.target.value = "";
                }}
                className="sr-only"
              />
            </label>
          </div>
          <p className="mt-1.5 text-[10px] text-white/25">
            Up to {MAX_PHOTOS} images · JPEG, PNG or WebP · 5 MB each. The first is the cover.
          </p>
          {fieldErrors.images && (
            <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.images}</p>
          )}
        </div>

        <fieldset>
          <legend className={label}>Visibility</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["DRAFT", "PUBLISHED"] as const).map((option) => (
              <label
                key={option}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-[10px] uppercase tracking-[0.16em] transition-colors",
                  form.status === option
                    ? "border-flame-500/50 bg-flame-500/10 text-flame-200"
                    : "border-white/10 text-white/45 hover:border-white/20 hover:text-white/70",
                )}
              >
                <input
                  type="radio"
                  name="status"
                  value={option}
                  checked={form.status === option}
                  onChange={() => setForm((prev) => ({ ...prev, status: option }))}
                  className="sr-only"
                />
                {option === "DRAFT" ? "Draft" : "Published"}
              </label>
            ))}
          </div>

          <label className="mt-2 flex cursor-pointer items-start gap-2.5 rounded-lg border border-white/10 px-3 py-2.5 transition-colors hover:border-white/20">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, featured: event.target.checked }))
              }
              className="mt-0.5 h-3.5 w-3.5 accent-flame-500"
            />
            <span>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">
                Landing strip
              </span>
              <span className="mt-1 block text-[10px] leading-relaxed text-white/30">
                Show this product in the shop strip on the home page.
              </span>
            </span>
          </label>
        </fieldset>
      </div>

      {banner && (
        <p
          role="status"
          className={cn(
            "mt-4 rounded-lg border px-3 py-2 text-[11.5px] leading-relaxed",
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
        disabled={busy}
        className="mt-4 flex w-full items-center justify-between rounded-lg bg-flame-500 px-4 py-3 text-left transition-colors duration-200 hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="font-display text-[11px] font-medium uppercase tracking-[0.16em] text-ink-950">
          {busy ? (statusLine ?? "Saving…") : "Add product"}
        </span>
        <span aria-hidden className="text-ink-950">
          →
        </span>
      </button>
    </form>
  );
}
