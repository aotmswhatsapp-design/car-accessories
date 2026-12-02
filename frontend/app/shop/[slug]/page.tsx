import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/SiteNavbar";
import { AddToCartButton } from "@/components/shop/add-to-cart";
import { formatPaise } from "@/lib/format";
import { getProduct } from "@/lib/storefront";

const WHATSAPP_NUMBER = "919959895500";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) return { title: "Product | Hunterz Car Accessories" };

  return {
    title: `${product.name} | Hunterz Car Accessories`,
    description:
      product.summary ??
      `${product.name} at Hunterz Car Accessories, Vijayawada — add to cart and book the fitting slot.`,
  };
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <SiteNavbar currentPath="/shop" />

      <main className="flex-1 bg-ink-950 text-white">
        <div className="mx-auto w-full max-w-7xl px-6 pb-[clamp(3.5rem,8vw,6rem)] pt-[104px] lg:px-10">
          <Suspense fallback={<DetailSkeleton />}>
            <Detail params={params} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) notFound();

  const cover = product.images[0];
  const madeToOrder = product.stock === 0;

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Hunterz, I want to ask about ${product.name} (${formatPaise(product.price)}).`,
  )}`;

  return (
    <div className="flex flex-col gap-8">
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
          <li className="truncate text-white/55">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-ink-900/60">
            {cover ? (
              <Image
                src={cover}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            ) : (
              <span className="absolute inset-0 grid place-items-center">
                <Image
                  src="/hunterz-logo.png"
                  alt=""
                  width={882}
                  height={784}
                  className="h-16 w-auto opacity-25"
                />
              </span>
            )}
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
            {product.category && (
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/65 backdrop-blur-sm">
                {product.category}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {product.images.slice(1, 5).map((image) => (
                <div key={image} className="relative aspect-square overflow-hidden border border-white/10">
                  <Image src={image} alt={product.name} fill sizes="20vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
            {product.category ?? "Hunterz"}
          </p>

          <h1 className="font-display mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium uppercase leading-[0.95] tracking-[0.005em]">
            {product.name}
          </h1>

          {product.summary && (
            <p className="mt-4 text-[13px] leading-relaxed text-white/55">{product.summary}</p>
          )}

          <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2 border-y border-white/10 py-5">
            <p className="font-display text-[26px] leading-none text-flame-300">
              {formatPaise(product.price)}
            </p>
            <div className="text-[10px] uppercase tracking-[0.16em] text-white/35">
              <p>{product.fittingCharge > 0 ? `+ ${formatPaise(product.fittingCharge)} fitting` : "Fitting included"}</p>
              <p className="mt-1">{madeToOrder ? "Made to order" : `${product.stock} in stock`}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <AddToCartButton product={product} className="w-full justify-between px-5 py-3.5 text-[10.5px] sm:w-auto sm:flex-1" />
            <Link
              href="/cart"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 px-5 py-3.5 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/65 transition-colors duration-300 hover:border-flame-500/45 hover:text-flame-200"
            >
              Go to cart
            </Link>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/40 transition-colors duration-300 hover:text-flame-300"
          >
            Ask about this product on WhatsApp ↗
          </a>

          {product.description && (
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-ink-900/40 p-5">
              <h2 className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/40">
                The details
              </h2>
              <p className="mt-3 whitespace-pre-line text-[12.5px] leading-relaxed text-white/60">
                {product.description}
              </p>
            </div>
          )}

          <ul className="mt-6 space-y-2.5">
            {[
              "Fitted and tested in our Vijayawada workshop",
              "Genuine stock with a GST invoice",
              "Fitment confirmed for your car before fitting",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[11.5px] leading-relaxed text-white/45">
                <span aria-hidden className="mt-1 h-1 w-1 shrink-0 rotate-45 bg-flame-500/70" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
        <Link
          href="/shop"
          className="font-display text-[10px] font-medium uppercase tracking-[0.22em] text-white/50 transition-colors duration-300 hover:text-flame-300"
        >
          ← Back to the shop
        </Link>
        <Link
          href="/#enquiry"
          className="font-display text-[10px] font-medium uppercase tracking-[0.22em] text-white/50 transition-colors duration-300 hover:text-flame-300"
        >
          Ask for a custom fit →
        </Link>
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="flex flex-col gap-8" aria-hidden>
      <div className="h-3 w-64 animate-pulse rounded-full bg-white/[0.05]" />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="h-[380px] animate-pulse border border-white/10 bg-ink-900/40 lg:col-span-7" />
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="h-3 w-24 animate-pulse rounded-full bg-white/[0.05]" />
          <div className="h-10 w-full animate-pulse rounded-lg bg-white/[0.05]" />
          <div className="h-6 w-40 animate-pulse rounded bg-white/[0.05]" />
          <div className="h-12 w-full animate-pulse rounded-full bg-white/[0.05]" />
        </div>
      </div>
    </div>
  );
}
