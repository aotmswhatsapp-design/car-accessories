import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ADMIN_GLASS_CARD_HOVER, ADMIN_SKELETON } from "@/components/admin/admin-ui";
import { CustomerSearch } from "@/components/admin/customer-search";
import { EmptyState, Notice, PageHeader } from "@/components/admin/panel";
import { Pager } from "@/components/admin/pager";
import { getCustomers } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Customers | Hunterz Admin",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function CustomersPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="People"
        title="Customers"
        description="Live customer directory from the database — storefront accounts and walk-in bookings unified by phone number with full lifetime value and history."
      />

      <Suspense fallback={<CustomersSkeleton />}>
        <CustomerList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function CustomerList({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q)?.slice(0, 80);
  const page = Math.max(1, Number.parseInt(first(params.page) ?? "1", 10) || 1);

  const result = await getCustomers({ q, page });

  if (!result) {
    return (
      <Notice>
        The API did not answer. Check that the backend is running on port 4000, then click Refresh
        DB or reload this page.
      </Notice>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <CustomerSearch q={q} />

      {result.total === 0 ? (
        <EmptyState title={q ? "No customers match" : "No customer activity yet"}>
          {q
            ? "Nobody in the directory matches that search. Try a phone number, name or email."
            : "A customer profile appears live as soon as someone books or sends an enquiry."}
        </EmptyState>
      ) : (
        <>
          <ul className="flex flex-col gap-3">
            {result.customers.map((customer) => (
              <li key={customer.id}>
                <Link
                  href={`/admin/customers/${customer.id}`}
                  className={cn(ADMIN_GLASS_CARD_HOVER, "group flex flex-wrap items-center gap-4 p-4 sm:p-5")}
                >
                  <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full border border-flame-400/50 bg-flame-500/20 font-display text-[15px] font-bold text-flame-100 shadow-[0_0_16px_rgba(255,106,18,0.28)]">
                    {initials(customer.name)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-[17px] font-bold text-white underline decoration-white/25 decoration-[1.5px] underline-offset-[4px] transition-colors group-hover:text-flame-200 group-hover:decoration-flame-400">
                        {customer.name}
                      </p>
                      {!customer.isActive && (
                        <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60">
                          Inactive
                        </span>
                      )}
                      {!customer.hasAccount && (
                        <span className="rounded-full border border-flame-400/45 bg-flame-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-flame-200">
                          Walk-in
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-[14px] text-white/70">
                      {[customer.email, customer.phone]
                        .filter((part): part is string => Boolean(part))
                        .join(" · ") || "No contact details on file"}
                    </p>
                    <p className="mt-1 text-[12.5px] text-white/50">
                      {customer.hasAccount ? "Joined" : "First contact"}{" "}
                      {formatStoreTime(customer.createdAt)}
                      {customer.enquiryCount > 0
                        ? ` · ${customer.enquiryCount} enquir${customer.enquiryCount === 1 ? "y" : "ies"}`
                        : ""}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-6 text-right">
                    <div>
                      <p className="font-display text-[20px] font-bold leading-none text-white">
                        {customer.orderCount}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                        order{customer.orderCount === 1 ? "" : "s"}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[20px] font-bold leading-none text-flame-300">
                        {formatPaise(customer.lifetimeValue)}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                        lifetime
                      </p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-[13.5px] font-medium text-white/80">
                        {customer.lastOrderAt ? formatStoreTime(customer.lastOrderAt) : "—"}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                        last order
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className="text-[18px] text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-flame-300"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <Pager
            basePath="/admin/customers"
            params={{ q }}
            page={result.page}
            pages={result.pages}
            total={result.total}
            noun="customers"
          />
        </>
      )}
    </div>
  );
}

function CustomersSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-hidden>
      <div className={cn(ADMIN_SKELETON, "h-20")} />
      {[0, 1, 2, 3].map((row) => (
        <div key={row} className={cn(ADMIN_SKELETON, "h-[106px]")} />
      ))}
    </div>
  );
}
