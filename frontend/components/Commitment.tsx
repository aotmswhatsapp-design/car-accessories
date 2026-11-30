"use client";

import Image from "next/image";
import { useReveal } from "@/components/useReveal";

const pillars = [
  {
    index: "01",
    title: "Quality",
    copy: "Carefully selected products and trusted automotive brands.",
  },
  {
    index: "02",
    title: "Precision",
    copy: "Professional installation with attention to every detail.",
  },
  {
    index: "03",
    title: "Relationships",
    copy: "Building lasting customer relationships, one vehicle at a time.",
  },
];

const promise = ["Every Vehicle", "Every Project", "Every Detail"];

const corners = [
  "left-3 top-3 border-l border-t",
  "right-3 top-3 border-r border-t",
  "left-3 bottom-3 border-l border-b",
  "right-3 bottom-3 border-r border-b",
];

/**
 * "Our commitment" — the promise panel. Mirrors the Experience layout but
 * with a framed-print treatment for the crest (no orbit rings, caption strip)
 * so the two crest sections never read as duplicates.
 */
export default function Commitment() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="commitment"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:68px_68px] [mask-image:radial-gradient(110%_90%_at_85%_35%,black_0%,transparent_72%)]" />

        <div className="absolute right-[-6%] top-1/3 h-[420px] w-[420px] rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -left-20 bottom-0 h-[320px] w-[320px] rounded-full bg-flame-500/8 blur-[130px] animate-glow [animation-delay:3s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* ── Copy ───────────────────────────────────────────────── */}
          <div className="lg:col-span-7 lg:pr-10">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Our Commitment
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2.1rem,min(5.4vw,7vh),4.3rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">More Than A</span>
              </span>
              <span {...reveal(170, "block text-flame-500")}>Product.</span>
              <span {...reveal(250, "block")}>It&apos;s a Promise.</span>
            </h2>

            <p
              {...reveal(
                330,
                "mt-6 max-w-xl text-[14px] leading-relaxed text-white/75 sm:text-[15px]",
              )}
            >
              Our commitment goes beyond selling automotive products. We aim to build
              long-term relationships through exceptional service, premium brands and
              expert craftsmanship.
            </p>

            <p
              {...reveal(
                400,
                "mt-4 max-w-xl text-[13px] leading-relaxed text-white/45 sm:text-[14px]",
              )}
            >
              Every project at Hunterz is approached with professionalism, precision and
              genuine attention to detail — creating automotive solutions that enhance the
              way you experience your vehicle.
            </p>

            {/* pillars */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {pillars.map((pillar, i) => (
                <article
                  key={pillar.index}
                  {...reveal(
                    470 + i * 80,
                    "group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-[translate,border-color] duration-500 hover:-translate-y-1 hover:border-flame-500/35",
                  )}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(120%_110%_at_50%_120%,rgba(255,106,18,0.18),transparent_70%)]"
                  />

                  <span className="font-display relative block text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                    {pillar.index}
                  </span>
                  <h3 className="font-display relative mt-5 text-[12px] font-medium uppercase tracking-[0.18em] text-white/85 transition-colors duration-500 group-hover:text-white">
                    {pillar.title}
                  </h3>
                  <p className="relative mt-2 text-[11px] leading-relaxed text-white/40 transition-colors duration-500 group-hover:text-white/55">
                    {pillar.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* ── Framed crest ───────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div
              {...reveal(
                220,
                "relative flex h-full min-h-[440px] flex-col overflow-hidden border border-white/10 bg-ink-900/35 p-2.5 lg:min-h-[540px]",
              )}
            >
              <div className="relative flex flex-1 overflow-hidden border border-white/[0.07]">
                {/* texture + bloom */}
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(75%_70%_at_50%_45%,black_0%,transparent_88%)]" />
                  <div className="absolute left-1/2 top-[42%] h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame-600/18 blur-[90px] animate-glow" />

                  {/* scanning hairline */}
                  <div className="absolute inset-x-0 h-px animate-scan bg-gradient-to-r from-transparent via-flame-400/40 to-transparent" />

                  {/* corner brackets */}
                  {corners.map((corner, index) => (
                    <span
                      key={corner}
                      className={`absolute h-7 w-7 border-flame-500/50 animate-bracket ${corner}`}
                      style={{ animationDelay: `${420 + index * 110}ms` }}
                    />
                  ))}

                </div>

                {/* crest */}
                <div className="relative flex flex-1 items-center justify-center px-6 py-10">
                  <div className="relative aspect-square w-[76%] max-w-[340px]">
                    <Image
                      src="/hunterz-crest.png"
                      alt="Hunterz Car Accessories crest"
                      fill
                      sizes="(max-width: 1024px) 60vw, 26vw"
                      className="object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,black_64%,transparent_98%)]"
                    />

                    {/* slow shine across the crest */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-[-20%] -left-1/3 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/12 to-transparent blur-2xl"
                    />
                  </div>
                </div>
              </div>

              {/* caption strip */}
              <div className="relative flex items-end justify-between gap-4 px-1.5 pb-1 pt-3">
                <div>
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/30">
                    Hunterz Car Accessories
                  </p>
                  <p className="font-display mt-1 text-[12px] font-medium uppercase tracking-[0.14em] text-white/90">
                    Automotive Excellence
                  </p>
                </div>
                <p className="hidden text-[7px] uppercase tracking-[0.3em] text-white/25 sm:block">
                  Quality · Craft · Precision
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Promise rail ─────────────────────────────────────────── */}
        <div {...reveal(640, "mt-12 flex items-center gap-4 sm:gap-6")}>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-white/12" />

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {promise.map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/50" />
                )}
                <span
                  className={`text-[8px] font-semibold uppercase tracking-[0.32em] ${i === 1 ? "text-flame-400" : "text-white/30"}`}
                >
                  {item}
                </span>
              </span>
            ))}
          </div>

          <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-white/12" />
        </div>
      </div>
    </section>
  );
}