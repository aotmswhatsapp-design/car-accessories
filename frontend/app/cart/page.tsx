import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import { CartView } from "@/components/shop/cart-view";
import { getCurrentUser } from "@/lib/auth-server";

export const metadata: Metadata = {
  title: "Cart & Fitting Slot | Hunterz Car Accessories",
  description:
    "Review your accessories, add your car details and book the fitting slot at Hunterz Car Accessories, Vijayawada.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <SiteNavbar currentPath="/cart" />

      <main className="flex-1 bg-ink-950 text-white">
        <section className="relative isolate overflow-hidden pt-[68px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(110%_85%_at_30%_0%,black_0%,transparent_76%)]" />
            <div className="absolute -left-24 top-[-16%] h-[420px] w-[420px] rounded-full bg-flame-600/12 blur-[150px] animate-glow" />
          </div>

          <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-8 lg:px-10 lg:pb-10 lg:pt-10">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2.5 text-[8.5px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <li>
                  <Link href="/" className="transition-colors duration-300 hover:text-white/70">
                    Home
                  </Link>
                </li>
                <li aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/60" />
                <li>
                  <Link href="/shop" className="transition-colors duration-300 hover:text-white/70">
                    Shop
                  </Link>
                </li>
                <li aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/60" />
                <li className="text-white/55">Cart</li>
              </ol>
            </nav>

            <div className="mt-7 flex items-center gap-2.5">
              <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-400">
                Booking
              </span>
            </div>

            <h1 className="font-display mt-5 max-w-2xl text-[clamp(2.1rem,min(5.2vw,7vh),3.8rem)] font-medium uppercase leading-[0.92]">
              <span className="block">
                Your <span className="text-flame-500">Cart</span>
              </span>
              <span className="block text-white/85">&amp; Fitting Slot</span>
            </h1>
          </div>
        </section>

        <section className="border-t border-white/[0.07] pb-[clamp(3.5rem,8vw,6rem)]">
          <div className="mx-auto w-full max-w-7xl px-6 pt-8 lg:px-10 lg:pt-10">
            <Suspense fallback={<CartSkeleton />}>
              <CartSlot />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

/**
 * Booking needs an account, so the cart is told who is signed in before it
 * renders: the form is shown to a customer and a sign-in invitation to a
 * visitor, with no signed-out flash while the cookie is being read.
 */
async function CartSlot() {
  const viewer = await getCurrentUser();

  return <CartView viewer={viewer} />;
}

/** Shapes of the two real panels, so the swap is not a layout jump. */
function CartSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10" aria-hidden>
      <div className="lg:col-span-7">
        <div className="h-64 animate-pulse rounded-xl border border-border bg-ink-900/40" />
      </div>
      <div className="lg:col-span-5">
        <div className="h-80 animate-pulse rounded-2xl border border-border bg-ink-900/40" />
      </div>
    </div>
  );
}
