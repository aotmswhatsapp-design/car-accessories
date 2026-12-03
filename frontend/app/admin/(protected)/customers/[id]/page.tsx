import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ADMIN_BADGE,
  ADMIN_BTN_GLASS,
  ADMIN_GLASS_CARD,
  ADMIN_LINK_DECOR,
  ADMIN_SECTION_HEADING,
  ADMIN_SKELETON,
  ADMIN_TITLE_LINK,
} from "@/components/admin/admin-ui";
import { Notice, PageHeader } from "@/components/admin/panel";
import { getCustomer } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import type { EnquiryStatus, OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Customer | Hunterz Admin",
  robots: { index: false, follow: false },
};

const ORDER_TONE: Record<OrderStatus, string> = {
  NEW: "border-flame-400/55 bg-flame-500/20 text-flame-200",
  CONFIRMED: "border-sky-400/45 bg-sky-400/15 text-sky-100",
  READY: "border-amber-400/45 bg-amber-400/15 text-amber-100",
  COMPLETED: "border-emerald-400/45 bg-emerald-400/15 text-emerald-100",
  CANCELLED: "border-red-400/45 bg-red-500/15 text-red-200",
};

const ENQUIRY_TONE: Record<EnquiryStatus, string> = {
  NEW: "border-flame-400/55 bg-flame-500/20 text-flame-200",
  CONTACTED: "border-sky-400/45 bg-sky-400/15 text-sky-100",
  QUOTED: "border-amber-400/45 bg-amber-400/15 text-amber-100",
  WON: "border-emerald-400/45 bg-emerald-400/15 text-emerald-100",
  LOST: "border-white/20 bg-white/[0.08] text-white/60",
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
}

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
          className={cn(ADMIN_LINK_DECOR, "text-[14px] uppercase tracking-[0.12em]")}
        >
          ← All Customers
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
    { label: "Orders", value: String(stats.orders), note: `${stats.completed} completed` },
    {
      label: "Lifetime Value",
      value: formatPaise(stats.lifetimeValue),
      note: "Cancelled bookings excluded",
    },
    { label: "Enquiries", value: String(stats.enquiries), note: "From the website form" },
    {
      label: "Last Order",
      value: stats.lastOrderAt ? formatStoreTime(stats.lastOrderAt) : "—",
      note: stats.firstOrderAt ? `First ${formatStoreTime(stats.firstOrderAt)}` : "No orders yet",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Customer Profile"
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
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/admin/orders?q=${encodeURIComponent(customer.phone ?? customer.email)}`}
              className={ADMIN_BTN_GLASS}
            >
              Find Orders
            </Link>
            {callHref && (
              <a href={callHref} className={ADMIN_BTN_GLASS}>
                Call
              </a>
            )}
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={ADMIN_BTN_GLASS}>
                WhatsApp
              </a>
            )}
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={cn(ADMIN_GLASS_CARD, "flex items-center gap-4 p-5 sm:col-span-2 xl:col-span-4")}>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-flame-400/50 bg-flame-500/20 font-display text-[17px] font-bold text-flame-100">
            {initials(customer.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2.5 text-[16.5px] font-bold text-white">
              {customer.name}
              <span
                className={cn(
                  ADMIN_BADGE,
                  customer.hasAccount
                    ? customer.isActive
                      ? "border-emerald-400/45 bg-emerald-400/15 text-emerald-100"
                      : "border-white/20 bg-white/10 text-white/60"
                    : "border-flame-400/45 bg-flame-500/15 text-flame-200",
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
                    ADMIN_BADGE,
                    customer.emailVerifiedAt
                      ? "border-sky-400/45 bg-sky-400/15 text-sky-100"
                      : "border-white/20 bg-white/10 text-white/60",
                  )}
                >
                  {customer.emailVerifiedAt ? "Email verified" : "Email unverified"}
                </span>
              )}
            </p>
            <p className="mt-1 truncate text-[14px] text-white/65">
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
            <span className={cn(ADMIN_BADGE, "border-red-400/45 bg-red-500/15 text-red-200")}>
              {stats.cancelled} cancelled
            </span>
          )}
        </div>

        {tiles.map((tile) => (
          <div key={tile.label} className={cn(ADMIN_GLASS_CARD, "p-5")}>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/65 underline decoration-flame-400/50 decoration-[1.5px] underline-offset-[4px]">
              {tile.label}
            </p>
            <p
              className={cn(
                "mt-3.5 font-display font-bold leading-none text-white",
                tile.value.length > 10 ? "text-[20px]" : "text-[32px]",
                tile.label === "Lifetime Value" && "text-flame-300",
              )}
            >
              {tile.value}
            </p>
            <p className="mt-2.5 text-[13px] leading-relaxed text-white/60">{tile.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-start">
        <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
          <div className="flex items-center justify-between gap-3">
            <h2 className={ADMIN_SECTION_HEADING}>Order History</h2>
            <Link
              href="/admin/orders/new"
              className={cn(ADMIN_LINK_DECOR, "text-[13px] uppercase tracking-[0.12em]")}
            >
              New Booking ↗
            </Link>
          </div>

          {orders.length === 0 ? (
            <p className="mt-4 text-[14.5px] leading-relaxed text-white/60">
              No orders on this account or phone number yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.1]">
              {orders.map((order) => {
                const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

                return (
                  <li key={order.id} className="py-3.5">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="flex flex-wrap items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className={cn(ADMIN_TITLE_LINK, "truncate text-[15.5px]")}>
                          <span className="mr-2 font-display text-[13px] tracking-[0.1em] text-flame-300">
                            {order.code}
                          </span>
                          {itemCount} item{itemCount === 1 ? "" : "s"} ·{" "}
                          {formatStoreTime(order.createdAt)}
                        </p>
                        <p className="mt-1 truncate text-[13.5px] text-white/60">
                          {order.items
                            .slice(0, 2)
                            .map((item) => item.name)
                            .join(", ")}
                          {order.items.length > 2 ? ` +${order.items.length - 2} more` : ""}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="font-display text-[16px] font-bold text-white/90">
                          {formatPaise(order.total)}
                        </span>
                        <span className={cn(ADMIN_BADGE, ORDER_TONE[order.status])}>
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

        <section className={cn(ADMIN_GLASS_CARD, "p-5 sm:p-6")}>
          <h2 className={ADMIN_SECTION_HEADING}>Enquiries</h2>

          {enquiries.length === 0 ? (
            <p className="mt-4 text-[14.5px] leading-relaxed text-white/60">
              No website enquiries from this phone number.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/[0.1]">
              {enquiries.map((enquiry) => (
                <li key={enquiry.id} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[15.5px] font-semibold text-white">
                      {enquiry.service}
                    </p>
                    <p className="mt-0.5 truncate text-[13.5px] text-white/60">
                      {formatStoreTime(enquiry.createdAt)}
                      {enquiry.vehicle ? ` · ${enquiry.vehicle}` : ""}
                    </p>
                    {enquiry.requirement && (
                      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-white/55">
                        {enquiry.requirement}
                      </p>
                    )}
                  </div>
                  <span className={cn(ADMIN_BADGE, "shrink-0", ENQUIRY_TONE[enquiry.status])}>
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
        className={cn(ADMIN_LINK_DECOR, "w-fit text-[13.5px] uppercase tracking-[0.12em]")}
      >
        ← All Customers
      </Link>
    </div>
  );
}

function CustomerSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-24")} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((tile) => (
          <div key={tile} className={cn(ADMIN_SKELETON, "h-[130px]")} />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className={cn(ADMIN_SKELETON, "h-[320px]")} />
        <div className={cn(ADMIN_SKELETON, "h-[240px]")} />
      </div>
    </div>
  );
}
