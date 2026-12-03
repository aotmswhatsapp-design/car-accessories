import type { Metadata } from "next";
import { Suspense } from "react";
import { ManualOrderForm } from "@/components/admin/manual-order-form";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminSettings, getProducts } from "@/lib/admin-api";

export const metadata: Metadata = {
  title: "New booking | Hunterz Admin",
  robots: { index: false, follow: false },
};

export default function NewBookingPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Bookings"
        title="New booking"
        description="Take a booking at the counter. Pick the products and quantities; the API prices parts, fitting and GST from the catalogue and the store settings, exactly like a storefront checkout. Creating it as confirmed also reserves counted stock."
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
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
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
        <div
          key={panel}
          className="h-40 animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}
