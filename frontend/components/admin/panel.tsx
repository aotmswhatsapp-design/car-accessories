import type { ReactNode } from "react";
import styles from "./AdminShell.module.css";

/**
 * Shared header, error/API notice, and empty state across every admin screen.
 * Uses the enlarged typography scale, Flame Orange accent rules, and smoked
 * frosted glassmorphism surfaces.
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
    <header className="flex flex-wrap items-end justify-between gap-5">
      <div className="flex flex-col gap-2.5">
        <div className="inline-flex items-center gap-2.5">
          <span
            aria-hidden
            className="h-2 w-2 rounded-full bg-flame-500 shadow-[0_0_12px_rgba(255,106,18,0.9)]"
          />
          <span
            aria-hidden
            className="h-[1.5px] w-7 bg-gradient-to-r from-flame-500 to-transparent"
          />
          <span className="text-[12px] font-bold uppercase tracking-[0.28em] text-flame-300">
            {eyebrow}
          </span>
        </div>

        <h1 className={styles.displayTitle}>{title}</h1>

        <p className="max-w-3xl text-[15px] leading-relaxed text-white/75 sm:text-[15.5px]">
          {description}
        </p>
      </div>
      {action}
    </header>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="rounded-2xl border border-amber-400/35 bg-amber-400/[0.1] px-5 py-4 text-[14.5px] leading-relaxed text-amber-100 shadow-[inset_0_1px_0_rgba(255,230,175,0.2)] backdrop-blur-xl"
    >
      {children}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/[0.2] bg-white/[0.04] px-7 py-12 text-center backdrop-blur-xl">
      <p className="inline-block font-display text-[17px] font-semibold uppercase tracking-[0.14em] text-white/90 underline decoration-flame-400/70 decoration-2 underline-offset-[6px]">
        {title}
      </p>
      <p className="mx-auto mt-3 max-w-lg text-[14.5px] leading-relaxed text-white/65">
        {children}
      </p>
    </div>
  );
}
