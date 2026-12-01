"use client";

import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const paragraphs = [
  "A car leaves the showroom with the essentials and little else. What makes it practical is the layer of parts added afterwards: mats that trap mud, a camera that shows the kerb, a charger that lives in the socket, a rack for the one trip a year that needs it.",
  "The catch is that accessories are sold by picture, not by fitment. A cover that hides a side airbag, a charger that overloads a socket or a sensor that reads the wrong bumper costs more than the part did.",
];

/**
 * "Accessories essentials" — opening statement plus the honesty note on
 * fitment, wiring and reversibility. Entrance motion uses `useReveal`.
 */
export default function AccessoriesIntro() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="essentials"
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
          {/* ── Copy ─────────────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Car Accessories in Vijayawada
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">The Right Part Is</span>
              </span>
              <span {...reveal(150, "block")}>
                the One That <span className="text-flame-500">Fits.</span>
              </span>
            </h2>

            <div className="mt-7 max-w-2xl space-y-5">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  {...reveal(250 + index * 90, "text-[14px] leading-relaxed text-white/55 sm:text-[15px]")}
                >
                  {paragraph}
                </p>
              ))}

              <p
                {...reveal(
                  430,
                  "border-l border-flame-500/40 pl-4 text-[13.5px] leading-relaxed text-white/60 sm:text-[14.5px]",
                )}
              >
                At Hunterz Car Accessories, the car is checked first — model, seats,
                bumper, roof rating — and the shortlist comes after that, not the other
                way round.
              </p>
            </div>
          </div>

          {/* ── Honesty note ─────────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div
              {...reveal(
                320,
                "group relative overflow-hidden rounded-2xl border border-flame-500/25 bg-gradient-to-br from-flame-600/[0.10] via-ink-900/60 to-ink-950/50 p-6 transition-colors duration-500 hover:border-flame-500/45 sm:p-7 lg:sticky lg:top-24",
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
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(120%_100%_at_15%_110%,rgba(255,106,18,0.18),transparent_70%)]"
              />

              <div className="relative flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-flame-500/40 text-flame-400">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4">
                    <path
                      d="M12 4.5 21 19.5H3L12 4.5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 10v4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="12" cy="16.6" r="0.9" fill="currentColor" />
                  </svg>
                </span>

                <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-300/90">
                  Important
                </p>
              </div>

              <p className="relative mt-5 text-[13px] leading-relaxed text-white/65">
                Anything that is wired, mounted or inflated past needs checking against
                the car, not the listing. Covers must leave airbag seams clear, chargers
                must be fused for the load, and carriers must stay inside the roof
                rating. Where a part is reversible, keep the original fittings.
              </p>

              <span
                aria-hidden
                className="relative mt-5 block h-px w-full bg-white/10"
              />

              <div className="relative mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[10.5px] leading-relaxed text-white/35">
                  Seats worn out underneath?
                </p>
                <Link
                  href="/services/interior-upgrades"
                  className="group/link inline-flex items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.22em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
                >
                  Interior upgrades
                  <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                    ↗
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
