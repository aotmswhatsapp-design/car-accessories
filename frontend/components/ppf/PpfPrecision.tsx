"use client";

import { useReveal } from "@/components/useReveal";

const standards = [
  {
    index: "01",
    title: "Professional Surface Preparation",
    copy: "Thorough preparation before film application.",
  },
  {
    index: "02",
    title: "Precision Film Installation",
    copy: "Careful positioning across contours and panels.",
  },
  {
    index: "03",
    title: "Clean Edge & Panel Finishing",
    copy: "Attention to visible edges and transitions.",
  },
  {
    index: "04",
    title: "Premium Product Selection",
    copy: "Options suited to different protection requirements.",
  },
];

/**
 * "Precision installation" — the Hunterz standards wall. Entrance motion is
 * delegated to `useReveal`; hover motion stays CSS-only.
 */
export default function PpfPrecision() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="precision"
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
                Why Hunterz
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5vw,6.6vh),3.9rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Precision</span> Installation.
              </span>
              <span {...reveal(170, "block text-flame-500")}>Premium Finish.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pb-1">
            <p
              {...reveal(
                250,
                "max-w-sm text-[14px] leading-relaxed text-white/55 sm:text-[15px] lg:ml-auto",
              )}
            >
              A premium PPF result depends on the film, surface preparation and
              installation. Hunterz focuses on a clean application process and
              detail-oriented finishing.
            </p>
          </div>
        </div>

        {/* ── Standards wall ───────────────────────────────────────── */}
        <div className="mt-10 grid gap-px border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {standards.map((standard, index) => (
            <article
              key={standard.index}
              {...reveal(
                120 + index * 80,
                "group relative isolate flex min-h-[196px] flex-col overflow-hidden bg-ink-950 p-5 transition-colors duration-500 hover:bg-ink-900 sm:p-6",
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

              <div className="relative mt-10">
                <h3 className="font-display text-[13px] font-medium uppercase leading-snug tracking-[0.06em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {standard.title}
                </h3>
                <p className="mt-3 text-[11.5px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/60">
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
