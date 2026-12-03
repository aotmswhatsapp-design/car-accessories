import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import { formatPaise, formatStoreTime } from "@/lib/format";
import { getOrder } from "@/lib/storefront";
import type { OrderStatus } from "@/lib/types";

const WHATSAPP_NUMBER = "919959895500";

export const metadata: Metadata = {
  title: "Your Booking | Hunterz Car Accessories",
  description: "Your Hunterz Car Accessories booking reference and fitting details.",
  robots: { index: false, follow: false },
};

const STEPS: { key: OrderStatus; label: string; note: string }[] = [
  { key: "NEW", label: "Booked", note: "We have your request" },
  { key: "CONFIRMED", label: "Confirmed", note: "Slot and fitment checked" },
  { key: "READY", label: "Ready", note: "Parts in, ready to fit" },
  { key: "COMPLETED", label: "Fitted", note: "Job done at the workshop" },
];

export default function BookingPage({ params }: { params: Promise<{ code: string }> }) {
  return (
    <>
      <SiteNavbar currentPath="/booking" />

      <main className="flex-1 bg-ink-950 text-white">
        <div className="mx-auto w-full max-w-4xl px-6 pb-[clamp(3.5rem,8vw,6rem)] pt-[104px] lg:px-10">
          <Suspense fallback={<BookingSkeleton />}>
            <Booking params={params} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}

async function Booking({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const order = await getOrder(code);

  if (!order) {
    return (
      <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-8 text-center">
        <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
          Booking not found
        </p>
        <h1 className="font-display mt-4 text-[clamp(1.6rem,3vw,2.4rem)] font-medium uppercase leading-[0.95]">
          We can&apos;t find <span className="text-flame-500">that reference</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[12.5px] leading-relaxed text-white/45">
          Check the link, or call the shop on +91 99598 95500 with your name and we will find the
          booking. References look like <span className="text-white/70">HZ-7K3M9</span>.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/shop"
            className="rounded-full bg-flame-500 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-ink-950 transition-colors hover:bg-flame-400"
          >
            Back to the shop
          </Link>
          <a
            href="tel:+919959895500"
            className="rounded-full border border-white/12 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
          >
            Call the shop
          </a>
        </div>
      </div>
    );
  }

  const message = [
    `Hi Hunterz, this is about my online booking ${order.code}.`,
    "",
    `Name: ${order.name}`,
    order.vehicle ? `Vehicle: ${order.vehicle}` : null,
    `Items: ${order.items.map((item) => `${item.name} ×${item.quantity}`).join(", ")}`,
    `Total: ${formatPaise(order.total)}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const callHref = `tel:${order.phone.replace(/[^\d+]/g, "")}`;
  const currentIndex = STEPS.findIndex((step) => step.key === order.status);

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-400">
              Booking placed
            </span>
          </div>

          <h1 className="font-display mt-4 text-[clamp(2rem,4.4vw,3.2rem)] font-medium uppercase leading-[0.92]">
            Thanks, <span className="text-flame-500">{order.name.split(/\s+/)[0]}</span>
          </h1>

          <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-white/50">
            Your accessories are reserved. Keep this reference — the Hunterz team will call{" "}
            {order.phone} to confirm the fitting slot.
          </p>
        </div>

        <div className="rounded-xl border border-flame-500/35 bg-flame-500/[0.07] px-5 py-4 text-center">
          <p className="text-[8px] font-semibold uppercase tracking-[0.28em] text-white/40">
            Reference
          </p>
          <p className="font-display mt-1.5 text-[22px] tracking-[0.12em] text-flame-300">
            {order.code}
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-white/30">
            {formatStoreTime(order.createdAt)}
          </p>
        </div>
      </div>

      {order.status === "CANCELLED" ? (
        <p className="rounded-xl border border-red-400/25 bg-red-500/[0.08] px-4 py-3 text-[12px] text-red-200">
          This booking was cancelled. Call the shop on +91 99598 95500 if that was not what you
          expected.
        </p>
      ) : (
        <ol className="grid gap-2 sm:grid-cols-4">
          {STEPS.map((step, index) => {
            const done = index <= currentIndex;
            const current = index === currentIndex;

            return (
              <li
                key={step.key}
                className={`rounded-lg border px-3 py-3 ${
                  current
                    ? "border-flame-500/45 bg-flame-500/[0.08]"
                    : done
                      ? "border-emerald-400/25 bg-emerald-500/[0.06]"
                      : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <p
                  className={`font-display text-[9px] uppercase tracking-[0.18em] ${
                    current ? "text-flame-300" : done ? "text-emerald-300" : "text-white/35"
                  }`}
                >
                  {index + 1}. {step.label}
                </p>
                <p className="mt-1.5 text-[9.5px] leading-relaxed text-white/35">{step.note}</p>
              </li>
            );
          })}
        </ol>
      )}

      <div className="grid gap-4 lg:grid-cols-12">
        <section className="rounded-xl border border-border bg-ink-900/40 p-5 lg:col-span-7">
          <h2 className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/40">
            Your items
          </h2>

          <ul className="mt-4 divide-y divide-white/[0.07]">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-3">
                <span className="relative h-14 w-12 shrink-0 overflow-hidden border border-white/10 bg-ink-900">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center">
                      <Image
                        src="/hunterz-logo.png"
                        alt=""
                        width={882}
                        height={784}
                        className="h-6 w-auto opacity-25"
                      />
                    </span>
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12px] text-white/80">{item.name}</span>
                  <span className="mt-0.5 block text-[9.5px] uppercase tracking-[0.14em] text-white/30">
                    {formatPaise(item.price)} · qty {item.quantity}
                    {item.fittingCharge > 0 ? ` · +${formatPaise(item.fittingCharge)} fitting` : ""}
                  </span>
                </span>

                <span className="font-display text-[13px] text-flame-300">
                  {formatPaise((item.price + item.fittingCharge) * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-[11.5px]">
            <div className="flex justify-between text-white/45">
              <dt>Subtotal</dt>
              <dd className="text-white/70">{formatPaise(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-white/45">
              <dt>Fitting</dt>
              <dd className="text-white/70">
                {order.fitting > 0 ? formatPaise(order.fitting) : "Included"}
              </dd>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-300/85">
                <dt>Coupon {order.couponCode}</dt>
                <dd>− {formatPaise(order.discount)}</dd>
              </div>
            )}
            {order.taxRate > 0 && (
              <div className="flex justify-between text-white/45">
                <dt>GST {order.taxRate}%</dt>
                <dd className="text-white/70">{formatPaise(order.tax)}</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between border-t border-white/10 pt-2.5">
              <dt className="font-display text-[10px] uppercase tracking-[0.18em] text-white/45">
                Total payable at store
              </dt>
              <dd className="font-display text-[18px] text-flame-300">{formatPaise(order.total)}</dd>
            </div>
          </dl>
        </section>

        <section className="flex flex-col gap-3 lg:col-span-5">
          <div className="rounded-xl border border-border bg-ink-900/40 p-5">
            <h2 className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/40">
              Contact on this booking
            </h2>
            <p className="mt-3 text-[12.5px] text-white/75">{order.name}</p>
            <p className="mt-0.5 text-[11.5px] text-white/45">{order.phone}</p>
            {order.email && <p className="mt-0.5 text-[11.5px] text-white/45">{order.email}</p>}
            {order.vehicle && (
              <p className="mt-2 inline-flex rounded border border-white/10 px-2 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-white/40">
                {order.vehicle}
              </p>
            )}
            {order.notes && (
              <p className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[11.5px] leading-relaxed text-white/55">
                {order.notes}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between rounded-full bg-flame-500 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-ink-950 transition-colors hover:bg-flame-400"
            >
              Send the reference on WhatsApp
              <span aria-hidden>↗</span>
            </a>
            <a
              href={callHref}
              className="inline-flex items-center justify-between rounded-full border border-white/12 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
            >
              Call the shop
              <span aria-hidden>↗</span>
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center justify-between rounded-full border border-white/12 px-5 py-3 font-display text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-flame-500/45 hover:text-flame-200"
            >
              Keep shopping
              <span aria-hidden>→</span>
            </Link>
          </div>

          <p className="text-[9.5px] leading-relaxed text-white/25">
            Payment is collected at the store after fitment. Fitting address: Siddhartha Nagar,
            Vijayawada, Andhra Pradesh 520010.
          </p>
        </section>
      </div>
    </div>
  );
}

function BookingSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden>
      <div className="h-4 w-40 animate-pulse rounded-full bg-white/[0.05]" />
      <div className="h-14 w-72 animate-pulse rounded-lg bg-white/[0.05]" />
      <div className="h-24 w-full animate-pulse rounded-xl border border-white/10 bg-ink-900/40" />
      <div className="h-64 w-full animate-pulse rounded-xl border border-white/10 bg-ink-900/40" />
    </div>
  );
}
