import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import { MyOrders, OrdersSkeleton, SignedOutPanel } from "@/components/account/my-orders";
import { getMyOrders } from "@/lib/account-api";
import { getCurrentUser } from "@/lib/auth-server";

export const metadata: Metadata = {
  title: "My orders | Hunterz Car Accessories",
  description: "Your Hunterz account: every accessory booked, its fitting charges and its status.",
  robots: { index: false, follow: true },
};

export default function AccountPage() {
  return (
    <>
      <SiteNavbar currentPath="/account" />

      <main className="flex-1 bg-ink-950 text-white">
        <section className="relative isolate overflow-hidden pt-[68px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(110%_85%_at_30%_0%,black_0%,transparent_76%)]" />
            <div className="absolute -left-24 top-[-16%] h-[420px] w-[420px] rounded-full bg-flame-600/12 blur-[150px] animate-glow" />
          </div>

          <div className="mx-auto w-full max-w-5xl px-6 pb-8 pt-8 lg:px-10 lg:pb-10 lg:pt-10">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2.5 text-[8.5px] font-semibold uppercase tracking-[0.28em] text-white/30">
                <li>
                  <Link href="/" className="transition-colors duration-300 hover:text-white/70">
                    Home
                  </Link>
                </li>
                <li aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/60" />
                <li className="text-white/55">Account</li>
              </ol>
            </nav>

            <div className="mt-7 flex items-center gap-2.5">
              <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-400">
                Your account
              </span>
            </div>

            <h1 className="font-display mt-5 max-w-2xl text-[clamp(2.1rem,min(5.2vw,7vh),3.8rem)] font-medium uppercase leading-[0.92]">
              <span className="block">
                My <span className="text-flame-500">Orders</span>
              </span>
              <span className="block text-white/85">&amp; Fitting History</span>
            </h1>

            <p className="mt-4 max-w-xl text-[12.5px] leading-relaxed text-white/45">
              Everything you booked through the shop, newest first — the products, what each fitting
              cost, and where the job stands. Open a booking for the line-by-line breakdown.
            </p>
          </div>
        </section>

        <section className="border-t border-white/[0.07] pb-[clamp(3.5rem,8vw,6rem)]">
          <div className="mx-auto w-full max-w-5xl px-6 pt-8 lg:px-10 lg:pt-10">
            <Suspense fallback={<OrdersSkeleton />}>
              <AccountBody />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

/**
 * The session decides what this screen is: an order list for a signed-in
 * shopper, a sign-in invitation for everyone else. Both are resolved on the
 * server inside the Suspense boundary above, so the prerendered shell never
 * pretends the visitor is signed out while the cookie is still being read.
 */
async function AccountBody() {
  const user = await getCurrentUser();

  if (!user) return <SignedOutPanel />;

  const orders = await getMyOrders();

  return <MyOrders user={user} orders={orders} />;
}
