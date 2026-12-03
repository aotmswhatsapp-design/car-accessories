"use client";

import { useCallback, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type ProductStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

type Product = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  description: string | null;
  category: string | null;
  price: number;
  fittingCharge: number;
  stock: number;
  images: string[];
  featured: boolean;
  status: ProductStatus;
  createdAt: string;
};

type Draft = {
  id?: string;
  name: string;
  summary: string;
  category: string;
  description: string;
  price: string;
  fitting: string;
  stock: string;
  imageUrl: string;
  status: ProductStatus;
  featured: boolean;
};

const EMPTY_DRAFT: Draft = {
  name: "",
  summary: "",
  category: "",
  description: "",
  price: "",
  fitting: "0",
  stock: "0",
  imageUrl: "",
  status: "PUBLISHED",
  featured: false,
};

/** Prices arrive as Int paise; the operator types rupees. */
function formatINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

function toDraft(product: Product): Draft {
  return {
    id: product.id,
    name: product.name,
    summary: product.summary ?? "",
    category: product.category ?? "",
    description: product.description ?? "",
    price: String(product.price / 100),
    fitting: String(product.fittingCharge / 100),
    stock: String(product.stock),
    imageUrl: product.images[0] ?? "",
    status: product.status,
    featured: product.featured,
  };
}

function readError(body: unknown, fallback: string): string {
  const message = (body as { error?: { message?: unknown } } | null)?.error?.message;
  return typeof message === "string" && message.trim() ? message : fallback;
}

const STATUS_LABEL: Record<ProductStatus, string> = {
  DRAFT: "Draft",
  PUBLISHED: "Live",
  ARCHIVED: "Archived",
};

export function ProductManager() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [listError, setListError] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(() => {
    fetch("/api/v1/admin/products?limit=60", { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json().catch(() => null);
        if (!response.ok) throw new Error(readError(body, "Could not load the catalogue."));
        setProducts((body?.products ?? []) as Product[]);
        setListError(null);
      })
      .catch((error: unknown) => {
        setListError(error instanceof Error ? error.message : "Could not load the catalogue.");
      });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft) return;

    setSaving(true);
    setFormError(null);

    const payload = {
      name: draft.name.trim(),
      summary: draft.summary.trim() || null,
      description: draft.description.trim() || null,
      category: draft.category.trim() || null,
      price: Math.round(Number(draft.price) * 100),
      fittingCharge: Math.round(Number(draft.fitting || "0") * 100),
      stock: Math.round(Number(draft.stock || "0")),
      images: draft.imageUrl.trim() ? [draft.imageUrl.trim()] : [],
      status: draft.status,
      featured: draft.featured,
    };

    try {
      const response = await fetch(
        draft.id ? `/api/v1/admin/products/${draft.id}` : "/api/v1/admin/products",
        {
          method: draft.id ? "PATCH" : "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(readError(body, "Could not save that product."));

      setNotice(draft.id ? "Product updated." : "Product published.");
      setDraft(null);
      load();
    } catch (error: unknown) {
      setFormError(error instanceof Error ? error.message : "Could not save that product.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (product: Product) => {
    if (!window.confirm(`Delete “${product.name}”? This cannot be undone.`)) return;

    setBusyId(product.id);
    setNotice(null);

    try {
      const response = await fetch(`/api/v1/admin/products/${product.id}`, { method: "DELETE" });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(readError(body, "Could not delete that product."));

      setNotice("Product deleted.");
      load();
    } catch (error: unknown) {
      setListError(error instanceof Error ? error.message : "Could not delete that product.");
    } finally {
      setBusyId(null);
    }
  };

  const upload = async (file: File) => {
    setFormError(null);

    const body = new FormData();
    body.append("folder", "products");
    body.append("files", file);

    const response = await fetch("/api/v1/admin/uploads", { method: "POST", body });
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      setFormError(readError(payload, "Upload failed — paste an image URL instead."));
      return;
    }

    const url = (payload?.images?.[0]?.url ?? payload?.images?.[0]?.thumbUrl) as string | undefined;
    if (!url) {
      setFormError("Upload succeeded but returned no URL. Paste one instead.");
      return;
    }

    setDraft((current) => (current ? { ...current, imageUrl: url } : current));
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] text-white/45">
          {products === null ? "Loading catalogue…" : `${products.length} product${products.length === 1 ? "" : "s"} in the catalogue`}
        </p>
        <button
          type="button"
          onClick={() => {
            setFormError(null);
            setDraft({ ...EMPTY_DRAFT });
          }}
          className="inline-flex h-9 items-center gap-2 rounded-md bg-flame-500 px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-flame-400"
        >
          New product
        </button>
      </div>

      {listError && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-[12px] text-destructive-foreground"
        >
          {listError}
        </p>
      )}

      {notice && !listError && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[12px] text-emerald-200">
          {notice}
        </p>
      )}

      {products !== null && products.length === 0 && (
        <p className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-[13px] text-white/40">
          Nothing here yet. Add the first product and it appears on the storefront immediately.
        </p>
      )}

      {products !== null && products.length > 0 && (
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-ink-900/40">
          {products.map((product) => (
            <li key={product.id} className="flex flex-wrap items-center gap-3 px-3 py-3">
              <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md bg-black">
                {product.images[0] ? (
                  // Operator-supplied URLs bypass next/image's host allowlist.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.images[0]}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center text-[9px] uppercase tracking-[0.16em] text-white/25">
                    No photo
                  </span>
                )}
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-white/90">{product.name}</p>
                <p className="mt-0.5 truncate text-[11px] text-white/40">
                  {product.category ?? "Uncategorised"} · {formatINR(product.price)}
                  {product.stock > 0 ? ` · ${product.stock} in stock` : ""}
                </p>
              </div>

              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em]",
                  product.status === "PUBLISHED"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-white/10 text-white/45",
                )}
              >
                {STATUS_LABEL[product.status]}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormError(null);
                    setDraft(toDraft(product));
                  }}
                  className="rounded-md border border-input px-3 py-1.5 text-[11px] text-white/70 transition-colors hover:border-flame-500/50 hover:text-white"
                >
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busyId === product.id}
                  onClick={() => void remove(product)}
                  className="rounded-md border border-destructive/40 px-3 py-1.5 text-[11px] text-destructive disabled:opacity-50"
                >
                  {busyId === product.id ? "…" : "Delete"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {draft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={draft.id ? "Edit product" : "New product"}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDraft(null);
          }}
        >
          <form
            onSubmit={save}
            className="mx-auto my-6 w-full max-w-2xl rounded-xl border border-border bg-background p-5 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg uppercase leading-none text-white/90">
                  {draft.id ? "Edit product" : "New product"}
                </h2>
                <p className="mt-2 text-[11px] text-white/40">
                  Published products appear on the storefront straight away.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDraft(null)}
                aria-label="Close"
                className="text-xl leading-none text-white/40 transition-colors hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="product-name">Name</Label>
                <Input
                  id="product-name"
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="17&quot; Machined Alloy Wheels — Set of 4"
                  className="mt-1.5"
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="product-summary">Card summary</Label>
                <Input
                  id="product-summary"
                  value={draft.summary}
                  onChange={(event) => setDraft({ ...draft, summary: event.target.value })}
                  maxLength={240}
                  placeholder="One line shown under the name on the storefront card"
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="product-price">Price (₹)</Label>
                <Input
                  id="product-price"
                  value={draft.price}
                  onChange={(event) => setDraft({ ...draft, price: event.target.value })}
                  inputMode="decimal"
                  required
                  placeholder="42000"
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="product-fitting">Fitting charge (₹)</Label>
                <Input
                  id="product-fitting"
                  value={draft.fitting}
                  onChange={(event) => setDraft({ ...draft, fitting: event.target.value })}
                  inputMode="decimal"
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="product-category">Category</Label>
                <Input
                  id="product-category"
                  value={draft.category}
                  onChange={(event) => setDraft({ ...draft, category: event.target.value })}
                  maxLength={80}
                  placeholder="Wheels & Tyres"
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="product-stock">Stock</Label>
                <Input
                  id="product-stock"
                  value={draft.stock}
                  onChange={(event) => setDraft({ ...draft, stock: event.target.value })}
                  inputMode="numeric"
                  className="mt-1.5"
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="product-image">Image URL</Label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <Input
                    id="product-image"
                    value={draft.imageUrl}
                    onChange={(event) => setDraft({ ...draft, imageUrl: event.target.value })}
                    placeholder="/products/alloy-wheels.png"
                    className="min-w-0 flex-1"
                  />
                  <label className="inline-flex h-10 cursor-pointer items-center rounded-md border border-input px-3 text-[11px] text-white/70 transition-colors hover:border-flame-500/50 hover:text-white">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) void upload(file);
                        event.target.value = "";
                      }}
                    />
                  </label>
                </div>
                <p className="mt-1.5 text-[10px] text-white/30">
                  A path from <code className="text-white/45">public/</code> or any full image URL.
                  Uploads need Supabase storage keys in backend/.env.
                </p>
              </div>

              <div>
                <Label htmlFor="product-status">Status</Label>
                <select
                  id="product-status"
                  value={draft.status}
                  onChange={(event) =>
                    setDraft({ ...draft, status: event.target.value as ProductStatus })
                  }
                  className="mt-1.5 h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
                >
                  <option value="PUBLISHED">Live</option>
                  <option value="DRAFT">Draft</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>

              <div className="flex items-end">
                <label className="inline-flex items-center gap-2 text-[12px] text-white/65">
                  <input
                    type="checkbox"
                    checked={draft.featured}
                    onChange={(event) => setDraft({ ...draft, featured: event.target.checked })}
                    className="h-4 w-4 rounded border-input accent-flame-500"
                  />
                  Feature first on the storefront
                </label>
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="product-description">Description</Label>
                <textarea
                  id="product-description"
                  value={draft.description}
                  onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                  rows={4}
                  maxLength={4000}
                  className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
                />
              </div>
            </div>

            {formError && (
              <p role="alert" className="mt-4 text-[12px] text-destructive">
                {formError}
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="h-10 rounded-md border border-input px-4 text-[12px] text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-10 rounded-md bg-flame-500 px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-flame-400 disabled:opacity-60"
              >
                {saving ? "Saving…" : draft.id ? "Save changes" : "Publish product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default ProductManager;
