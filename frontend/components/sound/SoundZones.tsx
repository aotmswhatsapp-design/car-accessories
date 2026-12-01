"use client";

import { useReveal } from "@/components/useReveal";

const zones = [
  {
    index: "01",
    tag: "Mass + absorb",
    title: "Doors",
    copy: "Outer skin damped, service holes sealed, absorber behind the trim panel. The most noticed panel in the car.",
  },
  {
    index: "02",
    tag: "Mass",
    title: "Floor Pans",
    copy: "Damping across the footwells and under the seats, where tyre and exhaust noise enters the cabin.",
  },
  {
    index: "03",
    tag: "Barrier",
    title: "Wheel Arches",
    copy: "Arch liners and inner arch treated from inside — the main path for tread roar on rough tarmac.",
  },
  {
    index: "04",
    tag: "Mass",
    title: "Roof & Pillars",
    copy: "Damped to stop drumming in rain and heat transfer through the roof, with the headliner refitted cleanly.",
  },
  {
    index: "05",
    tag: "Absorb",
    title: "Boot & Tailgate",
    copy: "Hatchbacks and SUVs amplify noise here. Absorber in the spare wheel well and on the tailgate skin.",
  },
  {
    index: "06",
    tag: "Barrier",
    title: "Firewall & Bonnet",
    copy: "Engine-side treatment for diesel clatter and drone, without blocking service access or airflow.",
  },
];

/**
 * "Treatment zones" — six plates with a ghost index and the layer type used.
 * Entrance motion is delegated to `useReveal`.
 */
export default function SoundZones() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="zones"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_10%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-flame-600/12 blur-[130px] animate-glow" />
        <div className="absolute right-[-8%] top-[-12%] h-[420px] w-[420px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.6s]" />
        <div className="absolute left-[42%] bottom-[-18%] h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:4s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Treatment Zones
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.8vh),4.2rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Where the Quiet</span>
              </span>
              <span {...reveal(150, "block")}>
                Actually <span className="text-flame-500">Comes From.</span>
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
              Each zone takes a different layer. Treating the whole car the same way is how
              people end up with weight and no difference.
            </p>
          </div>
        </div>

        {/* ── Zone plates ──────────────────────────────────────────── */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {zones.map((zone, index) => (
            <article
              key={zone.index}
              {...reveal(
                120 + index * 70,
                "group relative isolate flex min-h-[206px] flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-900/40 p-5 transition-[translate,border-color,background-color] duration-500 hover:-translate-y-1 hover:border-flame-500/35 hover:bg-ink-800/50",
              )}
            >
              {/* ghost index */}
              <span
                aria-hidden
                className="font-display pointer-events-none absolute -right-2 -top-5 select-none text-[86px] font-semibold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-flame-500/10 [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]"
              >
                {zone.index}
              </span>

              {/* ignition line */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />

              <div className="relative flex items-center gap-3">
                <span className="font-display text-[9px] tracking-[0.3em] text-white/30 transition-colors duration-500 group-hover:text-flame-400">
                  {zone.index}
                </span>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-[7px] font-semibold uppercase tracking-[0.2em] text-white/35 transition-colors duration-500 group-hover:border-flame-500/40 group-hover:text-flame-300">
                  {zone.tag}
                </span>
              </div>

              <div className="relative mt-auto pt-10">
                <h3 className="font-display text-[17px] font-medium uppercase leading-tight tracking-[0.03em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {zone.title}
                </h3>
                <p className="mt-3 text-[12px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60">
                  {zone.copy}
                </p>
                <span
                  aria-hidden
                  className="mt-4 block h-px w-8 bg-gradient-to-r from-flame-500 to-transparent transition-[width] duration-500 group-hover:w-14"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
