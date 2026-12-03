import type { Metadata } from "next";
import { Suspense } from "react";
import { ADMIN_SKELETON } from "@/components/admin/admin-ui";
import { CategoryManager } from "@/components/admin/category-manager";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminCategories, getProducts } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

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
        description="Live category shelves from the database. Open any category to inspect products filed under it, add new items directly, or reorder shop filter chips."
      />

      <Suspense fallback={<CategoriesSkeleton />}>
        <CategoryList />
      </Suspense>
    </div>
  );
}

async function CategoryList() {
  const [categories, products] = await Promise.all([
    getAdminCategories(),
    getProducts({ perPage: 200, sort: "name" }),
  ]);

  if (!categories) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  return <CategoryManager categories={categories} products={products?.products ?? []} />;
}

function CategoriesSkeleton() {
  return (
    <div className="flex flex-col gap-3.5" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-44")} />
      {[0, 1, 2, 3, 4].map((row) => (
        <div key={row} className={cn(ADMIN_SKELETON, "h-[82px]")} />
      ))}
    </div>
  );
}
