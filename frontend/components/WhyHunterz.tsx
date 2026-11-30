"use client";

import { useReveal } from "@/components/useReveal";

const reasons = [
  {
    index: "01",
    title: "Premium Products",
    copy: "Carefully selected automotive products from recognized brands, chosen for quality, performance and reliability.",
  },
  {
    index: "02",
    title: "Professional Installation",
    copy: "Experienced technicians and proper installation practices for a clean, precise and reliable finish.",
  },
  {
    index: "03",
    title: "Personalized Solutions",
    copy: "Recommendations based on your vehicle, usage, preferences and individual goals.",
  },
  {
    index: "04",
    title: "Complete Automotive Care",
    copy: "Protection, styling, comfort, technology and customization — all under one roof.",
  },
];

const values = ["Quality", "Precision", "Experience", "Detail"];

/**
 * "Why Hunterz" — the four reasons panel.
 * Entrance motion is delegated to `useReveal`; hover motion stays CSS-only
 * (lift, ignition line, orbiting ring, rotating plus, flame glow).
 */
export default function WhyHunterz() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="why"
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

            <h2 className="font-display mt-5 text-[clamp(2.1rem,min(5.8vw,7.4vh),4.6rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">The Difference</span>
              </span>
              <span {...reveal(170, "block")}>
                Is in the <span className="text-flame-500">Detail.</span>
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
              Your vehicle deserves more than a product. It deserves the right product,
              the right installation and the right attention to detail.
            </p>
          </div>
        </div>

        {/* ── Reason cards ─────────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {reasons.map((reason, i) => (
            <article
              key={reason.index}
              {...reveal(
                120 + i * 80,
                "group relative flex min-h-[268px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800/80 via-ink-900/55 to-ink-950/40 p-5 transition-[translate,border-color,background-color] duration-500 hover:-translate-y-1.5 hover:border-flame-500/35",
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
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(125%_105%_at_50%_120%,rgba(255,106,18,0.22),transparent_70%)]"
              />

              {/* sheen */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-[1400ms] group-hover:translate-x-full"
              />

              <div className="relative flex items-start justify-between">
                <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                  {reason.index}
                </span>

                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-flame-500/35 text-flame-400 transition-[rotate,background-color,border-color,color] duration-500 group-hover:rotate-90 group-hover:border-flame-400 group-hover:bg-flame-500 group-hover:text-ink-950">
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-dashed border-flame-500/30 animate-orbit-slow"
                  />
                  <span className="relative text-[13px] leading-none">+</span>
                </span>
              </div>

              <div className="relative mt-10">
                <h3 className="font-display text-[17px] font-medium uppercase leading-tight tracking-[0.04em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {reason.title}
                </h3>
                <p className="mt-3 min-h-[59px] text-[12px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60">
                  {reason.copy}
                </p>
                <span
                  aria-hidden
                  className="mt-5 block h-px w-10 bg-gradient-to-r from-flame-500 to-transparent transition-[width] duration-500 group-hover:w-16"
                />
              </div>
            </article>
          ))}
        </div>

        {/* ── Values rail ──────────────────────────────────────────── */}
        <div
          {...reveal(520, "mt-12 flex items-center gap-4 sm:gap-6")}
        >
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-white/12" />

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {values.map((value, i) => (
              <span key={value} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/50" />
                )}
                <span className="text-[8px] font-semibold uppercase tracking-[0.32em] text-white/35">
                  {value}
                </span>
              </span>
            ))}
          </div>

          <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-white/12" />
        </div>
      </div>
    </section>
  );
}