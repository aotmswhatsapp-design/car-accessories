import { ShopShowcase } from "@/components/shop/shop-showcase";
import { getCatalogue, getFeaturedProducts } from "@/lib/storefront";

/**
 * Server half of the landing shop strip. It streams inside Suspense so the rest
 * of the home page stays prerendered.
 *
 * The strip is whatever the shop ticked as "landing strip" in the dashboard.
 * Until something is ticked it falls back to the newest published products, so
 * the home page never shows an empty shelf.
 */
export async function ShopSection() {
  const featured = (await getFeaturedProducts(4)) ?? [];
  const products = featured.length > 0 ? featured : ((await getCatalogue(4)) ?? []);

  if (products.length === 0) return null;

  return <ShopShowcase products={products} />;
}

export function ShopSectionSkeleton() {
  return (
    <section className="border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)]">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10" aria-hidden>
        <div className="h-3 w-40 animate-pulse rounded-full bg-white/[0.05]" />
        <div className="mt-6 h-12 w-80 max-w-full animate-pulse rounded-lg bg-white/[0.05]" />
        <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((card) => (
            <div key={card} className="h-80 animate-pulse border border-white/10 bg-ink-900/40" />
          ))}
        </div>
      </div>
    </section>
  );
}
