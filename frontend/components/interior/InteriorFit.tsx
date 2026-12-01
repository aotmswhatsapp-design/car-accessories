"use client";

import { useReveal } from "@/components/useReveal";

const fits = [
  {
    index: "01",
    title: "Daily Commuters",
    copy: "Support and cleanliness for the seat you sit in twice a day, every day.",
  },
  {
    index: "02",
    title: "Family Cars & SUVs",
    copy: "Wipe-clean surfaces and mats that survive children, snacks and wet shoes.",
  },
  {
    index: "03",
    title: "Touring & Highway Cars",
    copy: "Long-distance comfort, less road noise and lighting that does not glare.",
  },
  {
    index: "04",
    title: "Executive & Chauffeur Use",
    copy: "Tailored upholstery and trim that look deliberate when a passenger opens the door.",
  },
  {
    index: "05",
    title: "Older Cars Needing a Refresh",
    copy: "Worn seats, sagging lining and tired trim brought back without changing the car.",
  },
];

/**
 * "Who an interior upgrade suits" — five use-case tiles. Entrance motion is
 * delegated to `useReveal`; the travelling glow lives on an inner span so it
 * cannot override the card's own `animate-rise`.
 */
export default function InteriorFit() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="fit"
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

      <div className="mx-auto w-full max-w-4xl px-6 text-center lg:px-10">
        <div {...reveal(0, "flex items-center justify-center gap-3")}>
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-flame-500/70" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
            Who It Suits
          </span>
          <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-flame-500/70" />
        </div>

        <h2 className="font-display mt-5 text-[clamp(1.9rem,min(5vw,6.6vh),3.7rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
          <span {...reveal(90, "block")}>
            <span className="text-shimmer">Comfort for Every</span>
          </span>
          <span {...reveal(170, "block")}>
            Kind of <span className="text-flame-500">Journey.</span>
          </span>
        </h2>

        <p
          {...reveal(
            250,
            "mx-auto mt-6 max-w-xl text-[13.5px] leading-relaxed text-white/55 sm:text-[14.5px]",
          )}
        >
          A family car and a touring car need different things from the same cabin. Both
          start with seats that still support you at the end of the day.
        </p>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-4">
          {fits.map((fit, index) => (
            <article
              key={fit.index}
              {...reveal(
                120 + index * 70,
                "group relative isolate flex min-h-[200px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-ink-800/60 to-ink-950/40 p-5 hover:border-flame-500/35",
              )}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 animate-tile-glow"
                style={{ animationDelay: `${index * 2.6}s` }}
              >
                <span className="absolute inset-0 [background:radial-gradient(170%_130%_at_50%_0%,rgba(255,106,18,0.16),transparent_70%)]" />
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/80 to-transparent" />
              </span>

              <span className="relative font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                {fit.index}
              </span>

              <div className="relative mt-8">
                <h3 className="font-display text-[12.5px] font-medium uppercase leading-snug tracking-[0.08em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {fit.title}
                </h3>
                <p className="mt-3 text-[11px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/60">
                  {fit.copy}
                </p>
              </div>

              <div className="relative mt-auto pt-6">
                <span
                  aria-hidden
                  className="block h-px w-8 bg-gradient-to-r from-flame-500 to-transparent transition-[width] duration-500 group-hover:w-14"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
