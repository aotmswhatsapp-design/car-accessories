"use client";

import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const look = [
  "Bigger tyres fitted mostly for stance",
  "Lift added for presence and height",
  "Minimal changes to the rest of the vehicle",
  "No added protection underneath",
  "Fine for light trails and gravel roads",
];

const capability = [
  "Clearance matched to the terrain you drive",
  "Suspension tuned for load and axle travel",
  "Skid plates, sliders and bumpers in place",
  "Recovery points and gear load-checked",
  "Lighting set up and aimed for night trails",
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
 * "Look vs capability" — the honest side-by-side. Entrance motion is delegated to
 * `useReveal`; the VS medallion sits over the gutter on desktop only.
 */
export default function OffroadCompare() {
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
                Look or Capability?
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(1.9rem,min(4.8vw,6.4vh),3.6rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">A Rugged Look</span> Is Not
              </span>
              <span {...reveal(170, "block")}>
                the Same as <span className="text-flame-500">Capability.</span>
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
              Both are valid — they simply answer different questions. The useful one
              is where the vehicle actually goes.
            </p>
          </div>
        </div>

        {/* ── Comparison ───────────────────────────────────────────── */}
        <div className="relative mt-10 lg:mt-14">
          <div className="grid gap-3 lg:grid-cols-2 lg:gap-8">
            {/* 01 — look */}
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
                      Appearance
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium uppercase leading-tight tracking-[0.03em] text-white/85">
                    Off-Road Look
                  </h3>
                </div>

                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 text-white/40">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
                    <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.4" />
                    <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.4" />
                    <path
                      d="M12 3.8v5.6M12 14.6v5.6M3.8 12h5.6M14.6 12h5.6"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      opacity="0.5"
                    />
                  </svg>
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {look.map((item) => (
                  <li key={item} className="flex gap-3 text-[12.5px] leading-relaxed text-white/45">
                    <Dot />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <span aria-hidden className="mt-6 block h-px w-full bg-white/[0.07]" />

              <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/25">
                Visual change
              </p>
            </article>

            {/* 02 — capability */}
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
                      Function
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium uppercase leading-tight tracking-[0.03em] text-white">
                    Off-Road Capability
                  </h3>
                </div>

                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-flame-500/40 bg-flame-500/[0.08] text-flame-400">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
                    <path
                      d="M3.5 8.5h17l-2.6 7.5H6.1L3.5 8.5Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M7.5 12h9"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      opacity="0.6"
                    />
                    <path
                      d="M12 5.5v-2M9.5 3.9 12 3.5l2.5.4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      opacity="0.5"
                    />
                  </svg>
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {capability.map((item) => (
                  <li key={item} className="flex gap-3 text-[12.5px] leading-relaxed text-white/60">
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <span aria-hidden className="mt-6 block h-px w-full bg-white/[0.07]" />

              <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-flame-300/70">
                Functional change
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
            "mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-ink-900/40 px-5 py-4 sm:flex-row sm:items-center",
          )}
        >
          <p className="max-w-2xl text-[12px] leading-relaxed text-white/45">
            Most builds sit somewhere between the two. Start with tyres and
            suspension, add protection next, and let recovery gear follow the trips
            you actually take.
          </p>

          <Link
            href="/services/alloy-wheels-tyres"
            className="group inline-flex shrink-0 items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
          >
            Wheels &amp; tyres
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
