"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stats: Array<{ to?: number; text?: string; label: string }> = [
  { to: 5, label: "Authorised brands" },
  { to: 8, label: "Service categories" },
  { text: "4×4", label: "Off-road & Thar builds" },
];

const brands = [
  { name: "HERTZ", type: "Audio" },
  { name: "BLAUPUNKT", type: "Audio & Automotive" },
  { name: "RHINE PRO", type: "Protection" },
  { name: "AOZOOM", type: "Automotive" },
  { name: "AUDISON", type: "Premium Audio" },
];

const services = [
  "Paint Protection Film",
  "Ceramic Coating",
  "Alloy Wheels & Tyres",
  "4×4 Modification",
  "Interior Upgrades",
  "Thar Mods",
  "Sound Proofing",
  "Car Audio",
];

const chips = [
  { title: "PPF & Ceramic", meta: "Protection", pos: "right-0 top-[6%]" },
  { title: "Premium Audio", meta: "Sound", pos: "right-[24%] top-[46%]" },
  { title: "4×4 / Thar Builds", meta: "Off-road", pos: "right-[4%] bottom-[16%]" },
];

const corners = [
  "left-8 top-10 border-l border-t",
  "right-8 top-10 border-r border-t",
  "left-8 bottom-24 border-l border-b",
  "right-8 bottom-24 border-r border-b",
];

const sparks = [
  { left: "10%", top: "70%", delay: 0, duration: 12 },
  { left: "24%", top: "84%", delay: 2200, duration: 14 },
  { left: "37%", top: "60%", delay: 4800, duration: 11 },
  { left: "51%", top: "76%", delay: 900, duration: 15 },
  { left: "65%", top: "66%", delay: 3600, duration: 13 },
  { left: "77%", top: "82%", delay: 6000, duration: 12 },
  { left: "89%", top: "58%", delay: 1500, duration: 16 },
];

function CountUp({ to }: { to: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    // Reduced motion skips the ease by running a zero-length count: the first
    // frame already lands on the final number, so the effect never calls
    // setState synchronously.
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1500;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    const settle = duration > 0 ? setTimeout(() => setValue(to), duration + 300) : null;

    return () => {
      cancelAnimationFrame(frame);
      if (settle !== null) clearTimeout(settle);
    };
  }, [to]);

  return <>{String(value).padStart(2, "0")}</>;
}

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  /* Scroll-scrubbed depth: writes --sp (0 → 1) while the hero leaves */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      el.style.setProperty("--sp", progress.toFixed(4));
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950 pt-[68px] text-white"
    >
      {/* ── Ambient background layers ─────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* engineering grid */}
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(115%_85%_at_55%_35%,black_10%,transparent_78%)]" />

        {/* orange bloom behind the car */}
        <div className="absolute right-[-12%] top-1/2 h-[680px] w-[680px] -translate-y-1/2">
          <div className="h-full w-full rounded-full bg-flame-500/20 blur-[120px] animate-glow" />
        </div>
        <div className="absolute right-[18%] bottom-[-18%] h-[420px] w-[420px] rounded-full bg-flame-600/15 blur-[110px] animate-glow [animation-delay:1.6s]" />

        {/* drifting sparks */}
        {sparks.map((spark) => (
          <span
            key={`${spark.left}-${spark.top}`}
            className="absolute h-1 w-1 rounded-full bg-flame-400/80 animate-drift"
            style={{
              left: spark.left,
              top: spark.top,
              animationDelay: `${spark.delay}ms`,
              animationDuration: `${spark.duration}s`,
            }}
          />
        ))}

        {/* top hairline light */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent" />
      </div>

      {/* ── Desktop car backdrop ──────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[72%] overflow-hidden lg:block"
      >
        <div className="scroll-car absolute inset-0">
          <div className="absolute inset-0 animate-car-in">
            <Image
              src="/hero-car.png"
              alt=""
              fill
              priority
              sizes="72vw"
              className="object-cover object-[62%_center] opacity-95"
            />
          </div>
        </div>

        {/* light sweep across the bodywork */}
        <div className="absolute inset-y-[-30%] left-0 w-[26%] animate-sweep bg-gradient-to-r from-transparent via-white/12 to-transparent blur-2xl" />

        {/* scanner line */}
        <div className="absolute inset-x-0 h-px animate-scan bg-gradient-to-r from-transparent via-flame-400/70 to-transparent" />

        {/* framing brackets */}
        {corners.map((corner, index) => (
          <span
            key={corner}
            className={`absolute h-8 w-8 border-flame-500/40 animate-bracket ${corner}`}
            style={{ animationDelay: `${500 + index * 120}ms` }}
          />
        ))}

        {/* text-safe gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/70" />
      </div>

      {/* ── Orbiting rings ────────────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 lg:block"
      >
        <div className="scroll-rings absolute inset-0">
          <div className="absolute inset-0 rounded-full border border-dashed border-white/10 animate-orbit" />
          <div className="absolute inset-16 rounded-full border border-flame-500/20 animate-orbit-slow [animation-direction:reverse]" />
          <div className="absolute inset-32 rounded-full border border-white/[0.06]" />
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────── */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 lg:px-10">
        {/* hero body */}
        <div className="grid grid-cols-1 flex-1 content-center gap-10 py-[clamp(1rem,3vh,2.5rem)] sm:py-14 lg:grid-cols-12 lg:gap-6 lg:py-[clamp(1rem,3vh,2.5rem)]">
          <div className="scroll-content min-w-0 lg:col-span-7">
            {/* eyebrow with rotating beam border */}
            <div
              className="relative inline-flex overflow-hidden rounded-full p-px animate-rise"
              style={{ animationDelay: "80ms" }}
            >
              <span aria-hidden className="beam-ring absolute inset-[-180%] animate-beam" />
              <div className="relative flex items-center gap-3 rounded-full bg-ink-950/90 px-4 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-400 animate-pulse-dot" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-300">
                  Authorised brand partners
                </span>
              </div>
            </div>

            {/* headline */}
            <h1
              className="font-display mt-5 text-[clamp(2.1rem,min(5.4vw,7.2vh),4.2rem)] font-medium uppercase leading-[0.92] tracking-[0.005em] animate-rise"
              style={{ animationDelay: "180ms" }}
            >
              <span className="block">
                <span className="text-shimmer">Premium Car</span>
              </span>
              <span className="block">
                <span className="text-shimmer">Accessories</span>
                <span className="text-flame-500"> &</span>
              </span>
              <span className="block text-transparent [-webkit-text-stroke:1.5px_rgba(255,106,18,0.85)]">
                Modification
              </span>
              <span className="relative mt-4 block w-fit text-[0.34em] font-medium tracking-[0.34em] text-white/40">
                In Vijayawada
                <span
                  aria-hidden
                  className="absolute -bottom-2 left-0 h-px w-full origin-left animate-line-grow bg-gradient-to-r from-flame-500 to-transparent"
                />
              </span>
            </h1>

            {/* sub copy */}
            <p
              className="mt-6 max-w-lg text-[14px] leading-relaxed text-white/60 animate-rise sm:text-[15px]"
              style={{ animationDelay: "300ms" }}
            >
              Premium car accessories, protection, customization, audio, interiors and performance
              solutions — professionally installed under one roof in Vijayawada.
            </p>

            {/* CTAs */}
            <div
              className="font-display mt-7 flex flex-col gap-3 animate-rise sm:flex-row sm:items-center"
              style={{ animationDelay: "420ms" }}
            >
              <a
                href="#enquiry"
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-flame-500 px-6 py-3 font-display text-[13px] font-medium uppercase tracking-[0.14em] text-ink-950 shadow-[0_14px_40px_-12px_rgba(255,106,18,0.9)] transition-colors duration-300 hover:bg-flame-400"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Book an Appointment</span>
                <span className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>

              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 px-6 py-3 font-display text-[13px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:border-white/35 hover:bg-white/[0.06] hover:text-white"
              >
                Explore Services
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </div>

            {/* stats */}
            <dl
              className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-4 animate-rise"
              style={{ animationDelay: "540ms" }}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="font-display block text-[22px] font-medium tracking-[0.01em] tabular-nums text-white sm:text-[26px]">
                      {stat.text ?? <CountUp to={stat.to ?? 0} />}
                    </span>
                    <span className="block text-[10px] uppercase leading-snug tracking-[0.16em] text-white/35">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

          </div>

          {/* floating spec chips (desktop, over the car) */}
          <div className="relative hidden lg:col-span-5 lg:block">
            {chips.map((chip, index) => (
              <div
                key={chip.title}
                className={`absolute ${chip.pos}`}
              >
                <div
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/60 px-3.5 py-2.5 backdrop-blur-md animate-rise"
                  style={{ animationDelay: `${720 + index * 150}ms` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-flame-500" />
                  <span>
                    <span className="font-display block text-[12px] font-medium uppercase tracking-[0.12em] text-white/85">
                      {chip.title}
                    </span>
                    <span className="block text-[8px] uppercase tracking-[0.26em] text-white/35">
                      {chip.meta}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* mobile / tablet car image */}
          <div className="relative lg:hidden">
            <div aria-hidden className="absolute -inset-8 rounded-[3rem] bg-flame-500/15 blur-3xl" />
            <div className="group relative overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="/hero-car.png"
                alt="Premium car detailed at Hunterz Car Accessories, Vijayawada"
                width={1200}
                height={675}
                priority
                sizes="(max-width: 1024px) 100vw, 0px"
                className="h-44 w-full object-cover object-[62%_center] transition-transform duration-[1200ms] ease-out group-hover:scale-105 sm:h-64"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-4 gap-y-1 px-5 pb-4 text-[9px] uppercase tracking-[0.24em] text-white/55">
                <span className="text-flame-400">●</span> PPF · Ceramic
                <span className="text-flame-400">●</span> Audio
                <span className="text-flame-400">●</span> 4×4
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Service ticker (reverse) + brand marquee ──────────────── */}
      <div className="relative border-t border-white/10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-950 to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-950 to-transparent sm:w-28" />

        {/* services, running right-to-left */}
        <div className="overflow-hidden border-b border-white/[0.06]">
          <div className="flex w-max animate-marquee-reverse py-2 hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {services.map((service) => (
                  <span key={service} className="flex items-center gap-8">
                    <span className="font-display text-[11px] uppercase tracking-[0.24em] text-white/25 transition-colors duration-300 hover:text-flame-400">
                      {service}
                    </span>
                    <span className="h-1 w-1 rotate-45 bg-flame-500/40" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* brands, running left-to-right */}
        <div className="flex w-max animate-marquee py-3.5 hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-12 pr-12"
            >
              {brands.map((brand) => (
                <div key={brand.name} className="group flex items-center gap-3">
                  <span className="font-display text-[15px] font-medium tracking-[0.18em] text-white/45 transition-colors duration-300 group-hover:text-white/85">
                    {brand.name}
                  </span>
                  <span className="hidden text-[8px] uppercase tracking-[0.26em] text-white/20 sm:block">
                    {brand.type}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-flame-500/50" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
