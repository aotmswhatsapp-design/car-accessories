"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { id: "brands", label: "Brands" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "why", label: "Why Hunterz" },
  { id: "reach", label: "Reach" },
  { id: "enquiry", label: "Contact" },
];

/**
 * Fixed primary navigation. Transparent over the hero, then settles into a
 * blurred ink bar once the page scrolls. The active section is tracked with a
 * single rAF-throttled scroll listener; the mobile panel locks body scroll.
 */
export default function Navbar() {
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  /* scroll state + scroll-spy */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      const probe = window.scrollY + 150;
      let current = "";
      for (const link of links) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= probe) {
          current = link.id;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* mobile panel: lock the page and close on Escape */
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /* never leave the panel open when the desktop nav takes over */
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled || open;

  /**
   * Anchor navigation with an exact offset. Doing this ourselves (instead of
   * relying on CSS scroll-margin) keeps the landing position identical across
   * browsers, re-aligns when the same link is clicked twice, and still works
   * while the mobile panel has the document scroll locked.
   */
  const goTo = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    // leave modified clicks (new tab / new window) to the browser
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();

    const headerH = headerRef.current?.offsetHeight ?? 68;
    const offset = headerH + 20;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - offset,
    );
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    // release the mobile panel's scroll lock before scrolling
    document.body.style.overflow = "";
    setOpen(false);
    setActive(id);

    requestAnimationFrame(() => {
      window.scrollTo({ top, behavior });
      window.history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
        solid
          ? "border-b border-white/[0.08] bg-ink-950/85 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-flame-500 focus:px-4 focus:py-2 focus:text-[11px] focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-ink-950"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
        {/* ── Brand ─────────────────────────────────────────────── */}
        <a
          href="#top"
          onClick={goTo("top")}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Hunterz Car Accessories — back to top"
        >
          <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-flame-500/40 bg-flame-500/10">
            <span aria-hidden className="beam-ring absolute inset-[-130%] animate-beam-slow opacity-50" />
            <span className="font-display relative text-[11px] font-bold tracking-tight text-flame-400">
              HZ
            </span>
          </span>
          <span className="leading-tight">
            <span className="font-display block text-[13px] font-medium tracking-[0.22em] text-white">
              HUNTERZ
            </span>
            <span className="block text-[7px] font-medium tracking-[0.28em] text-white/40">
              CAR ACCESSORIES
            </span>
          </span>
        </a>

        {/* ── Desktop links ─────────────────────────────────────── */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const isActive = active === link.id;

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={goTo(link.id)}
                aria-current={isActive ? "true" : undefined}
                className={`group font-display relative text-[10.5px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? "text-white" : "text-white/45 hover:text-white/90"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-flame-500 transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* ── Actions ───────────────────────────────────────────── */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="tel:+919959895500"
            className="hidden items-center gap-2 text-[10px] font-medium tracking-[0.16em] text-white/45 transition-colors duration-300 hover:text-white/85 xl:flex"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-flame-500/60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-flame-500" />
            </span>
            +91 99598 95500
          </a>

          <a
            href="#enquiry"
            onClick={goTo("enquiry")}
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-flame-500 px-4 py-2.5 font-display text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-950 transition-colors duration-300 hover:bg-flame-400 sm:inline-flex"
          >
            <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Book an Appointment</span>
            <span className="relative transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-white transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${
                  open ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[5.5px] h-px w-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[11px] h-px w-full bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* ── Mobile panel ────────────────────────────────────────── */}
      <div
        id="mobile-nav"
        inert={!open}
        className={`fixed inset-x-0 top-[68px] z-40 h-[calc(100svh-68px)] overflow-y-auto bg-ink-950 transition-[opacity,transform] duration-300 lg:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(90%_60%_at_50%_0%,black_0%,transparent_80%)]" />
          <div className="absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-flame-600/12 blur-[110px]" />
        </div>

        <nav aria-label="Mobile" className="relative mx-auto flex min-h-full w-full max-w-7xl flex-col px-6 pb-8 pt-2">
          {links.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={goTo(link.id)}
              aria-current={active === link.id ? "true" : undefined}
              className={`group flex items-center justify-between border-b border-white/[0.07] py-4 ${
                active === link.id ? "text-flame-400" : "text-white/80"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="font-display text-[9px] tracking-[0.2em] text-white/25">
                  0{index + 1}
                </span>
                <span className="font-display text-[19px] uppercase tracking-[0.08em]">
                  {link.label}
                </span>
              </span>
              <span className="text-white/25 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          ))}

          <div className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
            <a
              href="mailto:hunterzvijaywada@gmail.com"
              className="block text-[11px] text-white/40 transition-colors duration-300 hover:text-white/75"
            >
              hunterzvijaywada@gmail.com
            </a>
            <p className="text-[10.5px] leading-relaxed text-white/30">
              Siddhartha Nagar, Vijayawada, Andhra Pradesh 520010
            </p>
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-7">
            <a
              href="#enquiry"
              onClick={goTo("enquiry")}
              className="group relative flex items-center justify-between overflow-hidden rounded-full bg-flame-500 px-5 py-3.5 font-display text-[12px] font-medium uppercase tracking-[0.16em] text-ink-950"
            >
              <span className="relative">Book an Appointment</span>
              <span className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="tel:+919959895500"
              className="flex items-center justify-between rounded-full border border-white/10 px-5 py-3.5 font-display text-[12px] font-medium uppercase tracking-[0.16em] text-white/75"
            >
              Call +91 99598 95500
              <span className="text-flame-400">↗</span>
            </a>
          </div>

          <p className="mt-5 text-center text-[8.5px] uppercase tracking-[0.3em] text-white/25">
            Siddhartha Nagar · Vijayawada
          </p>
        </nav>
      </div>
    </header>
  );
}