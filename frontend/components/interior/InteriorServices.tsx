"use client";

import { useReveal } from "@/components/useReveal";

const areas = [
  {
    index: "01",
    title: "Seat Covers & Upholstery",
    copy: "Tailored covers and re-upholstery in leatherette, fabric or a mix — cut to the seat pattern, not stretched over it.",
    tag: "Seats",
  },
  {
    index: "02",
    title: "Foam Padding & Shaping",
    copy: "Worn foam replaced and re-shaped so the seat supports you instead of sagging after an hour.",
    tag: "Comfort",
  },
  {
    index: "03",
    title: "Ambient & Cabin Lighting",
    copy: "Footwell, door and roof lighting with fused, concealed wiring and a switch that behaves.",
    tag: "Lighting",
  },
  {
    index: "04",
    title: "Floor Mats & Boot Lining",
    copy: "Tailored or layered mats and boot lining that catch dirt and water before they reach the carpet.",
    tag: "Mats",
  },
  {
    index: "05",
    title: "Roof Lining & Trim Repair",
    copy: "Sagging headliners replaced, rattles traced and loose or damaged panels refitted properly.",
    tag: "Trim",
  },
  {
    index: "06",
    title: "Steering & Detail Wraps",
    copy: "Hand-stitched wheel covers, armrest pads and small trim refinished to match the cabin.",
    tag: "Details",
  },
];

/**
 * "Our interior services" — the upgrade categories as oversized numbered plates.
 * Entrance motion is delegated to `useReveal`.
 */
export default function InteriorServices() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="interior-services"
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
        <div className="mx-auto max-w-3xl text-center">
          <div {...reveal(0, "flex items-center justify-center gap-3")}>
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-flame-500/70" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
              Our Interior Services
            </span>
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-flame-500/70" />
          </div>

          <h2 className="font-display mt-5 text-[clamp(1.95rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
            <span {...reveal(90, "block")}>
              <span className="text-shimmer">Everything You Touch,</span>
            </span>
            <span {...reveal(170, "block")}>
              Refinished <span className="text-flame-500">Properly.</span>
            </span>
          </h2>

          <p
            {...reveal(
              250,
              "mx-auto mt-6 max-w-xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
            )}
          >
            Upgrade one thing or refresh the whole cabin. Each piece can be done on its
            own — the finished set just looks more deliberate.
          </p>
        </div>

        {/* ── Upgrade plates ───────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-4">
          {areas.map((area, i) => (
            <article
              key={area.index}
              {...reveal(
                140 + i * 80,
                "group relative flex min-h-[236px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800/70 via-ink-900/50 to-ink-950/40 p-6 transition-[translate,border-color] duration-500 hover:-translate-y-1 hover:border-flame-500/35",
              )}
            >
              {/* ghost index */}
              <span
                aria-hidden
                className="font-display pointer-events-none absolute -bottom-5 right-2 select-none text-[clamp(5rem,9vw,7.5rem)] font-medium leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] transition-[color] duration-700 group-hover:[-webkit-text-stroke:1px_rgba(255,106,18,0.35)]"
              >
                {area.index}
              </span>

              {/* ignition line */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />

              {/* hover bloom */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(120%_100%_at_15%_110%,rgba(255,106,18,0.22),transparent_70%)]"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                  {area.index}
                </span>

                <span className="rounded-full border border-flame-500/30 bg-flame-500/[0.07] px-2.5 py-1 text-[7.5px] font-semibold uppercase tracking-[0.22em] text-flame-300/90 transition-colors duration-500 group-hover:border-flame-500/55 group-hover:text-flame-300">
                  {area.tag}
                </span>
              </div>

              <div className="relative mt-11 max-w-[86%]">
                <h3 className="font-display text-[clamp(1.15rem,2vw,1.45rem)] font-medium uppercase leading-tight tracking-[0.03em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {area.title}
                </h3>
                <p className="mt-3 text-[12.5px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60">
                  {area.copy}
                </p>
                <span
                  aria-hidden
                  className="mt-5 block h-px w-10 bg-gradient-to-r from-flame-500 to-transparent transition-[width] duration-500 group-hover:w-16"
                />
              </div>
            </article>
          ))}
        </div>

        {/* ── Footer rail ──────────────────────────────────────────── */}
        <div
          {...reveal(
            640,
            "mt-10 flex flex-col items-center justify-center gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:gap-6 sm:text-left",
          )}
        >
          <span className="flex items-center gap-2.5 text-[8px] font-semibold uppercase tracking-[0.26em] text-flame-300/90">
            <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
            Materials and patterns chosen with you
          </span>
          <a
            href="#enquiry"
            className="group inline-flex items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-white/50 transition-colors duration-300 hover:text-flame-300"
          >
            Discuss your cabin
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
