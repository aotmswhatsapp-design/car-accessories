"use client";

import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const panels = [
  {
    index: "01",
    tech: "Surface protection",
    title: "Ceramic Coating",
    points: [
      "Enhances gloss",
      "Provides hydrophobic properties",
      "Helps resist environmental contaminants",
      "Makes cleaning easier",
      "Provides surface-level protection",
      "Does not provide the same physical impact protection as PPF",
    ],
    highlight: true,
  },
  {
    index: "02",
    tech: "Physical protection",
    title: "Paint Protection Film",
    points: [
      "Creates a physical protective layer",
      "Helps protect against stone chips and road debris",
      "Helps reduce certain scratches and surface damage",
      "Selected films may offer self-healing properties",
      "Designed primarily for physical paint protection",
    ],
    highlight: false,
  },
];

function Check() {
  return (
    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-flame-500/45 text-flame-400">
      <svg viewBox="0 0 12 12" fill="none" aria-hidden className="h-2 w-2">
        <path
          d="M2 6.4 4.8 9 10 3.2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Dot() {
  return (
    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-white/20 text-white/60">
      <span className="h-1 w-1 rounded-full bg-current" />
    </span>
  );
}

/**
 * "Ceramic coating or PPF" — the two protection technologies side by side.
 * Entrance motion is delegated to `useReveal`; hover motion stays CSS-only.
 */
export default function CeramicCompare() {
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
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:68px_68px] [mask-image:radial-gradient(110%_90%_at_85%_35%,black_0%,transparent_72%)]" />

        <div className="absolute right-[-6%] top-1/3 h-[420px] w-[420px] rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -left-20 bottom-0 h-[320px] w-[320px] rounded-full bg-flame-500/[0.08] blur-[130px] animate-glow [animation-delay:3s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="mx-auto max-w-3xl text-center">
          <div {...reveal(0, "flex items-center justify-center gap-3")}>
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-flame-500/70" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
              Know the Difference
            </span>
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-flame-500/70" />
          </div>

          <h2 className="font-display mt-5 text-[clamp(1.9rem,min(4.9vw,6.6vh),3.7rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
            <span {...reveal(90, "block")}>
              <span className="text-shimmer">Ceramic Coating</span> or PPF
            </span>
            <span {...reveal(170, "block")}>
              What Does <span className="text-flame-500">Your Car Need?</span>
            </span>
          </h2>

          <p
            {...reveal(
              250,
              "mx-auto mt-6 max-w-xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
            )}
          >
            Ceramic coating and Paint Protection Film are designed for different
            protection requirements.
          </p>
        </div>

        {/* ── Panels ───────────────────────────────────────────────── */}
        <div className="relative mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-5">
          {panels.map((panel) => (
            <article
              key={panel.title}
              {...reveal(
                160 + (panel.highlight ? 0 : 80),
                `group relative overflow-hidden rounded-2xl border p-6 transition-[translate,border-color] duration-500 hover:-translate-y-1 sm:p-7 ${
                  panel.highlight
                    ? "border-flame-500/30 bg-gradient-to-br from-flame-600/[0.10] via-ink-900/60 to-ink-950/50 hover:border-flame-500/50"
                    : "border-white/10 bg-gradient-to-br from-ink-800/70 via-ink-900/50 to-ink-950/40 hover:border-white/20"
                }`,
              )}
            >
              {/* ignition line */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />

              {/* hover bloom */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(120%_100%_at_50%_120%,rgba(255,106,18,0.16),transparent_70%)]"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="text-[8px] font-semibold uppercase tracking-[0.28em] text-flame-400/90">
                    {panel.index} · {panel.tech}
                  </p>
                  <h3 className="font-display mt-2.5 text-[clamp(1.3rem,2.5vw,1.75rem)] font-medium uppercase leading-none tracking-[0.02em] text-white/90 transition-colors duration-500 group-hover:text-white">
                    {panel.title}
                  </h3>
                </div>

                <span
                  className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
                    panel.highlight
                      ? "border-flame-500/40 text-flame-400 group-hover:bg-flame-500/10"
                      : "border-white/15 text-white/55 group-hover:border-white/30"
                  }`}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-dashed border-flame-500/25 animate-orbit-slow"
                  />
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="relative h-4 w-4">
                    {panel.highlight ? (
                      <path
                        d="M12 3.5c3.4 3.8 5.5 6.6 5.5 9.2a5.5 5.5 0 1 1-11 0c0-2.6 2.1-5.4 5.5-9.2Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    ) : (
                      <path
                        d="M12 3 19 6v5.4c0 4.3-2.9 7.7-7 9.1-4.1-1.4-7-4.8-7-9.1V6l7-3Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    )}
                  </svg>
                </span>
              </div>

              <ul className="relative mt-7 border-t border-white/[0.08]">
                {panel.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 border-b border-white/[0.06] py-3.5 text-[12.5px] leading-relaxed text-white/55 transition-colors duration-500 last:border-b-0 group-hover:text-white/70"
                  >
                    {panel.highlight ? <Check /> : <Dot />}
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {!panel.highlight && (
                <Link
                  href="/services/paint-protection-film"
                  className="group/link relative mt-5 inline-flex items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
                >
                  Explore PPF
                  <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                    ↗
                  </span>
                </Link>
              )}
            </article>
          ))}

          {/* VS medallion */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          >
            <span className="font-display relative grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-ink-950 text-[11px] tracking-[0.12em] text-white/70 shadow-[0_18px_40px_-18px_rgba(0,0,0,1)]">
              <span
                aria-hidden
                className="absolute inset-0 rounded-full border border-dashed border-flame-500/40 animate-orbit-slow"
              />
              VS
            </span>
          </div>
        </div>

        {/* ── Decision note ────────────────────────────────────────── */}
        <div
          {...reveal(
            360,
            "mt-5 flex flex-col items-start gap-3 border border-white/10 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5",
          )}
        >
          <p className="flex items-center gap-2.5 text-[8px] font-semibold uppercase tracking-[0.26em] text-flame-300/90">
            <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
            Not sure which protection is right?
          </p>

          <a
            href="#enquiry"
            className="group inline-flex items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-white/55 transition-colors duration-300 hover:text-flame-300"
          >
            Speak with the Hunterz team
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
