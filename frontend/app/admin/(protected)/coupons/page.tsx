import type { Metadata } from "next";
import { Suspense } from "react";
import { ADMIN_SKELETON } from "@/components/admin/admin-ui";
import { CouponManager } from "@/components/admin/coupon-manager";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getAdminCoupons } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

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
        description="Live discount codes managed in the database. Configure percentage or flat ₹ offers, minimum order values, validity dates, and redemption limits."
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
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  return <CouponManager coupons={coupons} />;
}

function CouponsSkeleton() {
  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]" aria-hidden>
      <div className="order-2 flex flex-col gap-3 xl:order-1">
        {[0, 1, 2].map((row) => (
          <div key={row} className={cn(ADMIN_SKELETON, "h-[126px]")} />
        ))}
      </div>
      <div className={cn(ADMIN_SKELETON, "order-1 h-[540px] xl:order-2")} />
    </div>
  );
}
