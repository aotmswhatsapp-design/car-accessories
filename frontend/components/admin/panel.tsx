import type { ReactNode } from "react";

/**
 * The three pieces every admin screen repeats: a page header, an inline notice
 * for a broken API, and an empty state that says what to do next.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <span className="text-[9px] font-semibold uppercase tracking-[0.32em] text-flame-400">
          {eyebrow}
        </span>
        <h1 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-medium uppercase leading-none tracking-[0.01em]">
          {title}
        </h1>
        <p className="max-w-2xl text-[13px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {action}
    </header>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-[12px] leading-relaxed text-amber-200/90"
    >
      {children}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-white/10 bg-ink-900/30 px-6 py-10 text-center">
      <p className="font-display text-[13px] uppercase tracking-[0.18em] text-white/60">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-[12px] leading-relaxed text-white/35">{children}</p>
    </div>
  );
}
