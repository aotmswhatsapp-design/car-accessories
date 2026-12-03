"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ADMIN_BADGE,
  ADMIN_BTN_COMPACT,
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_CARD,
  ADMIN_GLASS_CARD_HOVER,
  ADMIN_GLASS_INSET,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_SECTION_HEADING,
} from "@/components/admin/admin-ui";
import { ProductEditor } from "@/components/admin/product-editor";
import { ProductForm } from "@/components/admin/product-form";
import { ApiRequestError, apiFetch } from "@/lib/api";
import { formatPaise } from "@/lib/format";
import type { Category, Product, ProductStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_TONE: Record<ProductStatus, string> = {
  PUBLISHED: "border-emerald-400/45 bg-emerald-400/15 text-emerald-100",
  DRAFT: "border-amber-400/45 bg-amber-400/15 text-amber-100",
  ARCHIVED: "border-white/20 bg-white/[0.08] text-white/60",
};

function thumbOf(url: string): string {
  return url.endsWith(".webp") ? url.replace(/\.webp$/, "-thumb.webp") : url;
}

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

  const strayGroups = React.useMemo(() => {
    const known = new Set(categories.map((category) => category.name));

    return [...grouped.entries()]
      .filter(([name]) => !known.has(name))
      .sort((a, b) => a[0].localeCompare(b[0]));
  }, [categories, grouped]);

  return (
    <div className="flex flex-col gap-5">
      <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <Stat title="Categories" value={categories.length} />
        <Stat title="Products Filed" value={filed} />
        <Stat title="Drafts" value={drafts} />
        <Stat title="Unfiled" value={uncategorised.length} warn={uncategorised.length > 0} />
      </ul>

      <CreateCategoryForm />

      {categories.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-white/20 bg-white/[0.04] px-6 py-8 text-center text-[15px] leading-relaxed text-white/65 backdrop-blur-xl">
          No categories yet. Add the first one above — the shop filter bar picks it up right away.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter categories…"
              aria-label="Filter categories"
              className={cn(ADMIN_INPUT, "max-w-[300px]")}
            />
            <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/60">
              {visible.length} of {categories.length} categories
            </span>
          </div>

          {visible.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-white/20 bg-white/[0.04] px-6 py-8 text-center text-[15px] leading-relaxed text-white/65 backdrop-blur-xl">
              Nothing matches “{query.trim()}”. Clear the filter to see every category.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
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
        <section className={cn(ADMIN_GLASS_CARD, "border-amber-400/35 p-5")}>
          <h2 className={ADMIN_SECTION_HEADING}>Filed Under Unlisted Category</h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-white/65">
            These products carry a category name not in the managed list. Edit one to re-file it, or
            add the missing name above.
          </p>

          {strayGroups.map(([name, list]) => (
            <div key={name} className="mt-4 flex flex-col gap-2.5">
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-amber-200">
                {name} · {list.length} product{list.length === 1 ? "" : "s"}
              </p>
              <ul className="flex flex-col gap-2.5">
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
        <section className={cn(ADMIN_GLASS_CARD, "p-5")}>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className={ADMIN_SECTION_HEADING}>Not In a Category</h2>
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/75">
              {uncategorised.length} product{uncategorised.length === 1 ? "" : "s"}
            </span>
          </div>
          <p className="mt-2.5 text-[14px] leading-relaxed text-white/65">
            These products never appear under a filter chip on the storefront. Open one to assign a
            category.
          </p>

          <ul className="mt-4 flex flex-col gap-2.5">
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
    <li className={cn(ADMIN_GLASS_CARD, "px-5 py-4")}>
      <span className="block text-[12px] font-bold uppercase tracking-[0.16em] text-white/65 underline decoration-flame-400/50 decoration-[1.5px] underline-offset-[4px]">
        {title}
      </span>
      <span
        className={cn(
          "mt-3 block font-display text-[32px] font-bold leading-none",
          warn ? "text-amber-200" : "text-white",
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

      setNotice(`"${name.trim()}" is live in the filter bar. Open it below to add products.`);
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
    <form onSubmit={create} className={cn(ADMIN_GLASS_CARD, "overflow-hidden p-5 sm:p-6")}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/70 to-transparent"
      />

      <h2 className={ADMIN_SECTION_HEADING}>New Category</h2>
      <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/70">
        Appears in the shop filter bar and in the product form. Lower order numbers appear first.
      </p>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-[minmax(0,1fr)_140px_auto] sm:items-end">
        <div>
          <label htmlFor="c-name" className={ADMIN_LABEL}>
            Name
          </label>
          <input
            id="c-name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Roof Rails"
            className={cn(ADMIN_INPUT, "mt-2")}
          />
        </div>

        <div>
          <label htmlFor="c-order" className={ADMIN_LABEL}>
            Order
          </label>
          <input
            id="c-order"
            inputMode="numeric"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            placeholder="0"
            className={cn(ADMIN_INPUT, "mt-2")}
          />
        </div>

        <button
          type="submit"
          disabled={busy || name.trim().length < 2}
          className={cn(ADMIN_BTN_PRIMARY, "h-[46px] rounded-xl px-6")}
        >
          {busy ? "Adding…" : "+ Add"}
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-400/35 bg-red-500/[0.12] px-4 py-3 text-[14px] text-red-200"
        >
          {error}
        </p>
      )}

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-xl border border-emerald-400/35 bg-emerald-400/[0.1] px-4 py-3 text-[14px] text-emerald-100"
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
        ADMIN_GLASS_CARD_HOVER,
        "overflow-hidden",
        open && "border-flame-400/55",
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={`cat-body-${category.id}`}
        className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
      >
        <span
          aria-hidden
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-xl border font-display text-[14px] font-bold transition-colors duration-200",
            open
              ? "border-flame-400/60 bg-flame-500/20 text-flame-100"
              : "border-white/15 bg-white/[0.06] text-white/75",
          )}
        >
          {String(category.sortOrder).padStart(2, "0")}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2.5">
            <span className="font-display text-[17px] font-bold uppercase tracking-[0.06em] text-white underline decoration-flame-400/50 decoration-[1.5px] underline-offset-[4px]">
              {category.name}
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white/75">
              {category.productCount} product{category.productCount === 1 ? "" : "s"}
            </span>
            {drafts > 0 && (
              <span className="rounded-full border border-amber-400/45 bg-amber-400/15 px-2.5 py-0.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-amber-100">
                {drafts} draft{drafts === 1 ? "" : "s"}
              </span>
            )}
          </span>
          <span className="mt-1 block truncate text-[13px] text-white/50">/{category.slug}</span>
        </span>

        {products.length > 0 && (
          <span aria-hidden className="hidden shrink-0 items-center gap-1.5 sm:flex">
            {products.slice(0, 4).map((product) => {
              const cover = product.images[0];

              return (
                <span
                  key={product.id}
                  className="relative h-9 w-9 overflow-hidden rounded-lg border border-white/15 bg-black/25"
                >
                  {cover ? (
                    <Image src={thumbOf(cover)} alt="" fill sizes="36px" className="object-cover" />
                  ) : null}
                </span>
              );
            })}
            {products.length > 4 && (
              <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/60">
                +{products.length - 4}
              </span>
            )}
          </span>
        )}

        <span
          aria-hidden
          className={cn(
            "shrink-0 text-[13px] text-white/60 transition-transform duration-300",
            open && "rotate-180 text-flame-300",
          )}
        >
          ▼
        </span>
      </button>

      {open && (
        <div id={`cat-body-${category.id}`} className="border-t border-white/[0.12] p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-flame-300">
              Products in {category.name}
            </p>
            <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-white/60">
              {category.productCount} total
            </span>
          </div>

          {products.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-5 text-center text-[14px] text-white/65">
              Nothing filed under {category.name} yet.
            </p>
          ) : (
            <>
              <ul className="flex flex-col gap-2.5">
                {products.map((product) => (
                  <li key={product.id}>
                    <ProductLine product={product} categories={categories} />
                  </li>
                ))}
              </ul>
              {truncated && (
                <p className="mt-2.5 text-[13px] text-white/55">
                  Showing {products.length} of {category.productCount} — the rest are on the
                  Products screen.
                </p>
              )}
            </>
          )}

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setAdding((value) => !value)}
              aria-expanded={adding}
              className={cn(
                ADMIN_BTN_COMPACT,
                "w-full border-dashed py-3 text-[13px]",
                !adding && "border-flame-400/50 bg-flame-500/10 text-flame-200",
              )}
            >
              {adding ? "Close the form" : `+ Add a product to ${category.name}`}
            </button>

            {adding ? (
              <div className="mt-3.5">
                <ProductForm
                  categories={categories}
                  defaultCategory={category.name}
                  heading={`Add to ${category.name}`}
                  embedded
                />
              </div>
            ) : null}
          </div>

          <div className="mt-5 border-t border-white/[0.12] pt-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-flame-300">
              Category Settings
            </p>

            <div className="mt-3 flex flex-wrap items-end gap-3">
              <div className="min-w-[180px] flex-1">
                <label htmlFor={`cat-${category.id}`} className={ADMIN_LABEL}>
                  Name
                </label>
                <input
                  id={`cat-${category.id}`}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={cn(ADMIN_INPUT, "mt-2")}
                />
              </div>

              <div className="w-28">
                <label htmlFor={`cat-order-${category.id}`} className={ADMIN_LABEL}>
                  Order
                </label>
                <input
                  id={`cat-order-${category.id}`}
                  inputMode="numeric"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  className={cn(ADMIN_INPUT, "mt-2")}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={save}
                  disabled={busy !== null || !dirty || name.trim().length < 2}
                  className={cn(ADMIN_BTN_PRIMARY, "h-[44px] rounded-xl px-5")}
                >
                  {busy === "save" ? "Saving…" : "Save"}
                </button>

                {confirming ? (
                  <>
                    <button
                      type="button"
                      onClick={remove}
                      disabled={busy !== null}
                      className={cn(ADMIN_BTN_DANGER, "h-[44px] rounded-xl px-4")}
                    >
                      {busy === "delete" ? "Deleting…" : "Confirm"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirming(false)}
                      disabled={busy !== null}
                      className={cn(ADMIN_BTN_COMPACT, "h-[44px] rounded-xl px-4")}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirming(true)}
                    disabled={busy !== null}
                    className={cn(ADMIN_BTN_DANGER, "h-[44px] rounded-xl px-4")}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>

            <p className="mt-2.5 text-[12.5px] text-white/55">
              Renaming re-files every product using it · deleting requires an empty shelf.
            </p>

            {error && <p className="mt-2 text-[13px] text-red-300">{error}</p>}
          </div>
        </div>
      )}
    </article>
  );
}

function ProductLine({
  product,
  categories,
}: {
  product: Product;
  categories: Category[];
}) {
  const cover = product.images[0];

  return (
    <div className={cn(ADMIN_GLASS_INSET, "flex items-center gap-3.5 p-3")}>
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-black/25">
        {cover ? (
          <Image src={thumbOf(cover)} alt="" fill sizes="56px" className="object-cover" />
        ) : (
          <span aria-hidden className="grid h-full place-items-center text-[16px] text-white/25">
            ▢
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-[15px] font-semibold text-white">{product.name}</p>
          <span className={cn(ADMIN_BADGE, STATUS_TONE[product.status])}>{product.status}</span>
          {product.featured && (
            <span className="rounded-full border border-flame-400/50 bg-flame-500/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-flame-200">
              Strip
            </span>
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[13.5px] text-white/70">
          <span className="font-semibold text-flame-300">{formatPaise(product.price)}</span>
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

      <div className="flex shrink-0 items-center gap-2">
        {product.status === "PUBLISHED" && (
          <Link
            href={`/shop/${product.slug}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${product.name} in the shop`}
            className={cn(ADMIN_BTN_COMPACT, "hidden sm:inline-flex")}
          >
            View ↗
          </Link>
        )}
        <ProductEditor product={product} categories={categories} />
      </div>
    </div>
  );
}
