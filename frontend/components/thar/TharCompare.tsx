"use client";

import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const kit = [
  "Plenty of choice at every price point",
  "You judge the fitment from a listing",
  "Brackets and hardware vary by seller",
  "Steering and geometry left to you",
  "Fine for cosmetic, reversible parts",
];

const build = [
  "Staged against one vehicle and one use",
  "Measured before anything is ordered",
  "Lift, tyres and weight planned together",
  "Geometry and alignment set after fitting",
  "Right for armour, suspension and wiring",
];

function Dot() {
  return (
    <span aria-hidden className="mt-[6px] h-1 w-1 shrink-0 rotate-45 bg-white/30" />
  );
}

function Check() {
  return (
    <span
      aria-hidden
      className="mt-[2px] grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-flame-500/50 text-flame-400"
    >
      <svg viewBox="0 0 10 10" fill="none" className="h-2 w-2">
        <path
          d="M1.6 5.2 4 7.4 8.4 2.8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * "Bolt-on kit vs planned build" — the honest side-by-side. Entrance motion is
 * delegated to `useReveal`; the VS medallion sits over the gutter on desktop.
 */
export default function TharCompare() {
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
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(105%_85%_at_8%_0%,black_0%,transparent_72%)]" />

        <div className="absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-flame-600/12 blur-[130px] animate-glow" />
        <div className="absolute right-[-8%] top-[-16%] h-[420px] w-[420px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.4s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                A Kit, or a Build?
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(1.9rem,min(4.8vw,6.4vh),3.6rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Bolt-On Kit,</span> or
              </span>
              <span {...reveal(170, "block")}>
                a Planned <span className="text-flame-500">Build?</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pb-1">
            <p
              {...reveal(
                250,
                "max-w-sm text-[14px] leading-relaxed text-white/55 sm:text-[15px] lg:ml-auto",
              )}
            >
              Both are fair. The difference is who measures, who corrects the geometry and
              who answers for it a month later.
            </p>
          </div>
        </div>

        {/* ── Comparison ───────────────────────────────────────────── */}
        <div className="relative mt-10 lg:mt-14">
          <div className="grid gap-3 lg:grid-cols-2 lg:gap-8">
            {/* 01 — kit */}
            <article
              {...reveal(
                120,
                "group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800/60 via-ink-900/45 to-ink-950/40 p-6 transition-colors duration-500 hover:border-white/20 sm:p-7",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[9px] tracking-[0.3em] text-white/25">
                      01
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-1 text-[7.5px] font-semibold uppercase tracking-[0.22em] text-white/45">
                      Part-first
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium uppercase leading-tight tracking-[0.03em] text-white/85">
                    Buying a Kit
                  </h3>
                </div>

                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 text-white/40">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
                    <path
                      d="M4 7.5 12 3.5l8 4v9l-8 4-8-4v-9Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 7.5 12 11.5l8-4M12 11.5v9"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      opacity="0.5"
                    />
                  </svg>
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {kit.map((item) => (
                  <li key={item} className="flex gap-3 text-[12.5px] leading-relaxed text-white/45">
                    <Dot />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <span aria-hidden className="mt-6 block h-px w-full bg-white/[0.07]" />

              <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/25">
                Works when the part is simple
              </p>
            </article>

            {/* 02 — build */}
            <article
              {...reveal(
                200,
                "group relative overflow-hidden rounded-2xl border border-flame-500/30 bg-gradient-to-br from-flame-600/[0.12] via-ink-900/60 to-ink-950/50 p-6 transition-colors duration-500 hover:border-flame-500/50 sm:p-7",
              )}
            >
              {/* ignition line */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-[9px] tracking-[0.3em] text-flame-400/70">
                      02
                    </span>
                    <span className="rounded-full border border-flame-500/35 bg-flame-500/[0.08] px-2.5 py-1 text-[7.5px] font-semibold uppercase tracking-[0.22em] text-flame-300/90">
                      Built
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium uppercase leading-tight tracking-[0.03em] text-white">
                    Built at Hunterz
                  </h3>
                </div>

                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-flame-500/40 bg-flame-500/[0.08] text-flame-400">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
                    <path
                      d="M6 6.5 17.5 18M17.5 6.5 6 18"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <circle cx="5" cy="5.5" r="1.6" stroke="currentColor" strokeWidth="1.3" />
                    <circle cx="5" cy="18.5" r="1.6" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {build.map((item) => (
                  <li key={item} className="flex gap-3 text-[12.5px] leading-relaxed text-white/60">
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <span aria-hidden className="mt-6 block h-px w-full bg-white/[0.07]" />

              <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-flame-300/70">
                Answerable on the road
              </p>
            </article>
          </div>

          {/* VS medallion */}
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-flame-500/40 bg-ink-950 shadow-[0_0_40px_-8px_rgba(255,106,18,0.65)] lg:grid"
          >
            <span className="font-display text-[10px] font-medium tracking-[0.12em] text-flame-400">
              VS
            </span>
            <span className="absolute inset-[-6px] rounded-full border border-flame-500/15 animate-pulse-dot" />
          </span>
        </div>

        {/* ── Decision note ────────────────────────────────────────── */}
        <div
          {...reveal(
            300,
            "mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center",
          )}
        >
          <p className="max-w-2xl text-[12px] leading-relaxed text-white/50">
            Cosmetics are fine bought yourself. Suspension, armour and anything wired in
            are worth planning — and a wheel and tyre change belongs with them.
          </p>

          <Link
            href="/services/alloy-wheels-tyres"
            className="group/link inline-flex shrink-0 items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
          >
            Alloy wheels &amp; tyres
            <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
