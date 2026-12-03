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
  /** Counted products at zero cannot be booked; made-to-order ones never run out. */
  const soldOut = product.trackStock && product.stock === 0;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onClick = () => {
    if (soldOut) return;

    add(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0] ?? null,
        price: product.price,
        fittingCharge: product.fittingCharge,
        maxQuantity: product.trackStock ? Math.min(product.stock, 10) : 10,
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
      disabled={soldOut}
      aria-disabled={soldOut}
      className={cn(
        "group/add relative inline-flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full px-3.5 py-2 font-display text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame-300",
        soldOut
          ? "cursor-not-allowed border border-white/10 bg-white/[0.06] text-white/40"
          : added
            ? "bg-emerald-400 text-ink-950"
            : "bg-flame-500 text-ink-950 hover:bg-flame-400",
        className,
      )}
    >
      {!added && !soldOut && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/add:translate-x-full"
        />
      )}
      <span className="relative">{soldOut ? "Out of stock" : added ? "Added" : "Add to cart"}</span>
      <span aria-hidden className="relative text-[10px] leading-none">
        {soldOut ? "×" : added ? "✓" : "+"}
      </span>
    </button>
  );
}
