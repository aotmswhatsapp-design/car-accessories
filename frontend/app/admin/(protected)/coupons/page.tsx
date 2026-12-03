import type { Metadata } from "next";
import { Suspense } from "react";
import { CouponManager } from "@/components/admin/coupon-manager";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminCoupons } from "@/lib/admin-api";

export const metadata: Metadata = {
  title: "Coupons | Hunterz Admin",
  robots: { index: false, follow: false },
};

export default function CouponsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Storefront"
        title="Coupons"
        description="Discount codes customers type in the cart. A code can be a percentage or a flat amount off, with a minimum order, a start and end date, and a cap on how many times it can be used — the booking re-checks all of it before it is placed."
      />

      <Suspense fallback={<CouponsSkeleton />}>
        <CouponList />
      </Suspense>
    </div>
  );
}

async function CouponList() {
  const coupons = await getAdminCoupons();

  if (!coupons) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  return <CouponManager coupons={coupons} />;
}

function CouponsSkeleton() {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]" aria-hidden>
      <div className="order-2 flex flex-col gap-2 xl:order-1">
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            className="h-[104px] animate-pulse rounded-xl border border-border bg-ink-900/40"
          />
        ))}
      </div>
      <div className="order-1 h-[480px] animate-pulse rounded-xl border border-border bg-ink-900/40 xl:order-2" />
    </div>
  );
}
