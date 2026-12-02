"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * One click adds the product; the label flips to "Added" long enough to be
 * noticed and then returns. The cart is the only state — nothing navigates,
 * so a shopper can keep browsing.
 */
export function AddToCartButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onClick = () => {
    add(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0] ?? null,
        price: product.price,
        fittingCharge: product.fittingCharge,
        maxQuantity: product.stock > 0 ? Math.min(product.stock, 10) : 10,
      },
      1,
    );

    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group/add relative inline-flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full px-3.5 py-2 font-display text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame-300",
        added
          ? "bg-emerald-400 text-ink-950"
          : "bg-flame-500 text-ink-950 hover:bg-flame-400",
        className,
      )}
    >
      {!added && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/add:translate-x-full"
        />
      )}
      <span className="relative">{added ? "Added" : "Add to cart"}</span>
      <span aria-hidden className="relative text-[10px] leading-none">
        {added ? "✓" : "+"}
      </span>
    </button>
  );
}
