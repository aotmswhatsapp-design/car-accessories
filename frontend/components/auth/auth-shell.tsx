import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AuthShellProps = {
  children: ReactNode;
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  points?: string[];
  footnote?: ReactNode;
  className?: string;
};

/**
 * Shared frame for every sign-in surface. The left panel carries the brand and
 * collapses on small screens so the form is the first thing a phone shows.
 */
export function AuthShell({
  children,
  eyebrow = "Hunterz",
  title = (
    <>
      Everything your
      <br />
      car needs.
    </>
  ),
  description = "Accessories, protection and customisation, fitted in-house at our Vijayawada store.",
  points = [
    "Genuine brands, professionally installed",
    "Transparent pricing with fitting included",
    "One team for sales, fitting and aftercare",
  ],
  footnote,
  className,
}: AuthShellProps) {
  return (
    <div
      className={cn(
        "relative isolate grid min-h-screen bg-background text-foreground lg:grid-cols-[1.05fr_1fr]",
        className,
      )}
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(90%_70%_at_20%_0%,black_0%,transparent_72%)]" />
        <div className="absolute -left-32 top-[-14%] h-[460px] w-[460px] rounded-full bg-flame-600/12 blur-[150px] animate-glow" />
        <div className="absolute -right-24 bottom-[-18%] h-[400px] w-[400px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:3.2s]" />
      </div>

      {/* ── Brand panel ────────────────────────────────────────────── */}
      <aside className="relative hidden flex-col justify-between border-r border-border p-10 lg:flex xl:p-14">
        <Link href="/" className="group inline-flex w-fit items-center gap-3">
          <span
            aria-hidden
            className="absolute left-8 top-6 h-16 w-16 rounded-full bg-flame-500/20 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          />
          <Image
            src="/hunterz-logo.png"
            alt="Hunterz Car Accessories"
            width={882}
            height={784}
            priority
            className="relative h-12 w-auto object-contain"
          />
        </Link>

        <div className="max-w-md">
          <div className="flex items-center gap-2.5">
            <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-400">
              {eyebrow}
            </span>
          </div>

          <h2 className="mt-6 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
            {title}
          </h2>

          <p className="mt-5 text-[13.5px] leading-relaxed text-muted-foreground">{description}</p>

          {points.length > 0 ? (
            <ul className="mt-8 border-t border-border">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 border-b border-border py-3.5 text-[12.5px] text-white/70"
                >
                  <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 bg-flame-500" />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <p className="text-[10px] uppercase tracking-[0.24em] text-white/25">
          Siddhartha Nagar · Vijayawada
        </p>
      </aside>

      {/* ── Form panel ─────────────────────────────────────────────── */}
      <main className="relative flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 inline-flex w-fit lg:hidden">
            <Image
              src="/hunterz-logo.png"
              alt="Hunterz Car Accessories"
              width={882}
              height={784}
              priority
              className="h-11 w-auto object-contain"
            />
          </Link>

          <div className="relative overflow-hidden rounded-[1.25rem] border border-border bg-gradient-to-b from-ink-800/75 via-ink-900/60 to-ink-950/45 p-6 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.95)] sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-flame-600/10 blur-[80px]"
            />

            <div className="relative">{children}</div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-2 text-center">
            {footnote}

            <p className="text-[10px] leading-relaxed text-white/25">
              © Hunterz Car Accessories · Vijayawada
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AuthShell;
