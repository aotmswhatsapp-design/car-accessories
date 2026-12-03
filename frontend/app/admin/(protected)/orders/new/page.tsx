import type { Metadata } from "next";
import { Suspense } from "react";
import { ADMIN_SKELETON } from "@/components/admin/admin-ui";
import { ManualOrderForm } from "@/components/admin/manual-order-form";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminSettings, getProducts } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "New Booking | Hunterz Admin",
  robots: { index: false, follow: false },
};

export default function NewBookingPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Orders"
        title="New Booking"
        description="Take a counter booking directly into the live database. Parts, fitting charges, and GST are calculated server-side from the catalogue and settings."
      />

      <Suspense fallback={<FormSkeleton />}>
        <Panel />
      </Suspense>
    </div>
  );
}

async function Panel() {
  const [products, settings] = await Promise.all([
    getProducts({ perPage: 200, sort: "name" }),
    getAdminSettings(),
  ]);

  if (!products) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  if (products.products.length === 0) {
    return (
      <Notice>
        There are no products in the catalogue yet. Add one under Products before taking a booking.
      </Notice>
    );
  }

  const taxRate = settings?.tax.enabled ? settings.tax.ratePercent : 0;

  return <ManualOrderForm products={products.products} taxRate={taxRate} />;
}

function FormSkeleton() {
  return (
    <div className="flex max-w-3xl flex-col gap-4" aria-hidden>
      {[0, 1, 2, 3].map((panel) => (
        <div key={panel} className={cn(ADMIN_SKELETON, "h-44")} />
      ))}
    </div>
  );
}
