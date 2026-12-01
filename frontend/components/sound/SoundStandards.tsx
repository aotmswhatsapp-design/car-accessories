"use client";

import { useReveal } from "@/components/useReveal";

const standards = [
  {
    index: "01",
    title: "Weight Budgeted",
    copy: "Added mass is planned per panel. Damping the floor of a hatchback with the same sheet as a door skin is how cars get heavy and slow.",
  },
  {
    index: "02",
    title: "Layer Order Right",
    copy: "Damp the panel, decouple, then absorb. Foam straight onto bare metal does almost nothing at highway speed.",
  },
  {
    index: "03",
    title: "Trim & Airbags Safe",
    copy: "Nothing goes over a curtain airbag path, a sensor, or a seat rail. Factory hardware goes back where it came from.",
  },
  {
    index: "04",
    title: "Drains Left Clear",
    copy: "Door drain holes, sunroof tubes and floor bungs stay open. Sealed for sound, never sealed for water.",
  },
  {
    index: "05",
    title: "Road Tested",
    copy: "Every build goes back onto the same stretch of road it was measured on, with the trim fully refitted.",
  },
];

/**
 * "How Hunterz does it" — five hairline cells. Entrance motion is delegated to
 * `useReveal`.
 */
export default function SoundStandards() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="standards"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_90%_0%,black_0%,transparent_74%)]" />

        <div className="absolute right-[-10%] top-0 h-[400px] w-[400px] rounded-full bg-flame-600/14 blur-[140px] animate-glow" />
        <div className="absolute -left-24 bottom-[-10%] h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.6s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Our Standard
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Quiet, Without</span>
              </span>
              <span {...reveal(150, "block")}>
                the <span className="text-flame-500">Compromises.</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pb-1">
            <p
              {...reveal(
                240,
                "max-w-sm text-[14px] leading-relaxed text-white/55 sm:text-[15px] lg:ml-auto",
              )}
            >
              Sound proofing goes wrong in ways that are easy to miss. These are the five
              things every Hunterz build is checked against before handover.
            </p>
          </div>
        </div>

        {/* ── Standards wall ───────────────────────────────────────── */}
        <div className="mt-10 grid gap-px border border-white/10 bg-white/[0.07] lg:mt-12 lg:grid-cols-5">
          {standards.map((standard, index) => (
            <article
              key={standard.index}
              {...reveal(
                120 + index * 70,
                "group relative isolate overflow-hidden bg-ink-950 p-5 transition-colors duration-500 hover:bg-ink-900 lg:min-h-[268px] lg:p-6",
              )}
            >
              {/* hover bloom */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(130%_110%_at_50%_120%,rgba(255,106,18,0.22),transparent_70%)]"
              />

              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                  {standard.index}
                </span>
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rotate-45 bg-flame-500/40 transition-[rotate,background-color] duration-500 group-hover:rotate-[135deg] group-hover:bg-flame-400"
                />
              </div>

              <h3 className="font-display mt-8 text-[13px] font-medium uppercase leading-snug tracking-[0.06em] text-white/85 transition-colors duration-500 group-hover:text-white">
                {standard.title}
              </h3>

              <p className="mt-3 text-[11.5px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/60">
                {standard.copy}
              </p>

              <span
                aria-hidden
                className="mt-5 block h-px w-9 bg-gradient-to-r from-flame-500 to-transparent transition-[width] duration-500 group-hover:w-16"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
