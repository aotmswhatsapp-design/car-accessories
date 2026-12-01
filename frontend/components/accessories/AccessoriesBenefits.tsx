"use client";

import { useReveal } from "@/components/useReveal";

const benefits = [
  {
    index: "01",
    title: "Vehicle-Specific Fit",
    copy: "Parts are chosen for your model and year, so clips, contours and gaps line up instead of being forced.",
  },
  {
    index: "02",
    title: "A Cleaner Cabin",
    copy: "Mats and liners catch what shoes bring in, which is where most interior wear starts.",
  },
  {
    index: "03",
    title: "Safer Parking",
    copy: "A camera and sensors remove the guesswork from kerbs, gateposts and tight basement ramps.",
  },
  {
    index: "04",
    title: "Charging Done Properly",
    copy: "Fused, rated wiring means phones and devices charge without heat, flicker or a flat battery.",
  },
  {
    index: "05",
    title: "Load Without Damage",
    copy: "Racks and carriers kept inside the roof rating carry more without marking panels or the paint.",
  },
  {
    index: "06",
    title: "Value That Holds",
    copy: "Undamaged carpets, seats and trim are what a buyer checks — and what they pay for.",
  },
];

/**
 * "Why accessories" — six benefit cards. Entrance motion is delegated to
 * `useReveal`; hover motion stays CSS-only.
 */
export default function AccessoriesBenefits() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="benefits"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_6%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-flame-600/12 blur-[130px] animate-glow" />
        <div className="absolute right-[-8%] top-[-12%] h-[420px] w-[420px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.6s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Why Accessories?
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.4vw,7vh),4.3rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Small Parts.</span>
              </span>
              <span {...reveal(150, "block")}>Daily</span>
              <span {...reveal(210, "block text-flame-500")}>Difference.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pb-1">
            <p
              {...reveal(
                250,
                "max-w-sm text-[14px] leading-relaxed text-white/55 sm:text-[15px] lg:ml-auto",
              )}
            >
              Accessories do not change what the car is. They decide how easy it is to
              live with — every day, in the same traffic.
            </p>
          </div>
        </div>

        {/* ── Benefit cards ────────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-4">
          {benefits.map((benefit, i) => (
            <article
              key={benefit.index}
              {...reveal(
                120 + i * 70,
                "group relative flex min-h-[228px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800/80 via-ink-900/55 to-ink-950/40 p-5 transition-[translate,border-color] duration-500 hover:-translate-y-1.5 hover:border-flame-500/35",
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
                  {benefit.index}
                </span>

                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-flame-500/35 text-flame-400 transition-[rotate,background-color,border-color] duration-500 group-hover:rotate-90 group-hover:border-flame-400 group-hover:bg-flame-500">
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-dashed border-flame-500/30 animate-orbit-slow"
                  />
                  <span className="relative h-1.5 w-1.5 rotate-45 bg-flame-400 transition-colors duration-500 group-hover:bg-ink-950" />
                </span>
              </div>

              <div className="relative mt-10">
                <h3 className="font-display text-[16px] font-medium uppercase leading-tight tracking-[0.04em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[12px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60">
                  {benefit.copy}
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
