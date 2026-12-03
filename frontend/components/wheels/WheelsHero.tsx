import Image from "next/image";
import Link from "next/link";

const specs = [
  { index: "01", title: "Measured", meta: "Fitment" },
  { index: "02", title: "Balanced", meta: "Assembly" },
  { index: "03", title: "Genuine", meta: "Brands" },
];

const checks = [
  "PCD",
  "Offset",
  "Centre bore",
  "Brake clearance",
  "Load rating",
  "Speed rating",
];

const corners = [
  "left-4 top-4 border-l border-t",
  "right-4 top-4 border-r border-t",
  "left-4 bottom-4 border-l border-b",
  "right-4 bottom-4 border-r border-b",
];

/**
 * Alloy wheels and tyres hero. Above the fold, so the entrance stays pure CSS
 * (`animate-rise` + per-element delays) and never waits on an observer.
 * The showroom photo is static — no cursor tilt, no loop scaling.
 */
export default function WheelsHero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-ink-950 pt-[68px] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(115%_85%_at_62%_28%,black_8%,transparent_76%)]" />

        <div className="absolute right-[-14%] top-[-18%] h-[520px] w-[520px] rounded-full bg-flame-600/18 blur-[150px] animate-glow" />
        <div className="absolute -left-24 bottom-[-16%] h-[420px] w-[420px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.8s]" />

        <span
          className="absolute left-[44%] top-[62%] h-1 w-1 rounded-full bg-flame-400/70 animate-drift"
          style={{ animationDelay: "1200ms", animationDuration: "15s" }}
        />
        <span
          className="absolute left-[58%] top-[76%] h-1 w-1 rounded-full bg-flame-400/60 animate-drift"
          style={{ animationDelay: "3600ms", animationDuration: "13s" }}
        />
        <span
          className="absolute left-[36%] top-[82%] h-1 w-1 rounded-full bg-flame-400/50 animate-drift"
          style={{ animationDelay: "5400ms", animationDuration: "16s" }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pb-12 pt-8 lg:px-10 lg:pb-16 lg:pt-10">
        {/* ── Breadcrumb ───────────────────────────────────────────── */}
        <nav aria-label="Breadcrumb" className="animate-rise" style={{ animationDelay: "60ms" }}>
          <ol className="flex flex-wrap items-center gap-2.5 text-[8.5px] font-semibold uppercase tracking-[0.28em] text-white/30">
            <li>
              <Link href="/" className="transition-colors duration-300 hover:text-white/70">
                Home
              </Link>
            </li>
            <li aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/60" />
            <li>
              <Link
                href="/#services"
                className="transition-colors duration-300 hover:text-white/70"
              >
                Services
              </Link>
            </li>
            <li aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/60" />
            <li aria-current="page" className="text-flame-300/90">
              Alloy Wheels &amp; Tyres
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* ── Copy ─────────────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            {/* eyebrow with rotating beam border */}
            <div
              className="relative inline-flex animate-rise overflow-hidden rounded-full p-px"
              style={{ animationDelay: "120ms" }}
            >
              <span aria-hidden className="beam-ring absolute inset-[-180%] animate-beam" />
              <div className="relative flex items-center gap-3 rounded-full bg-ink-950/90 px-4 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-400 animate-pulse-dot" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-300">
                  Wheels &amp; Tyres in Vijayawada
                </span>
              </div>
            </div>

            <h1
              className="font-display mt-6 animate-rise text-[clamp(2.5rem,min(6.4vw,8.4vh),5rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]"
              style={{ animationDelay: "200ms" }}
            >
              <span className="block">
                <span className="text-shimmer">Alloy Wheels</span>
              </span>
              <span className="block">&amp; Tyres in</span>
              <span className="block">
                <span className="text-flame-500">Vijayawada.</span>
              </span>
            </h1>

            <p
              className="font-display mt-5 animate-rise text-[9.5px] font-medium uppercase leading-relaxed tracking-[0.26em] text-flame-300/90 sm:text-[10.5px]"
              style={{ animationDelay: "260ms" }}
            >
              Sharper stance. Confident grip. Balanced ride.
            </p>

            <p
              className="mt-5 max-w-lg animate-rise text-[14px] leading-relaxed text-white/60 sm:text-[15px]"
              style={{ animationDelay: "320ms" }}
            >
              Upgrade the way your car looks and drives with alloy wheels and tyres
              from Hunterz Car Accessories. Correct fitment, careful mounting and
              precise balancing — matched to your vehicle and how you use it.
            </p>

            {/* CTAs */}
            <div
              className="font-display mt-7 flex flex-col gap-3 animate-rise sm:flex-row sm:items-center"
              style={{ animationDelay: "400ms" }}
            >
              <a
                href="#enquiry"
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-flame-500 px-6 py-3 font-display text-[13px] font-medium uppercase tracking-[0.14em] text-ink-950 shadow-[0_14px_40px_-12px_rgba(255,106,18,0.9)] transition-colors duration-300 hover:bg-flame-400"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Get a Wheel &amp; Tyre Quote</span>
                <span className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>

              <a
                href="#enquiry"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 px-6 py-3 font-display text-[13px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:border-white/35 hover:bg-white/[0.06] hover:text-white"
              >
                Book an Appointment
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </div>

            {/* specs */}
            <dl
              className="mt-9 grid max-w-lg animate-rise grid-cols-3 divide-x divide-white/10 border-y border-white/10"
              style={{ animationDelay: "520ms" }}
            >
              {specs.map((spec, index) => (
                <div key={spec.title} className={`py-3.5 ${index === 0 ? "pr-4" : "px-4"}`}>
                  <span className="font-display block text-[8px] tracking-[0.3em] text-white/25">
                    {spec.index}
                  </span>
                  <dt className="font-display mt-1.5 text-[12px] font-medium uppercase leading-none tracking-[0.1em] text-white/90 sm:text-[13px]">
                    {spec.title}
                  </dt>
                  <dd className="mt-1.5 text-[7.5px] font-semibold uppercase tracking-[0.22em] text-white/35">
                    {spec.meta}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── Showroom visual ──────────────────────────────────────── */}
          <div
            className="relative animate-rise lg:col-span-5"
            style={{ animationDelay: "380ms" }}
          >
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[3rem] bg-flame-500/12 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-[1.5rem] rounded-tr-[3.5rem] border border-white/10 bg-ink-900 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.95)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/services/alloy-wheels-tyres.png"
                  alt="Premium alloy wheels and tyres on display at Hunterz, Vijayawada"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover opacity-90"
                />

                {/* legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-ink-950/25" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink-950/40 via-transparent to-transparent" />

                {/* light sweep + scanner */}
                <div
                  aria-hidden
                  className="absolute inset-y-[-30%] -left-1/3 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/12 to-transparent blur-2xl"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 h-px animate-scan bg-gradient-to-r from-transparent via-flame-400/60 to-transparent"
                />

                {/* framing brackets */}
                {corners.map((corner, index) => (
                  <span
                    aria-hidden
                    key={corner}
                    className={`absolute h-7 w-7 border-flame-500/45 animate-bracket ${corner}`}
                    style={{ animationDelay: `${560 + index * 110}ms` }}
                  />
                ))}

                {/* caption */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <div className="border border-white/10 bg-ink-950/85 py-2.5 pl-3 pr-4 backdrop-blur">
                    <span aria-hidden className="mr-2.5 inline-block h-6 w-[2px] bg-flame-500 align-middle" />
                    <span className="inline-block align-middle leading-none">
                      <span className="block text-[7px] uppercase tracking-[0.28em] text-white/40">
                        Hunterz Workshop
                      </span>
                      <span className="font-display mt-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-white">
                        Wheel &amp; Tyre Fitment
                      </span>
                    </span>
                  </div>

                  <span className="hidden items-center gap-2 pb-1 text-[8px] font-semibold uppercase tracking-[0.24em] text-white/45 sm:flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                    Vijayawada
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Specification rail ───────────────────────────────────── */}
        <div
          className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 animate-rise"
          style={{ animationDelay: "640ms" }}
        >
          {checks.map((item, index) => (
            <span key={item} className="flex items-center gap-5">
              {index > 0 && (
                <span aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/50" />
              )}
              <span className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
                {item}
              </span>
            </span>
          ))}
          <span className="ml-auto hidden text-[8px] font-semibold uppercase tracking-[0.26em] text-white/25 lg:block">
            Fitted in-house
          </span>
        </div>
      </div>
    </section>
  );
}
