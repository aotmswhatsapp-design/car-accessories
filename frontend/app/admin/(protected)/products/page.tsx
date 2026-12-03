import type { Metadata } from "next";
import { ProductManager } from "@/components/admin/product-manager";

export const metadata: Metadata = {
  title: "Products | Hunterz Admin",
  robots: { index: false, follow: false },
};

/**
 * The catalogue screen. Everything published here lands on the home page's
 * "More Than Accessories" wall, which reads the same public API the customer
 * sees — so there is no second list to keep in sync.
 */
export default function AdminProductsPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <span className="text-[9px] font-semibold uppercase tracking-[0.32em] text-flame-400">
          Catalogue
        </span>
        <h1 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-medium uppercase leading-none tracking-[0.01em]">
          Products
        </h1>
        <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
          Publish an accessory here and it appears on the storefront immediately — live products
          are the only ones the shop ever shows.
        </p>
      </header>

      <ProductManager />
    </div>
  );
}
