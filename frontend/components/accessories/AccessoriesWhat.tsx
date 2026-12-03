"use client";

import { useReveal } from "@/components/useReveal";

const effects = [
  {
    index: "01",
    title: "Protection Where You Step",
    copy: "Mats and liners take the mud, grit and wet shoes so the carpet underneath does not.",
    icon: (
      <>
        <path
          d="M5 6.5h14v11H5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M8 9.5h8M8 12h8M8 14.5h8"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.65"
        />
      </>
    ),
  },
  {
    index: "02",
    title: "Eyes Around the Car",
    copy: "Reverse cameras, dash cams and sensors turn blind spots into something you can see.",
    icon: (
      <>
        <rect
          x="3.5"
          y="7.5"
          width="12"
          height="9"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M15.5 11.2 20.5 8.5v7l-5-2.7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="9.5" cy="12" r="2" stroke="currentColor" strokeWidth="1.3" />
      </>
    ),
  },
  {
    index: "03",
    title: "Power & Connection",
    copy: "Chargers, cables and inverters sized for what is plugged in and how long it runs.",
    icon: (
      <>
        <path
          d="M9 3.5v4M15 3.5v4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M6.5 7.5h11v4.5a5.5 5.5 0 0 1-11 0V7.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 17.5v3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    index: "04",
    title: "Carrying More",
    copy: "Racks, carriers and organisers add capacity without damaging the roof or the trim.",
    icon: (
      <>
        <path
          d="M3.5 9.5h17v9h-17z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M7 9.5v9M17 9.5v9"
          stroke="currentColor"
          strokeWidth="1.3"
          opacity="0.6"
        />
        <path
          d="M6 9.5 8.5 4h7L18 9.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

/**
 * "What car accessories change" — a joined hairline wall. Entrance motion is
 * delegated to `useReveal`.
 */
export default function AccessoriesWhat() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="what"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(120%_85%_at_50%_0%,black_0%,transparent_74%)]" />

        <div className="absolute left-1/2 top-[-16%] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -left-20 bottom-0 h-[340px] w-[340px] rounded-full bg-flame-500/10 blur-[130px] animate-glow [animation-delay:2.8s]" />
        <div className="absolute -right-24 bottom-[10%] h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:4.2s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Understanding Accessories
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(1.9rem,min(4.8vw,6.4vh),3.6rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">What Do Car</span>
              </span>
              <span {...reveal(170, "block")}>
                Accessories <span className="text-flame-500">Change?</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pb-1">
            <p
              {...reveal(
                250,
                "max-w-sm text-[13.5px] leading-relaxed text-white/55 sm:text-[14.5px] lg:ml-auto",
              )}
            >
              Four kinds of part do most of the work: what you step on, what you can see,
              what you plug in and what you carry.
            </p>

            <p
              {...reveal(
                320,
                "mt-4 max-w-sm border-t border-white/10 pt-4 text-[12.5px] leading-relaxed text-white/40 lg:ml-auto",
              )}
            >
              None of it changes the engine. All of it changes how the car copes with a
              normal week in Vijayawada traffic.
            </p>
          </div>
        </div>

        {/* ── Effects wall ─────────────────────────────────────────── */}
        <div className="mt-10 grid gap-px border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {effects.map((effect, index) => (
            <article
              key={effect.index}
              {...reveal(
                120 + index * 80,
                "group relative isolate flex min-h-[214px] flex-col overflow-hidden bg-ink-950 p-5 transition-colors duration-500 hover:bg-ink-900 sm:p-6",
              )}
            >
              {/* hover glow */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(130%_110%_at_50%_120%,rgba(255,106,18,0.24),transparent_70%)]"
              />

              {/* ignition line */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />

              <div className="relative flex items-start justify-between">
                <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                  {effect.index}
                </span>

                <span className="relative grid h-8 w-8 place-items-center rounded-full border border-flame-500/35 text-flame-400 transition-colors duration-500 group-hover:border-flame-400 group-hover:bg-flame-500 group-hover:text-ink-950">
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-dashed border-flame-500/25 animate-orbit-slow"
                  />
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="relative h-4 w-4">
                    {effect.icon}
                  </svg>
                </span>
              </div>

              <div className="relative mt-10">
                <h3 className="font-display text-[13px] font-medium uppercase leading-snug tracking-[0.06em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {effect.title}
                </h3>
                <p className="mt-3 text-[11.5px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/60">
                  {effect.copy}
                </p>
                <span
                  aria-hidden
                  className="mt-5 block h-px w-10 bg-gradient-to-r from-flame-500 to-transparent transition-[width] duration-500 group-hover:w-16"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
