"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ORDER_SORTS, type OrderSort, type OrderStatus } from "@/lib/types";

const SORT_LABELS: Record<OrderSort, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
  value_desc: "Highest value",
};

const field =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[16px] text-white/85 outline-none transition-colors duration-200 focus:border-flame-500/60 sm:text-[11.5px]";

const label = "flex flex-col gap-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-white/30";

/**
 * Booking search and day range. Status stays a link tab on the server page,
 * so every filter here keeps the current status when it pushes a new URL.
 */
export function OrderFilters({
  current,
}: {
  current: { q?: string; from?: string; to?: string; status?: OrderStatus; sort: OrderSort };
}) {
  const router = useRouter();
  const pathname = usePathname();

  const push = (next: { q?: string; from?: string; to?: string; sort?: string }) => {
    const merged = {
      q: current.q,
      from: current.from,
      to: current.to,
      status: current.status,
      sort: current.sort === "newest" ? undefined : current.sort,
      ...next,
    };

    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(merged)) {
      if (value && value !== "all") params.set(key, value);
    }

    const encoded = params.toString();

    // Page is deliberately dropped: a new filter always starts at page 1.
    router.push(encoded ? `${pathname}?${encoded}` : pathname);
  };

  const filtered =
    Boolean(current.q) ||
    Boolean(current.from) ||
    Boolean(current.to) ||
    current.sort !== "newest";

  const clearHref = current.status ? `${pathname}?status=${current.status}` : pathname;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        push({ q: value || undefined });
      }}
      className="flex flex-wrap items-end gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5"
    >
      <label className={`${label} min-w-44 flex-1`}>
        Search
        <input
          key={current.q ?? "q"}
          name="q"
          defaultValue={current.q ?? ""}
          placeholder="Booking code, name or phone"
          aria-label="Search bookings"
          className={field}
        />
      </label>

      <label className={label}>
        From
        <input
          key={current.from ?? "from"}
          type="date"
          defaultValue={current.from ?? ""}
          aria-label="Bookings from"
          onChange={(event) => push({ from: event.target.value || undefined })}
          className={field}
        />
      </label>

      <label className={label}>
        To
        <input
          key={current.to ?? "to"}
          type="date"
          defaultValue={current.to ?? ""}
          aria-label="Bookings to"
          onChange={(event) => push({ to: event.target.value || undefined })}
          className={field}
        />
      </label>

      <label className={label}>
        Sort
        <select
          key={current.sort}
          defaultValue={current.sort}
          aria-label="Sort bookings"
          onChange={(event) => push({ sort: event.target.value })}
          className={`${field} appearance-none`}
        >
          {ORDER_SORTS.map((sort) => (
            <option key={sort} value={sort}>
              {SORT_LABELS[sort]}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="rounded-lg border border-flame-500/40 bg-flame-500/10 px-3 py-2 text-[9.5px] font-medium uppercase tracking-[0.14em] text-flame-200 transition-colors hover:bg-flame-500/20"
      >
        Search
      </button>

      {filtered && (
        <Link
          href={clearHref}
          className="rounded-lg border border-white/10 px-3 py-2 text-[9.5px] font-medium uppercase tracking-[0.14em] text-white/40 transition-colors hover:border-white/25 hover:text-white/70"
        >
          Clear
        </Link>
      )}
    </form>
  );
}
