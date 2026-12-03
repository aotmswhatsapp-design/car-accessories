import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryManager } from "@/components/admin/category-manager";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminCategories, getProducts } from "@/lib/admin-api";

export const metadata: Metadata = {
  title: "Categories | Hunterz Admin",
  robots: { index: false, follow: false },
};

export default function CategoriesPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Catalogue"
        title="Categories"
        description="Open a category to see the products filed under it, add a product straight into it, or start a new one. Renaming re-files every product using the old name; the order field decides the chip order on the shop."
      />

      <Suspense fallback={<CategoriesSkeleton />}>
        <CategoryList />
      </Suspense>
    </div>
  );
}

async function CategoryList() {
  // Every product, so a category card can list what is filed under it.
  const [categories, products] = await Promise.all([
    getAdminCategories(),
    getProducts({ perPage: 200, sort: "name" }),
  ]);

  if (!categories) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  // An empty list still renders the screen, so the "new category" form stays
  // on the page — that is exactly when it is needed most.
  return <CategoryManager categories={categories} products={products?.products ?? []} />;
}

function CategoriesSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      <div className="h-40 animate-pulse rounded-xl border border-border bg-ink-900/40" />
      {[0, 1, 2, 3, 4].map((row) => (
        <div
          key={row}
          className="h-[62px] animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}
