"use client";

import { useReveal } from "@/components/useReveal";

const films = [
  { index: "01", name: "XPEL", note: "Paint protection film" },
  { index: "02", name: "LLumar", note: "Paint protection film" },
  { index: "03", name: "RhinoPro", note: "Paint protection film" },
  { index: "04", name: "3M", note: "Paint protection film" },
];

/**
 * "Premium films" — the brand plate wall. Entrance motion is delegated to
 * `useReveal`; the walking spotlight and hover states stay in CSS.
 */
export default function PpfFilms() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="films"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(125%_95%_at_82%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -right-24 top-4 h-[360px] w-[360px] rounded-full bg-flame-600/14 blur-[130px] animate-glow" />
        <div className="absolute -left-20 bottom-0 h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.4s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-7">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                Premium Films
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2rem,min(5.4vw,6.8vh),4.2rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">PPF Brands</span>
              </span>
              <span {...reveal(170, "block")}>
                Available at <span className="text-flame-500">Hunterz.</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pb-1">
            <p
              {...reveal(
                240,
                "max-w-md text-[14px] leading-relaxed text-white/55 sm:text-[15px] lg:ml-auto",
              )}
            >
              Explore premium film options based on your vehicle and protection
              requirements.
            </p>

            <div
              {...reveal(
                320,
                "mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/10 pt-4 text-[9px] font-semibold uppercase tracking-[0.28em] lg:justify-end",
              )}
            >
              <span className="flex items-center gap-2 text-flame-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                04 film brands
              </span>
              <span className="text-white/35">Fitted in-house</span>
            </div>
          </div>
        </div>

        {/* ── Plate wall ───────────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-2 gap-px border border-white/10 bg-white/[0.07] lg:mt-14 lg:grid-cols-4">
          {films.map((film, index) => (
            <article
              key={film.name}
              {...reveal(
                120 + index * 90,
                "group relative isolate flex min-h-[168px] flex-col justify-between overflow-hidden bg-ink-950 px-5 py-5 transition-colors duration-500 hover:bg-ink-900 sm:min-h-[188px] sm:px-6",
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
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />

              <div className="relative flex items-start justify-between gap-3">
                <span className="font-display text-[10px] tracking-[0.3em] text-white/25 transition-colors duration-500 group-hover:text-flame-400">
                  {film.index}
                </span>

                <span className="flex items-center gap-1.5 text-[7px] font-semibold uppercase tracking-[0.22em] text-white/25 transition-colors duration-500 group-hover:text-flame-300">
                  <span className="h-1 w-1 rounded-full bg-flame-500/70" />
                  Available
                </span>
              </div>

              <div className="relative mt-10 transition-transform duration-500 group-hover:-translate-y-1">
                <span
                  aria-hidden
                  className="block h-px w-6 origin-left bg-flame-500/50 transition-all duration-500 group-hover:w-14"
                />
                <h3 className="font-display mt-3 whitespace-nowrap text-[clamp(1.15rem,2vw,1.65rem)] font-medium uppercase leading-none tracking-[0.05em] text-white/85 transition-colors duration-500 group-hover:text-white">
                  {film.name}
                </h3>
                <p className="mt-2 text-[8.5px] font-semibold uppercase tracking-[0.24em] text-white/30 transition-colors duration-500 group-hover:text-flame-300">
                  {film.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* ── Product note ─────────────────────────────────────────── */}
        <div
          {...reveal(
            480,
            "mt-5 flex flex-col gap-4 border border-white/10 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",
          )}
        >
          <p className="flex items-start gap-3 text-[11px] leading-relaxed text-white/40 sm:max-w-3xl">
            <span
              aria-hidden
              className="font-display mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full border border-flame-500/40 text-[9px] text-flame-400"
            >
              i
            </span>
            Film performance, finish, warranty and feature sets can vary by product.
            Ask the Hunterz team for the specifications available for your vehicle.
          </p>

          <a
            href="#enquiry"
            className="group inline-flex shrink-0 items-center gap-2 font-display text-[10px] font-medium uppercase tracking-[0.2em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
          >
            Ask for specifications
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
