"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/shop/product-card";
import type { Category, Product } from "@/lib/types";

/**
 * Filterable catalogue. The chips follow the category list the shop manages in
 * the dashboard — order included — and anything a product carries that is not
 * in that list is appended alphabetically, so a freshly typed category is never
 * silently dropped from the filter bar.
 */
export function ShopGrid({
  products,
  categories: managed,
}: {
  products: Product[];
  categories?: Category[];
}) {
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();

    for (const product of products) {
      if (!product.category) continue;
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }

    const ordered: { name: string; count: number }[] = [];
    const seen = new Set<string>();

    for (const entry of managed ?? []) {
      const count = counts.get(entry.name);
      if (count === undefined) continue;

      ordered.push({ name: entry.name, count });
      seen.add(entry.name);
    }

    for (const [name, count] of [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      if (!seen.has(name)) ordered.push({ name, count });
    }

    return ordered;
  }, [products, managed]);

  const visible = category ? products.filter((product) => product.category === category) : products;

  return (
    <div className="flex flex-col gap-6">
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          <FilterChip active={category === null} onClick={() => setCategory(null)}>
            All
            <span className="ml-1.5 text-[8.5px] text-white/35">{products.length}</span>
          </FilterChip>
          {categories.map((entry) => (
            <FilterChip
              key={entry.name}
              active={category === entry.name}
              onClick={() => setCategory(entry.name)}
            >
              {entry.name}
              <span className="ml-1.5 text-[8.5px] text-white/35">{entry.count}</span>
            </FilterChip>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="rounded-xl border border-white/10 bg-ink-900/40 p-6 text-[12.5px] text-white/45">
          Nothing in this category yet. Call the shop on +91 99598 95500 and we will source it.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 4} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center rounded-full border px-3 py-1.5 font-display text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
        active
          ? "border-flame-500/45 bg-flame-500/15 text-flame-200"
          : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/75"
      }`}
    >
      {children}
    </button>
  );
}
