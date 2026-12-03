"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { serviceLinks } from "@/lib/services";
import { CartButton } from "@/components/shop/cart-button";

const links = [
  { id: "brands", label: "Brands" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "shop", label: "Shop" },
  { id: "why", label: "Why Hunterz" },
  { id: "reach", label: "Reach" },
  { id: "enquiry", label: "Contact" },
];

/**
 * Route transitions leave the outgoing page in the document behind a
 * `display: none` wrapper, so a bare `getElementById` can hand back the hidden
 * copy of a section and scroll nowhere. Only the copy that lays out belongs to
 * the page the visitor is actually looking at.
 */
function findSection(id: string) {
  const candidates = document.querySelectorAll<HTMLElement>(`[id="${id}"]`);

  for (const element of candidates) {
    if (element.getClientRects().length > 0) return element;
  }

  return null;
}

/**
 * Fixed primary navigation. Transparent over the hero, then settles into a
 * blurred ink bar once the page scrolls. On the landing page the link for the
 * section in view lights up — including Shop, whose entry sits between Services
 * and Why Hunterz exactly where the strip sits on the page; on its own route it
 * answers to the path instead. "Services" opens a dropdown of the eight service
 * pages and stays marked while one of them is open. The mobile panel carries
 * the same list as an inline accordion. The panel locks body scroll.
 *
 * The two account nodes are supplied by `SiteNavbar`, which resolves the
 * session on the server — this component only owns the chrome and its
 * scroll/menu behaviour.
 *
 * `currentPath` is handed in by the page rather than read with `usePathname`:
 * a URL read blocks prerendering under Cache Components, which left the bar
 * stuck on its prerendered shell. With the route passed as a prop the active
 * link is already correct in the static HTML and the whole site stays cached.
 */
type NavbarProps = {
  accountDesktop: ReactNode;
  accountMobile: ReactNode;
  currentPath?: string;
};

export default function Navbar({
  accountDesktop,
  accountMobile,
  currentPath,
}: NavbarProps) {
  const pathname = currentPath ?? null;
  const headerRef = useRef<HTMLElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  /* settle the bar into its solid state once the page scrolls */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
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

  /* light up whichever section is in view — landing page only */
  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;
    const ids = links.map((link) => link.id);

    const update = () => {
      frame = 0;
      const headerH = headerRef.current?.offsetHeight ?? 68;
      const probe = window.scrollY + headerH + 32;
      let current: string | null = null;

      for (const id of ids) {
        const el = findSection(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top + window.scrollY <= probe) current = id;
      }

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) current = ids[ids.length - 1];

      setActiveId((previous) => (previous === current ? previous : current));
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
  }, [pathname]);

  /* services dropdown: hover opens, a short delay closes so the panel is reachable */
  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const closeServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180);
  };

  useEffect(() => {
    if (!servicesOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [servicesOpen]);

  /* a new page starts with every menu closed and, unless a hash link owns the
     landing spot, scrolled to the top */
  useEffect(() => {
    if (!pathname) return;
    const timer = setTimeout(() => {
      setServicesOpen(false);
      setOpen(false);
      // a hash link owns its own landing spot; everything else opens at the top.
      // the document scrolls smoothly, so ask for an instant jump explicitly.
      if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 0);

    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const solid = scrolled || open;
  const onServiceRoute = pathname?.startsWith("/services/") ?? false;
  const inView = pathname === "/" ? activeId : null;
  // Two owners: the shop route, and the landing-page strip while it is in view.
  const shopRoute = pathname?.startsWith("/shop") ?? false;
  const shopActive = shopRoute || inView === "shop";
  const servicesActive = onServiceRoute || inView === "services" || servicesOpen;

  const linkClass = (active: boolean) =>
    `group font-display relative text-[10.5px] uppercase tracking-[0.2em] transition-colors duration-300 ${
      active ? "text-white" : "text-white/45 hover:text-white/90"
    }`;

  const underlineClass = (active: boolean) =>
    `absolute -bottom-2 left-0 h-px w-full origin-left bg-flame-500 transition-transform duration-300 ${
      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
    }`;

  /**
   * Anchor navigation with an exact offset. Doing this ourselves (instead of
   * relying on CSS scroll-margin) keeps the landing position identical across
   * browsers, re-aligns when the same link is clicked twice, and still works
   * while the mobile panel has the document scroll locked.
   */
  const goTo = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    // leave modified clicks (new tab / new window) to the browser
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // no such section on the current page: let the link change route instead
    const target = findSection(id);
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

    requestAnimationFrame(() => {
      window.scrollTo({ top, behavior });
      window.history.replaceState(null, "", `#${id}`);
    });
  };

  /**
   * The brand always points at the home page so it works from a service route.
   * When the home page is already open we intercept the click and glide back
   * to the hero instead of forcing a full re-render.
   */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    goTo("top")(event);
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
        onClick={goTo("top")}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-flame-500 focus:px-4 focus:py-2 focus:text-[11px] focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-ink-950"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
        {/* ── Brand ─────────────────────────────────────────────── */}
        <Link
          href="/"
          onClick={goHome}
          className="group relative flex shrink-0 items-center"
          aria-label="Hunterz Car Accessories — home"
        >
          <span
            aria-hidden
            className="absolute inset-x-1 bottom-0.5 h-6 rounded-full bg-flame-500/25 opacity-70 blur-xl transition-opacity duration-500 group-hover:opacity-100"
          />
          <Image
            src="/hunterz-logo.png"
            alt="Hunterz Car Accessories"
            width={882}
            height={784}
            priority
            className="relative h-11 w-auto object-contain"
          />
        </Link>

        {/* ── Desktop links ─────────────────────────────────────── */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((link) =>
            link.id === "services" ? (
              <div
                key={link.id}
                ref={dropdownRef}
                className="relative"
                onPointerEnter={openServices}
                onPointerLeave={closeServices}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={openServices}
                  onFocus={openServices}
                  className={`${linkClass(servicesActive)} flex items-center gap-1.5`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`text-[7px] leading-none transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    } ${servicesActive ? "text-flame-400" : "text-white/30"}`}
                  >
                    ▼
                  </span>
                  <span aria-hidden className={underlineClass(servicesActive)} />
                </button>

                <div
                  id="services-menu"
                  inert={!servicesOpen}
                  className={`absolute left-1/2 top-full z-50 mt-5 w-[470px] -translate-x-1/2 origin-top rounded-xl border border-white/10 bg-ink-950/95 p-2 shadow-[0_36px_90px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-[opacity,transform] duration-300 ${
                    servicesOpen
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-flame-400/70 to-transparent"
                  />

                  <div className="flex items-center justify-between px-3 pb-2 pt-2.5">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
                      Our Services
                    </p>
                    <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-white/25">
                      08 categories
                    </span>
                  </div>

                  <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/[0.06]">
                    {serviceLinks.map((service) => {
                      const current = pathname === service.href;

                      return (
                        <li key={service.href}>
                          <Link
                            href={service.href}
                            aria-current={current ? "page" : undefined}
                            onClick={() => setServicesOpen(false)}
                            className={`group/item flex h-full flex-col justify-between gap-3 p-3 transition-colors duration-300 ${
                              current
                                ? "bg-flame-500/[0.09]"
                                : "bg-ink-950 hover:bg-flame-500/[0.06]"
                            }`}
                          >
                            <span className="flex items-start justify-between gap-2">
                              <span
                                className={`font-display text-[10.5px] font-medium uppercase leading-snug tracking-[0.06em] transition-colors duration-300 ${
                                  current
                                    ? "text-flame-300"
                                    : "text-white/75 group-hover/item:text-white"
                                }`}
                              >
                                {service.label}
                              </span>
                              <span
                                aria-hidden
                                className="text-[9px] text-white/20 transition-[transform,color] duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-flame-400"
                              >
                                ↗
                              </span>
                            </span>
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-[7px] font-semibold uppercase tracking-[0.2em] text-white/30">
                                {service.category}
                              </span>
                              <span className="font-display text-[8px] tracking-[0.2em] text-white/20">
                                {service.index}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-2 flex items-center justify-between gap-3 border-t border-white/[0.07] px-3 pb-1 pt-2.5">
                    <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-white/25">
                      All under one roof
                    </span>
                    <Link
                      href="/#services"
                      onClick={(event) => {
                        setServicesOpen(false);
                        if (pathname === "/") goTo("services")(event);
                      }}
                      className="group/all inline-flex items-center gap-1.5 font-display text-[9px] font-medium uppercase tracking-[0.2em] text-flame-400 transition-colors duration-300 hover:text-flame-300"
                    >
                      View all services
                      <span className="transition-transform duration-300 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5">
                        ↗
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : link.id === "shop" ? (
              <Link
                key={link.id}
                href="/shop"
                aria-current={
                  shopRoute ? "page" : inView === "shop" ? "location" : undefined
                }
                className={linkClass(shopActive)}
              >
                {link.label}
                <span aria-hidden className={underlineClass(shopActive)} />
              </Link>
            ) : (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                onClick={goTo(link.id)}
                aria-current={inView === link.id ? "location" : undefined}
                className={linkClass(inView === link.id)}
              >
                {link.label}
                <span aria-hidden className={underlineClass(inView === link.id)} />
              </Link>
            ),
          )}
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

          {accountDesktop}

          <CartButton active={pathname === "/cart"} />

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
            onClick={() => {
              setServicesOpen(false);
              setOpen((value) => !value);
            }}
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
          {links.map((link, index) =>
            link.id === "services" ? (
              <div key={link.id} className="border-b border-white/[0.07]">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setMobileServicesOpen((value) => !value)}
                  className="group flex w-full items-center justify-between py-4 text-white/80 transition-colors duration-300 hover:text-white"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`font-display text-[9px] tracking-[0.2em] ${
                        onServiceRoute ? "text-flame-400" : "text-white/25"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="font-display text-[19px] uppercase tracking-[0.08em]">
                      {link.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    {onServiceRoute && (
                      <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-flame-400/80">
                        Viewing
                      </span>
                    )}
                    <span
                      aria-hidden
                      className={`text-[10px] transition-transform duration-300 ${
                        mobileServicesOpen ? "rotate-180 text-flame-400" : "text-white/25"
                      }`}
                    >
                      ▼
                    </span>
                  </span>
                </button>

                <div
                  id="mobile-services"
                  inert={!mobileServicesOpen}
                  className={`grid transition-all duration-500 ease-out ${
                    mobileServicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-1.5 pb-4">
                      {serviceLinks.map((service) => {
                        const current = pathname === service.href;

                        return (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              aria-current={current ? "page" : undefined}
                              onClick={() => setOpen(false)}
                              className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-[11.5px] transition-colors duration-300 ${
                                current
                                  ? "border-flame-500/40 bg-flame-500/[0.08] text-flame-300"
                                  : "border-white/[0.06] text-white/60 hover:border-flame-500/30 hover:text-white"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span aria-hidden className="h-1 w-1 rotate-45 bg-flame-500/60" />
                                {service.label}
                              </span>
                              <span aria-hidden className="text-[9px] text-white/25">
                                ↗
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                      <li>
                        <Link
                          href="/#services"
                          onClick={(event) => {
                            setOpen(false);
                            if (pathname === "/") goTo("services")(event);
                          }}
                          className="flex items-center justify-between gap-3 px-3 py-2.5 font-display text-[9px] font-medium uppercase tracking-[0.2em] text-flame-400"
                        >
                          View all services
                          <span aria-hidden>↗</span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : link.id === "shop" ? (
              <Link
                key={link.id}
                href="/shop"
                onClick={() => setOpen(false)}
                aria-current={
                  shopRoute ? "page" : inView === "shop" ? "location" : undefined
                }
                className={`group flex items-center justify-between border-b border-white/[0.07] py-4 transition-colors duration-300 hover:text-white ${
                  shopActive ? "text-white" : "text-white/80"
                }`}
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={`font-display text-[9px] tracking-[0.2em] ${
                      shopActive ? "text-flame-400" : "text-white/25"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="font-display text-[19px] uppercase tracking-[0.08em]">
                    {link.label}
                  </span>
                </span>
                <span className="text-white/25 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ) : (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                onClick={goTo(link.id)}
                aria-current={inView === link.id ? "location" : undefined}
                className={`group flex items-center justify-between border-b border-white/[0.07] py-4 transition-colors duration-300 hover:text-white ${
                  inView === link.id ? "text-white" : "text-white/80"
                }`}
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={`font-display text-[9px] tracking-[0.2em] ${
                      inView === link.id ? "text-flame-400" : "text-white/25"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="font-display text-[19px] uppercase tracking-[0.08em]">
                    {link.label}
                  </span>
                </span>
                <span className="text-white/25 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ),
          )}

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
            <div className="contents" onClick={() => setOpen(false)}>
              {accountMobile}
            </div>
          </div>

          <p className="mt-5 text-center text-[8.5px] uppercase tracking-[0.3em] text-white/25">
            Siddhartha Nagar · Vijayawada
          </p>
        </nav>
      </div>
    </header>
  );
}