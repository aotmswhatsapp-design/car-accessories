import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/shop/add-to-cart";
import { formatPaise } from "@/lib/format";
import type { Product } from "@/lib/types";

/**
 * Shop card. The photo links to the product page; the Add button is a sibling,
 * never nested inside the link, so one click cannot do both.
 */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const cover = product.images[0];

  return (
    <article className="group relative flex flex-col overflow-hidden border border-white/10 bg-ink-900/40 transition-colors duration-500 hover:border-flame-500/40">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
      />

      <Link
        href={`/shop/${product.slug}`}
        aria-label={`${product.name} — view details`}
        className="relative block aspect-[4/5] overflow-hidden"
      >
        {cover ? (
          <Image
            src={cover}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover opacity-90 transition-[scale,opacity] duration-[1200ms] ease-out group-hover:scale-[1.05] group-hover:opacity-100"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center bg-gradient-to-br from-ink-800 to-ink-950">
            <Image
              src="/hunterz-logo.png"
              alt=""
              width={882}
              height={784}
              className="h-14 w-auto opacity-25"
            />
          </span>
        )}

        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-ink-950/5" />

        {product.category && (
          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-ink-950/55 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/60 backdrop-blur-sm transition-colors duration-500 group-hover:border-flame-500/50 group-hover:text-flame-300">
            {product.category}
          </span>
        )}

        {product.trackStock === false ? (
          <span className="absolute right-3 top-3 rounded-full border border-flame-500/35 bg-ink-950/70 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-flame-300/90 backdrop-blur-sm">
            Made to order
          </span>
        ) : product.stock === 0 ? (
          <span className="absolute right-3 top-3 rounded-full border border-red-400/35 bg-ink-950/70 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-red-200/90 backdrop-blur-sm">
            Out of stock
          </span>
        ) : (
          product.stock <= 5 && (
            <span className="absolute right-3 top-3 rounded-full border border-amber-400/35 bg-ink-950/70 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-amber-200/90 backdrop-blur-sm">
              Only {product.stock} left
            </span>
          )
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 border-t border-white/10 p-4">
        <div className="min-w-0">
          <h3 className="font-display text-[13px] font-medium uppercase leading-snug tracking-[0.05em] text-white/85 transition-colors duration-300 group-hover:text-white">
            <Link href={`/shop/${product.slug}`}>{product.name}</Link>
          </h3>
          {product.summary && (
            <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-white/40">
              {product.summary}
            </p>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/[0.07] pt-3">
          <div className="min-w-0">
            <p className="font-display text-[16px] leading-none text-flame-300">
              {formatPaise(product.price)}
            </p>
            <p className="mt-1.5 text-[8.5px] uppercase tracking-[0.16em] text-white/30">
              {product.fittingCharge > 0
                ? `+ ${formatPaise(product.fittingCharge)} fitting`
                : "Fitting included"}
              <span className="text-white/20"> · GST extra</span>
            </p>
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
