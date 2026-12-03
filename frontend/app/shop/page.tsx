import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import { ShopGrid } from "@/components/shop/shop-grid";
import { getCatalogue, getCategories } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "Shop Car Accessories & Upgrades | Hunterz Car Accessories",
  description:
    "Buy car accessories online from Hunterz Car Accessories, Vijayawada — seat covers, ambient lighting, Android stereos, dash cameras, alloy wheels and custom floor mats. Add to cart and book the fitting slot.",
  keywords: [
    "car accessories online Vijayawada",
    "buy car seat covers",
    "car ambient light kit",
    "android stereo CarPlay Vijayawada",
    "dash camera installation",
    "alloy wheels Vijayawada",
  ],
  openGraph: {
    title: "The Hunterz Shop — Car Accessories & Upgrades",
    description:
      "Accessories picked for Indian roads, fitted in-house. Add to cart and book your fitting slot.",
    type: "website",
  },
};

export default function ShopPage() {
  return (
    <>
      <SiteNavbar currentPath="/shop" />

      <main className="flex-1 bg-ink-950 text-white">
        <section className="relative isolate overflow-hidden pt-[68px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(115%_85%_at_58%_26%,black_8%,transparent_76%)]" />
            <div className="absolute right-[-12%] top-[-22%] h-[480px] w-[480px] rounded-full bg-flame-600/16 blur-[150px] animate-glow" />
            <div className="absolute -left-24 bottom-[-18%] h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.8s]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent" />
          </div>

          <div className="mx-auto w-full max-w-7xl px-6 pb-10 pt-8 lg:px-10 lg:pb-14 lg:pt-10">
            <nav aria-label="Breadcrumb" className="animate-rise" style={{ animationDelay: "60ms" }}>
              <ol className="flex flex-wrap items-center gap-2.5 text-[8.5px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <li>
                  <Link href="/" className="transition-colors duration-300 hover:text-white/70">
                    Home
                  </Link>
                </li>
                <li aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/60" />
                <li className="text-white/55">Shop</li>
              </ol>
            </nav>

            <div className="mt-7 flex items-center gap-2.5 animate-rise" style={{ animationDelay: "120ms" }}>
              <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-400">
                Shop the catalogue
              </span>
            </div>

            <h1
              className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,min(5.6vw,7.4vh),4.2rem)] font-medium uppercase leading-[0.9] tracking-[0.005em] animate-rise"
              style={{ animationDelay: "180ms" }}
            >
              <span className="block">
                <span className="text-shimmer">Parts, Gear</span>
              </span>
              <span className="block">
                &amp; <span className="text-flame-500">Upgrades</span>
              </span>
            </h1>

            <p
              className="mt-5 max-w-xl text-[13.5px] leading-relaxed text-white/55 animate-rise"
              style={{ animationDelay: "260ms" }}
            >
              Add what you need to the cart, tell us your car, and we confirm the fitment slot
              before anything is opened. Fitting is shown on every product and GST is added at
              checkout.
            </p>
          </div>
        </section>

        <section className="border-t border-white/[0.07] pb-[clamp(3.5rem,8vw,6rem)]">
          <div className="mx-auto w-full max-w-7xl px-6 pt-9 lg:px-10 lg:pt-12">
            <Suspense fallback={<GridSkeleton />}>
              <Catalogue />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

async function Catalogue() {
  const [products, categories] = await Promise.all([getCatalogue(), getCategories()]);

  if (!products) {
    return (
      <p className="rounded-xl border border-white/10 bg-ink-900/40 p-6 text-[12.5px] leading-relaxed text-white/45">
        The catalogue could not load. Check that the API is running, then reload this page — or
        call the shop on{" "}
        <a href="tel:+919959895500" className="text-flame-300 hover:text-flame-200">
          +91 99598 95500
        </a>
        .
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="rounded-xl border border-white/10 bg-ink-900/40 p-6 text-[12.5px] leading-relaxed text-white/45">
        The shop is being stocked right now. Call us on{" "}
        <a href="tel:+919959895500" className="text-flame-300 hover:text-flame-200">
          +91 99598 95500
        </a>{" "}
        and we will get what you need.
      </p>
    );
  }

  return <ShopGrid products={products} categories={categories ?? []} />;
}

function GridSkeleton() {
  return (
    <div aria-hidden className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-1.5">
        {[0, 1, 2, 3].map((chip) => (
          <div key={chip} className="h-8 w-24 animate-pulse rounded-full bg-white/[0.04]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((card) => (
          <div key={card} className="h-[420px] animate-pulse border border-white/10 bg-ink-900/40" />
        ))}
      </div>
    </div>
  );
}
