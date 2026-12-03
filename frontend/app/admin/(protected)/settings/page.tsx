import type { Metadata } from "next";
import { Suspense } from "react";
import { Notice, PageHeader } from "@/components/admin/panel";
import { SettingsForm } from "@/components/admin/settings-form";
import { getAdminSettings } from "@/lib/admin-api";

export const metadata: Metadata = {
  title: "Settings | Hunterz Admin",
  robots: { index: false, follow: false },
};

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Store"
        title="Settings"
        description="The GST rate the shop adds at checkout, store details printed on bookings, and the stock level that triggers low-stock alerts. Changing the GST rate only affects bookings placed after you save."
      />

      <div className="max-w-3xl">
        <Suspense fallback={<SettingsSkeleton />}>
          <SettingsPanel />
        </Suspense>
      </div>
    </div>
  );
}

async function SettingsPanel() {
  const settings = await getAdminSettings();

  if (!settings) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  return <SettingsForm settings={settings} />;
}

function SettingsSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden>
      <div className="h-[236px] animate-pulse rounded-xl border border-border bg-ink-900/40" />
      <div className="h-[188px] animate-pulse rounded-xl border border-border bg-ink-900/40" />
      <div className="h-[268px] animate-pulse rounded-xl border border-border bg-ink-900/40" />
    </div>
  );
}
