"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  PRODUCT_SORTS,
  PRODUCT_STATUSES,
  PRODUCT_STOCK_FILTERS,
  type Category,
  type ProductSort,
  type ProductStatus,
  type ProductStockFilter,
} from "@/lib/types";

const SORT_LABELS: Record<ProductSort, string> = {
  newest: "Newest first",
  name: "Name A–Z",
  price_asc: "Price ↑",
  price_desc: "Price ↓",
  stock_asc: "Stock ↑",
  updated: "Recently updated",
};

const STOCK_LABELS: Record<ProductStockFilter, string> = {
  all: "All stock",
  low: "Low stock",
  out: "Out of stock",
};

const field =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[16px] text-white/85 outline-none transition-colors duration-200 focus:border-flame-500/60 sm:text-[11.5px]";

const label = "flex flex-col gap-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-white/30";

/**
 * Catalogue filters. Values arrive from the server page (never
 * `useSearchParams`, which would opt the route out of prerendering) and every
 * change pushes a fresh URL, so the table itself stays a server component.
 */
export function ProductFilters({
  categories,
  current,
}: {
  categories: Category[];
  current: {
    q?: string;
    category?: string;
    status?: ProductStatus;
    stock: ProductStockFilter;
    sort: ProductSort;
  };
}) {
  const router = useRouter();
  const pathname = usePathname();

  const push = (next: {
    q?: string;
    category?: string;
    status?: string;
    stock?: string;
    sort?: string;
  }) => {
    const merged = {
      q: current.q,
      category: current.category,
      status: current.status,
      stock: current.stock === "all" ? undefined : current.stock,
      sort: current.sort === "newest" ? undefined : current.sort,
      ...next,
    };

    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(merged)) {
      if (value && value !== "all") params.set(key, value);
    }

    const encoded = params.toString();

    // Page is deliberately dropped: a new filter always starts at page 1.
    router.push(encoded ? `${pathname}?${encoded}` : pathname);
  };

  const filtered =
    Boolean(current.q) ||
    Boolean(current.category) ||
    Boolean(current.status) ||
    current.stock !== "all" ||
    current.sort !== "newest";

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        push({ q: value || undefined });
      }}
      className="flex flex-wrap items-end gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5"
    >
      <label className={`${label} min-w-40 flex-1`}>
        Search
        <input
          key={current.q ?? "q"}
          name="q"
          defaultValue={current.q ?? ""}
          placeholder="Name, SKU or category"
          aria-label="Search products"
          className={field}
        />
      </label>

      <label className={label}>
        Category
        <select
          key={current.category ?? "all"}
          defaultValue={current.category ?? ""}
          aria-label="Filter by category"
          onChange={(event) => push({ category: event.target.value || undefined })}
          className={`${field} appearance-none`}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className={label}>
        Status
        <select
          key={current.status ?? "all"}
          defaultValue={current.status ?? ""}
          aria-label="Filter by status"
          onChange={(event) => push({ status: event.target.value || undefined })}
          className={`${field} appearance-none`}
        >
          <option value="">All statuses</option>
          {PRODUCT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <label className={label}>
        Stock
        <select
          key={current.stock}
          defaultValue={current.stock}
          aria-label="Filter by stock"
          onChange={(event) => push({ stock: event.target.value })}
          className={`${field} appearance-none`}
        >
          {PRODUCT_STOCK_FILTERS.map((stock) => (
            <option key={stock} value={stock}>
              {STOCK_LABELS[stock]}
            </option>
          ))}
        </select>
      </label>

      <label className={label}>
        Sort
        <select
          key={current.sort}
          defaultValue={current.sort}
          aria-label="Sort products"
          onChange={(event) => push({ sort: event.target.value })}
          className={`${field} appearance-none`}
        >
          {PRODUCT_SORTS.map((sort) => (
            <option key={sort} value={sort}>
              {SORT_LABELS[sort]}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="rounded-lg border border-flame-500/40 bg-flame-500/10 px-3 py-2 text-[9.5px] font-medium uppercase tracking-[0.14em] text-flame-200 transition-colors hover:bg-flame-500/20"
      >
        Search
      </button>

      {filtered && (
        <Link
          href="/admin/products"
          className="rounded-lg border border-white/10 px-3 py-2 text-[9.5px] font-medium uppercase tracking-[0.14em] text-white/40 transition-colors hover:border-white/25 hover:text-white/70"
        >
          Clear
        </Link>
      )}
    </form>
  );
}
