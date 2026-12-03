"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const field =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[16px] text-white/85 outline-none transition-colors duration-200 focus:border-flame-500/60 sm:text-[11.5px]";

const label = "flex flex-col gap-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-white/30";

/** Customer search. The value arrives from the server page, never the URL hook. */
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
      className="flex flex-wrap items-end gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5"
    >
      <label className={`${label} min-w-52 flex-1`}>
        Search
        <input
          key={q ?? "q"}
          name="q"
          defaultValue={q ?? ""}
          placeholder="Name, email or phone"
          aria-label="Search customers"
          className={field}
        />
      </label>

      <button
        type="submit"
        className="rounded-lg border border-flame-500/40 bg-flame-500/10 px-3 py-2 text-[9.5px] font-medium uppercase tracking-[0.14em] text-flame-200 transition-colors hover:bg-flame-500/20"
      >
        Search
      </button>

      {q && (
        <Link
          href={pathname}
          className="rounded-lg border border-white/10 px-3 py-2 text-[9.5px] font-medium uppercase tracking-[0.14em] text-white/40 transition-colors hover:border-white/25 hover:text-white/70"
        >
          Clear
        </Link>
      )}
    </form>
  );
}
