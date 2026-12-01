"use client";

import { useReveal } from "@/components/useReveal";

const audiences = [
  {
    index: "01",
    title: "Daily Drivers",
    copy: "Comfortable, quiet tyres and a wheel size that keeps the ride liveable every day.",
  },
  {
    index: "02",
    title: "Highway Tourers",
    copy: "Stable, low-noise rubber chosen for long distances and steady cruising.",
  },
  {
    index: "03",
    title: "Enthusiast Cars",
    copy: "Grip-focused tyres and lighter wheels for sharper steering and response.",
  },
  {
    index: "04",
    title: "SUVs & 4x4s",
    copy: "Load-rated tyres and wheels suited to weight, clearance and terrain.",
  },
  {
    index: "05",
    title: "Custom Builds",
    copy: "Fitment worked out around suspension, arch clearance and the stance you want.",
  },
];

/**
 * "Is it right for your car?" — the ownership profiles a wheel and tyre package
 * suits, as a joined hairline wall. Entrance motion uses `useReveal`.
 */
export default function WheelsFit() {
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
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(125%_95%_at_82%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -right-24 top-4 h-[360px] w-[360px] rounded-full bg-flame-600/14 blur-[130px] animate-glow" />
        <div className="absolute -left-20 bottom-0 h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.4s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="max-w-4xl">
          <div {...reveal(0, "flex items-center gap-3")}>
            <span aria-hidden className="h-px w-8 bg-flame-500/80" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
              Is It Right for Your Car?
            </span>
          </div>

          <h2 className="font-display mt-5 text-[clamp(1.95rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
            <span {...reveal(90, "block")}>
              <span className="text-shimmer">Set Up for Daily Drives,</span>
            </span>
            <span {...reveal(170, "block")}>
              Highway Miles &amp; <span className="text-flame-500">Builds.</span>
            </span>
          </h2>

          <p
            {...reveal(
              240,
              "mt-6 max-w-2xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
            )}
          >
            The right package depends on how the car is used, what it carries and
            how much comfort you are willing to trade for response.
          </p>
        </div>

        {/* ── Audience wall ────────────────────────────────────────── */}
        <div className="mt-10 grid gap-px border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:mt-14 lg:grid-cols-5">
          {audiences.map((audience, index) => (
            <article
              key={audience.index}
              {...reveal(
                120 + index * 70,
                "group relative isolate flex min-h-[200px] flex-col overflow-hidden bg-ink-950 p-5 transition-colors duration-500 hover:bg-ink-900",
              )}
            >
              {/* walking spotlight */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 animate-tile-glow"
                style={{ animationDelay: `${index * 2.6}s` }}
              >
                <span className="absolute inset-0 [background:radial-gradient(170%_130%_at_50%_0%,rgba(255,106,18,0.16),transparent_70%)]" />
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/80 to-transparent" />
              </span>

              {/* hover glow */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(130%_110%_at_50%_120%,rgba(255,106,18,0.24),transparent_70%)]"
              />

              <div className="relative flex items-start justify-between">
                <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                  {audience.index}
                </span>

                <span className="grid h-7 w-7 place-items-center rounded-full border border-flame-500/35 transition-colors duration-500 group-hover:border-flame-400 group-hover:bg-flame-500">
                  <span className="h-1.5 w-1.5 rotate-45 bg-flame-400 transition-[scale,background-color] duration-500 group-hover:scale-150 group-hover:bg-ink-950" />
                </span>
              </div>

              <div className="relative mt-8">
                <h3 className="font-display text-[13px] font-medium uppercase leading-snug tracking-[0.05em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {audience.title}
                </h3>
                <p className="mt-3 text-[11px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/60">
                  {audience.copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
