"use client";

import Image from "next/image";
import { useReveal } from "@/components/useReveal";

/**
 * "Our reach" — storefront portrait on the left, location copy on the right.
 * Entrance motion is delegated to `useReveal`; the photo itself stays static
 * (no loop scaling) and only the ambient backdrop animates.
 */
export default function Reach() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="reach"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:68px_68px] [mask-image:radial-gradient(100%_85%_at_88%_10%,black_0%,transparent_70%)]" />

        <div className="absolute -right-16 top-0 h-[380px] w-[380px] rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -left-24 bottom-[-10%] h-[320px] w-[320px] rounded-full bg-flame-500/8 blur-[130px] animate-glow [animation-delay:3.2s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── Storefront portrait ────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div
              {...reveal(
                60,
                "group relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] rounded-tr-[4.5rem] rounded-br-[4.5rem] border border-white/10 bg-ink-900",
              )}
            >
              <Image
                src="/hunterz-storefront.png"
                alt="Hunterz Car Accessories storefront in Vijayawada with alloy wheels displayed behind glass"
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover object-bottom opacity-90 scale-[1.08]"
              />

              {/* legibility gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-ink-950/25" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink-950/45 via-transparent to-transparent" />

              {/* ignition line on the leading edge */}
              <span
                aria-hidden
                className="absolute left-0 top-[9%] h-40 w-[3px] origin-top animate-line-rise bg-gradient-to-b from-flame-300 via-flame-500 to-transparent shadow-[0_0_16px_rgba(255,106,18,0.7)]"
                style={{ animationDelay: "320ms" }}
              />

              {/* location badge */}
              <div
                {...reveal(
                  360,
                  "absolute bottom-6 left-6 flex items-center gap-3 border border-white/10 bg-ink-950/85 py-3 pl-3 pr-5 backdrop-blur",
                )}
              >
                <span aria-hidden className="h-9 w-[3px] bg-flame-500" />
                <span className="leading-none">
                  <span className="block text-[7px] uppercase tracking-[0.3em] text-white/40">
                    Hunterz Car Accessories
                  </span>
                  <span className="font-display mt-1.5 block text-[12px] font-medium uppercase tracking-[0.18em] text-white">
                    Vijayawada
                  </span>
                </span>
              </div>

              {/* corner ticks */}
              <span
                aria-hidden
                className="pointer-events-none absolute right-5 top-5 h-7 w-7 border-r border-t border-flame-500/40 animate-bracket"
                style={{ animationDelay: "520ms" }}
              />
            </div>
          </div>

          {/* ── Location copy ──────────────────────────────────────── */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Our Reach
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2.1rem,min(5.6vw,7.2vh),4.4rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Serving</span>
              </span>
              <span {...reveal(170, "block text-flame-500")}>Vijayawada</span>
              <span {...reveal(250, "block")}>&amp; Beyond</span>
            </h2>

            <span
              aria-hidden
              {...reveal(
                330,
                "mt-6 block h-px w-14 origin-left bg-gradient-to-r from-flame-500 to-transparent",
              )}
            />

            <p
              {...reveal(
                390,
                "mt-6 max-w-xl text-[14px] leading-relaxed text-white/70 sm:text-[15px]",
              )}
            >
              Located in Vijayawada, Andhra Pradesh, Hunterz Car Accessories serves
              vehicle owners looking for premium automotive accessories, professional
              installations and trusted customization solutions.
            </p>

            <p
              {...reveal(
                460,
                "mt-4 max-w-xl text-[13px] leading-relaxed text-white/45 sm:text-[14px]",
              )}
            >
              From Paint Protection Film and ceramic coating to alloy wheels, tyres,
              premium audio, interior upgrades and 4×4 modifications, Hunterz brings a
              wide range of automotive solutions together under one roof.
            </p>

            <p
              {...reveal(
                520,
                "mt-4 max-w-xl text-[13px] leading-relaxed text-white/45 sm:text-[14px]",
              )}
            >
              Serving customers across Vijayawada and surrounding areas, we focus on
              quality products, precise workmanship and solutions designed around the
              vehicle and the way it is used.
            </p>

            <div
              {...reveal(
                600,
                "mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-[9px] font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em]",
              )}
            >
              <span className="flex items-center gap-2 whitespace-nowrap text-flame-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                Vijayawada · Andhra Pradesh
              </span>
              <span className="hidden whitespace-nowrap text-white/35 sm:inline">
                Walk-ins welcome
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}