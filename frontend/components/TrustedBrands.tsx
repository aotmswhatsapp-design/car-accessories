"use client";

import { useReveal } from "@/components/useReveal";

const brands = [
  {
    index: "01",
    name: "HERTZ",
    category: "Audio",
    note: "Speakers, amplifiers & subwoofers",
  },
  {
    index: "02",
    name: "BLAUPUNKT",
    category: "Audio & Automotive",
    note: "Head units, cameras & safety tech",
  },
  {
    index: "03",
    name: "RHINE PRO",
    category: "Protection",
    note: "PPF, ceramic & paint protection",
  },
  {
    index: "04",
    name: "AOZOOM",
    category: "Automotive",
    note: "LED & off-road lighting systems",
  },
  {
    index: "05",
    name: "AUDISON",
    category: "Premium Audio",
    note: "Reference-grade sound tuning",
  },
];

const assurances = [
  { title: "Genuine products", copy: "Authentic automotive products" },
  { title: "Professional installation", copy: "Precision-focused craftsmanship" },
  { title: "Expert support", copy: "Guidance for the right solution" },
];

/**
 * The authorised brand wall. Entrance motion is delegated to `useReveal`;
 * the rest of the animation is ambient CSS (spotlight, beam, orbit rings).
 */
export default function TrustedBrands() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="brands"
      ref={ref}
      className="relative isolate overflow-hidden bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(125%_95%_at_18%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -left-28 top-6 h-[340px] w-[340px] rounded-full bg-flame-600/15 blur-[120px] animate-glow" />
        <div className="absolute -right-16 bottom-0 h-[420px] w-[420px] rounded-full bg-flame-500/12 blur-[130px] animate-glow [animation-delay:2.4s]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-7">
            <div
              {...reveal(0, "relative inline-flex overflow-hidden rounded-full p-px")}
            >
              <span aria-hidden className="beam-ring absolute inset-[-180%] animate-beam" />
              <div className="relative flex items-center gap-3 rounded-full bg-ink-950/90 px-4 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-400 animate-pulse-dot" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-300">
                  Authorised brand partners
                </span>
              </div>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5vw,6.4vh),4rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Trusted brands.</span>
              </span>
              <span {...reveal(170, "block text-flame-500")}>Verified</span>
              <span
                {...reveal(
                  250,
                  "block text-transparent [-webkit-text-stroke:1.5px_rgba(255,106,18,0.85)]",
                )}
              >
                Products.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p
              {...reveal(
                200,
                "max-w-md text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
              )}
            >
              Hunterz Car Accessories proudly offers genuine products from globally
              recognized automotive brands, backed by professional installation and
              expert support.
            </p>

            <div
              {...reveal(
                300,
                "mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/10 pt-4 text-[9px] font-semibold uppercase tracking-[0.28em]",
              )}
            >
              <span className="flex items-center gap-2 text-flame-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                05 partners
              </span>
              <span className="text-white/35">08 categories</span>
              <span className="text-white/35">Warranty backed</span>
            </div>
          </div>
        </div>

        {/* ── Brand wall ───────────────────────────────────────────── */}
        <div className="relative mt-10 lg:mt-14">
          <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-5">
            {brands.map((brand, index) => (
              <article
                key={brand.name}
                {...reveal(
                  120 + index * 90,
                  "group relative isolate flex min-h-[190px] flex-col justify-between overflow-hidden bg-ink-950 px-5 py-5 transition-colors duration-500 hover:bg-ink-900 sm:px-6 lg:min-h-[208px]",
                )}
              >
                {/* walking spotlight */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 animate-tile-glow"
                  style={{ animationDelay: `${index * 2.6}s` }}
                >
                  <span className="absolute inset-0 [background:radial-gradient(170%_130%_at_50%_0%,rgba(255,106,18,0.18),transparent_70%)]" />
                  <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/90 to-transparent" />
                </span>

                {/* hover glow */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(130%_110%_at_50%_120%,rgba(255,106,18,0.26),transparent_70%)]"
                />

                {/* ignition line */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 origin-center bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
                />

                <div className="relative flex items-start justify-between">
                  <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                    {brand.index}
                  </span>

                  <span className="relative grid h-6 w-6 place-items-center rounded-full border border-flame-500/40 text-[9px] text-flame-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-dashed border-flame-500/30 animate-orbit-slow"
                    />
                    ✓
                  </span>
                </div>

                <div className="relative mt-10 transition-transform duration-500 group-hover:-translate-y-1">
                  <span
                    aria-hidden
                    className="block h-px w-6 origin-left bg-flame-500/50 transition-all duration-500 group-hover:w-14"
                  />
                  <h3 className="font-display mt-3 whitespace-nowrap text-[clamp(1.1rem,1.9vw,1.6rem)] font-medium uppercase leading-none tracking-[0.05em] text-white/85 transition-colors duration-500 group-hover:text-white">
                    {brand.name}
                  </h3>
                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/30 transition-colors duration-500 group-hover:text-flame-300">
                    {brand.category}
                  </p>
                  <p className="mt-3 overflow-hidden text-[11px] leading-relaxed text-white/35 transition-all duration-500 lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-12 lg:group-hover:opacity-100 lg:group-hover:text-white/55">
                    {brand.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ── Assurance strip ──────────────────────────────────────── */}
        <div
          {...reveal(
            480,
            "mt-px grid grid-cols-1 divide-y divide-white/10 border border-t-0 border-white/10 bg-ink-950/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0",
          )}
        >
          {assurances.map((item) => (
            <div
              key={item.title}
              className="group relative flex items-center gap-4 overflow-hidden px-5 py-5 transition-colors duration-500 hover:bg-white/[0.03] sm:px-6"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-1000 group-hover:translate-x-full"
              />

              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-flame-500/30 bg-flame-500/[0.06]">
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full border border-dashed border-flame-500/40 animate-orbit-slow"
                />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  className="h-4 w-4 text-flame-400"
                >
                  <path
                    d="M4 12.5 9.5 18 20 6.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="relative min-w-0">
                <span className="font-display block text-[12px] font-medium uppercase tracking-[0.16em] text-white/85">
                  {item.title}
                </span>
                <span className="mt-1 block text-[11px] text-white/35">
                  {item.copy}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}