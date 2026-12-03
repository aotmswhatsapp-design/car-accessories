"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ADMIN_BTN_COMPACT,
  ADMIN_BTN_GLASS,
  ADMIN_BTN_PRIMARY,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_OPTION,
} from "@/components/admin/admin-ui";
import { ApiRequestError, apiFetch, apiUpload } from "@/lib/api";
import { paiseToRupeesInput, rupeesToPaise } from "@/lib/format";
import type { Category, Product, ProductStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const MAX_PHOTOS = 8;

function thumbOf(url: string): string {
  return url.endsWith(".webp") ? url.replace(/\.webp$/, "-thumb.webp") : url;
}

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
        className={ADMIN_BTN_COMPACT}
      >
        Edit
      </button>

      {open && (
        <EditorDialog product={product} categories={categories} onClose={() => setOpen(false)} />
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
    setImages((previous) => [
      previous[index],
      ...previous.filter((_, position) => position !== index),
    ]);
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
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md sm:p-6"
    >
      <form
        onSubmit={onSubmit}
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/[0.18] bg-[linear-gradient(155deg,rgba(46,48,54,0.96)_0%,rgba(28,29,33,0.98)_100%)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_32px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-7"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/75 to-transparent"
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.26em] text-flame-300">
              Edit Product
            </p>
            <h2 className="mt-1.5 font-display text-[22px] font-bold uppercase tracking-[0.04em] text-white underline decoration-flame-400/70 decoration-2 underline-offset-[5px]">
              {product.name}
            </h2>
            <p className="mt-1.5 text-[13px] text-white/50">/{product.slug}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-[18px] text-white/75 transition-colors hover:border-flame-400/50 hover:text-white disabled:opacity-40"
          >
            ×
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="e-name" className={ADMIN_LABEL}>
              Product name
            </label>
            <input
              id="e-name"
              required
              value={form.name}
              onChange={(event) => set("name")(event.target.value)}
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors.name && <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.name}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            <div>
              <label htmlFor="e-price" className={ADMIN_LABEL}>
                Price (₹)
              </label>
              <input
                id="e-price"
                required
                inputMode="decimal"
                value={form.price}
                onChange={(event) => set("price")(event.target.value)}
                className={cn(ADMIN_INPUT, "mt-2")}
              />
              {fieldErrors.price && <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.price}</p>}
            </div>

            <div>
              <label htmlFor="e-fitting" className={ADMIN_LABEL}>
                Fitting (₹)
              </label>
              <input
                id="e-fitting"
                inputMode="decimal"
                value={form.fittingCharge}
                onChange={(event) => set("fittingCharge")(event.target.value)}
                className={cn(ADMIN_INPUT, "mt-2")}
              />
              {fieldErrors.fittingCharge && (
                <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.fittingCharge}</p>
              )}
            </div>

            <div>
              <label htmlFor="e-stock" className={ADMIN_LABEL}>
                Stock
              </label>
              <input
                id="e-stock"
                inputMode="numeric"
                value={form.stock}
                disabled={!form.trackStock}
                onChange={(event) => set("stock")(event.target.value)}
                className={cn(ADMIN_INPUT, "mt-2")}
              />
            </div>

            <div>
              <label htmlFor="e-category" className={ADMIN_LABEL}>
                Category
              </label>
              <select
                id="e-category"
                value={form.category}
                onChange={(event) => set("category")(event.target.value)}
                className={cn(ADMIN_INPUT, "mt-2 appearance-none")}
              >
                <option value="" className={ADMIN_OPTION}>
                  None
                </option>
                {options.map((name) => (
                  <option key={name} value={name} className={ADMIN_OPTION}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.14] bg-white/[0.04] px-3.5 py-3 transition-colors hover:border-flame-400/40">
            <input
              type="checkbox"
              checked={form.trackStock}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, trackStock: event.target.checked }))
              }
              className="mt-1 h-4 w-4 accent-flame-500"
            />
            <span>
              <span className="block text-[13px] font-bold uppercase tracking-[0.12em] text-white/90">
                Count this stock
              </span>
              <span className="mt-1 block text-[12.5px] leading-relaxed text-white/60">
                Untick for made-to-order services — skipped by low-stock alerts.
              </span>
            </span>
          </label>

          <div>
            <label htmlFor="e-summary" className={ADMIN_LABEL}>
              One-line summary
            </label>
            <input
              id="e-summary"
              value={form.summary}
              onChange={(event) => set("summary")(event.target.value)}
              className={cn(ADMIN_INPUT, "mt-2")}
            />
          </div>

          <div>
            <label htmlFor="e-description" className={ADMIN_LABEL}>
              Description
            </label>
            <textarea
              id="e-description"
              rows={3}
              value={form.description}
              onChange={(event) => set("description")(event.target.value)}
              className={cn(ADMIN_INPUT, "mt-2 resize-none leading-relaxed")}
            />
          </div>

          <div>
            <span className={ADMIN_LABEL}>Photos · first one is the cover</span>

            <div className="mt-2.5 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
              {images.map((url, index) => (
                <div
                  key={url}
                  className={cn(
                    "group relative overflow-hidden rounded-xl border bg-black/35",
                    index === 0 ? "border-flame-400/70" : "border-white/15",
                  )}
                >
                  <div className="relative aspect-square">
                    <Image src={thumbOf(url)} alt="" fill sizes="120px" className="object-cover" />
                  </div>

                  {index === 0 && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-flame-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-black">
                      Cover
                    </span>
                  )}

                  <div className="flex items-center justify-between gap-0.5 bg-black/80 px-1.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => move(index, -1)}
                      disabled={index === 0 || busy}
                      aria-label="Move photo earlier"
                      className="grid h-6 w-6 place-items-center rounded text-[12px] text-white/75 hover:bg-white/15 hover:text-white disabled:opacity-25"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => makeCover(index)}
                      disabled={index === 0 || busy}
                      aria-label="Make cover"
                      className="rounded px-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-flame-300 hover:text-flame-200 disabled:opacity-25"
                    >
                      Cover
                    </button>
                    <button
                      type="button"
                      onClick={() => move(index, 1)}
                      disabled={index === images.length - 1 || busy}
                      aria-label="Move photo later"
                      className="grid h-6 w-6 place-items-center rounded text-[12px] text-white/75 hover:bg-white/15 hover:text-white disabled:opacity-25"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      onClick={() => dropPhoto(index)}
                      disabled={busy}
                      aria-label="Remove photo"
                      className="grid h-6 w-6 place-items-center rounded text-[12px] text-white/60 hover:bg-red-500/25 hover:text-red-200 disabled:opacity-25"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}

              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="relative flex aspect-square flex-col justify-between rounded-xl border border-dashed border-white/20 bg-white/[0.04] p-2.5"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-flame-300">
                    New
                  </span>
                  <span className="line-clamp-3 text-[12px] leading-snug text-white/75">
                    {file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFiles((previous) => previous.filter((_, position) => position !== index))
                    }
                    disabled={busy}
                    className="self-start text-[11px] font-semibold uppercase tracking-[0.1em] text-red-300 hover:text-red-200"
                  >
                    Remove
                  </button>
                </div>
              ))}

              {photos < MAX_PHOTOS && (
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-flame-400/50 bg-flame-500/[0.06] text-[12px] font-semibold uppercase tracking-[0.12em] text-flame-200 transition-colors hover:border-flame-300 hover:bg-flame-500/15">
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

            <p className="mt-2 text-[12.5px] text-white/55">
              {photos}/{MAX_PHOTOS} photos · new uploads are added after the current ones.
            </p>
            {fieldErrors.images && (
              <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.images}</p>
            )}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <fieldset>
              <legend className={ADMIN_LABEL}>Visibility</legend>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {(["DRAFT", "PUBLISHED"] as const).map((option: ProductStatus) => (
                  <label
                    key={option}
                    className={cn(
                      "flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-all",
                      form.status === option
                        ? "border-flame-400/65 bg-flame-500/20 text-flame-100"
                        : "border-white/[0.14] bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white",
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

            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.14] bg-white/[0.04] px-3.5 py-3 transition-colors hover:border-flame-400/40">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) =>
                  setForm((previous) => ({ ...previous, featured: event.target.checked }))
                }
                className="mt-1 h-4 w-4 accent-flame-500"
              />
              <span>
                <span className="block text-[13px] font-bold uppercase tracking-[0.12em] text-white/90">
                  Landing strip
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-white/60">
                  Show this product on the home page.
                </span>
              </span>
            </label>
          </div>
        </div>

        {banner && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-red-400/35 bg-red-500/[0.12] px-4 py-3 text-[13.5px] leading-relaxed text-red-200"
          >
            {banner}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button type="button" onClick={onClose} disabled={busy} className={ADMIN_BTN_GLASS}>
            Cancel
          </button>
          <button type="submit" disabled={busy} className={ADMIN_BTN_PRIMARY}>
            {busy ? (statusLine ?? "Saving…") : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
