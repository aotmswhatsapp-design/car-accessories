"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductEditor } from "@/components/admin/product-editor";
import { ProductForm } from "@/components/admin/product-form";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise } from "@/lib/format";
import type { Category, Product, ProductStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-200 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12px]";

const label = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

const button =
  "rounded-md border px-2.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const STATUS_TONE: Record<ProductStatus, string> = {
  PUBLISHED: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  DRAFT: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  ARCHIVED: "border-white/15 bg-white/[0.04] text-white/40",
};

/** Uploads store a display WebP and a derived `-thumb.webp` next to it. */
function thumbOf(url: string): string {
  return url.endsWith(".webp") ? url.replace(/\.webp$/, "-thumb.webp") : url;
}

/**
 * Categories are a small vocabulary, not a taxonomy: products store the name,
 * so renaming one here re-points every product that carries the old spelling.
 *
 * Each category opens onto its own shelf — the products filed under it, a way
 * to add another one without leaving the screen, and the rename/reorder/delete
 * controls tucked underneath. Products with no category are listed last, since
 * nothing else in the dashboard would surface them.
 */
export function CategoryManager({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  const grouped = React.useMemo(() => {
    const map = new Map<string, Product[]>();

    for (const product of products) {
      const key = product.category?.trim();
      if (!key) continue;

      const list = map.get(key);
      if (list) list.push(product);
      else map.set(key, [product]);
    }

    return map;
  }, [products]);

  const uncategorised = React.useMemo(
    () => products.filter((product) => !product.category?.trim()),
    [products],
  );

  const [query, setQuery] = React.useState("");

  const needle = query.trim().toLowerCase();
  const visible = needle
    ? categories.filter((category) => category.name.toLowerCase().includes(needle))
    : categories;

  const filed = categories.reduce((sum, category) => sum + category.productCount, 0);
  const drafts = products.filter((product) => product.status !== "PUBLISHED").length;

  /**
   * A product can carry a name that is not in the vocabulary (renamed rows,
   * imports). Those must still be visible here, or a shelf would lie about the
   * catalogue.
   */
  const strayGroups = React.useMemo(() => {
    const known = new Set(categories.map((category) => category.name));

    return [...grouped.entries()]
      .filter(([name]) => !known.has(name))
      .sort((a, b) => a[0].localeCompare(b[0]));
  }, [categories, grouped]);

  return (
    <div className="flex flex-col gap-4">
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat title="Categories" value={categories.length} />
        <Stat title="Products filed" value={filed} />
        <Stat title="Drafts" value={drafts} />
        <Stat title="Unfiled" value={uncategorised.length} warn={uncategorised.length > 0} />
      </ul>

      <CreateCategoryForm />

      {categories.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-[11.5px] leading-relaxed text-white/35">
          No categories yet. Add the first one above — the shop filter bar picks it up as soon as it
          exists, and its card opens so you can file products straight into it.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter categories…"
              aria-label="Filter categories"
              className={`${field} max-w-[240px]`}
            />
            <span className="text-[9.5px] uppercase tracking-[0.14em] text-white/25">
              {visible.length} of {categories.length}
            </span>
          </div>

          {visible.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-[11.5px] leading-relaxed text-white/35">
              Nothing matches “{query.trim()}”. Clear the filter to see every category.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {visible.map((category) => (
                <li key={category.id}>
                  <CategoryCard
                    category={category}
                    categories={categories}
                    products={grouped.get(category.name) ?? []}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {strayGroups.length > 0 && (
        <section className="rounded-xl border border-amber-400/20 bg-amber-400/[0.03] p-3.5">
          <h2 className="font-display text-[11px] uppercase tracking-[0.18em] text-amber-200/80">
            Filed under a name that is not in the list
          </h2>
          <p className="mt-1.5 text-[10.5px] leading-relaxed text-white/30">
            These products carry a category the filter bar does not offer. Edit one to move it onto
            a category above, or add the missing name as a category.
          </p>

          {strayGroups.map(([name, list]) => (
            <div key={name} className="mt-3 flex flex-col gap-2">
              <p className="text-[9.5px] uppercase tracking-[0.14em] text-white/40">
                {name} · {list.length} product{list.length === 1 ? "" : "s"}
              </p>
              <ul className="flex flex-col gap-2">
                {list.map((product) => (
                  <li key={product.id}>
                    <ProductLine product={product} categories={categories} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {uncategorised.length > 0 && (
        <section className="rounded-xl border border-border bg-ink-900/30 p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-[11px] uppercase tracking-[0.18em] text-white/70">
              Not in a category
            </h2>
            <span className="rounded border border-white/[0.07] px-2 py-1 text-[8.5px] uppercase tracking-[0.14em] text-white/30">
              {uncategorised.length} product{uncategorised.length === 1 ? "" : "s"}
            </span>
          </div>
          <p className="mt-1.5 text-[10.5px] leading-relaxed text-white/30">
            These never appear under a filter chip on the shop. Open one and give it a category.
          </p>

          <ul className="mt-3 flex flex-col gap-2">
            {uncategorised.map((product) => (
              <li key={product.id}>
                <ProductLine product={product} categories={categories} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** One number from the shelf, so the screen opens with an answer instead of a list. */
function Stat({
  title,
  value,
  warn = false,
}: {
  title: string;
  value: number;
  warn?: boolean;
}) {
  return (
    <li className="rounded-lg border border-border bg-ink-900/40 px-3 py-2.5">
      <span className="block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
        {title}
      </span>
      <span
        className={cn(
          "mt-1 block font-display text-[15px] leading-none",
          warn ? "text-amber-200" : "text-white/85",
        )}
      >
        {value}
      </span>
    </li>
  );
}

function CreateCategoryForm() {
  const router = useRouter();

  const [name, setName] = React.useState("");
  const [sortOrder, setSortOrder] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);

  const create = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;

    setBusy(true);
    setError(null);
    setNotice(null);

    const order = Number.parseInt(sortOrder || "0", 10);

    try {
      await apiFetch("/admin/categories", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          sortOrder: Number.isFinite(order) ? Math.max(0, order) : 0,
        }),
      });

      setNotice(`"${name.trim()}" is in the filter bar. Open it below to add products.`);
      setName("");
      setSortOrder("");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof ApiRequestError ? caught.message : "Could not add the category.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={create} className="rounded-xl border border-border bg-ink-900/50 p-4 sm:p-5">
      <h2 className="font-display text-[12px] uppercase tracking-[0.2em] text-white/80">
        New category
      </h2>
      <p className="mt-1.5 text-[11px] leading-relaxed text-white/35">
        It appears in the shop filter bar and in the product form. The order field decides where
        its chip sits — lower numbers first.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_120px_auto] sm:items-end">
        <div>
          <label htmlFor="c-name" className={label}>
            Name
          </label>
          <input
            id="c-name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Roof Rails"
            className={`${field} mt-2`}
          />
        </div>

        <div>
          <label htmlFor="c-order" className={label}>
            Order
          </label>
          <input
            id="c-order"
            inputMode="numeric"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            placeholder="0"
            className={`${field} mt-2`}
          />
        </div>

        <button
          type="submit"
          disabled={busy || name.trim().length < 2}
          className="h-[38px] rounded-lg bg-flame-500 px-4 font-display text-[10px] font-medium uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? "Adding…" : "Add"}
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-red-400/25 bg-red-400/[0.07] px-3 py-2 text-[11.5px] text-red-200/90"
        >
          {error}
        </p>
      )}

      {notice && (
        <p
          role="status"
          className="mt-3 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-2 text-[11.5px] text-emerald-200/90"
        >
          {notice}
        </p>
      )}
    </form>
  );
}

function CategoryCard({
  category,
  categories,
  products,
}: {
  category: Category;
  categories: Category[];
  products: Product[];
}) {
  const router = useRouter();

  const [open, setOpen] = React.useState(false);
  const [adding, setAdding] = React.useState(false);
  const [name, setName] = React.useState(category.name);
  const [sortOrder, setSortOrder] = React.useState(String(category.sortOrder));
  const [busy, setBusy] = React.useState<"save" | "delete" | null>(null);
  const [confirming, setConfirming] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const dirty =
    name.trim() !== category.name || String(category.sortOrder) !== sortOrder.trim();
  const drafts = products.filter((product) => product.status !== "PUBLISHED").length;
  const truncated = products.length < category.productCount;

  const save = async () => {
    setBusy("save");
    setError(null);

    const order = Number.parseInt(sortOrder || "0", 10);

    try {
      await apiFetch(`/admin/categories/${category.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: name.trim(),
          sortOrder: Number.isFinite(order) ? Math.max(0, order) : 0,
        }),
      });

      router.refresh();
    } catch (caught) {
      setError(caught instanceof ApiRequestError ? caught.message : "Could not save. Try again.");
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setBusy("delete");
    setError(null);

    try {
      await apiFetch(`/admin/categories/${category.id}`, { method: "DELETE" });
      router.refresh();
    } catch (caught) {
      setError(
        caught instanceof ApiRequestError
          ? caught.message
          : "Could not delete the category. Try again.",
      );
      setBusy(null);
      setConfirming(false);
    }
  };

  return (
    <article
      className={cn(
        "overflow-hidden rounded-xl border bg-ink-900/50 transition-colors duration-200",
        open ? "border-flame-500/30" : "border-border hover:border-white/15",
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={`cat-body-${category.id}`}
        className="flex w-full items-center gap-3 p-3.5 text-left"
      >
        <span
          aria-hidden
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-lg border font-display text-[10px] transition-colors duration-200",
            open
              ? "border-flame-500/40 bg-flame-500/10 text-flame-200"
              : "border-white/10 bg-white/[0.03] text-white/40",
          )}
        >
          {String(category.sortOrder).padStart(2, "0")}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-[13px] uppercase tracking-[0.08em] text-white/90">
              {category.name}
            </span>
            <span
              className={cn(
                "rounded border px-2 py-0.5 text-[8.5px] uppercase tracking-[0.14em]",
                category.productCount > 0
                  ? "border-white/10 text-white/45"
                  : "border-white/[0.07] text-white/25",
              )}
            >
              {category.productCount} product{category.productCount === 1 ? "" : "s"}
            </span>
            {drafts > 0 && (
              <span className="rounded border border-amber-400/30 bg-amber-400/[0.08] px-2 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-amber-200/90">
                {drafts} draft{drafts === 1 ? "" : "s"}
              </span>
            )}
          </span>
          <span className="mt-1 block truncate text-[9.5px] uppercase tracking-[0.14em] text-white/25">
            /{category.slug}
          </span>
        </span>

        {products.length > 0 && (
          <span aria-hidden className="hidden shrink-0 items-center gap-1 sm:flex">
            {products.slice(0, 4).map((product) => {
              const cover = product.images[0];

              return (
                <span
                  key={product.id}
                  className="relative h-7 w-7 overflow-hidden rounded border border-white/10 bg-white/[0.03]"
                >
                  {cover ? (
                    <Image src={thumbOf(cover)} alt="" fill sizes="28px" className="object-cover" />
                  ) : null}
                </span>
              );
            })}
            {products.length > 4 && (
              <span className="text-[9px] uppercase tracking-[0.14em] text-white/30">
                +{products.length - 4}
              </span>
            )}
          </span>
        )}

        <span
          aria-hidden
          className={cn(
            "shrink-0 text-[9px] text-white/30 transition-transform duration-300",
            open ? "rotate-180 text-flame-400" : "",
          )}
        >
          ▼
        </span>
      </button>

      {open && (
        <div id={`cat-body-${category.id}`} className="border-t border-white/[0.07] p-3.5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/25">
              Products in {category.name}
            </p>
            <span className="text-[9.5px] uppercase tracking-[0.14em] text-white/25">
              {category.productCount} total
            </span>
          </div>

          {products.length === 0 ? (
            <p className="rounded-lg border border-dashed border-white/10 px-3 py-4 text-center text-[11.5px] text-white/35">
              Nothing filed under {category.name} yet.
            </p>
          ) : (
            <>
              <ul className="flex flex-col gap-2">
                {products.map((product) => (
                  <li key={product.id}>
                    <ProductLine product={product} categories={categories} />
                  </li>
                ))}
              </ul>
              {truncated && (
                <p className="mt-2 text-[10px] text-white/25">
                  Showing {products.length} of {category.productCount} — the rest are on the
                  products screen.
                </p>
              )}
            </>
          )}

          <div className="mt-3">
            <button
              type="button"
              onClick={() => setAdding((value) => !value)}
              aria-expanded={adding}
              className={cn(
                button,
                "w-full border-dashed py-2.5",
                adding
                  ? "border-white/10 text-white/35 hover:text-white/60"
                  : "border-flame-500/35 text-flame-200/90 hover:border-flame-500/60 hover:bg-flame-500/[0.07]",
              )}
            >
              {adding ? "Close the form" : `+ Add a product to ${category.name}`}
            </button>

            {adding ? (
              <div className="mt-3">
                <ProductForm
                  categories={categories}
                  defaultCategory={category.name}
                  heading={`Add to ${category.name}`}
                  embedded
                />
              </div>
            ) : null}
          </div>

          <div className="mt-4 border-t border-white/[0.07] pt-3">
            <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/25">
              Category settings
            </p>

            <div className="mt-2 flex flex-wrap items-end gap-2">
              <div className="min-w-[160px] flex-1">
                <label htmlFor={`cat-${category.id}`} className={label}>
                  Name
                </label>
                <input
                  id={`cat-${category.id}`}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={`${field} mt-1.5`}
                />
              </div>

              <div className="w-20">
                <label htmlFor={`cat-order-${category.id}`} className={label}>
                  Order
                </label>
                <input
                  id={`cat-order-${category.id}`}
                  inputMode="numeric"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  className={`${field} mt-1.5`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={save}
                  disabled={busy !== null || !dirty || name.trim().length < 2}
                  className={`${button} border-flame-500/40 bg-flame-500/10 text-flame-200 hover:bg-flame-500/20`}
                >
                  {busy === "save" ? "Saving…" : "Save"}
                </button>

                {confirming ? (
                  <>
                    <button
                      type="button"
                      onClick={remove}
                      disabled={busy !== null}
                      className={`${button} border-red-400/40 bg-red-400/10 text-red-200 hover:bg-red-400/20`}
                    >
                      {busy === "delete" ? "Deleting…" : "Confirm delete"}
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
                    className={`${button} border-white/10 text-white/35 hover:border-red-400/40 hover:text-red-200`}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>

            <p className="mt-2 text-[9.5px] uppercase tracking-[0.14em] text-white/25">
              Renaming re-files every product using it · deleting needs the shelf empty
            </p>

            {error && <p className="mt-1.5 text-[10px] text-red-300/85">{error}</p>}
          </div>
        </div>
      )}
    </article>
  );
}

/** One product as it appears on a category shelf: photo, price, stock, actions. */
function ProductLine({
  product,
  categories,
}: {
  product: Product;
  categories: Category[];
}) {
  const cover = product.images[0];

  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-white/[0.015] p-2.5">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-white/10 bg-white/[0.03]">
        {cover ? (
          <Image src={thumbOf(cover)} alt="" fill sizes="48px" className="object-cover" />
        ) : (
          <span aria-hidden className="grid h-full place-items-center text-[14px] text-white/15">
            ▢
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <p className="truncate text-[12px] font-medium text-white/85">{product.name}</p>
          <span
            className={`rounded-full border px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em] ${STATUS_TONE[product.status]}`}
          >
            {product.status}
          </span>
          {product.featured && (
            <span className="rounded border border-flame-500/35 bg-flame-500/10 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.14em] text-flame-200">
              Strip
            </span>
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10.5px] text-white/40">
          <span className="font-medium text-white/80">{formatPaise(product.price)}</span>
          <span>
            {!product.trackStock
              ? "Made to order"
              : product.stock === 0
                ? "Out of stock"
                : `${product.stock} in stock`}
          </span>
          {product.fittingCharge > 0 && <span>+ {formatPaise(product.fittingCharge)} fitting</span>}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {product.status === "PUBLISHED" && (
          <Link
            href={`/shop/${product.slug}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${product.name} in the shop`}
            className={`${button} hidden border-white/10 text-white/40 hover:border-white/25 hover:text-white/70 sm:inline-block`}
          >
            View ↗
          </Link>
        )}
        <ProductEditor product={product} categories={categories} />
      </div>
    </div>
  );
}
