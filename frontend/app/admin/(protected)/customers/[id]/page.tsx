import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getCustomer } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { EnquiryStatus, OrderStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Customer | Hunterz Admin",
  robots: { index: false, follow: false },
};

const ORDER_TONE: Record<OrderStatus, string> = {
  NEW: "border-flame-500/40 bg-flame-500/10 text-flame-200",
  CONFIRMED: "border-sky-400/35 bg-sky-400/10 text-sky-200",
  READY: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  COMPLETED: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  CANCELLED: "border-red-400/30 bg-red-400/10 text-red-200",
};

const ENQUIRY_TONE: Record<EnquiryStatus, string> = {
  NEW: "border-flame-500/40 bg-flame-500/10 text-flame-200",
  CONTACTED: "border-sky-400/35 bg-sky-400/10 text-sky-200",
  QUOTED: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  WON: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
  LOST: "border-white/15 bg-white/[0.04] text-white/40",
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** wa.me wants digits with a country code; a 10-digit Indian number gets 91. */
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
}

const action =
  "rounded-full border border-white/10 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-white/55 transition-colors duration-200 hover:border-flame-500/45 hover:text-flame-200";

export default function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="flex flex-col gap-8">
      <Suspense fallback={<CustomerSkeleton />}>
        <Profile params={params} />
      </Suspense>
    </div>
  );
}

async function Profile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const detail = await getCustomer(id);

  if (!detail) {
    return (
      <div className="flex flex-col gap-4">
        <Notice>
          That customer could not be loaded. The account may have been removed, or the API did not
          answer.
        </Notice>
        <Link
          href="/admin/customers"
          className="text-[10px] uppercase tracking-[0.18em] text-flame-300/80 transition-colors hover:text-flame-200"
        >
          ← All customers
        </Link>
      </div>
    );
  }

  const { customer, stats, orders, enquiries } = detail;
  const callHref = customer.phone ? `tel:${customer.phone.replace(/[^\d+]/g, "")}` : null;
  const whatsappHref = customer.phone
    ? `https://wa.me/${whatsappNumber(customer.phone)}?text=${encodeURIComponent(
        `Hi ${customer.name}, this is Hunterz Car Accessories.`,
      )}`
    : null;

  const tiles = [
    { label: "Bookings", value: String(stats.orders), note: `${stats.completed} completed` },
    {
      label: "Lifetime value",
      value: formatPaise(stats.lifetimeValue),
      note: "Cancelled bookings excluded",
    },
    { label: "Enquiries", value: String(stats.enquiries), note: "From the website form" },
    {
      label: "Last booking",
      value: stats.lastOrderAt ? formatStoreTime(stats.lastOrderAt) : "—",
      note: stats.firstOrderAt ? `First ${formatStoreTime(stats.firstOrderAt)}` : "No bookings yet",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Customer"
        title={customer.name}
        description={[
          customer.email,
          customer.phone,
          customer.hasAccount
            ? `joined ${formatStoreTime(customer.createdAt)}`
            : `first contact ${formatStoreTime(customer.createdAt)}`,
        ]
          .filter((part): part is string => Boolean(part))
          .join(" · ")}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/admin/orders?q=${encodeURIComponent(customer.phone ?? customer.email)}`}
              className={action}
            >
              Find bookings
            </Link>
            {callHref && (
              <a href={callHref} className={action}>
                Call
              </a>
            )}
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={action}>
                WhatsApp
              </a>
            )}
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-ink-900/50 p-4 sm:col-span-2 xl:col-span-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-flame-500/15 font-display text-[15px] text-flame-200">
            {initials(customer.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 text-[13px] text-white/85">
              {customer.name}
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em]",
                  customer.hasAccount
                    ? customer.isActive
                      ? "bg-emerald-400/15 text-emerald-200"
                      : "bg-white/10 text-white/45"
                    : "bg-flame-500/15 text-flame-200",
                )}
              >
                {customer.hasAccount
                  ? customer.isActive
                    ? "Active"
                    : "Inactive"
                  : "Walk-in · no account"}
              </span>
              {customer.hasAccount && (
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.14em]",
                    customer.emailVerifiedAt
                      ? "bg-sky-400/15 text-sky-200"
                      : "bg-white/10 text-white/40",
                  )}
                >
                  {customer.emailVerifiedAt ? "Email verified" : "Email unverified"}
                </span>
              )}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-white/35">
              {[customer.email, customer.phone]
                .filter((part): part is string => Boolean(part))
                .join(" · ") || "No contact details on file"}{" "}
              ·{" "}
              {customer.lastLoginAt
                ? `last seen ${formatStoreTime(customer.lastLoginAt)}`
                : customer.hasAccount
                  ? "never signed in"
                  : "no online account"}
            </p>
          </div>
          {stats.cancelled > 0 && (
            <span className="rounded-full border border-red-400/25 bg-red-400/10 px-2 py-0.5 text-[8.5px] uppercase tracking-[0.12em] text-red-200/85">
              {stats.cancelled} cancelled
            </span>
          )}
        </div>

        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="rounded-xl border border-border bg-ink-900/50 p-4"
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
              {tile.label}
            </p>
            <p
              className={cn(
                "mt-3 font-display leading-none text-white/85",
                tile.value.length > 10 ? "text-[15px]" : "text-[22px]",
                tile.label === "Lifetime value" && "text-flame-300",
              )}
            >
              {tile.value}
            </p>
            <p className="mt-2 text-[10px] leading-relaxed text-white/25">{tile.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start">
        <section className="rounded-xl border border-border bg-ink-900/40 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
              Booking history
            </h2>
            <Link
              href="/admin/orders/new"
              className="text-[9.5px] uppercase tracking-[0.16em] text-flame-300/80 transition-colors hover:text-flame-200"
            >
              New booking ↗
            </Link>
          </div>

          {orders.length === 0 ? (
            <p className="mt-4 text-[12px] leading-relaxed text-white/35">
              No bookings on this account or phone number yet.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {orders.map((order) => {
                const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

                return (
                  <li key={order.id} className="py-2.5">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="flex flex-wrap items-start justify-between gap-3 transition-colors hover:text-flame-200"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] text-white/80">
                          <span className="mr-1.5 font-display text-[10px] tracking-[0.1em] text-flame-300/85">
                            {order.code}
                          </span>
                          {itemCount} item{itemCount === 1 ? "" : "s"} ·{" "}
                          {formatStoreTime(order.createdAt)}
                        </p>
                        <p className="truncate text-[10.5px] text-white/35">
                          {order.items
                            .slice(0, 2)
                            .map((item) => item.name)
                            .join(", ")}
                          {order.items.length > 2 ? ` +${order.items.length - 2} more` : ""}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-display text-[12.5px] text-white/70">
                          {formatPaise(order.total)}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em]",
                            ORDER_TONE[order.status],
                          )}
                        >
                          {order.status}
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-border bg-ink-900/40 p-4 sm:p-5">
          <h2 className="font-display text-[11px] uppercase tracking-[0.2em] text-white/80">
            Enquiries
          </h2>

          {enquiries.length === 0 ? (
            <p className="mt-4 text-[12px] leading-relaxed text-white/35">
              No website enquiries from this phone number.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {enquiries.map((enquiry) => (
                <li key={enquiry.id} className="flex items-start justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] text-white/80">{enquiry.service}</p>
                    <p className="truncate text-[10.5px] text-white/35">
                      {formatStoreTime(enquiry.createdAt)}
                      {enquiry.vehicle ? ` · ${enquiry.vehicle}` : ""}
                    </p>
                    {enquiry.requirement && (
                      <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-relaxed text-white/30">
                        {enquiry.requirement}
                      </p>
                    )}
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em]",
                      ENQUIRY_TONE[enquiry.status],
                    )}
                  >
                    {enquiry.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <Link
        href="/admin/customers"
        className="text-[10px] uppercase tracking-[0.18em] text-white/35 transition-colors hover:text-flame-200"
      >
        ← All customers
      </Link>
    </div>
  );
}

function CustomerSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden>
      <div className="h-20 animate-pulse rounded-xl border border-border bg-ink-900/40" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((tile) => (
          <div
            key={tile}
            className="h-[104px] animate-pulse rounded-xl border border-border bg-ink-900/40"
          />
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="h-[300px] animate-pulse rounded-xl border border-border bg-ink-900/40" />
        <div className="h-[220px] animate-pulse rounded-xl border border-border bg-ink-900/40" />
      </div>
    </div>
  );
}
