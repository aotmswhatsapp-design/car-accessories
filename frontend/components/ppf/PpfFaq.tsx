"use client";

import { useState } from "react";
import { useReveal } from "@/components/useReveal";

const faqs = [
  {
    question: "What is PPF?",
    answer:
      "Paint Protection Film is a transparent film applied over painted panels. It forms a sacrificial physical layer that helps absorb light impacts from stone chips, road debris and everyday contact, keeping the original paint underneath protected.",
  },
  {
    question: "Is PPF better than ceramic coating?",
    answer:
      "They solve different problems. PPF provides a physical barrier against chips and scratches, while ceramic coating adds gloss, water repellency and chemical resistance. Many owners use both together rather than choosing one over the other.",
  },
  {
    question: "Does PPF self-heal?",
    answer:
      "Selected films have self-healing properties — minor surface marks can reduce when the film is exposed to heat, such as sunlight or warm water. Ask the Hunterz team which films available for your vehicle include this feature.",
  },
  {
    question: "Can I install PPF only on the front of my car?",
    answer:
      "Yes. Front-end coverage is one of the most common choices because the bumper, hood, fenders and mirrors take the majority of road impacts. Individual panels and high-wear areas can also be protected separately.",
  },
  {
    question: "How long does PPF last?",
    answer:
      "Longevity depends on the film, the installation and how the vehicle is used and maintained. Premium films are designed to protect for several years; confirm the manufacturer warranty and care requirements for the specific product.",
  },
  {
    question: "Can PPF and ceramic coating be used together?",
    answer:
      "Yes. A ceramic coating is often applied over PPF to add gloss and easier maintenance while the film handles physical protection. The Hunterz team can recommend the right combination for your car and usage.",
  },
];

/**
 * "FAQ" — two-column section with a single-open accordion.
 * The panel height animates with a CSS grid row transition, so no measuring
 * or layout thrash is needed. Entrance motion is delegated to `useReveal`.
 */
export default function PpfFaq() {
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
        <div className="absolute -right-24 bottom-[-12%] h-[340px] w-[340px] rounded-full bg-flame-500/8 blur-[130px] animate-glow [animation-delay:3.4s]" />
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
              Everything you need to know before choosing PPF for your car.
            </p>

            <div
              {...reveal(
                330,
                "mt-8 border border-white/10 bg-white/[0.02] p-5",
              )}
            >
              <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
                Still deciding?
              </p>
              <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-white/50">
                Talk to the Hunterz team about coverage, films and what suits your
                vehicle.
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
                    {...reveal(
                      140 + index * 70,
                      "group border-b border-white/10",
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        id={`ppf-faq-trigger-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`ppf-faq-panel-${index}`}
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
                      id={`ppf-faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`ppf-faq-trigger-${index}`}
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
