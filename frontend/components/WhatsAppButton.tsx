"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "919959895500";
const MESSAGE =
  "Hi Hunterz! I saw your website and would like to know more about your car accessories and services.";
const HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

/**
 * Floating WhatsApp handoff. Pinned to the right edge on every route and
 * always opens a prefilled chat in a new tab.
 *
 * It steps aside once the footer's bottom bar reaches the corner (that bar
 * owns "Back to top", and the footer already carries its own WhatsApp link).
 * Route transitions keep the outgoing page in the document, so the sentinel is
 * resolved to whichever copy actually lays out.
 */
export default function WhatsAppButton() {
  const pathname = usePathname();
  const [clear, setClear] = useState(false);

  useEffect(() => {
    const sentinel = Array.from(
      document.querySelectorAll("[data-whatsapp-clear]"),
    ).find((element) => element.getClientRects().length > 0);

    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setClear(entry.isIntersecting);
    }, { rootMargin: "0px 0px 12% 0px" });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      data-floating="whatsapp"
      aria-label="Chat with Hunterz on WhatsApp"
      aria-hidden={clear || undefined}
      tabIndex={clear ? -1 : undefined}
      className={`group fixed bottom-4 right-4 z-30 flex items-center transition-[opacity,transform] duration-500 sm:bottom-6 sm:right-6 ${
        clear ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      {/* sits outside the flow, so the clickable area stays the size of the circle */}
      <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 items-center whitespace-nowrap rounded-full border border-white/10 bg-ink-950/90 px-3.5 py-2 font-display text-[9px] font-medium uppercase tracking-[0.22em] text-white/70 opacity-0 shadow-[0_20px_45px_-26px_rgba(0,0,0,0.95)] backdrop-blur-md transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:flex">
        Chat on WhatsApp
      </span>

      <span className="relative grid h-12 w-12 shrink-0 place-items-center sm:h-[54px] sm:w-[54px]">
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-flame-500/25 animate-pulse-dot"
        />
        <span className="relative grid h-full w-full place-items-center rounded-full bg-flame-500 text-ink-950 shadow-[0_16px_38px_-14px_rgba(255,106,18,0.9)] ring-1 ring-white/25 transition-[transform,background-color] duration-300 group-hover:scale-105 group-hover:bg-flame-400 group-active:scale-95">
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 sm:h-[26px] sm:w-[26px]"
          >
            <path d="M20 11.7a7.9 7.9 0 0 1-11.7 7L4 20l1.4-4.1A7.9 7.9 0 1 1 20 11.7Zm-5.6-3.2a5.2 5.2 0 0 1 1.9 3.4c-.3.5-1 .8-1.4.9a4 4 0 0 1-3.9-3.8c.1-.5.4-1 .9-1.2.4-.1.7 0 1 .4l.7 1Z" />
          </svg>
        </span>
      </span>
    </a>
  );
}
