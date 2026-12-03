"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

/**
 * Navbar cart pill. Count comes from the shared cart store; on the server and
 * during hydration it reads 0, so the markup never mismatches.
 *
 * `active` is decided by the navbar, which is the component that owns the
 * pathname read — reading `usePathname` here as well would block prerendering.
 */
export function CartButton({ active = false }: { active?: boolean }) {
  const { count } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? `Cart, ${count} item${count === 1 ? "" : "s"}` : "Cart"}
      className={`relative inline-flex items-center gap-1.5 rounded-full border px-3 py-2 font-display text-[9.5px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
        active
          ? "border-flame-500/50 bg-flame-500/10 text-flame-200"
          : "border-white/12 text-white/55 hover:border-flame-500/45 hover:text-flame-200"
      }`}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 7.5h13l-1.2 11.2a1.6 1.6 0 0 1-1.6 1.4H8.3a1.6 1.6 0 0 1-1.6-1.4Z" />
        <path d="M9 7.5V6a3 3 0 0 1 6 0v1.5" />
      </svg>
      <span className="hidden sm:inline">Cart</span>
      {count > 0 && (
        <span className="grid h-4 min-w-4 place-items-center rounded-full bg-flame-500 px-1 text-[8.5px] font-semibold leading-none text-ink-950">
          {count}
        </span>
      )}
    </Link>
  );
}
