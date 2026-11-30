"use client";

import Image from "next/image";
import { useReveal } from "@/components/useReveal";

const headline = [
  { text: "The Best Car", tone: "shimmer" },
  { text: "Modification &", tone: "plain" },
  { text: "Automotive", tone: "flame" },
  { text: "Accessories", tone: "flame" },
  { text: "Store in", tone: "flame" },
  { text: "Vijayawada", tone: "plain" },
];

const corners = [
  "left-4 top-4 border-l border-t",
  "right-4 top-4 border-r border-t",
  "left-4 bottom-4 border-l border-b",
  "right-4 bottom-4 border-r border-b",
];

const rings = [
  { size: "w-[58%]", tone: "border-white/[0.08]" },
  { size: "w-[79%]", tone: "border-white/[0.06] border-dashed" },
  { size: "w-[99%]", tone: "border-white/[0.04]" },
];

/**
 * Brand statement block — the store's positioning copy beside a framed crest.
 * The crest is reused from `public/hunterz-crest.png` so the identity stays
 * consistent with the Experience and Commitment panels.
 */
export default function Statement() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="about"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(85%_80%_at_10%_0%,black_0%,transparent_72%)]" />

        <div className="absolute -left-20 top-[-12%] h-[440px] w-[440px] rounded-full bg-flame-600/10 blur-[150px] animate-glow" />
        <div className="absolute -right-24 bottom-[-18%] h-[360px] w-[360px] rounded-full bg-flame-500/8 blur-[140px] animate-glow [animation-delay:4s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* ── Positioning copy ───────────────────────────────────── */}
          <div className="lg:col-span-6">
            <div {...reveal(0, "flex items-center gap-2.5")}>
              <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
              <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400 sm:text-[9px] sm:tracking-[0.34em]">
                Hunterz Car Accessories · Vijayawada
              </span>
            </div>

            <h2 className="font-display mt-6 text-[clamp(1.95rem,min(4.8vw,6.6vh),4.3rem)] font-medium uppercase leading-[0.88] tracking-[0.005em]">
              {headline.map((line, i) => (
                <span
                  key={line.text}
                  {...reveal(
                    80 + i * 60,
                    `block ${
                      line.tone === "flame"
                        ? "text-flame-500"
                        : line.tone === "shimmer"
                          ? "text-shimmer"
                          : "text-white"
                    }`,
                  )}
                >
                  {line.text}
                </span>
              ))}
            </h2>

            <span
              aria-hidden
              {...reveal(
                460,
                "mt-7 block h-px w-11 bg-gradient-to-r from-flame-500 to-transparent",
              )}
            />

            <p
              {...reveal(
                520,
                "mt-6 max-w-[35rem] text-[13px] leading-relaxed text-white/65 sm:text-[14px]",
              )}
            >
              <span className="font-semibold text-white/90">Hunterz Car Accessories</span>{" "}
              is a premium destination for car modification, customization, detailing,
              protection, performance upgrades and automotive accessories in Vijayawada,
              Andhra Pradesh.
            </p>

            <p
              {...reveal(
                580,
                "mt-4 max-w-[35rem] text-[11.5px] leading-relaxed text-white/35 sm:text-[12.5px]",
              )}
            >
              From car accessories and premium car audio to Paint Protection Film (PPF),
              ceramic coating, interior customization, tyres, alloy wheels, 4×4
              modifications, Thar customization, soundproofing, lighting, wheel alignment
              and performance upgrades, Hunterz brings complete automotive solutions
              together under one roof.
            </p>
          </div>

          {/* ── Framed crest ───────────────────────────────────────── */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div
              {...reveal(
                260,
                "relative flex aspect-square w-full max-w-[520px] flex-col overflow-hidden border border-white/10 bg-[radial-gradient(120%_110%_at_50%_45%,rgba(20,17,14,0.9),rgba(6,5,10,0.98))] p-2.5 justify-self-start lg:justify-self-end",
              )}
            >
              <div className="relative flex flex-1 overflow-hidden border border-white/[0.06]">
                {/* concentric rings behind the crest */}
                <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {rings.map((ring) => (
                    <span
                      key={ring.size}
                      className={`absolute aspect-square rounded-full border ${ring.size} ${ring.tone}`}
                    />
                  ))}

                  {/* orbiting satellite dot */}
                  <span className="absolute aspect-square w-[79%] animate-orbit-slow">
                    <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-flame-400/80 shadow-[0_0_10px_rgba(255,106,18,0.9)]" />
                  </span>

                  {/* bloom + scanning hairline */}
                  <span className="absolute h-[58%] w-[58%] rounded-full bg-flame-600/14 blur-[80px] animate-glow" />
                  <span className="absolute inset-x-0 h-px animate-scan bg-gradient-to-r from-transparent via-flame-400/30 to-transparent" />

                  {corners.map((corner, index) => (
                    <span
                      key={corner}
                      className={`absolute h-7 w-7 border-flame-500/50 animate-bracket ${corner}`}
                      style={{ animationDelay: `${420 + index * 110}ms` }}
                    />
                  ))}
                </div>

                {/* crest */}
                <div className="relative flex flex-1 items-center justify-center px-10 py-12">
                  <div className="relative aspect-square w-[74%] max-w-[330px]">
                    <Image
                      src="/hunterz-crest.png"
                      alt="Hunterz Car Accessories crest logo"
                      fill
                      sizes="(max-width: 1024px) 55vw, 24vw"
                      className="object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,black_64%,transparent_98%)]"
                    />

                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-[-20%] -left-1/3 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/12 to-transparent blur-2xl"
                    />
                  </div>
                </div>

                {/* caption */}
                <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-ink-950/50 py-2 pl-2.5 pr-4 backdrop-blur">
                  <span aria-hidden className="h-8 w-[3px] bg-flame-500" />
                  <span className="leading-none">
                    <span className="block text-[7px] uppercase tracking-[0.28em] text-white/35">
                      Est. Automotive Customization
                    </span>
                    <span className="font-display mt-1.5 block text-[11px] font-medium uppercase tracking-[0.18em] text-white">
                      Vijayawada
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}