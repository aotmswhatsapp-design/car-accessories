"use client";

import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "919959895500";
const DEFAULT_MESSAGE =
  "Hi Hunterz! I saw your website and would like to know more about your car accessories and services.";
const QUICK_REPLIES = [
  "I want a service quote",
  "Which service is right for my car?",
  "I want to book an appointment",
];

/**
 * Floating WhatsApp handoff. Pinned to the right edge on every route and
 * always opens a prefilled chat in a new tab.
 *
 * It steps aside once the footer's bottom bar reaches the corner (that bar
 * owns "Back to top", and the footer already carries its own WhatsApp link).
 * Route transitions keep the outgoing page in the document, so the sentinel is
 * resolved to whichever copy actually lays out.
 *
 * It is mounted by `SiteNavbar`, so it covers every public page and never the
 * admin screens — no URL read is needed to decide that.
 */
export default function WhatsAppButton() {
  const [clear, setClear] = useState(false);
  const [open, setOpen] = useState(false);

  const openWhatsApp = (message: string) => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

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
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div
      data-floating="whatsapp"
      aria-hidden={clear || undefined}
      className={`fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3 transition-[opacity,transform] duration-500 sm:bottom-6 sm:right-6 ${
        clear ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Hunterz"
          className="w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-ink-950/95 text-white shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          <div className="border-b border-white/10 bg-gradient-to-br from-flame-600/25 to-transparent px-5 py-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-flame-300">
                  Hunterz WhatsApp
                </p>
                <p className="mt-2 font-display text-lg uppercase leading-none">
                  How can we help?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp chat"
                className="text-xl leading-none text-white/45 transition-colors hover:text-white"
              >
                ×
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              Choose a topic and our team will continue the conversation on WhatsApp.
            </p>
          </div>

          <div className="space-y-2 p-3">
            {QUICK_REPLIES.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => openWhatsApp(`Hi Hunterz! ${reply}`)}
                className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-left text-xs text-white/75 transition-colors hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-white"
              >
                {reply}
                <span className="ml-3 text-flame-400 transition-transform group-hover:translate-x-0.5">
                  ↗
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => openWhatsApp(DEFAULT_MESSAGE)}
              className="w-full rounded-xl bg-flame-500 px-3.5 py-3 text-left text-xs font-semibold text-ink-950 transition-colors hover:bg-flame-400"
            >
              Start a conversation
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close Hunterz WhatsApp chat" : "Open Hunterz WhatsApp chat"}
        aria-expanded={open}
        className="group relative grid h-12 w-12 shrink-0 place-items-center sm:h-[54px] sm:w-[54px]"
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-pulse-dot-green"
        />
        <span className="relative grid h-full w-full place-items-center rounded-full bg-[#25D366] text-white shadow-[0_16px_38px_-14px_rgba(37,211,102,0.95)] ring-1 ring-white/30 transition-[transform,background-color] duration-300 group-hover:scale-105 group-hover:bg-[#20bd5a] group-active:scale-95">
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 sm:h-[26px] sm:w-[26px]"
          >
            {open ? (
              <path d="m7 7 10 10M17 7 7 17" />
            ) : (
              <>
                <path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.3L4 20l1.2-4.2A8.4 8.4 0 1 1 20.5 11.6Z" />
                <path d="M9.2 8.6c.2-.3.5-.4.8-.2l1.1.8c.3.2.4.5.2.8l-.5.8a5.2 5.2 0 0 0 2.9 2.9l.8-.5c.3-.2.6-.1.8.2l.8 1.1c.2.3.1.6-.2.8-.5.4-1.2.6-1.8.4a7 7 0 0 1-5.6-5.6c-.2-.6 0-1.3.5-1.8Z" />
              </>
            )}
          </svg>
        </span>
      </button>
    </div>
  );
}
