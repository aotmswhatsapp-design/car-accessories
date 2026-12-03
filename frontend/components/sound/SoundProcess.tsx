"use client";

import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const steps = [
  {
    index: "01",
    title: "Noise Drive",
    copy: "We ride the road you complain about, at the speeds that annoy you, and listen for which zone is loudest.",
  },
  {
    index: "02",
    title: "Strip & Inspect",
    copy: "Trim comes out and panels are tapped. Hollow rings, open service holes and worn seals get recorded.",
  },
  {
    index: "03",
    title: "Clean & Degrease",
    copy: "Nothing sticks to dust. Every surface is wiped, degreased and dried before a sheet goes down.",
  },
  {
    index: "04",
    title: "Layer",
    copy: "Damping, decoupler, absorber — chosen per zone. Rolled down properly so there are no air pockets.",
  },
  {
    index: "05",
    title: "Reseal & Refit",
    copy: "Seals and gaskets go back, clips are renewed, and door drains are checked with a water test.",
  },
  {
    index: "06",
    title: "Road Test",
    copy: "Same road, same speeds, trim fully fitted. Handover includes a list of exactly what was treated.",
  },
];

/**
 * Six-step treatment sequence with a growing connector line. Entrance motion is
 * delegated to `useReveal`.
 */
export default function SoundProcess() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="process"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_10%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-flame-600/12 blur-[130px] animate-glow" />
        <div className="absolute right-[-8%] bottom-[-14%] h-[420px] w-[420px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.4s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Our Process
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Six Steps.</span>
              </span>
              <span {...reveal(150, "block")}>
                No <span className="text-flame-500">Shortcuts.</span>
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
              Most of the work is preparation. If the panel is not clean and the drains are
              not checked, a good material still fails.
            </p>
          </div>
        </div>

        {/* ── Steps ────────────────────────────────────────────────── */}
        <div className="relative mt-10 lg:mt-14">
          <span
            aria-hidden
            className={`absolute left-[7px] top-0 hidden h-full w-px origin-top bg-gradient-to-b from-flame-500/70 via-flame-500/25 to-transparent transition-transform duration-[1600ms] lg:block ${
              revealed ? "scale-y-100" : "scale-y-0"
            }`}
          />

          <ol className="grid gap-3 sm:grid-cols-2 lg:gap-x-10">
            {steps.map((step, index) => (
              <li
                key={step.index}
                {...reveal(
                  120 + index * 80,
                  "group relative flex gap-4 rounded-xl border border-white/[0.08] bg-ink-900/35 p-5 transition-[border-color,background-color] duration-500 hover:border-flame-500/35 hover:bg-ink-800/45 lg:border-0 lg:bg-transparent lg:pl-9 lg:hover:bg-transparent",
                )}
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-6 hidden h-3 w-3 rounded-full border border-flame-500/50 bg-ink-950 transition-colors duration-500 group-hover:border-flame-400 group-hover:bg-flame-500 lg:block"
                />

                <span className="font-display mt-0.5 text-[10px] tracking-[0.3em] text-white/30 transition-colors duration-500 group-hover:text-flame-400">
                  {step.index}
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-[14px] font-medium uppercase leading-snug tracking-[0.06em] text-white/85 transition-colors duration-500 group-hover:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-[12px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60">
                    {step.copy}
                  </p>
                  <span
                    aria-hidden
                    className="mt-4 block h-px w-8 bg-gradient-to-r from-flame-500 to-transparent transition-[width] duration-500 group-hover:w-16"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* ── Footnote ─────────────────────────────────────────────── */}
        <div
          {...reveal(
            620,
            "mt-10 flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between",
          )}
        >
          <p className="text-[12.5px] leading-relaxed text-white/45">
            Send us your car model and the noise you notice most — we will tell you which
            zones are worth treating on that vehicle.
          </p>

          <Link
            href="/services/interior-upgrades"
            className="group/link inline-flex shrink-0 items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
          >
            Interior upgrades
            <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
