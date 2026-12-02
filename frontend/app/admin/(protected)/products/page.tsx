import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader, EmptyState, Notice } from "@/components/admin/panel";
import { ProductForm } from "@/components/admin/product-form";
import { ProductsTable } from "@/components/admin/products-table";
import { getAdminCategories, getProducts } from "@/lib/admin-api";

export const metadata: Metadata = {
  title: "Products | Hunterz Admin",
  robots: { index: false, follow: false },
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Catalogue"
        title="Products"
        description="Add what the shop sells, with its price, fitting charge and photos. Tick a product for the landing strip to lead the home page with it, and use the row menu to fix a price, swap the cover photo or take something down."
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-start">
        <div className="order-2 xl:order-1">
          <Suspense fallback={<ProductsSkeleton />}>
            <ProductList />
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

async function ProductList() {
  const [products, categories] = await Promise.all([getProducts(), getAdminCategories()]);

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

  return <ProductsTable products={products} categories={categories ?? []} />;
}

async function ProductPanel() {
  const categories = await getAdminCategories();

  return <ProductForm categories={categories ?? []} />;
}

function ProductsSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      <div className="h-12 animate-pulse rounded-lg border border-white/10 bg-white/[0.02]" />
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
      className="h-[520px] animate-pulse rounded-xl border border-border bg-ink-900/40"
    />
  );
}
