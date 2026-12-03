import type { Metadata } from "next";
import { Suspense } from "react";
import { ADMIN_SKELETON } from "@/components/admin/admin-ui";
import { Notice, PageHeader } from "@/components/admin/panel";
import { SettingsForm } from "@/components/admin/settings-form";
import { getAdminSettings } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Settings | Hunterz Admin",
  robots: { index: false, follow: false },
};

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Store Configuration"
        title="Settings"
        description="Live store settings from the database — configure GST checkout rate, low-stock alert threshold, and official store invoice details."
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
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  return <SettingsForm settings={settings} />;
}

function SettingsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-[250px]")} />
      <div className={cn(ADMIN_SKELETON, "h-[210px]")} />
      <div className={cn(ADMIN_SKELETON, "h-[290px]")} />
    </div>
  );
}
