"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ADMIN_BTN_GLASS,
  ADMIN_BTN_PRIMARY,
  ADMIN_GLASS_BAR,
  ADMIN_INPUT,
  ADMIN_LABEL,
} from "@/components/admin/admin-ui";
import { cn } from "@/lib/utils";

export function CustomerSearch({ q }: { q?: string }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        router.push(value ? `${pathname}?q=${encodeURIComponent(value)}` : pathname);
      }}
      className={cn(ADMIN_GLASS_BAR, "flex flex-wrap items-end gap-3 p-4")}
    >
      <label className="flex min-w-56 flex-1 flex-col gap-1.5">
        <span className={ADMIN_LABEL}>Search</span>
        <input
          key={q ?? "q"}
          name="q"
          defaultValue={q ?? ""}
          placeholder="Name, email or phone"
          aria-label="Search customers"
          className={ADMIN_INPUT}
        />
      </label>

      <button type="submit" className={cn(ADMIN_BTN_PRIMARY, "h-[44px] rounded-xl px-5")}>
        Search
      </button>

      {q && (
        <Link href={pathname} className={cn(ADMIN_BTN_GLASS, "h-[44px] rounded-xl")}>
          Clear
        </Link>
      )}
    </form>
  );
}
