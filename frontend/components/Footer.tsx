import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const explore = [
  { label: "Home", href: "/#top" },
  { label: "Brands", href: "/#brands" },
  { label: "The Experience", href: "/#experience" },
  { label: "Services", href: "/#services" },
  { label: "Why Hunterz", href: "/#why" },
  { label: "Our Commitment", href: "/#commitment" },
  { label: "Our Reach", href: "/#reach" },
  { label: "About Us", href: "/#about" },
];

const services = [
  { label: "Paint Protection Film", href: "/services/paint-protection-film" },
  { label: "Ceramic Coating", href: "/services/ceramic-coating" },
  { label: "Alloy Wheels & Tyres", href: "/services/alloy-wheels-tyres" },
  { label: "4×4 Modification", href: "/services/4x4-modification" },
  { label: "Interior Upgrades", href: "/services/interior-upgrades" },
  { label: "Car Accessories", href: "/services/car-accessories" },
  { label: "Thar Mods", href: "/services/thar-mods" },
  { label: "Sound Proofing", href: "/services/sound-proofing" },
];

function Icon({ name }: { name: "phone" | "mail" | "pin" | "instagram" | "facebook" }) {
  const line = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4">
        <rect {...line} x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle {...line} cx="12" cy="12" r="3.7" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4">
        <path
          {...line}
          d="M14.5 8.5h2.2V5.6h-2.6c-2.1 0-3.4 1.4-3.4 3.5v1.6H8.2v3h2.5v7h3.1v-7h2.4l.4-3h-2.8V9.6c0-.7.3-1.1.7-1.1Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-[15px] w-[15px]">
      {name === "phone" && (
        <path
          {...line}
          d="M6.6 3.5h2.2l1.4 3.6-1.8 1.3a11.6 11.6 0 0 0 5.4 5.4l1.3-1.8 3.6 1.4v2.2a2.1 2.1 0 0 1-2.3 2.1A15.4 15.4 0 0 1 4.5 5.8 2.1 2.1 0 0 1 6.6 3.5Z"
        />
      )}
      {name === "mail" && (
        <>
          <rect {...line} x="3.3" y="5.5" width="17.4" height="13" rx="2" />
          <path {...line} d="m4 7 8 5.6L20 7" />
        </>
      )}
      {name === "pin" && (
        <>
          <path {...line} d="M12 21s6.3-5.5 6.3-11a6.3 6.3 0 1 0-12.6 0C5.7 15.5 12 21 12 21Z" />
          <circle {...line} cx="12" cy="10" r="2.3" />
        </>
      )}
    </svg>
  );
}

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400/85">
      <span aria-hidden className="h-1 w-1 bg-flame-500" />
      {children}
    </p>
  );
}

const linkClass =
  "group flex items-center gap-0 text-[11.5px] text-white/45 transition-colors duration-300 hover:text-white";

export default async function Footer() {
  "use cache";

  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[0.08] bg-ink-950 text-white">
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(120%_90%_at_50%_120%,black_0%,transparent_75%)]" />

        <div className="absolute -bottom-40 left-1/2 h-[460px] w-[720px] -translate-x-1/2 rounded-full bg-flame-600/10 blur-[160px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* ── Closing CTA ───────────────────────────────────────── */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[8px] font-semibold uppercase tracking-[0.32em] text-white/30">
              Ready when you are
            </p>
            <p className="font-display mt-2 text-[clamp(1.35rem,2.8vw,2rem)] font-medium uppercase leading-none tracking-[0.01em]">
              Let&apos;s build your <span className="text-flame-500">next upgrade.</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#enquiry"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-flame-500 px-5 py-3 font-display text-[11px] font-medium uppercase tracking-[0.16em] text-ink-950 transition-colors duration-300 hover:bg-flame-400"
            >
              <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Book an Appointment</span>
              <span className="relative transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="tel:+919959895500"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-display text-[11px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-white"
            >
              <Icon name="phone" />
              <span className="whitespace-nowrap">+91 99598 95500</span>
            </a>
          </div>
        </div>

        {/* ── Columns ───────────────────────────────────────────── */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* brand */}
          <div className="lg:col-span-4">
            <Link href="/#top" className="group relative inline-flex items-center" aria-label="Hunterz Car Accessories">
              <span
                aria-hidden
                className="absolute inset-x-2 bottom-1 h-7 rounded-full bg-flame-500/20 opacity-80 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <Image
                src="/hunterz-logo.png"
                alt="Hunterz Car Accessories"
                width={882}
                height={784}
                className="relative h-20 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-xs text-[12px] leading-relaxed text-white/40">
              Premium car accessories, protection and customization — professionally
              installed under one roof in Vijayawada.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hunterz Car Accessories on Instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/50 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-flame-300"
              >
                <Icon name="instagram" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hunterz Car Accessories on Facebook"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/50 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-flame-300"
              >
                <Icon name="facebook" />
              </a>
              <a
                href="https://wa.me/919959895500"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Hunterz on WhatsApp"
                className="ml-1 inline-flex h-9 items-center gap-2 rounded-full border border-white/10 px-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50 transition-colors duration-300 hover:border-flame-500/50 hover:text-flame-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* explore */}
          <nav aria-label="Explore" className="lg:col-span-2">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="mt-5 space-y-2.5">
              {explore.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    <span className="mr-2 h-px w-0 bg-flame-500 transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <ColumnHeading>Services</ColumnHeading>
            <ul className="mt-5 space-y-2.5">
              {services.map((service) => (
                <li key={service.label}>
                  {service.href.startsWith("/") ? (
                    <Link href={service.href} className={linkClass}>
                      <span className="mr-2 h-px w-0 bg-flame-500 transition-all duration-300 group-hover:w-3" />
                      {service.label}
                    </Link>
                  ) : (
                    <a href={service.href} className={linkClass}>
                      <span className="mr-2 h-px w-0 bg-flame-500 transition-all duration-300 group-hover:w-3" />
                      {service.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* contact */}
          <div className="lg:col-span-3">
            <ColumnHeading>Visit &amp; Contact</ColumnHeading>

            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <span className="mt-0.5 text-flame-500/80">
                  <Icon name="pin" />
                </span>
                <span className="text-[11.5px] leading-relaxed text-white/45">
                  Siddhartha Nagar,
                  <br />
                  Vijayawada, Andhra Pradesh 520010
                </span>
              </li>

              <li className="flex gap-3">
                <span className="mt-0.5 text-flame-500/80">
                  <Icon name="phone" />
                </span>
                <a href="tel:+919959895500" className="text-[11.5px] text-white/45 transition-colors duration-300 hover:text-white">
                  +91 99598 95500
                </a>
              </li>

              <li className="flex gap-3">
                <span className="mt-0.5 text-flame-500/80">
                  <Icon name="mail" />
                </span>
                <a
                  href="mailto:hunterzvijaywada@gmail.com"
                  className="break-all text-[11.5px] text-white/45 transition-colors duration-300 hover:text-white"
                >
                  hunterzvijaywada@gmail.com
                </a>
              </li>
            </ul>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Hunterz+Car+Accessories+Siddhartha+Nagar+Vijayawada"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-flame-400/85 transition-colors duration-300 hover:text-flame-300"
            >
              Get Directions
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* ── Oversized wordmark ────────────────────────────────── */}
        <div aria-hidden className="relative select-none overflow-hidden border-t border-white/[0.06] pt-10 pb-5">
          <p className="font-display text-center text-[clamp(3.2rem,15.5vw,10rem)] font-medium uppercase leading-[0.85] tracking-[0.02em] text-white/[0.035] [-webkit-text-stroke:1px_rgba(255,255,255,0.09)]">
            Hunterz
          </p>
        </div>

        {/* ── Bottom bar ────────────────────────────────────────── */}
        <div
          data-whatsapp-clear
          className="relative flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-5 text-[8.5px] font-semibold uppercase tracking-[0.24em] text-white/25 sm:flex-row"
        >
          <p>© {year} Hunterz Car Accessories</p>
          <p className="hidden sm:block">Vijayawada · Andhra Pradesh</p>
          <Link href="/#top" className="group flex items-center gap-2 transition-colors duration-300 hover:text-flame-300">
            Back to top
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}