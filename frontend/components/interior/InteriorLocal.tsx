"use client";

import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const related = [
  { label: "Paint Protection Film", href: "/services/paint-protection-film", internal: true },
  { label: "Ceramic Coating", href: "/services/ceramic-coating", internal: true },
  { label: "Car Detailing", href: "/#services", internal: false },
  { label: "Car Modification", href: "/#services", internal: false },
  { label: "Car Accessories", href: "/services/car-accessories", internal: true },
  { label: "Sound Proofing", href: "/services/sound-proofing", internal: true },
  { label: "Car Audio", href: "/#services", internal: false },
  { label: "Lighting Upgrades", href: "/#services", internal: false },
  { label: "Alloy Wheels & Tyres", href: "/services/alloy-wheels-tyres", internal: true },
  { label: "4x4 Modification", href: "/services/4x4-modification", internal: true },
  { label: "Performance Upgrades", href: "/#services", internal: false },
];

const chipClass =
  "group flex items-center justify-between gap-3 border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[10.5px] font-medium text-white/55 transition-colors duration-300 hover:border-flame-500/40 hover:bg-flame-500/[0.06] hover:text-white";

/**
 * Local SEO block plus the closing call to action. Entrance motion is delegated
 * to `useReveal`; the CTA band keeps its bloom and ignition motion in CSS.
 */
export default function InteriorLocal() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="local"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(120%_85%_at_50%_0%,black_0%,transparent_74%)]" />

        <div className="absolute left-1/2 top-[-14%] h-[420px] w-[640px] -translate-x-1/2 rounded-full bg-flame-600/12 blur-[150px] animate-glow" />
        <div className="absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-flame-500/10 blur-[130px] animate-glow [animation-delay:3s]" />
        <div className="absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:4.4s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── Local copy ───────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Interior Upgrades in Vijayawada
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(1.95rem,min(5.2vw,6.8vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Comfort Interior</span>
              </span>
              <span {...reveal(170, "block")}>
                Upgrades in <span className="text-flame-500">Vijayawada.</span>
              </span>
            </h2>

            <p
              {...reveal(
                250,
                "mt-6 max-w-2xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
              )}
            >
              Looking for car interior upgrades in Vijayawada? Hunterz Car Accessories
              handles seat covers, re-upholstery, roof lining, floor mats, ambient
              lighting and trim repair in-house — with materials chosen with you and
              every panel refitted properly. Comfort comes from fit, not from trim alone.
            </p>

            <p
              {...reveal(
                330,
                "mt-4 max-w-2xl border-l border-flame-500/40 pl-4 text-[13px] leading-relaxed text-white/45 sm:text-[14px]",
              )}
            >
              Our automotive services also include Paint Protection Film, ceramic
              coating, car detailing, car modification, premium car accessories, car
              audio, lighting upgrades, alloy wheels and tyres, 4x4 modifications and
              performance upgrades.
            </p>
          </div>

          {/* ── Related services ─────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div {...reveal(300, "relative")}>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
                  More from Hunterz
                </p>
                <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-white/25">
                  One roof
                </span>
              </div>

              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {related.map((item) =>
                  item.internal ? (
                    <li key={item.label}>
                      <Link href={item.href} className={chipClass}>
                        {item.label}
                        <span
                          aria-hidden
                          className="text-[10px] text-flame-400/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-flame-300"
                        >
                          ↗
                        </span>
                      </Link>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <a href={item.href} className={chipClass}>
                        {item.label}
                        <span
                          aria-hidden
                          className="text-[10px] text-white/25 transition-colors duration-300 group-hover:text-flame-300"
                        >
                          →
                        </span>
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Closing CTA ──────────────────────────────────────────── */}
        <div
          {...reveal(
            420,
            "group relative mt-14 overflow-hidden rounded-2xl border border-flame-500/25 bg-gradient-to-br from-flame-600/[0.12] via-ink-900/70 to-ink-950/60 p-6 sm:p-9 lg:mt-16",
          )}
        >
          {/* ignition line */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
          />

          {/* floor bloom */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(120%_120%_at_15%_120%,rgba(255,106,18,0.22),transparent_65%)]"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-[8px] font-semibold uppercase tracking-[0.32em] text-flame-300/90">
                Seats
                <span aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/70" />
                Surfaces
                <span aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/70" />
                Light
              </p>

              <h2 className="font-display mt-4 text-[clamp(1.7rem,min(4.4vw,5.6vh),3rem)] font-medium uppercase leading-[0.95] tracking-[0.005em]">
                Make the Cabin <span className="text-flame-500">Feel New.</span>
              </h2>

              <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-white/55 sm:text-[14px]">
                Upgrade the seats, trims and lighting on your car at Hunterz Car
                Accessories, Vijayawada — measured, cut and fitted in-house.
              </p>
            </div>

            <div className="font-display flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0 lg:justify-end">
              <a
                href="#enquiry"
                className="group/cta relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-flame-500 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-ink-950 shadow-[0_14px_40px_-12px_rgba(255,106,18,0.9)] transition-colors duration-300 hover:bg-flame-400"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full"
                />
                <span className="relative">Plan Your Interior</span>
                <span className="relative transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5">
                  ↗
                </span>
              </a>

              <a
                href="https://wa.me/919959895500"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-white"
              >
                WhatsApp Hunterz
                <span className="text-flame-400">↗</span>
              </a>

              <a
                href="tel:+919959895500"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                <span className="whitespace-nowrap">+91 99598 95500</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
