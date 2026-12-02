"use client";

import Link from "next/link";
import { ProductCard } from "@/components/shop/product-card";
import { useReveal } from "@/components/useReveal";
import type { Product } from "@/lib/types";

/**
 * Landing-page shop strip: the four featured products, then a route into the
 * full catalogue. Same photographic wall as the services grid, one step closer
 * to buying because every card can add to the cart in place.
 */
export function ShopShowcase({ products }: { products: Product[] }) {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="shop"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(110%_80%_at_50%_0%,black_0%,transparent_76%)]" />
        <div className="absolute left-1/2 top-[-16%] h-[380px] w-[560px] -translate-x-1/2 rounded-full bg-flame-600/10 blur-[140px] animate-glow" />
        <div className="absolute -right-20 bottom-[8%] h-[320px] w-[320px] rounded-full bg-flame-500/10 blur-[130px] animate-glow [animation-delay:3.2s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div {...reveal(0, "flex items-center gap-2.5")}>
              <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-400">
                The Hunterz Shop
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5vw,6.4vh),3.8rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(80, "block")}>
                <span className="text-shimmer">Upgrades Off</span>
              </span>
              <span {...reveal(150, "block")}>
                The <span className="text-flame-500">Shelf</span>
              </span>
            </h2>

            <p
              {...reveal(
                240,
                "mt-5 max-w-xl text-[13.5px] leading-relaxed text-white/55",
              )}
            >
              Seat covers, lighting, audio, cameras and wheels picked for Indian roads — add what
              you want to the cart and book the fitting slot in one go. Our team confirms the
              vehicle match before anything is opened.
            </p>
          </div>

          <div {...reveal(300, "flex flex-wrap items-center gap-3")}>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-flame-500 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-ink-950 transition-colors duration-300 hover:bg-flame-400"
            >
              Shop all products
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 hover:border-flame-500/45 hover:text-flame-200"
            >
              View cart
            </Link>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {products.map((product, index) => (
            <div key={product.id} {...reveal(120 + index * 70, "h-full")}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div
          {...reveal(
            520,
            "mt-9 flex flex-col items-center justify-center gap-3 border-t border-white/10 pt-7 sm:flex-row sm:gap-6",
          )}
        >
          <span className="text-[9px] uppercase tracking-[0.26em] text-white/30">
            GST added at checkout · fitting charged separately
          </span>
          <span aria-hidden className="hidden h-3 w-px bg-white/15 sm:block" />
          <Link
            href="/#enquiry"
            className="font-display text-[10px] font-medium uppercase tracking-[0.24em] text-white/55 transition-colors duration-300 hover:text-flame-300"
          >
            Not sure what fits? Ask us →
          </Link>
        </div>
      </div>
    </section>
  );
}
