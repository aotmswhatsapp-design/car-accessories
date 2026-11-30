"use client";

import Image from "next/image";
import { useReveal } from "@/components/useReveal";

const pillars = ["Protection", "Styling", "Comfort", "Technology", "Performance"];

const corners = [
  "left-5 top-5 border-l border-t",
  "right-5 top-5 border-r border-t",
  "left-5 bottom-5 border-l border-b",
];

/**
 * "More than accessories" — split editorial panel.
 * Entrance motion comes from `useReveal`, ambient motion from the shared
 * @theme tokens (glow, orbit, floaty, sweep, scan, line-rise, text-shimmer).
 */
export default function Experience() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative isolate overflow-hidden border-y border-white/[0.07] bg-ink-950 text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_12%_10%,black_0%,transparent_72%)]" />

        <div className="absolute -left-24 top-10 h-[360px] w-[360px] rounded-full bg-flame-600/12 blur-[130px] animate-glow" />
        <div className="absolute left-[38%] bottom-[-22%] h-[420px] w-[420px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.2s]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* ── Copy ─────────────────────────────────────────────────── */}
        <div className="pb-0 pt-[clamp(3.5rem,8vw,6.5rem)] lg:col-span-7 lg:pr-10 lg:pb-[clamp(3.5rem,8vw,6.5rem)]">
          <div
            {...reveal(0, "flex items-center gap-3")}
          >
            <span aria-hidden className="h-px w-8 bg-flame-500/80" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
              The Hunterz Experience
            </span>
          </div>

          <h2 className="font-display mt-5 text-[clamp(2.4rem,min(6.4vw,8vh),4.9rem)] font-medium uppercase leading-[0.88] tracking-[0.005em]">
            <span {...reveal(90, "block")}>
              <span className="text-shimmer">More Than</span>
            </span>
            <span {...reveal(170, "block text-flame-500")}>Accessories.</span>
          </h2>

          <p
            {...reveal(
              250,
              "font-display mt-6 max-w-xl text-[clamp(1.05rem,1.9vw,1.55rem)] font-medium uppercase leading-[1.14] tracking-[0.015em] text-white/90",
            )}
          >
            We enhance the way you experience your car.
          </p>

          <span
            aria-hidden
            {...reveal(
              330,
              "mt-6 block h-px w-14 origin-left bg-gradient-to-r from-flame-500 to-transparent",
            )}
          />

          <div
            {...reveal(390, "mt-6 max-w-xl space-y-4 text-[14px] leading-relaxed text-white/55 sm:text-[15px]")}
          >
            <p>
              Hunterz Car Accessories is a premium automotive customization and
              enhancement destination in Vijayawada, bringing together protection,
              styling, comfort, technology and performance solutions for modern
              vehicles.
            </p>
            <p>
              From everyday cars to premium vehicles and off-road builds, we combine
              quality products, precise installation and personalized recommendations
              to create solutions that match the way you drive.
            </p>
          </div>

          <ul
            {...reveal(
              470,
              "mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/10 pt-4 text-[9px] font-semibold uppercase tracking-[0.28em] text-white/35",
            )}
          >
            {pillars.map((pillar, index) => (
              <li key={pillar} className="flex items-center gap-2.5">
                <span
                  className={`h-1 w-1 rotate-45 ${index === 0 ? "bg-flame-500 animate-pulse-dot" : "bg-flame-500/50"}`}
                />
                {pillar}
              </li>
            ))}
          </ul>

          <div {...reveal(560, "font-display mt-8 flex flex-wrap items-center gap-x-6 gap-y-4")}>
            <a
              href="#enquiry"
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-flame-500 px-6 py-3 font-display text-[13px] font-medium uppercase tracking-[0.14em] text-ink-950 shadow-[0_14px_40px_-12px_rgba(255,106,18,0.9)] transition-colors duration-300 hover:bg-flame-400"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Book an Appointment</span>
              <span className="relative transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#brands"
              className="group inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.24em] text-white/50 transition-colors duration-300 hover:text-flame-300"
            >
              See our partners
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        {/* ── Crest panel ──────────────────────────────────────────── */}
        <div className="relative pb-[clamp(3.5rem,8vw,6.5rem)] lg:col-span-5 lg:pb-0">
          <div className="relative flex h-full min-h-[440px] items-center justify-center overflow-hidden border border-white/10 bg-ink-900/50 lg:min-h-[560px]">
            {/* panel texture + bloom */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(80%_75%_at_50%_45%,black_0%,transparent_85%)]" />
              <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame-600/15 blur-[110px] animate-glow" />
              <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-transparent to-ink-950/80" />

              {/* scanning hairline */}
              <div className="absolute inset-x-0 h-px animate-scan bg-gradient-to-r from-transparent via-flame-400/45 to-transparent" />

              {/* framing brackets */}
              {corners.map((corner, index) => (
                <span
                  key={corner}
                  className={`absolute h-7 w-7 border-flame-500/35 animate-bracket ${corner}`}
                  style={{ animationDelay: `${420 + index * 110}ms` }}
                />
              ))}

              {/* top-left ignition line */}
              <span
                className="absolute left-0 top-[7%] h-28 w-[2px] origin-top animate-line-rise bg-gradient-to-b from-flame-300 via-flame-500 to-transparent shadow-[0_0_16px_rgba(255,106,18,0.75)]"
                style={{ animationDelay: "260ms" }}
              />
            </div>

            {/* crest */}
            <div {...reveal(240, "relative w-[84%] max-w-[430px]")}>
              <div className="relative aspect-square animate-floaty">
                <span
                  aria-hidden
                  className="absolute inset-[-6%] rounded-full border border-dashed border-white/10 animate-orbit-slow"
                />
                <span
                  aria-hidden
                  className="absolute inset-[4%] rounded-full border border-flame-500/15 animate-orbit [animation-direction:reverse]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-flame-500/15 blur-3xl"
                />

                <Image
                  src="/hunterz-crest.png"
                  alt="Hunterz Car Accessories crest"
                  fill
                  sizes="(max-width: 1024px) 70vw, 34vw"
                  className="object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,black_64%,transparent_98%)]"
                />

                {/* light sweep across the crest */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-[-15%] -left-1/3 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/15 to-transparent blur-2xl"
                />
              </div>
            </div>

            {/* corner badge */}
            <div
              {...reveal(
                520,
                "absolute bottom-5 right-5 flex items-center gap-2.5 border border-white/10 bg-ink-950/80 px-3 py-2 backdrop-blur",
              )}
            >
              <span aria-hidden className="h-6 w-[2px] bg-flame-500" />
              <span className="leading-none">
                <span className="font-display block text-[10px] font-medium tracking-[0.28em] text-white">
                  HUNTERZ
                </span>
                <span className="mt-1 block text-[7px] tracking-[0.26em] text-white/40">
                  CAR ACCESSORIES
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}