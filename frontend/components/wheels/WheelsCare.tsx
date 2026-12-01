"use client";

import { useReveal } from "@/components/useReveal";

const care = [
  {
    index: "01",
    title: "Check Pressures Regularly",
    copy: "Correct pressures protect grip, wear and fuel economy. Check them cold, before a drive.",
  },
  {
    index: "02",
    title: "Rotate on Schedule",
    copy: "Rotating front to rear helps even out wear and extends the life of the set.",
  },
  {
    index: "03",
    title: "Check Alignment",
    copy: "Kerb strikes and potholes can knock geometry out. Have it checked after any impact.",
  },
  {
    index: "04",
    title: "Clean and Inspect Alloys",
    copy: "Brake dust and road salt should be removed, and the rims checked for cracks or bends.",
  },
  {
    index: "05",
    title: "Inspect Tread and Sidewalls",
    copy: "Look for tread depth, uneven wear, cuts and bulges at every service.",
  },
];

/**
 * "Wheel and tyre care" — the ownership routine as a hairline list.
 * Entrance motion is delegated to `useReveal`; hover motion stays CSS-only.
 */
export default function WheelsCare() {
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
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(90%_80%_at_10%_20%,black_0%,transparent_72%)]" />

        <div className="absolute -left-24 top-[-8%] h-[380px] w-[380px] rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -right-24 bottom-[-12%] h-[340px] w-[340px] rounded-full bg-flame-500/[0.08] blur-[130px] animate-glow [animation-delay:3.4s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── Header ───────────────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Wheel &amp; Tyre Care
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(4.8vw,6.6vh),3.6rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Your Wheels</span>
              </span>
              <span {...reveal(150, "block")}>and Tyres</span>
              <span {...reveal(210, "block")}>Perform Better</span>
              <span {...reveal(270, "block text-flame-500")}>With Care.</span>
            </h2>

            <p
              {...reveal(
                330,
                "mt-6 max-w-md text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
              )}
            >
              Tyres wear and wheels take punishment. A short, regular routine keeps
              both safe and protects the finish on your alloys.
            </p>

            <div
              {...reveal(
                410,
                "mt-7 flex items-center gap-3 border-t border-white/10 pt-5",
              )}
            >
              <span className="flex items-center gap-2.5 text-[8px] font-semibold uppercase tracking-[0.26em] text-flame-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                05 care habits
              </span>
              <a
                href="#enquiry"
                className="group ml-auto inline-flex items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-white/50 transition-colors duration-300 hover:text-flame-300"
              >
                Ask about care
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* ── Care list ────────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <ul className="border-t border-white/10">
              {care.map((item, index) => (
                <li
                  key={item.index}
                  {...reveal(140 + index * 70, "group border-b border-white/10")}
                >
                  <div className="flex items-start gap-4 py-5 transition-colors duration-500">
                    <span className="font-display mt-0.5 text-[9px] tracking-[0.24em] text-flame-400/80 transition-colors duration-500 group-hover:text-flame-300">
                      {item.index}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[13px] font-medium uppercase tracking-[0.05em] text-white/85 transition-colors duration-500 group-hover:text-white sm:text-[14px]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[12px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60">
                        {item.copy}
                      </p>
                    </div>

                    <span
                      aria-hidden
                      className="mt-1 h-px w-8 shrink-0 origin-right scale-x-0 bg-gradient-to-l from-flame-400 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
