"use client";

import { useReveal } from "@/components/useReveal";

const habits = [
  {
    index: "01",
    title: "Let It Cure",
    copy: "Fresh adhesive and foam need a few warm days before the cabin settles. Slight smell in that window is normal.",
  },
  {
    index: "02",
    title: "Keep Door Drains Clear",
    copy: "Wipe along the bottom edge of each door when washing. The drains sit right where the sound sheet ends.",
  },
  {
    index: "03",
    title: "Skip the Pressure Washer on Seams",
    copy: "High-pressure water at door edges can force past seals. A hand wash and a normal rinse is enough.",
  },
  {
    index: "04",
    title: "Watch the Trim Clips",
    copy: "If a panel starts buzzing after a service, a clip is loose. Bring it back instead of adding tape.",
  },
  {
    index: "05",
    title: "Re-check After Monsoon",
    copy: "A wet season finds loose seals first. A quick check keeps the cabin — and the material — dry.",
  },
];

/**
 * "Looking after a treated cabin" — five hairline rows. Entrance motion is
 * delegated to `useReveal`.
 */
export default function SoundCare() {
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
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_8%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-flame-600/12 blur-[130px] animate-glow" />
        <div className="absolute right-[-8%] bottom-[-12%] h-[400px] w-[400px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.4s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Aftercare
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Keeping It</span>
              </span>
              <span {...reveal(150, "block")}>
                <span className="text-flame-500">Quiet.</span>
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
              A treated cabin stays quiet as long as water stays out and the trim stays put.
              Five habits cover almost all of it.
            </p>
          </div>
        </div>

        {/* ── Habits ───────────────────────────────────────────────── */}
        <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08] lg:mt-12">
          {habits.map((habit, index) => (
            <article
              key={habit.index}
              {...reveal(
                120 + index * 70,
                "group relative grid gap-3 py-5 transition-colors duration-500 hover:bg-white/[0.02] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-2 lg:py-6",
              )}
            >
              <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400 sm:col-span-1">
                {habit.index}
              </span>

              <h3 className="font-display text-[15px] font-medium uppercase leading-snug tracking-[0.04em] text-white/85 transition-colors duration-500 group-hover:text-white sm:col-span-4">
                {habit.title}
              </h3>

              <p className="text-[12.5px] leading-relaxed text-white/45 transition-colors duration-500 group-hover:text-white/60 sm:col-span-6 sm:col-start-6">
                {habit.copy}
              </p>

              <span
                aria-hidden
                className="hidden justify-self-end sm:col-span-1 sm:block"
              >
                <span className="block h-1.5 w-1.5 rotate-45 bg-flame-500/30 transition-[rotate,background-color] duration-500 group-hover:rotate-[135deg] group-hover:bg-flame-400" />
              </span>
            </article>
          ))}
        </div>

        <p
          {...reveal(
            480,
            "mt-6 flex items-start gap-3 text-[11.5px] leading-relaxed text-white/35",
          )}
        >
          <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-flame-500/70" />
          Notice water inside a door after a wash or a heavy spell of rain? Get it looked at
          early — the drains are a two-minute check for us.
        </p>
      </div>
    </section>
  );
}
