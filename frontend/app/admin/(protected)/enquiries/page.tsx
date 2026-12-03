import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ADMIN_BADGE,
  ADMIN_BTN_GLASS,
  ADMIN_GLASS_CARD_HOVER,
  ADMIN_GLASS_INSET,
  ADMIN_LINK_DECOR,
  ADMIN_PILL_ACTIVE,
  ADMIN_PILL_IDLE,
  ADMIN_SKELETON,
} from "@/components/admin/admin-ui";
import { EnquiryStatusSelect } from "@/components/admin/enquiry-status-select";
import { EmptyState, Notice, PageHeader } from "@/components/admin/panel";
import { getAdminSummary, getEnquiries } from "@/lib/admin-api";
import { formatStoreTime } from "@/lib/format";
import { ENQUIRY_STATUSES, type Enquiry, type EnquiryStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Enquiries | Hunterz Admin",
  robots: { index: false, follow: false },
};

const STATUS_TONE: Record<EnquiryStatus, string> = {
  NEW: "border-flame-400/55 bg-flame-500/20 text-flame-200",
  CONTACTED: "border-sky-400/45 bg-sky-400/15 text-sky-100",
  QUOTED: "border-amber-400/45 bg-amber-400/15 text-amber-100",
  WON: "border-emerald-400/45 bg-emerald-400/15 text-emerald-100",
  LOST: "border-white/20 bg-white/[0.08] text-white/60",
};

function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
}

function isStatus(value: unknown): value is EnquiryStatus {
  return typeof value === "string" && (ENQUIRY_STATUSES as readonly string[]).includes(value);
}

export default function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Leads"
        title="Enquiries"
        description="Real-time leads from the website enquiry form. Call or message via WhatsApp straight from each card, then update the stage in the database."
      />

      <Suspense fallback={<InboxSkeleton />}>
        <Inbox searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Inbox({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.status) ? params.status[0] : params.status;
  const status = isStatus(raw) ? raw : undefined;

  const [summary, enquiries] = await Promise.all([getAdminSummary(), getEnquiries(status)]);

  if (!enquiries) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  const tabs = [
    { key: undefined as EnquiryStatus | undefined, label: "All", count: summary?.enquiries.total },
    ...ENQUIRY_STATUSES.map((value) => ({
      key: value as EnquiryStatus | undefined,
      label: value,
      count: summary?.enquiries.byStatus[value],
    })),
  ];

  return (
    <div className="flex flex-col gap-5">
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = tab.key === status;
          const href = tab.key ? `/admin/enquiries?status=${tab.key}` : "/admin/enquiries";

          return (
            <Link
              key={tab.label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={active ? ADMIN_PILL_ACTIVE : ADMIN_PILL_IDLE}
            >
              {tab.label}
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-bold leading-none",
                    active ? "bg-flame-400 text-[#12100e]" : "bg-white/15 text-white/80",
                  )}
                >
                  {tab.count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {enquiries.length === 0 ? (
        <EmptyState title={status ? `No ${status.toLowerCase()} enquiries` : "No enquiries yet"}>
          {status
            ? "Nothing in this stage right now. Switch back to All to see the whole inbox."
            : "Every enquiry submitted on the website appears here live the moment it is sent."}
        </EmptyState>
      ) : (
        <ul className="flex flex-col gap-3.5">
          {enquiries.map((enquiry) => (
            <li key={enquiry.id}>
              <EnquiryCard enquiry={enquiry} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EnquiryCard({ enquiry }: { enquiry: Enquiry }) {
  const callHref = `tel:${enquiry.phone.replace(/[^\d+]/g, "")}`;
  const whatsappHref = `https://wa.me/${whatsappNumber(enquiry.phone)}?text=${encodeURIComponent(
    `Hi ${enquiry.name}, this is Hunterz Car Accessories about your ${enquiry.service} enquiry.`,
  )}`;

  return (
    <article className={cn(ADMIN_GLASS_CARD_HOVER, "p-5 sm:p-6")}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[18px] font-bold text-white underline decoration-flame-400/55 decoration-[1.5px] underline-offset-[4px]">
              {enquiry.name}
            </h3>
            {enquiry.vehicle && (
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white/75">
                {enquiry.vehicle}
              </span>
            )}
          </div>

          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14.5px]">
            <a href={callHref} className={ADMIN_LINK_DECOR}>
              {enquiry.phone}
            </a>
            {enquiry.email && (
              <a href={`mailto:${enquiry.email}`} className={cn(ADMIN_LINK_DECOR, "text-white/80")}>
                {enquiry.email}
              </a>
            )}
          </p>
        </div>

        <EnquiryStatusSelect id={enquiry.id} status={enquiry.status} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <span className={cn(ADMIN_BADGE, STATUS_TONE[enquiry.status])}>{enquiry.service}</span>
        {enquiry.source && (
          <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white/70">
            {enquiry.source}
          </span>
        )}
        <span className="text-[13px] font-medium text-white/60">
          {formatStoreTime(enquiry.createdAt)}
        </span>
        {enquiry.handledBy && (
          <span className="text-[13px] text-white/55">· Handled by {enquiry.handledBy}</span>
        )}
      </div>

      {enquiry.requirement && (
        <p className={cn(ADMIN_GLASS_INSET, "mt-4 px-4 py-3 text-[14.5px] leading-relaxed text-white/85")}>
          {enquiry.requirement}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2.5">
        <a href={callHref} className={ADMIN_BTN_GLASS}>
          Call
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={ADMIN_BTN_GLASS}>
          WhatsApp
        </a>
        {enquiry.email && (
          <a href={`mailto:${enquiry.email}`} className={ADMIN_BTN_GLASS}>
            Email
          </a>
        )}
      </div>
    </article>
  );
}

function InboxSkeleton() {
  return (
    <div className="flex flex-col gap-3.5" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-10 w-80 rounded-full")} />
      {[0, 1, 2].map((row) => (
        <div key={row} className={cn(ADMIN_SKELETON, "h-[168px]")} />
      ))}
    </div>
  );
}
