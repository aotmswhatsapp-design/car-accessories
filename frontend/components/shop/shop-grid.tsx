"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/shop/product-card";
import type { Product } from "@/lib/types";

/**
 * Filterable catalogue. Categories come from the products themselves, so a new
 * category typed into the admin form appears here without a deploy.
 */
export function ShopGrid({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const seen = new Set<string>();

    for (const product of products) {
      if (product.category) seen.add(product.category);
    }

    return [...seen].sort((a, b) => a.localeCompare(b));
  }, [products]);

  const visible = category ? products.filter((product) => product.category === category) : products;

  return (
    <div className="flex flex-col gap-6">
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          <FilterChip active={category === null} onClick={() => setCategory(null)}>
            All
            <span className="ml-1.5 text-[8.5px] text-white/35">{products.length}</span>
          </FilterChip>
          {categories.map((value) => {
            const count = products.filter((product) => product.category === value).length;

            return (
              <FilterChip key={value} active={category === value} onClick={() => setCategory(value)}>
                {value}
                <span className="ml-1.5 text-[8.5px] text-white/35">{count}</span>
              </FilterChip>
            );
          })}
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
