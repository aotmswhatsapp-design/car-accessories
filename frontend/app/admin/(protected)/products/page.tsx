import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EmptyState, Notice, PageHeader } from "@/components/admin/panel";
import { Pager } from "@/components/admin/pager";
import { ProductFilters } from "@/components/admin/product-filters";
import { ProductForm } from "@/components/admin/product-form";
import { ProductsTable } from "@/components/admin/products-table";
import { getAdminCategories, getAdminSettings, getProducts } from "@/lib/admin-api";
import {
  PRODUCT_SORTS,
  PRODUCT_STATUSES,
  PRODUCT_STOCK_FILTERS,
  type ProductSort,
  type ProductStatus,
  type ProductStockFilter,
} from "@/lib/types";

export const metadata: Metadata = {
  title: "Products | Hunterz Admin",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

function oneOf<T extends string>(options: readonly T[], value: string | undefined): T | undefined {
  return options.find((option) => option === value);
}

export default function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Catalogue"
        title="Products"
        description="Search the catalogue, restock counted items and publish in bulk. Tick a product for the landing strip to lead the home page with it; untick stock tracking for made-to-order services that never run out."
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-start">
        <div className="order-2 xl:order-1">
          <Suspense fallback={<ProductsSkeleton />}>
            <ProductList searchParams={searchParams} />
          </Suspense>
        </div>

        <div className="order-1 xl:order-2 xl:sticky xl:top-6">
          <Suspense fallback={<FormSkeleton />}>
            <ProductPanel />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function ProductList({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 80);
  const category = first(params.category)?.slice(0, 60);
  const status = oneOf<ProductStatus>(PRODUCT_STATUSES, first(params.status));
  const stock = oneOf<ProductStockFilter>(PRODUCT_STOCK_FILTERS, first(params.stock)) ?? "all";
  const sort = oneOf<ProductSort>(PRODUCT_SORTS, first(params.sort)) ?? "newest";
  const page = Math.max(1, Number.parseInt(first(params.page) ?? "1", 10) || 1);

  const [result, categories, settings] = await Promise.all([
    getProducts({ q, category, status, stock, sort, page }),
    getAdminCategories(),
    getAdminSettings(),
  ]);

  if (!result) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  const filtered =
    Boolean(q) || Boolean(category) || Boolean(status) || stock !== "all" || sort !== "newest";
  const threshold = settings?.inventory.lowStockThreshold ?? 5;

  return (
    <div className="flex flex-col gap-3">
      <ProductFilters
        categories={categories ?? []}
        current={{ q, category, status, stock, sort }}
      />

      {result.total === 0 ? (
        filtered ? (
          <EmptyState title="No products match">
            Nothing in the catalogue fits those filters.{" "}
            <Link href="/admin/products" className="text-flame-300 hover:text-flame-200">
              Clear the filters
            </Link>{" "}
            to see everything again.
          </EmptyState>
        ) : (
          <EmptyState title="No products yet">
            Add your first product with the form. Keep it as a draft until the photos are ready,
            then publish it — nothing appears on the storefront before that.
          </EmptyState>
        )
      ) : (
        <>
          <ProductsTable
            products={result.products}
            categories={categories ?? []}
            lowStockThreshold={threshold}
          />

          <Pager
            basePath="/admin/products"
            params={{
              q,
              category,
              status,
              stock: stock === "all" ? undefined : stock,
              sort: sort === "newest" ? undefined : sort,
            }}
            page={result.page}
            pages={result.pages}
            total={result.total}
            noun="products"
          />
        </>
      )}
    </div>
  );
}

async function ProductPanel() {
  const categories = await getAdminCategories();

  return <ProductForm categories={categories ?? []} />;
}

function ProductsSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      <div className="h-16 animate-pulse rounded-lg border border-white/10 bg-white/[0.02]" />
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          className="h-[104px] animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}

function FormSkeleton() {
  return (
    <div
      aria-hidden
      className="h-[560px] animate-pulse rounded-xl border border-border bg-ink-900/40"
    />
  );
}
