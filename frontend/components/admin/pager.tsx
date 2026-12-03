import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Server-rendered pagination. The current filters are passed back in as plain
 * values so every link keeps them, and page 1 is written without a `page`
 * parameter to keep the canonical URL short.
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
  /** Current query values; empty ones are skipped. */
  params: Record<string, string | undefined>;
  page: number;
  pages: number;
  total: number;
  /** Plural noun for the summary line, e.g. "products". */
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
    "inline-flex h-7 min-w-7 items-center justify-center rounded-md border px-2 text-[10.5px] font-medium transition-colors duration-200";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
      <p className="text-[10px] uppercase tracking-[0.14em] text-white/35">
        {total} {noun} · page {page} of {pages}
      </p>

      <div className="flex flex-wrap items-center gap-1">
        {page > 1 ? (
          <Link href={href(page - 1)} className={`${step} border-white/10 text-white/55 hover:border-flame-500/45 hover:text-flame-200`}>
            ← Prev
          </Link>
        ) : (
          <span className={`${step} border-white/[0.06] text-white/20`}>← Prev</span>
        )}

        {numbers.map((value) => (
          <Link
            key={value}
            href={href(value)}
            aria-current={value === page ? "page" : undefined}
            className={cn(
              step,
              value === page
                ? "border-flame-500/45 bg-flame-500/15 text-flame-200"
                : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/75",
            )}
          >
            {value}
          </Link>
        ))}

        {page < pages ? (
          <Link href={href(page + 1)} className={`${step} border-white/10 text-white/55 hover:border-flame-500/45 hover:text-flame-200`}>
            Next →
          </Link>
        ) : (
          <span className={`${step} border-white/[0.06] text-white/20`}>Next →</span>
        )}
      </div>
    </div>
  );
}
