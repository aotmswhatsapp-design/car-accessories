"use client";

import { useState } from "react";
import { useReveal } from "@/components/useReveal";

const faqs = [
  {
    question: "Do I need a lift kit to go off-road?",
    answer:
      "Not always. On mild terrain, tyres, pressures and driving technique usually matter more than height. A lift becomes the right answer when clearance — under the belly, sills or bumpers — is genuinely what is holding the vehicle back.",
  },
  {
    question: "Are 4x4 modifications legal in India?",
    answer:
      "Modifications need to stay within what the manufacturer and the law allow, and should be declared where required. Some changes are straightforward; others involve paperwork. We will tell you which side of that line a particular build sits on before anything is ordered.",
  },
  {
    question: "Will a lift affect insurance or warranty?",
    answer:
      "Both can be affected. Suspension and structural changes are normally declared to the insurer, and a manufacturer may limit warranty on related components. Confirm with them before fitting — it is far easier than explaining afterwards.",
  },
  {
    question: "Do bigger tyres change the speedometer?",
    answer:
      "Yes. A larger overall diameter means the vehicle travels further per wheel revolution, so the speedometer reads lower than actual speed. Where the change is significant, the reading can be recalibrated and gearing may feel different.",
  },
  {
    question: "Does a modified 4x4 still drive well on the highway?",
    answer:
      "It can, when suspension is matched to the vehicle's actual load and alignment is correct. Very aggressive tyres and tall lifts trade road comfort, noise and fuel economy for off-road ability — that trade is a choice, not a defect.",
  },
  {
    question: "What order should I modify in?",
    answer:
      "Tyres and suspension first, then protection underneath, then recovery gear and lighting. That sequence gives the largest capability gain per rupee, and it keeps later parts compatible with what is already fitted.",
  },
  {
    question: "Do I need a snorkel?",
    answer:
      "Only if you regularly cross water or drive in very dusty conditions. A snorkel raises the engine's air intake — it does not increase the vehicle's safe wading depth, which is set by the rest of the vehicle.",
  },
  {
    question: "How long does a 4x4 build take?",
    answer:
      "A single-stage fitment such as suspension or tyres is usually done in a day. A staged build is planned across visits, depending on parts availability. You will get a clear timeline before work starts.",
  },
];

/**
 * "FAQ" — two-column section with a single-open accordion. Panel heights animate
 * through a CSS grid row transition; entrance motion is delegated to `useReveal`.
 */
export default function OffroadFaq() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>(0.1);
  const [open, setOpen] = useState<number | null>(0);

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="faq"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(90%_80%_at_10%_20%,black_0%,transparent_72%)]" />

        <div className="absolute -left-24 top-[-8%] h-[380px] w-[380px] rounded-full bg-flame-600/12 blur-[140px] animate-glow" />
        <div className="absolute -right-24 bottom-[-12%] h-[340px] w-[340px] rounded-full bg-flame-500/[0.08] blur-[130px] animate-glow [animation-delay:3.4s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── Header ───────────────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div {...reveal(0, "flex items-center gap-3")}>
              <span aria-hidden className="h-px w-8 bg-flame-500/80" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                FAQ
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2.1rem,min(5.4vw,7vh),4.2rem)] font-medium uppercase leading-[0.9] tracking-[0.005em]">
              <span {...reveal(90, "block")}>
                <span className="text-shimmer">Frequently</span>
              </span>
              <span {...reveal(170, "block")}>
                Asked <span className="text-flame-500">Questions.</span>
              </span>
            </h2>

            <p
              {...reveal(
                250,
                "mt-6 max-w-md text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
              )}
            >
              What owners ask most before modifying a 4x4 — clearance, legality,
              comfort and cost.
            </p>

            <div {...reveal(330, "mt-8 border border-white/10 bg-white/[0.02] p-5")}>
              <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
                Still deciding?
              </p>
              <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-white/50">
                Tell us the vehicle and where you drive it — the Hunterz team will
                suggest a sensible order to build in.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="tel:+919959895500"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-display text-[10px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-flame-500 animate-pulse-dot" />
                  Call Us
                </a>
                <a
                  href="https://wa.me/919959895500"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-display text-[10px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-white"
                >
                  WhatsApp
                  <span className="text-flame-400">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* ── Accordion ────────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <div className="border-t border-white/10">
              {faqs.map((faq, index) => {
                const isOpen = open === index;

                return (
                  <div
                    key={faq.question}
                    {...reveal(140 + index * 60, "group border-b border-white/10")}
                  >
                    <h3>
                      <button
                        type="button"
                        id={`offroad-faq-trigger-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`offroad-faq-panel-${index}`}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-300 hover:bg-white/[0.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-flame-500/60"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-display text-[9px] tracking-[0.24em] text-flame-400/80">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`font-display text-[13px] font-medium uppercase tracking-[0.05em] transition-colors duration-300 sm:text-[14px] ${
                              isOpen ? "text-white" : "text-white/70 group-hover:text-white/90"
                            }`}
                          >
                            {faq.question}
                          </span>
                        </span>

                        <span
                          className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-[rotate,background-color,border-color,color] duration-500 ${
                            isOpen
                              ? "rotate-45 border-flame-400 bg-flame-500 text-ink-950"
                              : "border-flame-500/35 text-flame-400 group-hover:border-flame-500/60"
                          }`}
                        >
                          <span className="relative text-[14px] leading-none">+</span>
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`offroad-faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`offroad-faq-trigger-${index}`}
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pl-[2.4rem] pr-8 text-[12.5px] leading-relaxed text-white/50 sm:pr-12">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
