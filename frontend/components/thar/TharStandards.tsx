"use client";

import { useReveal } from "@/components/useReveal";

const standards = [
  {
    index: "01",
    title: "Model-Specific Fitment",
    copy: "Variant, year and body style are confirmed before a part is quoted, so brackets and cut-outs actually match.",
  },
  {
    index: "02",
    title: "Suspension Geometry",
    copy: "Caster, pinion angle and bump-stops are checked after a lift, not just the ride height in isolation.",
  },
  {
    index: "03",
    title: "Wiring & Fusing",
    copy: "Lights and accessories get their own relay, fuse and sealed joints, routed clear of heat and moving parts.",
  },
  {
    index: "04",
    title: "Weight & Ratings",
    copy: "Roof and payload limits stay the limit. A heavy bumper or a full rack is planned around them.",
  },
  {
    index: "05",
    title: "Road Test Before Handover",
    copy: "The build is driven and demonstrated — steering, braking, lights and noises included.",
  },
];

/**
 * "Why Hunterz" — the custom-build standards wall. Entrance motion is
 * delegated to `useReveal`; hover motion stays CSS-only.
 */
export default function TharStandards() {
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
                Why Hunterz Car Accessories
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(1.9rem,min(4.8vw,6.4vh),3.6rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">A Build Is Only</span>
              </span>
              <span {...reveal(170, "block")}>
                as Good as Its <span className="text-flame-500">Setup.</span>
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
              The parts are half the job. The other half is whether they were measured for
              this vehicle, installed to spec, and checked on the road.
            </p>
          </div>
        </div>

        {/* ── Standards wall ───────────────────────────────────────── */}
        <div className="mt-10 grid gap-px border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
          {standards.map((standard, index) => (
            <article
              key={standard.index}
              {...reveal(
                120 + index * 70,
                "group relative isolate flex min-h-[210px] flex-col overflow-hidden bg-ink-950 p-5 transition-colors duration-500 hover:bg-ink-900",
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
                  {standard.index}
                </span>

                <span className="grid h-7 w-7 place-items-center rounded-full border border-flame-500/35 transition-colors duration-500 group-hover:border-flame-400 group-hover:bg-flame-500">
                  <span className="h-1.5 w-1.5 rotate-45 bg-flame-400 transition-[scale,background-color] duration-500 group-hover:scale-150 group-hover:bg-ink-950" />
                </span>
              </div>

              <div className="relative mt-9">
                <h3 className="font-display text-[12.5px] font-medium uppercase leading-snug tracking-[0.06em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {standard.title}
                </h3>
                <p className="mt-3 text-[11px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/60">
                  {standard.copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
