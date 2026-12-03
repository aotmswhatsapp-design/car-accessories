"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_CARD,
  ADMIN_GLASS_INSET,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_SECTION_HEADING,
} from "@/components/admin/admin-ui";
import { apiFetch, apiUpload, ApiRequestError } from "@/lib/api";
import { rupeesToPaise } from "@/lib/format";
import type { Category, ProductStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const MAX_PHOTOS = 8;

export function ProductForm({
  categories,
  defaultCategory,
  heading = "Add Product",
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
        embedded ? cn(ADMIN_GLASS_INSET, "p-4 sm:p-5") : cn(ADMIN_GLASS_CARD, "overflow-hidden p-5 sm:p-6"),
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/70 to-transparent"
      />

      <div className="flex items-center justify-between gap-3">
        <h2 className={ADMIN_SECTION_HEADING}>{heading}</h2>
        <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-flame-200">
          {form.status === "PUBLISHED" ? "Goes live" : "Draft"}
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="p-name" className={ADMIN_LABEL}>
            Product name
          </label>
          <input
            id="p-name"
            required
            value={form.name}
            onChange={(event) => set("name")(event.target.value)}
            placeholder="e.g. Ambient Light Kit"
            className={cn(ADMIN_INPUT, "mt-2")}
          />
          {fieldErrors.name && <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="p-price" className={ADMIN_LABEL}>
              Price (₹)
            </label>
            <input
              id="p-price"
              required
              inputMode="decimal"
              value={form.price}
              onChange={(event) => set("price")(event.target.value)}
              placeholder="4499"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors.price && <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.price}</p>}
          </div>

          <div>
            <label htmlFor="p-fitting" className={ADMIN_LABEL}>
              Fitting (₹)
            </label>
            <input
              id="p-fitting"
              inputMode="decimal"
              value={form.fittingCharge}
              onChange={(event) => set("fittingCharge")(event.target.value)}
              placeholder="500"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            {fieldErrors.fittingCharge && (
              <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.fittingCharge}</p>
            )}
          </div>

          <div>
            <label htmlFor="p-stock" className={ADMIN_LABEL}>
              Stock
            </label>
            <input
              id="p-stock"
              inputMode="numeric"
              value={form.stock}
              disabled={!form.trackStock}
              onChange={(event) => set("stock")(event.target.value)}
              className={cn(ADMIN_INPUT, "mt-2")}
            />
          </div>

          <div>
            <label htmlFor="p-category" className={ADMIN_LABEL}>
              Category
            </label>
            <input
              id="p-category"
              list="p-category-options"
              value={form.category}
              onChange={(event) => set("category")(event.target.value)}
              placeholder="Interior"
              className={cn(ADMIN_INPUT, "mt-2")}
            />
            <datalist id="p-category-options">
              {categories.map((category) => (
                <option key={category.id} value={category.name} />
              ))}
            </datalist>
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.14] bg-white/[0.04] px-3.5 py-3 transition-colors hover:border-flame-400/40">
          <input
            type="checkbox"
            checked={form.trackStock}
            onChange={(event) => setForm((prev) => ({ ...prev, trackStock: event.target.checked }))}
            className="mt-1 h-4 w-4 accent-flame-500"
          />
          <span>
            <span className="block text-[13px] font-bold uppercase tracking-[0.12em] text-white/90">
              Count this stock
            </span>
            <span className="mt-1 block text-[12.5px] leading-relaxed text-white/60">
              Untick for made-to-order services such as PPF or ceramic coating.
            </span>
          </span>
        </label>

        <div>
          <label htmlFor="p-summary" className={ADMIN_LABEL}>
            One-line summary
          </label>
          <input
            id="p-summary"
            value={form.summary}
            onChange={(event) => set("summary")(event.target.value)}
            placeholder="Shown under the name on the product card"
            className={cn(ADMIN_INPUT, "mt-2")}
          />
        </div>

        <div>
          <label htmlFor="p-description" className={ADMIN_LABEL}>
            Description
          </label>
          <textarea
            id="p-description"
            rows={3}
            value={form.description}
            onChange={(event) => set("description")(event.target.value)}
            placeholder="Fitting notes, warranty, compatibility…"
            className={cn(ADMIN_INPUT, "mt-2 resize-none leading-relaxed")}
          />
        </div>

        <div>
          <span className={ADMIN_LABEL}>Photos</span>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {files.map((file, index) => (
              <span
                key={`${file.name}-${index}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] py-1 pl-3 pr-1.5 text-[12.5px] text-white/85"
              >
                {file.name.length > 22 ? `${file.name.slice(0, 20)}…` : file.name}
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label={`Remove ${file.name}`}
                  className="grid h-5 w-5 place-items-center rounded-full bg-white/15 text-[12px] text-white hover:bg-flame-500 hover:text-black"
                >
                  ×
                </button>
              </span>
            ))}

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-flame-400/50 bg-flame-500/[0.08] px-4 py-2 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-flame-200 transition-colors hover:border-flame-300 hover:bg-flame-500/20">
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
          <p className="mt-2 text-[12.5px] text-white/55">
            Up to {MAX_PHOTOS} images · JPEG, PNG or WebP · 5 MB each. First is the cover.
          </p>
          {fieldErrors.images && <p className="mt-1.5 text-[12.5px] text-red-300">{fieldErrors.images}</p>}
        </div>

        <fieldset>
          <legend className={ADMIN_LABEL}>Visibility</legend>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            {(["DRAFT", "PUBLISHED"] as const).map((option) => (
              <label
                key={option}
                className={cn(
                  "flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-all",
                  form.status === option
                    ? "border-flame-400/65 bg-flame-500/20 text-flame-100 shadow-[0_6px_18px_-8px_rgba(255,106,18,0.55)]"
                    : "border-white/[0.14] bg-white/[0.04] text-white/70 hover:border-white/25 hover:text-white",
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

          <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.14] bg-white/[0.04] px-3.5 py-3 transition-colors hover:border-flame-400/40">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => setForm((prev) => ({ ...prev, featured: event.target.checked }))}
              className="mt-1 h-4 w-4 accent-flame-500"
            />
            <span>
              <span className="block text-[13px] font-bold uppercase tracking-[0.12em] text-white/90">
                Landing strip
              </span>
              <span className="mt-1 block text-[12.5px] leading-relaxed text-white/60">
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
            "mt-4 rounded-xl border px-4 py-3 text-[13.5px] leading-relaxed",
            banner.kind === "ok"
              ? "border-emerald-400/35 bg-emerald-400/[0.1] text-emerald-100"
              : "border-red-400/35 bg-red-500/[0.12] text-red-200",
          )}
        >
          {banner.text}
        </p>
      )}

      <button type="submit" disabled={busy} className={cn(ADMIN_BTN_PRIMARY, "mt-5 w-full rounded-xl py-3.5")}>
        <span>{busy ? (statusLine ?? "Saving…") : "Add Product"}</span>
        <span aria-hidden>→</span>
      </button>
    </form>
  );
}
