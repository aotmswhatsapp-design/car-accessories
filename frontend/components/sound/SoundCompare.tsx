"use client";

import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const thinRows = [
  "A foam mat laid over carpet",
  "Panels left undamped",
  "One material everywhere",
  "No plan for added weight",
  "Drains covered to save time",
  "Noise returns on rough roads",
];

const fullRows = [
  "Panel damping, decoupling and absorption",
  "Coverage mapped zone by zone",
  "Layer chosen per panel and thickness",
  "Weight checked before material is cut",
  "Drains water-tested before refit",
  "Tested on the same road afterwards",
];

function Dot() {
  return (
    <span
      aria-hidden
      className="mt-[6px] h-1.5 w-1.5 shrink-0 rotate-45 bg-white/20"
    />
  );
}

function Check() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className="mt-[3px] h-3.5 w-3.5 shrink-0 text-flame-400"
    >
      <path
        d="M3 8.5 6.4 12 13 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * "Single mat vs layered treatment" comparison. Entrance motion is delegated to
 * `useReveal`.
 */
export default function SoundCompare() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="compare"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(105%_85%_at_45%_0%,black_0%,transparent_72%)]" />

        <div className="absolute left-1/2 top-[-14%] h-[440px] w-[640px] -translate-x-1/2 rounded-full bg-flame-600/12 blur-[150px] animate-glow" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="mx-auto max-w-2xl text-center">
          <div {...reveal(0, "flex items-center justify-center gap-3")}>
            <span aria-hidden className="h-px w-8 bg-flame-500/80" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
              The Difference
            </span>
            <span aria-hidden className="h-px w-8 bg-flame-500/80" />
          </div>

          <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
            <span {...reveal(90, "block")}>
              <span className="text-shimmer">A Mat Fitted</span>
            </span>
            <span {...reveal(150, "block")}>
              vs a Cabin <span className="text-flame-500">Treated.</span>
            </span>
          </h2>

          <p
            {...reveal(240, "mx-auto mt-5 max-w-xl text-[13.5px] leading-relaxed text-white/55 sm:text-[14.5px]")}
          >
            Both look similar with the trim off. The difference is what happens at speed, in
            the rain, and a year later.
          </p>
        </div>

        {/* ── Comparison ───────────────────────────────────────────── */}
        <div className="relative mt-10 grid gap-3 lg:mt-14 lg:grid-cols-2 lg:gap-0">
          {/* VS medallion */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <div
              {...reveal(
                520,
                "relative grid h-14 w-14 place-items-center rounded-full border border-flame-500/40 bg-ink-950 shadow-[0_0_40px_-8px_rgba(255,106,18,0.55)]",
              )}
            >
              <span
                aria-hidden
                className="absolute inset-0 rounded-full border border-dashed border-flame-500/25 animate-orbit-slow"
              />
              <span className="font-display relative text-[11px] font-semibold uppercase tracking-[0.12em] text-flame-400">
                vs
              </span>
            </div>
          </div>

          {/* Left — thin treatment */}
          <article
            {...reveal(
              200,
              "relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/40 p-6 sm:p-8 lg:rounded-r-none lg:border-r-0",
            )}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-white/30">
                Option 01
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-[7.5px] font-semibold uppercase tracking-[0.2em] text-white/35">
                Common
              </span>
            </div>

            <h3 className="font-display mt-5 text-[clamp(1.3rem,2.4vw,1.75rem)] font-medium uppercase leading-tight tracking-[0.02em] text-white/75">
              Mats Laid Over
            </h3>
            <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-white/40">
              A single sheet, fitted quickly, without checking which panels are actually
              ringing.
            </p>

            <ul className="mt-7 space-y-3.5">
              {thinRows.map((row) => (
                <li key={row} className="flex items-start gap-3">
                  <Dot />
                  <span className="text-[12.5px] leading-relaxed text-white/45">{row}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Right — layered treatment */}
          <article
            {...reveal(
              280,
              "relative overflow-hidden rounded-2xl border border-flame-500/30 bg-gradient-to-br from-flame-600/[0.12] via-ink-900/60 to-ink-950/50 p-6 sm:p-8 lg:rounded-l-none",
            )}
          >
            {/* ignition line */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400 to-transparent"
            />

            <div className="flex items-center justify-between gap-4">
              <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-300/80">
                Option 02
              </span>
              <span className="flex items-center gap-2 rounded-full border border-flame-500/35 px-3 py-1 text-[7.5px] font-semibold uppercase tracking-[0.2em] text-flame-300">
                <span className="h-1 w-1 rounded-full bg-flame-400 animate-pulse-dot" />
                Hunterz
              </span>
            </div>

            <h3 className="font-display mt-5 text-[clamp(1.3rem,2.4vw,1.75rem)] font-medium uppercase leading-tight tracking-[0.02em] text-white">
              Treated in Layers
            </h3>
            <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-white/55">
              The noisy paths identified first, then the right material and thickness for
              each one.
            </p>

            <ul className="mt-7 space-y-3.5">
              {fullRows.map((row) => (
                <li key={row} className="flex items-start gap-3">
                  <Check />
                  <span className="text-[12.5px] leading-relaxed text-white/70">{row}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* ── Decision note ────────────────────────────────────────── */}
        <div
          {...reveal(
            420,
            "mt-8 flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between",
          )}
        >
          <p className="max-w-2xl text-[12.5px] leading-relaxed text-white/45">
            Quieting a lifted 4x4 is a different job to quieting a hatchback — bigger tyres,
            more panel area and more wind. If the vehicle is being built for the trail, plan
            the acoustics with the 4x4 work.
          </p>

          <Link
            href="/services/4x4-modification"
            className="group/link inline-flex shrink-0 items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
          >
            4x4 modification
            <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
