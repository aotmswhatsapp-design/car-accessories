import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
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
  NEW: "border-flame-500/25 bg-flame-500/10 text-flame-300",
  CONTACTED: "border-sky-400/25 bg-sky-400/10 text-sky-200",
  QUOTED: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  WON: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  LOST: "border-white/10 bg-white/[0.03] text-white/40",
};

/** wa.me wants digits with a country code; a 10-digit Indian number gets 91. */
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
        description="Every submission from the enquiry form on the website lands here, newest first. Ring or WhatsApp from the card, then move the stage along so nothing gets called twice."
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
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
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
      <nav aria-label="Filter by status" className="flex flex-wrap gap-1.5">
        {tabs.map((tab) => {
          const active = tab.key === status;
          const href = tab.key ? `/admin/enquiries?status=${tab.key}` : "/admin/enquiries";

          return (
            <Link
              key={tab.label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-[9.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-200",
                active
                  ? "border-flame-500/45 bg-flame-500/15 text-flame-200"
                  : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/75",
              )}
            >
              {tab.label}
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[8.5px] leading-none",
                    active ? "bg-flame-500 text-ink-950" : "bg-white/10 text-white/50",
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
            : "Every enquiry submitted on the website will appear here the moment it is sent, whether or not the visitor finishes the WhatsApp message."}
        </EmptyState>
      ) : (
        <ul className="flex flex-col gap-2">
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

  const action =
    "rounded-full border border-white/10 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-white/55 transition-colors duration-200 hover:border-flame-500/45 hover:text-flame-200";

  return (
    <article className="rounded-xl border border-border bg-ink-900/50 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[14px] font-medium text-white/90">{enquiry.name}</h3>
            {enquiry.vehicle && (
              <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-white/40">
                {enquiry.vehicle}
              </span>
            )}
          </div>

          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px]">
            <a href={callHref} className="text-white/75 transition-colors hover:text-flame-300">
              {enquiry.phone}
            </a>
            {enquiry.email && (
              <a
                href={`mailto:${enquiry.email}`}
                className="text-white/40 transition-colors hover:text-flame-300"
              >
                {enquiry.email}
              </a>
            )}
          </p>
        </div>

        <EnquiryStatusSelect id={enquiry.id} status={enquiry.status} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={`rounded border px-2 py-1 text-[8.5px] font-semibold uppercase tracking-[0.14em] ${STATUS_TONE[enquiry.status]}`}
        >
          {enquiry.service}
        </span>
        {enquiry.source && (
          <span className="rounded border border-white/10 px-2 py-1 text-[8.5px] uppercase tracking-[0.14em] text-white/35">
            {enquiry.source}
          </span>
        )}
        <span className="text-[9.5px] uppercase tracking-[0.14em] text-white/30">
          {formatStoreTime(enquiry.createdAt)}
        </span>
        {enquiry.handledBy && (
          <span className="text-[9.5px] uppercase tracking-[0.14em] text-white/25">
            · {enquiry.handledBy}
          </span>
        )}
      </div>

      {enquiry.requirement && (
        <p className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-[12px] leading-relaxed text-white/65">
          {enquiry.requirement}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <a href={callHref} className={action}>
          Call
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={action}>
          WhatsApp
        </a>
        {enquiry.email && (
          <a href={`mailto:${enquiry.email}`} className={action}>
            Email
          </a>
        )}
      </div>
    </article>
  );
}

function InboxSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      <div className="h-8 w-72 animate-pulse rounded-full bg-white/[0.04]" />
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          className="h-[132px] animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}
