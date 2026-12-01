"use client";

import { useState } from "react";
import { useReveal } from "@/components/useReveal";

const faqs = [
  {
    question: "Do modifications affect the Thar's warranty?",
    answer:
      "Only where the modification causes the failure. Bolt-on parts that leave the factory wiring and mounts alone rarely matter; cutting, drilling or splicing into a loom can. We tell you when a part needs that, and where a bracket or a plug-in connector is the safer route.",
  },
  {
    question: "How much lift is safe?",
    answer:
      "There is no single number that suits every vehicle and every use. What matters is that springs, dampers, bump-stops and geometry are matched, and that the resulting height still meets the rules your vehicle has to pass. We confirm what is workable for your Thar before ordering.",
  },
  {
    question: "Will bigger tyres ruin the gearing?",
    answer:
      "They change it. A larger overall diameter raises the effective gearing, which can dull acceleration and shift the speedometer. Tyre size is chosen with clearance, gearing and the type of driving in view — not from a photo of someone else's build.",
  },
  {
    question: "Do I need to inform my insurer?",
    answer:
      "Yes, and it is worth doing properly. Declared modifications are usually straightforward; undeclared ones can complicate a claim. We hand over the details of what was fitted so there is something concrete to declare.",
  },
  {
    question: "How long does a full build take?",
    answer:
      "It depends on the parts and the sequence. Bolt-on work can be a day; suspension, armour and wiring together usually run across several visits, and imported parts add lead time. The stage plan includes an estimate before anything is ordered.",
  },
  {
    question: "Can the build be done in stages?",
    answer:
      "That is how most builds happen. Start with what the vehicle actually needs now — usually protection and tyres — and add lighting, storage or suspension once the first stage has been used in anger.",
  },
  {
    question: "Does a build make the Thar worse on the road?",
    answer:
      "A badly planned one does. Taller, heavier and wider all change how a vehicle behaves, and the parts have to be matched to compensate. That is why geometry, alignment and a road test are part of the process rather than optional extras.",
  },
  {
    question: "Can it be returned to stock later?",
    answer:
      "Most of it, if it was fitted with that in mind. Original fittings are kept, holes are planned before they are drilled, and wiring is routed so it can be removed. It matters at resale, and it matters if the next build is a different one.",
  },
];

/**
 * "FAQ" — two-column section with a single-open accordion. Panel heights animate
 * through a CSS grid row transition; entrance motion is delegated to `useReveal`.
 */
export default function TharFaq() {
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
                <span className="text-shimmer">Thar Build</span>
              </span>
              <span {...reveal(170, "block")}>
                Questions, <span className="text-flame-500">Answered.</span>
              </span>
            </h2>

            <p
              {...reveal(
                250,
                "mt-6 max-w-md text-[14px] leading-relaxed text-white/55 sm:text-[15px]",
              )}
            >
              What owners ask before changing a vehicle that already works off the road.
            </p>

            <div {...reveal(330, "mt-8 border border-white/10 bg-white/[0.02] p-5")}>
              <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
                Have a specific build in mind?
              </p>
              <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-white/50">
                Send the model, year and what you want the Thar to do, and we will come
                back with a stage plan.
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
                        id={`thar-faq-trigger-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`thar-faq-panel-${index}`}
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
                      id={`thar-faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`thar-faq-trigger-${index}`}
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
