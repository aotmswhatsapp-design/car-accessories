"use client";

import { useReveal } from "@/components/useReveal";

const steps = [
  {
    index: "01",
    title: "Brief",
    copy: "Where you drive, what you carry, who travels with you — and what you want to avoid.",
  },
  {
    index: "02",
    title: "Inspect",
    copy: "The vehicle is measured: suspension condition, mounting points, wiring and existing parts.",
  },
  {
    index: "03",
    title: "Stage Plan",
    copy: "A sequenced list — what goes on now, what waits — with weights, limits and costs in view.",
  },
  {
    index: "04",
    title: "Build",
    copy: "Parts fitted to spec, wiring fused and routed, torques set and original fittings kept.",
  },
  {
    index: "05",
    title: "Test Drive",
    copy: "Road and rough-ground checks: steering, braking, clearances, lights and any new noise.",
  },
  {
    index: "06",
    title: "Handover",
    copy: "How everything works, what to re-check after a trail day, and what the paperwork says.",
  },
];

/**
 * "How a build runs" — the six stage rail. Entrance motion is delegated to
 * `useReveal`; the connecting line grows once via CSS.
 */
export default function TharProcess() {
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
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(120%_85%_at_50%_0%,black_0%,transparent_74%)]" />

        <div className="absolute left-1/2 top-[-16%] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -left-20 bottom-0 h-[340px] w-[340px] rounded-full bg-flame-500/10 blur-[130px] animate-glow [animation-delay:2.8s]" />
        <div className="absolute -right-24 bottom-[10%] h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:4.2s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                How a Thar Build Runs
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(1.9rem,min(4.8vw,6.4vh),3.6rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Planned.</span> Built.
              </span>
              <span {...reveal(170, "block")}>
                Driven. <span className="text-flame-500">Handed Over.</span>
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
              A build is a sequence, not a shopping trip. The plan is written before the
              first part is ordered, and it can be staged across visits.
            </p>
          </div>
        </div>

        {/* ── Stage rail ───────────────────────────────────────────── */}
        <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          <span
            aria-hidden
            className="absolute left-0 right-0 top-[13px] hidden h-px bg-gradient-to-r from-flame-500/50 via-white/12 to-transparent lg:block animate-line-grow"
            style={{ animationDelay: "260ms" }}
          />

          {steps.map((step, index) => (
            <li key={step.index} className="relative">
              <div {...reveal(120 + index * 80, "flex items-center gap-3 lg:block")}>
                <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-flame-500/40 bg-ink-950">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-flame-400 animate-pulse-dot"
                    style={{ animationDelay: `${index * 400}ms` }}
                  />
                  <span aria-hidden className="absolute inset-[-4px] rounded-full border border-flame-500/15" />
                </span>

                <span className="font-display mt-0 text-[9px] tracking-[0.3em] text-white/25 lg:mt-4 lg:block">
                  {step.index}
                </span>
              </div>

              <div {...reveal(160 + index * 80, "mt-3 lg:mt-3")}>
                <h3 className="font-display text-[12.5px] font-medium uppercase leading-tight tracking-[0.08em] text-white/85">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[15rem] text-[11.5px] leading-relaxed text-white/40">
                  {step.copy}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* ── Footer rail ──────────────────────────────────────────── */}
        <div
          {...reveal(
            700,
            "mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center",
          )}
        >
          <span className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
            06 stages · Planned, built and tested in-house
          </span>

          <a
            href="#enquiry"
            className="group inline-flex items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
          >
            Send us your Thar details
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
