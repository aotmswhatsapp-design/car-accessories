import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ADMIN_LINK_DECOR, ADMIN_SKELETON } from "@/components/admin/admin-ui";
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
import { cn } from "@/lib/utils";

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
        description="Live product inventory from the database. Search, restock, publish in bulk, or feature accessories on the storefront landing strip."
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px] xl:items-start">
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
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  const filtered =
    Boolean(q) || Boolean(category) || Boolean(status) || stock !== "all" || sort !== "newest";
  const threshold = settings?.inventory.lowStockThreshold ?? 5;

  return (
    <div className="flex flex-col gap-4">
      <ProductFilters
        categories={categories ?? []}
        current={{ q, category, status, stock, sort }}
      />

      {result.total === 0 ? (
        filtered ? (
          <EmptyState title="No products match">
            Nothing in the catalogue fits those filters.{" "}
            <Link href="/admin/products" className={ADMIN_LINK_DECOR}>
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
    <div className="flex flex-col gap-3" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-20")} />
      {[0, 1, 2].map((row) => (
        <div key={row} className={cn(ADMIN_SKELETON, "h-[126px]")} />
      ))}
    </div>
  );
}

function FormSkeleton() {
  return <div aria-hidden className={cn(ADMIN_SKELETON, "h-[620px]")} />;
}
