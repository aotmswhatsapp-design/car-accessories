"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ADMIN_BTN_GLASS,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_BAR,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_OPTION,
} from "@/components/admin/admin-ui";
import {
  PRODUCT_SORTS,
  PRODUCT_STATUSES,
  PRODUCT_STOCK_FILTERS,
  type Category,
  type ProductSort,
  type ProductStatus,
  type ProductStockFilter,
} from "@/lib/types";
import { cn } from "@/lib/utils";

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
      className={cn(ADMIN_GLASS_BAR, "flex flex-wrap items-end gap-3 p-4")}
    >
      <label className="flex min-w-48 flex-1 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Search</span>
        <input
          key={current.q ?? "q"}
          name="q"
          defaultValue={current.q ?? ""}
          placeholder="Name, SKU or category"
          aria-label="Search products"
          className={ADMIN_INPUT}
        />
      </label>

      <label className="flex min-w-36 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Category</span>
        <select
          key={current.category ?? "all"}
          defaultValue={current.category ?? ""}
          aria-label="Filter by category"
          onChange={(event) => push({ category: event.target.value || undefined })}
          className={cn(ADMIN_INPUT, "appearance-none")}
        >
          <option value="" className={ADMIN_OPTION}>
            All categories
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.name} className={ADMIN_OPTION}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-32 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Status</span>
        <select
          key={current.status ?? "all"}
          defaultValue={current.status ?? ""}
          aria-label="Filter by status"
          onChange={(event) => push({ status: event.target.value || undefined })}
          className={cn(ADMIN_INPUT, "appearance-none")}
        >
          <option value="" className={ADMIN_OPTION}>
            All statuses
          </option>
          {PRODUCT_STATUSES.map((status) => (
            <option key={status} value={status} className={ADMIN_OPTION}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-32 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Stock</span>
        <select
          key={current.stock}
          defaultValue={current.stock}
          aria-label="Filter by stock"
          onChange={(event) => push({ stock: event.target.value })}
          className={cn(ADMIN_INPUT, "appearance-none")}
        >
          {PRODUCT_STOCK_FILTERS.map((stock) => (
            <option key={stock} value={stock} className={ADMIN_OPTION}>
              {STOCK_LABELS[stock]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-36 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Sort</span>
        <select
          key={current.sort}
          defaultValue={current.sort}
          aria-label="Sort products"
          onChange={(event) => push({ sort: event.target.value })}
          className={cn(ADMIN_INPUT, "appearance-none")}
        >
          {PRODUCT_SORTS.map((sort) => (
            <option key={sort} value={sort} className={ADMIN_OPTION}>
              {SORT_LABELS[sort]}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className={cn(ADMIN_BTN_PRIMARY, "h-[44px] rounded-xl px-5")}>
        Search
      </button>

      {filtered && (
        <Link href="/admin/products" className={cn(ADMIN_BTN_GLASS, "h-[44px] rounded-xl")}>
          Clear
        </Link>
      )}
    </form>
  );
}
