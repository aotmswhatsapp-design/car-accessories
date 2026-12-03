"use client";

import Image from "next/image";
import Link from "next/link";
import { useReveal } from "@/components/useReveal";

const services = [
  {
    index: "01",
    title: "Paint Protection Film",
    category: "Protection",
    image: "/services/paint-protection-film.png",
    alt: "Paint protection film being applied to a black car bonnet",
    href: "/services/paint-protection-film",
  },
  {
    index: "02",
    title: "Ceramic Coating",
    category: "Detailing",
    image: "/services/ceramic-coating.png",
    alt: "Ceramic coating being applied to deep red car paint",
    href: "/services/ceramic-coating",
  },
  {
    index: "03",
    title: "Alloy Wheels & Tyres",
    category: "Wheel & Tyre",
    image: "/services/alloy-wheels-tyres.png",
    alt: "Display wall of premium alloy wheels and tyres",
    href: "/services/alloy-wheels-tyres",
  },
  {
    index: "04",
    title: "4×4 Modification",
    category: "Off-Road",
    image: "/services/four-by-four-modification.png",
    alt: "Modified 4x4 pickup truck on a muddy off-road trail",
    href: "/services/4x4-modification",
  },
  {
    index: "05",
    title: "Interior Upgrades",
    category: "Comfort",
    image: "/services/interior-upgrades.png",
    alt: "Premium car dashboard with leather and wood trim",
    href: "/services/interior-upgrades",
  },
  {
    index: "06",
    title: "Car Accessories",
    category: "Accessories",
    image: "/services/car-accessories.png",
    alt: "Quilted tan leather seats in a customized cabin",
    href: "/services/car-accessories",
  },
  {
    index: "07",
    title: "Thar Mods",
    category: "Custom Builds",
    image: "/services/thar-mods.png",
    alt: "Black Thar-styled off-roader in a workshop",
    href: "/services/thar-mods",
  },
  {
    index: "08",
    title: "Sound Proofing",
    category: "Acoustics",
    image: "/services/sound-proofing.png",
    alt: "Sound deadening mats installed inside a car door panel",
    href: "/services/sound-proofing",
  },
];

/**
 * "What we do" — the eight service categories as a photographic wall.
 * Entrance motion is delegated to `useReveal`; hover and ambient motion
 * stay in CSS (scale, shine wipe, ignition line, orbiting arrow ring).
 */
export default function Services() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="services"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(120%_85%_at_50%_0%,black_0%,transparent_74%)]" />

        <div className="absolute left-1/2 top-[-14%] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-flame-500/10 blur-[130px] animate-glow [animation-delay:2.6s]" />
        <div className="absolute -right-20 bottom-[12%] h-[380px] w-[380px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:4s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="mx-auto max-w-3xl text-center">
          <div {...reveal(0, "flex items-center justify-center gap-3")}>
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-flame-500/70" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
              What We Do
            </span>
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-flame-500/70" />
          </div>

          <h2 className="font-display mt-5 text-[clamp(2rem,min(5.2vw,6.6vh),4rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
            <span {...reveal(90, "block")}>
              <span className="text-shimmer">Complete Automotive</span>
            </span>
            <span {...reveal(170, "block")}>
              <span className="text-flame-500">Solutions</span> Under One
            </span>
            <span {...reveal(250, "block text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)]")}>
              Roof
            </span>
          </h2>

          <p
            {...reveal(
              320,
              "mx-auto mt-6 max-w-xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
            )}
          >
            From protection and detailing to styling, technology, comfort and off-road
            customization — everything your vehicle needs, all in one destination.
          </p>
        </div>

        {/* ── Service wall ─────────────────────────────────────────── */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {services.map((service, i) => {
            const isServicePage = service.href.startsWith("/");
            const revealProps = reveal(
              120 + i * 70,
              "group relative flex flex-col overflow-hidden border border-white/10 bg-ink-900/40 transition-colors duration-500 hover:border-flame-500/40",
            );

            const card = (
              <>
                {/* ignition line */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-flame-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
                />

                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover opacity-85 transition-[scale,opacity,transform] duration-[1200ms] ease-out group-hover:scale-[1.06] group-hover:opacity-100"
                  />

                  {/* legibility + hover bloom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-ink-950/10" />
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(120%_100%_at_50%_120%,rgba(255,106,18,0.35),transparent_70%)]" />

                  {/* shine wipe */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-[1200ms] group-hover:translate-x-full"
                  />

                  {/* index chip */}
                  <span className="font-display absolute left-3 top-3 rounded-full border border-white/15 bg-ink-950/55 px-2 py-0.5 text-[9px] tracking-[0.22em] text-white/55 backdrop-blur-sm transition-colors duration-500 group-hover:border-flame-500/50 group-hover:text-flame-300">
                    {service.index}
                  </span>
                </div>

                <div className="relative flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.28em] text-flame-400/90">
                      {service.category}
                    </p>
                    <h3 className="font-display mt-1 truncate text-[13px] font-medium uppercase tracking-[0.05em] text-white/85 transition-colors duration-500 group-hover:text-white">
                      {service.title}
                    </h3>
                  </div>

                  <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-flame-500/40 text-flame-400 transition-all duration-500 group-hover:border-flame-400 group-hover:bg-flame-500 group-hover:text-ink-950">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-dashed border-flame-500/30 animate-orbit-slow"
                    />
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden
                      className="relative h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M7 17 17 7M9 7h8v8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </>
            );

            return isServicePage ? (
              <Link
                key={service.title}
                href={service.href}
                aria-label={`${service.title} — view service`}
                {...revealProps}
              >
                {card}
              </Link>
            ) : (
              <a
                key={service.title}
                href={service.href}
                aria-label={`${service.title} — enquire now`}
                {...revealProps}
              >
                {card}
              </a>
            );
          })}
        </div>

        {/* ── Footer link ──────────────────────────────────────────── */}
        <div
          {...reveal(
            720,
            "mt-10 flex flex-col items-center justify-center gap-3 border-t border-white/10 pt-8 sm:flex-row sm:gap-6",
          )}
        >
          <a
            href="#enquiry"
            className="group inline-flex items-center gap-2.5 font-display text-[11px] font-medium uppercase tracking-[0.26em] text-white/60 transition-colors duration-300 hover:text-flame-300"
          >
            Book an Appointment
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>

          <span aria-hidden className="hidden h-3 w-px bg-white/15 sm:block" />

          <span className="text-[9px] uppercase tracking-[0.26em] text-white/30">
            08 categories · Installed in-house
          </span>
        </div>
      </div>
    </section>
  );
}