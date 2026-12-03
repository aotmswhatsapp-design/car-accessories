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
 * Shared frame for staff sign-in (`/admin/login`). Synced with the Admin Panel's
 * warm charcoal-grey backdrop, frosted glassmorphism, larger typography, and
 * Flame Orange accents.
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
        "relative isolate grid min-h-screen bg-[linear-gradient(180deg,#1f2023_0%,#292a2e_42%,#242529_76%,#1d1e21_100%)] text-white lg:grid-cols-[1.05fr_1fr]",
        className,
      )}
    >
      {/* ── Ambient Charcoal Grid + Flame Orange Refraction Orbs ────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(95%_75%_at_30%_20%,black_0%,transparent_80%)]" />
        <div className="absolute -left-32 top-[-12%] h-[480px] w-[480px] rounded-full bg-flame-500/20 blur-[130px] animate-glow" />
        <div className="absolute -right-24 bottom-[-14%] h-[440px] w-[440px] rounded-full bg-flame-400/16 blur-[130px] animate-glow [animation-delay:3.2s]" />
      </div>

      {/* ── Frosted Glass Brand Panel ───────────────────────────────── */}
      <aside className="relative hidden flex-col justify-between border-r border-white/[0.14] bg-white/[0.03] p-10 backdrop-blur-xl lg:flex xl:p-14">
        <Link href="/" className="group inline-flex w-fit items-center gap-3">
          <span
            aria-hidden
            className="absolute left-8 top-6 h-16 w-16 rounded-full bg-flame-500/25 opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          />
          <Image
            src="/hunterz-logo.png"
            alt="Hunterz Car Accessories"
            width={882}
            height={784}
            priority
            className="relative h-14 w-auto object-contain"
          />
        </Link>

        <div className="max-w-lg">
          <div className="flex items-center gap-2.5">
            <span aria-hidden className="h-2 w-2 rounded-full bg-flame-500 shadow-[0_0_10px_#ff6a12]" />
            <span className="text-[12px] font-bold uppercase tracking-[0.28em] text-flame-300">
              {eyebrow}
            </span>
          </div>

          <h2 className="mt-5 inline-block bg-gradient-to-b from-white via-[#f7ede4] to-flame-300 bg-clip-text font-display text-[clamp(2.35rem,3.8vw,3.35rem)] font-bold uppercase leading-[0.95] tracking-[0.01em] text-transparent">
            {title}
          </h2>
          <div
            aria-hidden
            className="mt-3.5 h-[3px] w-24 rounded-full bg-gradient-to-r from-flame-500 via-flame-300 to-transparent shadow-[0_0_12px_rgba(255,106,18,0.75)]"
          />

          <p className="mt-5 text-[15.5px] leading-relaxed text-white/75">{description}</p>

          {points.length > 0 ? (
            <ul className="mt-8 border-t border-white/[0.14]">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 border-b border-white/[0.12] py-4 text-[14.5px] text-white/80"
                >
                  <span
                    aria-hidden
                    className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-flame-400 shadow-[0_0_8px_#ff6a12]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white/45">
          Siddhartha Nagar · Vijayawada
        </p>
      </aside>

      {/* ── Frosted Glass Form Panel ────────────────────────────────── */}
      <main className="relative flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-[460px]">
          <Link href="/" className="mb-8 inline-flex w-fit lg:hidden">
            <Image
              src="/hunterz-logo.png"
              alt="Hunterz Car Accessories"
              width={882}
              height={784}
              priority
              className="h-12 w-auto object-contain"
            />
          </Link>

          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.18] bg-[linear-gradient(148deg,rgba(255,255,255,0.12)_0%,rgba(255,185,130,0.06)_36%,rgba(30,31,35,0.58)_100%)] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_32px_72px_-24px_rgba(0,0,0,0.75),0_10px_28px_-14px_rgba(255,106,18,0.24)] backdrop-blur-2xl sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/75 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-flame-500/15 blur-[80px]"
            />

            <div className="relative">{children}</div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-2 text-center">
            {footnote}

            <p className="text-[12px] leading-relaxed text-white/45">
              © Hunterz Car Accessories · Vijayawada
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AuthShell;
