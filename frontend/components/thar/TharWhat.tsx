"use client";

import { useReveal } from "@/components/useReveal";

const effects = [
  {
    index: "01",
    title: "Clearance That Works",
    copy: "Suspension and tyre changes raise the body only as far as the geometry and the rules allow.",
    icon: (
      <>
        <path
          d="M3.5 16.5h17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M6 16.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm8 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M8 12.2 10.5 8h3l2.5 4.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    index: "02",
    title: "Armour Where It Hits",
    copy: "Bumpers, sliders and underbody plates take the contact so panels and sills do not.",
    icon: (
      <>
        <path
          d="M12 3.5 19.5 6v6.2c0 4-3.1 7.2-7.5 8.3-4.4-1.1-7.5-4.3-7.5-8.3V6L12 3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M8.8 12.2 11 14.4l4.4-4.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
      </>
    ),
  },
  {
    index: "03",
    title: "Light for the Trail",
    copy: "Auxiliary lighting aimed and switched properly, so the road ahead is lit without blinding others.",
    icon: (
      <>
        <circle cx="9" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M9 4.2v1.8M9 18v1.8M3.6 12h1.8M12.6 12h1.8M5.2 8.2l1.3 1.3M11.5 14.5l1.3 1.3M5.2 15.8l1.3-1.3M11.5 9.5l1.3-1.3"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path d="M16 10.5 20.5 9v6L16 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </>
    ),
  },
  {
    index: "04",
    title: "Load & Recovery",
    copy: "Racks, mounts and recovery points chosen for the weight the vehicle will actually carry.",
    icon: (
      <>
        <path
          d="M4 8.5h16v9H4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M4 12.5h16M9 8.5v9M15 8.5v9"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.55"
        />
        <path
          d="M7 8.5 9 4.5h6l2 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

/**
 * "What a build changes" — a joined hairline wall. Entrance motion is
 * delegated to `useReveal`.
 */
export default function TharWhat() {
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
                Understanding Thar Mods
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(1.9rem,min(4.8vw,6.4vh),3.6rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">What Does a</span>
              </span>
              <span {...reveal(170, "block")}>
                Build <span className="text-flame-500">Change?</span>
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
              Four things decide whether a modified Thar is better or just louder:
              clearance, protection, light and load.
            </p>

            <p
              {...reveal(
                320,
                "mt-4 max-w-sm border-t border-white/10 pt-4 text-[12.5px] leading-relaxed text-white/40 lg:ml-auto",
              )}
            >
              Everything else — graphics, exhaust notes, wheel colour — is a choice. These
              four are the ones that change what the vehicle can do.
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
