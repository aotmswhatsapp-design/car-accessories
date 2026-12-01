"use client";

import { useState } from "react";
import { useReveal } from "@/components/useReveal";

const faqs = [
  {
    question: "Does sound proofing actually work?",
    answer:
      "It does, but it is targeted rather than magical. Treating the noisiest paths on a specific car gives a change most owners notice within the first drive. Laying the same mat everywhere without checking which panels are actually ringing often adds weight for very little difference.",
  },
  {
    question: "How much quieter will the car be?",
    answer:
      "We do not quote a number. Decibel readings shift with the road surface, the tyres, the speed and the weather, so a single figure would be misleading. What owners usually report is easier conversation, clearer audio at lower volume and less fatigue on long drives.",
  },
  {
    question: "How much weight does it add?",
    answer:
      "It depends on how much of the car is treated. Damping material is dense, so a doors-and-floor job adds noticeably less than a full treatment with roof, boot and arches. We plan the coverage and tell you the effect before any material is cut.",
  },
  {
    question: "Will it trap water or cause rust?",
    answer:
      "Only if it is fitted badly. We use closed-cell materials, keep fibrous material out of cavities that can get wet, and check door drains and floor bungs with a water test before refitting trim. Surfaces are degreased and dried before anything is applied.",
  },
  {
    question: "Is there a smell after installation?",
    answer:
      "New adhesive can give off a slight smell for the first few warm days. It fades with normal ventilation. If it persists, bring the car back — that is not something you should have to live with.",
  },
  {
    question: "How long does the work take?",
    answer:
      "Door and floor treatment is usually a working day. A fuller job that includes the roof, boot and arches takes longer because the trim has to come out and go back carefully. We confirm the timeline after inspecting the vehicle, not before.",
  },
  {
    question: "Will the doors still close properly?",
    answer:
      "Yes. Thickness is planned per panel so mechanisms, glass runners and trim clips still have room. Where a panel cannot take a layer safely, we use a thinner material or leave that zone alone rather than forcing it.",
  },
  {
    question: "Can it be removed later?",
    answer:
      "The damping sheets are adhesive, so removal is possible but slow, and some residue stays on the panel. It is not like peeling off a floor mat. If you think you may sell the car as factory-standard, tell us at the planning stage and we will keep the treatment to the least invasive zones.",
  },
];

/**
 * Sound proofing FAQ — single-open accordion with full keyboard support.
 * Entrance motion is delegated to `useReveal`.
 */
export default function SoundFaq() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(110%_90%_at_10%_0%,black_0%,transparent_74%)]" />

        <div className="absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-flame-600/12 blur-[130px] animate-glow" />
        <div className="absolute right-[-8%] bottom-[-14%] h-[420px] w-[420px] rounded-full bg-flame-500/10 blur-[140px] animate-glow [animation-delay:2.6s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ── Sticky heading column ────────────────────────────────── */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div {...reveal(0, "flex items-center gap-3")}>
                <span aria-hidden className="h-px w-8 bg-flame-500/80" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.36em] text-flame-400">
                  Questions
                </span>
              </div>

              <h2 className="font-display mt-5 text-[clamp(2rem,min(5vw,6.6vh),3.6rem)] font-medium uppercase leading-[0.92] tracking-[0.005em]">
                <span {...reveal(90, "block")}>
                  <span className="text-shimmer">Everything</span>
                </span>
                <span {...reveal(150, "block")}>
                  You <span className="text-flame-500">Asked.</span>
                </span>
              </h2>

              <p
                {...reveal(
                  240,
                  "mt-5 max-w-sm text-[13.5px] leading-relaxed text-white/55 sm:text-[14.5px]",
                )}
              >
                Straight answers on time, weight, water and how much difference to expect —
                the things people ask before booking.
              </p>

              <a
                href="#enquiry"
                {...reveal(
                  300,
                  "font-display mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:border-flame-500/50 hover:bg-flame-500/10 hover:text-white",
                )}
              >
                Ask a question
                <span aria-hidden className="text-flame-400">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* ── Accordion ────────────────────────────────────────────── */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <li key={faq.question} {...reveal(120 + index * 50)}>
                    <h3>
                      <button
                        type="button"
                        id={`sound-faq-trigger-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`sound-faq-panel-${index}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="group flex w-full items-start justify-between gap-5 py-5 text-left transition-colors duration-300"
                      >
                        <span className="flex items-start gap-4">
                          <span className="font-display mt-0.5 text-[9px] tracking-[0.26em] text-white/25 transition-colors duration-300 group-hover:text-flame-400">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`font-display text-[13.5px] font-medium leading-snug tracking-[0.03em] transition-colors duration-300 sm:text-[14.5px] ${
                              isOpen ? "text-white" : "text-white/75 group-hover:text-white"
                            }`}
                          >
                            {faq.question}
                          </span>
                        </span>

                        <span
                          aria-hidden
                          className={`relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? "border-flame-500/60 bg-flame-500/10 text-flame-400"
                              : "border-white/15 text-white/40 group-hover:border-flame-500/40 group-hover:text-flame-400"
                          }`}
                        >
                          <span className="absolute h-px w-3 bg-current" />
                          <span
                            className={`absolute h-3 w-px bg-current transition-transform duration-300 ${
                              isOpen ? "scale-y-0" : "scale-y-100"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`sound-faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`sound-faq-trigger-${index}`}
                      className={`grid transition-all duration-500 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-6 pl-[30px] pr-10 text-[12.5px] leading-relaxed text-white/50 sm:text-[13px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
