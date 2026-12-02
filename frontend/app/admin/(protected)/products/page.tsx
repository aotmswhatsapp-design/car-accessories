import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { PageHeader, EmptyState, Notice } from "@/components/admin/panel";
import { ProductActions } from "@/components/admin/product-actions";
import { ProductForm } from "@/components/admin/product-form";
import { getProducts } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import type { Product, ProductStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Products | Hunterz Admin",
  robots: { index: false, follow: false },
};

const STATUS_TONE: Record<ProductStatus, string> = {
  PUBLISHED: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  DRAFT: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  ARCHIVED: "border-white/15 bg-white/[0.04] text-white/40",
};

/** Uploads store a display WebP and a derived `-thumb.webp` next to it. */
function thumbOf(url: string): string {
  return url.endsWith(".webp") ? url.replace(/\.webp$/, "-thumb.webp") : url;
}

export default function ProductsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Catalogue"
        title="Products"
        description="Add what the shop sells, with its price, fitting charge and photos. Published products are what the storefront will show; drafts stay private until the photos are ready."
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-start">
        <div className="order-2 xl:order-1">
          <Suspense fallback={<ProductsSkeleton />}>
            <ProductList />
          </Suspense>
        </div>

        <div className="order-1 xl:order-2 xl:sticky xl:top-6">
          <ProductForm />
        </div>
      </div>
    </div>
  );
}

async function ProductList() {
  const products = await getProducts();

  if (!products) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState title="No products yet">
        Add your first product with the form. Keep it as a draft until the photos are ready, then
        publish it — nothing appears on the storefront before that.
      </EmptyState>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

function ProductCard({ product }: { product: Product }) {
  const cover = product.images[0];

  return (
    <article className="flex gap-4 rounded-xl border border-border bg-ink-900/50 p-3.5 transition-colors duration-200 hover:border-flame-500/20 sm:p-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
        {cover ? (
          <Image
            src={thumbOf(cover)}
            alt=""
            fill
            sizes="64px"
            className="object-cover"
          />
        ) : (
          <span aria-hidden className="grid h-full place-items-center text-[16px] text-white/15">
            ▢
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-[13.5px] font-medium text-white/90">{product.name}</h3>
          <span
            className={`rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] ${STATUS_TONE[product.status]}`}
          >
            {product.status}
          </span>
          {product.category && (
            <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-white/40">
              {product.category}
            </span>
          )}
        </div>

        {product.summary && (
          <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-white/40">
            {product.summary}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-white/45">
          <span className="font-medium text-white/85">{formatPaise(product.price)}</span>
          {product.fittingCharge > 0 && <span>+ {formatPaise(product.fittingCharge)} fitting</span>}
          <span>
            {product.stock} in stock
          </span>
          <span className="truncate text-white/25">/{product.slug}</span>
        </div>

        <p className="mt-1 text-[10px] text-white/25">
          Added {formatStoreTime(product.createdAt)}
          {product.createdBy ? ` by ${product.createdBy}` : ""}
        </p>
      </div>

      <ProductActions id={product.id} name={product.name} status={product.status} />
    </article>
  );
}

function ProductsSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          className="h-[104px] animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}
