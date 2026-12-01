"use client";

import { useReveal } from "@/components/useReveal";

const care = [
  {
    index: "01",
    title: "Re-torque After Rough Outings",
    copy: "Suspension mounts, sliders and recovery points should be checked after the first hard outings and periodically after that.",
  },
  {
    index: "02",
    title: "Inspect Suspension & Bushes",
    copy: "Bushes, mounts and damper bodies take a beating — watch for play, cracks and leaks.",
  },
  {
    index: "03",
    title: "Watch Pressures & Tread",
    copy: "Set pressures for load and surface, and check tread depth and sidewalls for cuts.",
  },
  {
    index: "04",
    title: "Clean the Underbody",
    copy: "Mud and grit trapped against the chassis hold moisture — a proper wash is corrosion prevention.",
  },
  {
    index: "05",
    title: "Re-check Alignment & Aim",
    copy: "Any hard impact or height change can move geometry and headlight aim out of spec.",
  },
];

/**
 * "Looking after a build" — five hairline care rows. Entrance motion is delegated
 * to `useReveal`.
 */
export default function OffroadCare() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="care"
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
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── Header ───────────────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Looking After a Build
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(4.8vw,6.6vh),3.6rem)] font-medium uppercase leading-[0.94] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Checks Keep</span>
              </span>
              <span {...reveal(150, "block")}>a Build</span>
              <span {...reveal(210, "block")}>Working</span>
              <span {...reveal(270, "block text-flame-500")}>Properly.</span>
            </h2>

            <p
              {...reveal(
                340,
                "mt-6 max-w-sm text-[13.5px] leading-relaxed text-white/50 sm:text-[14.5px]",
              )}
            >
              A modified vehicle asks a little more attention than a standard one. A
              few simple habits keep it safe, quiet and predictable.
            </p>

            <div
              {...reveal(
                410,
                "mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5",
              )}
            >
              <span className="flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.24em] text-white/35">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                05 care habits
              </span>
              <a
                href="#enquiry"
                className="group inline-flex items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
              >
                Ask about checks
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* ── Rows ─────────────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <ol className="border-t border-white/10">
              {care.map((item, index) => (
                <li key={item.index}>
                  <div
                    {...reveal(
                      120 + index * 80,
                      "group relative flex items-start gap-5 border-b border-white/10 py-5 transition-colors duration-500 hover:border-flame-500/25",
                    )}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-flame-500/70 to-transparent transition-transform duration-700 group-hover:scale-x-100"
                    />

                    <span className="font-display mt-0.5 w-7 shrink-0 text-[10px] tracking-[0.22em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                      {item.index}
                    </span>

                    <div className="min-w-0">
                      <h3 className="font-display text-[13px] font-medium uppercase leading-snug tracking-[0.06em] text-white/80 transition-colors duration-500 group-hover:text-white sm:text-[14px]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/60 sm:text-[12.5px]">
                        {item.copy}
                      </p>
                    </div>

                    <span
                      aria-hidden
                      className="ml-auto hidden h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 text-white/25 transition-colors duration-500 group-hover:border-flame-500/40 group-hover:text-flame-400 sm:grid"
                    >
                      <svg viewBox="0 0 10 10" fill="none" className="h-2.5 w-2.5">
                        <path
                          d="M2 8 8 2M8 2H3.6M8 2v4.4"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
