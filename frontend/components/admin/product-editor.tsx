"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ApiRequestError, apiFetch, apiUpload } from "@/lib/api";
import { paiseToRupeesInput, rupeesToPaise } from "@/lib/format";
import type { Category, Product, ProductStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const MAX_PHOTOS = 8;

const field =
  "mt-2 w-full rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-200 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12.5px]";

const label = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

const chip =
  "rounded-md border px-2.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

/** Uploads store a display WebP and a derived `-thumb.webp` next to it. */
function thumbOf(url: string): string {
  return url.endsWith(".webp") ? url.replace(/\.webp$/, "-thumb.webp") : url;
}

/**
 * Edit dialog for one product. Photos keep their order: `images[0]` is the
 * cover, so reordering is a move in the array and a resubmission of the same
 * field. Photos uploaded here are appended after the current ones.
 */
export function ProductEditor({
  product,
  categories,
}: {
  product: Product;
  categories: Category[];
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Edit ${product.name}`}
        className={`${chip} border-white/10 text-white/60 hover:border-flame-500/45 hover:text-flame-200`}
      >
        Edit
      </button>

      {open && (
        <EditorDialog
          product={product}
          categories={categories}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function EditorDialog({
  product,
  categories,
  onClose,
}: {
  product: Product;
  categories: Category[];
  onClose: () => void;
}) {
  const router = useRouter();

  const [form, setForm] = React.useState({
    name: product.name,
    category: product.category ?? "",
    price: paiseToRupeesInput(product.price),
    fittingCharge: product.fittingCharge > 0 ? paiseToRupeesInput(product.fittingCharge) : "",
    stock: String(product.stock),
    trackStock: product.trackStock,
    summary: product.summary ?? "",
    description: product.description ?? "",
    status: product.status,
    featured: product.featured,
  });

  const [images, setImages] = React.useState<string[]>(product.images);
  const [files, setFiles] = React.useState<File[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [statusLine, setStatusLine] = React.useState<string | null>(null);
  const [banner, setBanner] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) onClose();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((previous) => ({ ...previous, [key]: value }));

  const move = (index: number, direction: -1 | 1) => {
    setImages((previous) => {
      const next = [...previous];
      const target = index + direction;
      if (target < 0 || target >= next.length) return previous;

      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const makeCover = (index: number) => {
    setImages((previous) => [previous[index], ...previous.filter((_, position) => position !== index)]);
  };

  const dropPhoto = (index: number) => {
    setImages((previous) => previous.filter((_, position) => position !== index));
  };

  const photos = images.length + files.length;

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const room = MAX_PHOTOS - photos;
    if (room <= 0) return;

    setFiles((previous) => [...previous, ...Array.from(list)].slice(0, MAX_PHOTOS - images.length));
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

    setBusy(true);
    setStatusLine(files.length > 0 ? "Uploading photos…" : "Saving…");

    try {
      let uploaded: string[] = [];

      if (files.length > 0) {
        uploaded = (await apiUpload(files, "products")).map((image) => image.url);
        setStatusLine("Saving…");
      }

      await apiFetch(`/admin/products/${product.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: form.name.trim(),
          price,
          fittingCharge,
          stock: Number.isFinite(stock) ? Math.max(0, stock) : 0,
          trackStock: form.trackStock,
          status: form.status,
          featured: form.featured,
          category: form.category.trim() || null,
          summary: form.summary.trim() || null,
          description: form.description.trim() || null,
          images: [...images, ...uploaded],
        }),
      });

      onClose();
      router.refresh();
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setFieldErrors(error.fieldErrors());
        setBanner(error.message);
      } else {
        setBanner("Could not save the product. Please try again.");
      }
      setBusy(false);
      setStatusLine(null);
    }
  };

  const options = React.useMemo(() => {
    const names = categories.map((category) => category.name);

    if (form.category && !names.includes(form.category)) names.push(form.category);

    return names;
  }, [categories, form.category]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${product.name}`}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink-950/85 p-3 backdrop-blur-sm sm:p-6"
    >
      <form
        onSubmit={onSubmit}
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-ink-900 p-4 shadow-2xl sm:p-6"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent"
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400">
              Edit product
            </p>
            <h2 className="mt-2 font-display text-[16px] uppercase tracking-[0.06em] text-white/90">
              {product.name}
            </h2>
            <p className="mt-1 text-[10px] text-white/25">/{product.slug}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-[13px] text-white/50 transition-colors hover:border-white/25 hover:text-white disabled:opacity-40"
          >
            ×
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="e-name" className={label}>
              Product name
            </label>
            <input
              id="e-name"
              required
              value={form.name}
              onChange={(event) => set("name")(event.target.value)}
              className={field}
            />
            {fieldErrors.name && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label htmlFor="e-price" className={label}>
                Price (₹)
              </label>
              <input
                id="e-price"
                required
                inputMode="decimal"
                value={form.price}
                onChange={(event) => set("price")(event.target.value)}
                className={field}
              />
              {fieldErrors.price && (
                <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.price}</p>
              )}
            </div>

            <div>
              <label htmlFor="e-fitting" className={label}>
                Fitting (₹)
              </label>
              <input
                id="e-fitting"
                inputMode="decimal"
                value={form.fittingCharge}
                onChange={(event) => set("fittingCharge")(event.target.value)}
                className={field}
              />
              {fieldErrors.fittingCharge && (
                <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.fittingCharge}</p>
              )}
            </div>

            <div>
              <label htmlFor="e-stock" className={label}>
                Stock
              </label>
              <input
                id="e-stock"
                inputMode="numeric"
                value={form.stock}
                disabled={!form.trackStock}
                onChange={(event) => set("stock")(event.target.value)}
                className={cn(field, "disabled:opacity-40")}
              />
            </div>

            <div>
              <label htmlFor="e-category" className={label}>
                Category
              </label>
              <select
                id="e-category"
                value={form.category}
                onChange={(event) => set("category")(event.target.value)}
                className={cn(field, "appearance-none")}
              >
                <option value="">None</option>
                {options.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-white/10 px-3 py-2.5 transition-colors hover:border-white/20">
            <input
              type="checkbox"
              checked={form.trackStock}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, trackStock: event.target.checked }))
              }
              className="mt-0.5 h-3.5 w-3.5 accent-flame-500"
            />
            <span>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">
                Count this stock
              </span>
              <span className="mt-1 block text-[10px] leading-relaxed text-white/30">
                Untick for made-to-order services. They are skipped by low-stock alerts and
                never removed from stock when a booking is confirmed.
              </span>
            </span>
          </label>

          <div>
            <label htmlFor="e-summary" className={label}>
              One-line summary
            </label>
            <input
              id="e-summary"
              value={form.summary}
              onChange={(event) => set("summary")(event.target.value)}
              className={field}
            />
          </div>

          <div>
            <label htmlFor="e-description" className={label}>
              Description
            </label>
            <textarea
              id="e-description"
              rows={3}
              value={form.description}
              onChange={(event) => set("description")(event.target.value)}
              className={cn(field, "resize-none leading-relaxed")}
            />
          </div>

          <div>
            <span className={label}>Photos · first one is the cover</span>

            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {images.map((url, index) => (
                <div
                  key={url}
                  className={cn(
                    "group relative overflow-hidden rounded-lg border bg-ink-950",
                    index === 0 ? "border-flame-500/50" : "border-white/10",
                  )}
                >
                  <div className="relative aspect-square">
                    <Image src={thumbOf(url)} alt="" fill sizes="120px" className="object-cover" />
                  </div>

                  {index === 0 && (
                    <span className="absolute left-1 top-1 rounded bg-flame-500 px-1 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.1em] text-ink-950">
                      Cover
                    </span>
                  )}

                  <div className="flex items-center justify-between gap-0.5 bg-ink-950/90 px-1 py-1">
                    <button
                      type="button"
                      onClick={() => move(index, -1)}
                      disabled={index === 0 || busy}
                      aria-label="Move photo earlier"
                      className="grid h-5 w-5 place-items-center rounded text-[10px] text-white/60 hover:bg-white/10 hover:text-white disabled:opacity-25"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => makeCover(index)}
                      disabled={index === 0 || busy}
                      aria-label="Make cover"
                      className="rounded px-1 text-[7.5px] uppercase tracking-[0.08em] text-white/40 hover:text-flame-300 disabled:opacity-25"
                    >
                      Cover
                    </button>
                    <button
                      type="button"
                      onClick={() => move(index, 1)}
                      disabled={index === images.length - 1 || busy}
                      aria-label="Move photo later"
                      className="grid h-5 w-5 place-items-center rounded text-[10px] text-white/60 hover:bg-white/10 hover:text-white disabled:opacity-25"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      onClick={() => dropPhoto(index)}
                      disabled={busy}
                      aria-label="Remove photo"
                      className="grid h-5 w-5 place-items-center rounded text-[10px] text-white/40 hover:bg-red-400/20 hover:text-red-200 disabled:opacity-25"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}

              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="relative flex aspect-square flex-col justify-between rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-2"
                >
                  <span className="text-[8px] uppercase tracking-[0.1em] text-flame-300/80">New</span>
                  <span className="line-clamp-3 text-[9px] leading-snug text-white/45">
                    {file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFiles((previous) => previous.filter((_, position) => position !== index))
                    }
                    disabled={busy}
                    className="self-start text-[9px] uppercase tracking-[0.1em] text-white/40 hover:text-red-300"
                  >
                    Remove
                  </button>
                </div>
              ))}

              {photos < MAX_PHOTOS && (
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-white/15 text-[9px] uppercase tracking-[0.14em] text-white/40 transition-colors hover:border-flame-500/50 hover:text-flame-300">
                  + Photo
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
              )}
            </div>

            <p className="mt-1.5 text-[10px] text-white/25">
              {photos}/{MAX_PHOTOS} photos · new uploads are added after the current ones.
            </p>
            {fieldErrors.images && (
              <p className="mt-1.5 text-[10.5px] text-red-300/90">{fieldErrors.images}</p>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <fieldset>
              <legend className={label}>Visibility</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["DRAFT", "PUBLISHED"] as const).map((option: ProductStatus) => (
                  <label
                    key={option}
                    className={cn(
                      "flex cursor-pointer items-center justify-center rounded-lg border px-2 py-2.5 text-[9.5px] uppercase tracking-[0.14em] transition-colors",
                      form.status === option
                        ? "border-flame-500/50 bg-flame-500/10 text-flame-200"
                        : "border-white/10 text-white/45 hover:border-white/20 hover:text-white/70",
                    )}
                  >
                    <input
                      type="radio"
                      name="edit-status"
                      value={option}
                      checked={form.status === option}
                      onChange={() => setForm((previous) => ({ ...previous, status: option }))}
                      className="sr-only"
                    />
                    {option === "DRAFT" ? "Draft" : "Published"}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-5 flex cursor-pointer items-start gap-2.5 rounded-lg border border-white/10 px-3 py-2.5 transition-colors hover:border-white/20">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) =>
                  setForm((previous) => ({ ...previous, featured: event.target.checked }))
                }
                className="mt-0.5 h-3.5 w-3.5 accent-flame-500"
              />
              <span>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-white/70">
                  Landing strip
                </span>
                <span className="mt-1 block text-[10px] leading-relaxed text-white/30">
                  Show this product on the home page.
                </span>
              </span>
            </label>
          </div>
        </div>

        {banner && (
          <p
            role="status"
            className="mt-4 rounded-lg border border-red-400/25 bg-red-400/[0.07] px-3 py-2 text-[11.5px] leading-relaxed text-red-200/90"
          >
            {banner}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className={`${chip} border-white/10 text-white/55 hover:text-white`}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-flame-500 px-4 py-2.5 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? (statusLine ?? "Saving…") : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
