"use client";

import { useReveal } from "@/components/useReveal";

const fits = [
  {
    index: "01",
    title: "Daily Commuters",
    copy: "The twenty-minute drive is where noise fatigue builds. Doors and floor give the biggest daily gain.",
  },
  {
    index: "02",
    title: "Highway Tourers",
    copy: "Constant-speed roar and wind. Arch and door treatment matters more than the firewall here.",
  },
  {
    index: "03",
    title: "Audio Upgrades",
    copy: "Fewer rattles and a quieter floor let the same system play cleaner at a lower volume.",
  },
  {
    index: "04",
    title: "Older Cars",
    copy: "Worn seals and loose clips are often half the noise. Fixing those comes before adding mass.",
  },
  {
    index: "05",
    title: "Family SUVs",
    copy: "Big cabins amplify rear-axle noise. Boot, arches and rear floor carry most of the work.",
  },
];

/**
 * "Who it suits" — five tiles with a travelling glow line. Entrance motion is
 * delegated to `useReveal`.
 */
export default function SoundFit() {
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
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_90%_0%,black_0%,transparent_74%)]" />

        <div className="absolute right-[-10%] top-0 h-[400px] w-[400px] rounded-full bg-flame-600/14 blur-[140px] animate-glow" />
        <div className="absolute -left-24 bottom-[-12%] h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.6s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Where It Fits
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Right for Your</span>
              </span>
              <span {...reveal(150, "block")}>
                <span className="text-flame-500">Kind of Driving.</span>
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
              The same treatment does not suit every car. What you drive and how you drive it
              decides which zones are worth the material.
            </p>
          </div>
        </div>

        {/* ── Tiles ────────────────────────────────────────────────── */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {fits.map((fit, index) => (
            <article
              key={fit.index}
              {...reveal(
                120 + index * 70,
                "group relative isolate flex min-h-[196px] flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-900/35 p-5 transition-[translate,border-color,background-color] duration-500 hover:-translate-y-1 hover:border-flame-500/35 hover:bg-ink-800/45",
              )}
            >
              {/* travelling glow */}
              <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <span
                  className="absolute inset-x-0 top-0 h-px animate-tile-glow bg-gradient-to-r from-transparent via-flame-400 to-transparent"
                  style={{ animationDelay: `${index * 2.6}s` }}
                />
              </span>

              {/* ghost index */}
              <span
                aria-hidden
                className="font-display pointer-events-none absolute -right-1 -top-4 select-none text-[72px] font-semibold leading-none text-white/[0.04] [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]"
              >
                {fit.index}
              </span>

              <span className="relative font-display text-[9px] tracking-[0.3em] text-white/30 transition-colors duration-500 group-hover:text-flame-400">
                {fit.index}
              </span>

              <div className="relative mt-auto pt-10">
                <h3 className="font-display text-[15.5px] font-medium uppercase leading-tight tracking-[0.03em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {fit.title}
                </h3>
                <p className="mt-3 max-w-[34ch] text-[12px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60">
                  {fit.copy}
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
