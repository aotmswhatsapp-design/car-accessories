"use client";

import { useReveal } from "@/components/useReveal";

const steps = [
  {
    index: "01",
    title: "Vehicle & Fitment Check",
    copy: "We inspect the car, confirm wheel fitment requirements and check the condition of the existing tyres.",
  },
  {
    index: "02",
    title: "Requirement & Selection",
    copy: "Wheel and tyre options are shortlisted around your use, budget and preferred look.",
  },
  {
    index: "03",
    title: "Mounting",
    copy: "Tyres are mounted on the wheels with care for the rim finish and any pressure sensors.",
  },
  {
    index: "04",
    title: "Balancing",
    copy: "Each wheel and tyre assembly is balanced to reduce vibration at speed.",
  },
  {
    index: "05",
    title: "Alignment & Torque",
    copy: "Geometry is checked and fasteners are torqued to the vehicle's specification.",
  },
  {
    index: "06",
    title: "Final Road Test",
    copy: "Pressures are set and the car is driven to confirm a smooth, straight result.",
  },
];

/**
 * "Our process" — a six-stage fitment timeline. The connector draws itself once
 * via `animate-line-grow`; entrance motion is delegated to `useReveal`.
 */
export default function WheelsProcess() {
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
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(120%_80%_at_50%_0%,black_0%,transparent_72%)]" />

        <div className="absolute left-1/2 top-[-18%] h-[380px] w-[560px] -translate-x-1/2 rounded-full bg-flame-600/10 blur-[140px] animate-glow" />
        <div className="absolute -left-24 bottom-[-10%] h-[300px] w-[300px] rounded-full bg-flame-500/[0.08] blur-[130px] animate-glow [animation-delay:3.2s]" />
        <div className="absolute -right-20 bottom-0 h-[320px] w-[320px] rounded-full bg-flame-500/[0.08] blur-[130px] animate-glow [animation-delay:4.6s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="mx-auto max-w-3xl text-center">
          <div {...reveal(0, "flex items-center justify-center gap-3")}>
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-flame-500/70" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
              Our Process
            </span>
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-flame-500/70" />
          </div>

          <h2 className="font-display mt-5 text-[clamp(1.95rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
            <span {...reveal(90, "block")}>
              <span className="text-shimmer">Measured. Mounted.</span>
            </span>
            <span {...reveal(170, "block")}>
              Balanced. <span className="text-flame-500">Checked.</span>
            </span>
          </h2>

          <p
            {...reveal(
              250,
              "mx-auto mt-6 max-w-lg text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
            )}
          >
            Every set follows the same sequence — fitment first, then mounting,
            balancing, alignment and a road test.
          </p>
        </div>

        {/* ── Timeline ─────────────────────────────────────────────── */}
        <div className="relative mt-12">
          <span
            aria-hidden
            className={`absolute left-0 right-0 top-[13px] hidden h-px origin-left bg-gradient-to-r from-flame-500/45 via-white/12 to-transparent lg:block ${
              revealed ? "animate-line-grow" : "scale-x-0"
            }`}
          />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {steps.map((step, index) => (
              <li key={step.index} {...reveal(200 + index * 80, "group relative")}>
                <div className="flex items-center gap-3 lg:block">
                  <span className="font-display relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-flame-500/40 bg-ink-950 text-[9px] tracking-[0.12em] text-flame-300 transition-colors duration-500 group-hover:border-flame-400 group-hover:bg-flame-500 group-hover:text-ink-950">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-dashed border-flame-500/25 animate-orbit-slow"
                    />
                    <span className="relative">{step.index}</span>
                  </span>

                  <span aria-hidden className="h-px flex-1 bg-white/10 lg:hidden" />
                </div>

                <div className="mt-5 lg:pr-3">
                  <h3 className="font-display text-[14px] font-medium uppercase leading-tight tracking-[0.04em] text-white/85 transition-colors duration-500 group-hover:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[18rem] text-[11.5px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60 lg:max-w-none">
                    {step.copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* ── Footer rail ──────────────────────────────────────────── */}
        <div
          {...reveal(
            760,
            "mt-10 flex items-center gap-4 border-t border-white/10 pt-5 sm:gap-6",
          )}
        >
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-white/12" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.28em] text-white/30">
            06 stages · Fitted in-house
          </span>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-white/12" />
        </div>
      </div>
    </section>
  );
}
