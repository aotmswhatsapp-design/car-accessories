import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CustomerSearch } from "@/components/admin/customer-search";
import { EmptyState, Notice, PageHeader } from "@/components/admin/panel";
import { Pager } from "@/components/admin/pager";
import { getCustomers } from "@/lib/admin-api";
import { formatPaise, formatStoreTime } from "@/lib/format";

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
        description="Everyone who has booked or enquired — accounts and walk-ins alike. Numbers are matched by their last ten digits, so a booking placed before an account existed still lands on the right profile with its full history."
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
        The API did not answer. Check that the backend is running on port 4000, then reload this
        page.
      </Notice>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <CustomerSearch q={q} />

      {result.total === 0 ? (
        <EmptyState title={q ? "No customers match" : "No customer activity yet"}>
          {q
            ? "Nobody in the directory matches that search. Try a phone number, name or email — spaces and the +91 prefix are ignored."
            : "A customer profile appears as soon as someone books or sends an enquiry, with or without an online account."}
        </EmptyState>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {result.customers.map((customer) => (
              <li key={customer.id}>
                <Link
                  href={`/admin/customers/${customer.id}`}
                  className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-ink-900/50 p-3.5 transition-colors duration-200 hover:border-flame-500/30 sm:p-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-flame-500/15 font-display text-[13px] text-flame-200">
                    {initials(customer.name)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-[13.5px] font-medium text-white/90">
                        {customer.name}
                      </p>
                      {!customer.isActive && (
                        <span className="rounded border border-white/10 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-white/35">
                          Inactive
                        </span>
                      )}
                      {!customer.hasAccount && (
                        <span className="rounded border border-flame-500/25 px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.14em] text-flame-200/75">
                          Walk-in
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[11px] text-white/40">
                      {[customer.email, customer.phone]
                        .filter((part): part is string => Boolean(part))
                        .join(" · ") || "No contact details on file"}
                    </p>
                    <p className="mt-0.5 text-[10px] text-white/25">
                      {customer.hasAccount ? "Joined" : "First contact"}{" "}
                      {formatStoreTime(customer.createdAt)}
                      {customer.enquiryCount > 0
                        ? ` · ${customer.enquiryCount} enquir${customer.enquiryCount === 1 ? "y" : "ies"}`
                        : ""}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-6 text-right">
                    <div>
                      <p className="font-display text-[15px] leading-none text-white/80">
                        {customer.orderCount}
                      </p>
                      <p className="mt-1 text-[8.5px] uppercase tracking-[0.14em] text-white/30">
                        booking{customer.orderCount === 1 ? "" : "s"}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[15px] leading-none text-flame-300/90">
                        {formatPaise(customer.lifetimeValue)}
                      </p>
                      <p className="mt-1 text-[8.5px] uppercase tracking-[0.14em] text-white/30">
                        lifetime
                      </p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-[11px] text-white/55">
                        {customer.lastOrderAt ? formatStoreTime(customer.lastOrderAt) : "—"}
                      </p>
                      <p className="mt-1 text-[8.5px] uppercase tracking-[0.14em] text-white/30">
                        last booking
                      </p>
                    </div>
                    <span aria-hidden className="text-white/20">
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
    <div className="flex flex-col gap-2" aria-hidden>
      <div className="h-16 animate-pulse rounded-lg bg-white/[0.04]" />
      {[0, 1, 2, 3].map((row) => (
        <div
          key={row}
          className="h-[88px] animate-pulse rounded-xl border border-border bg-ink-900/40"
        />
      ))}
    </div>
  );
}
