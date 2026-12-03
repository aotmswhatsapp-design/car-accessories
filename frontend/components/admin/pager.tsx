import Link from "next/link";
import { ADMIN_GLASS_BAR } from "@/components/admin/admin-ui";
import { cn } from "@/lib/utils";

/**
 * Server-rendered frosted glass pagination bar with larger touch targets.
 */
export function Pager({
  basePath,
  params,
  page,
  pages,
  total,
  noun,
}: {
  basePath: string;
  params: Record<string, string | undefined>;
  page: number;
  pages: number;
  total: number;
  noun: string;
}) {
  const href = (target: number) => {
    const search = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
      if (value) search.set(key, value);
    }

    if (target > 1) search.set("page", String(target));

    const encoded = search.toString();

    return encoded ? `${basePath}?${encoded}` : basePath;
  };

  const windowStart = Math.max(1, Math.min(page - 2, pages - 4));
  const windowEnd = Math.min(pages, windowStart + 4);
  const numbers: number[] = [];

  for (let value = windowStart; value <= windowEnd; value += 1) numbers.push(value);

  const step =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-xl border px-3 text-[13px] font-semibold transition-all duration-200";

  return (
    <div className={cn(ADMIN_GLASS_BAR, "flex flex-wrap items-center justify-between gap-3 px-4 py-3")}>
      <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/70">
        {total} {noun} · page {page} of {pages}
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        {page > 1 ? (
          <Link
            href={href(page - 1)}
            className={`${step} border-white/[0.16] bg-white/[0.06] text-white/85 hover:border-flame-400/55 hover:bg-flame-500/15 hover:text-flame-200`}
          >
            ← Prev
          </Link>
        ) : (
          <span className={`${step} border-white/[0.08] bg-white/[0.02] text-white/30`}>← Prev</span>
        )}

        {numbers.map((value) => (
          <Link
            key={value}
            href={href(value)}
            aria-current={value === page ? "page" : undefined}
            className={cn(
              step,
              value === page
                ? "border-flame-400/65 bg-flame-500/25 text-flame-100 shadow-[0_6px_16px_-6px_rgba(255,106,18,0.6)]"
                : "border-white/[0.14] bg-white/[0.05] text-white/70 hover:border-flame-400/40 hover:text-white",
            )}
          >
            {value}
          </Link>
        ))}

        {page < pages ? (
          <Link
            href={href(page + 1)}
            className={`${step} border-white/[0.16] bg-white/[0.06] text-white/85 hover:border-flame-400/55 hover:bg-flame-500/15 hover:text-flame-200`}
          >
            Next →
          </Link>
        ) : (
          <span className={`${step} border-white/[0.08] bg-white/[0.02] text-white/30`}>Next →</span>
        )}
      </div>
    </div>
  );
}
