"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ADMIN_BTN_GLASS,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_BAR,
  ADMIN_INPUT,
  ADMIN_LABEL,
  ADMIN_OPTION,
} from "@/components/admin/admin-ui";
import { ORDER_SORTS, type OrderSort, type OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const SORT_LABELS: Record<OrderSort, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
  value_desc: "Highest value",
};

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
      className={cn(ADMIN_GLASS_BAR, "flex flex-wrap items-end gap-3 p-4")}
    >
      <label className="flex min-w-52 flex-1 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Search</span>
        <input
          key={current.q ?? "q"}
          name="q"
          defaultValue={current.q ?? ""}
          placeholder="Booking code, name or phone"
          aria-label="Search bookings"
          className={ADMIN_INPUT}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className={ADMIN_LABEL}>From</span>
        <input
          key={current.from ?? "from"}
          type="date"
          defaultValue={current.from ?? ""}
          aria-label="Bookings from"
          onChange={(event) => push({ from: event.target.value || undefined })}
          className={ADMIN_INPUT}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className={ADMIN_LABEL}>To</span>
        <input
          key={current.to ?? "to"}
          type="date"
          defaultValue={current.to ?? ""}
          aria-label="Bookings to"
          onChange={(event) => push({ to: event.target.value || undefined })}
          className={ADMIN_INPUT}
        />
      </label>

      <label className="flex min-w-36 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Sort</span>
        <select
          key={current.sort}
          defaultValue={current.sort}
          aria-label="Sort bookings"
          onChange={(event) => push({ sort: event.target.value })}
          className={cn(ADMIN_INPUT, "appearance-none")}
        >
          {ORDER_SORTS.map((sort) => (
            <option key={sort} value={sort} className={ADMIN_OPTION}>
              {SORT_LABELS[sort]}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className={cn(ADMIN_BTN_PRIMARY, "h-[44px] rounded-xl px-5")}>
        Search
      </button>

      {filtered && (
        <Link href={clearHref} className={cn(ADMIN_BTN_GLASS, "h-[44px] rounded-xl")}>
          Clear
        </Link>
      )}
    </form>
  );
}
