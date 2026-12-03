"use client";

import * as React from "react";
import { LazyMotion, domAnimation, m } from "motion/react";
import { useReveal } from "@/components/useReveal";
import styles from "./WhyHunterz.module.css";

export type WhyColorTheme = "crimson" | "blue" | "purple" | "orange";

export interface WhyStep {
  title: string;
  description: string;
  colorTheme?: WhyColorTheme;
  colors?: {
    bg: string;
    text: string;
    border: string;
  };
}

export interface WhyStepPosition {
  className?: string;
  rotate?: string;
}

export interface WhyHunterzProps {
  features?: WhyStep[];
  className?: string;
  stepPositions?: WhyStepPosition[];
}

const DEFAULT_REASONS: WhyStep[] = [
  {
    title: "Premium Products",
    description:
      "Carefully selected automotive products from recognized brands, chosen for quality, performance and reliability.",
    colorTheme: "crimson",
  },
  {
    title: "Professional Installation",
    description:
      "Experienced technicians and proper installation practices for a clean, precise and reliable finish.",
    colorTheme: "blue",
  },
  {
    title: "Personalized Solutions",
    description:
      "Recommendations based on your vehicle, usage, preferences and individual goals.",
    colorTheme: "purple",
  },
  {
    title: "Complete Automotive Care",
    description:
      "Protection, styling, comfort, technology and customization — all under one roof.",
    colorTheme: "crimson",
  },
];

const VALUES = ["Quality", "Precision", "Experience", "Detail"];

const THEME_CLASS: Record<WhyColorTheme, string> = {
  crimson: styles.themeCrimson,
  blue: styles.themeBlue,
  purple: styles.themePurple,
  orange: styles.themeOrange,
};

const POS_CLASSES = [styles.pos0, styles.pos1, styles.pos2, styles.pos3, styles.pos4];

function Pin({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
    </svg>
  );
}

interface PinnedCardProps {
  number: string;
  title: string;
  description: string;
  colorTheme?: WhyColorTheme;
  positionClass?: string;
  customClass?: string;
  customRotate?: string;
  colors?: {
    bg: string;
    text: string;
    border: string;
  };
}

function PinnedCard({
  number,
  title,
  description,
  colorTheme = "crimson",
  positionClass,
  customClass,
  customRotate,
  colors,
}: PinnedCardProps) {
  const themeClass = colors ? "" : THEME_CLASS[colorTheme];

  return (
    <article
      className={`${styles.cardSlot} ${positionClass ?? ""} ${customClass ?? ""} ${customRotate ?? ""} ${themeClass}`}
    >
      <div className={styles.cardShell}>
        <Pin className={`${styles.pinIcon} ${colors?.text ?? ""}`} />
        <div
          className={`${styles.cardInner} ${colors?.bg ?? ""} ${colors?.border ?? ""}`}
        >
          <span className={`${styles.cardNumber} ${colors?.text ?? ""}`}>
            {number}
          </span>
          <h3 className={styles.cardTitle}>{title}</h3>
          <p className={styles.cardDesc}>{description}</p>
        </div>
      </div>
    </article>
  );
}

/**
 * "Why Hunterz — The Difference Is in the Detail."
 * Built on a titanium-grey ruled studio pinboard with staggered pinned cards
 * linked by an animated dashed SVG trajectory (`motion/react`).
 */
export default function WhyHunterz({
  features,
  className = "",
  stepPositions,
}: WhyHunterzProps) {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  const data = features && features.length > 0 ? features : DEFAULT_REASONS;

  let height = 900;
  if (data.length === 1) height = 380;
  else if (data.length === 2) height = 450;
  else if (data.length === 3) height = 780;
  else if (data.length === 4) height = 900;
  else height = 1150;

  const pathD = data.reduce((acc, _, index) => {
    if (index >= data.length - 1) return acc;
    if (index === 0) return "M 280 150 C 500 150, 540 265, 720 265";
    if (index === 1) return `${acc} C 850 265, 500 355, 280 465`;
    if (index === 2) return `${acc} C 280 595, 550 705, 745 705`;
    if (index === 3) return `${acc} C 930 705, 500 795, 280 855`;
    return acc;
  }, "");

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="why"
        ref={ref}
        className={`${styles.section} ${className}`}
        aria-labelledby="why-hunterz-heading"
      >
        {/* ── Grey Ruled Pinboard Backdrop ─────────────────────────── */}
        <div aria-hidden="true" className={styles.backdrop}>
          <div className={styles.greyWash} />
          <div className={styles.ruledLines} />
          <div className={styles.edgeFadeLeft} />
          <div className={styles.edgeFadeRight} />
          <div className={styles.crimsonGlowLeft} />
          <div className={styles.crimsonGlowRight} />
          <div className={styles.topRim} />
          <div className={styles.bottomRim} />
        </div>

        <div className={styles.container}>
          {/* ── Header ─────────────────────────────────────────────── */}
          <div className={styles.headerGrid}>
            <div>
              <div {...reveal(0, styles.eyebrowRow)}>
                <span aria-hidden="true" className={styles.eyebrowDot} />
                <span aria-hidden="true" className={styles.eyebrowLine} />
                <span className={styles.eyebrowText}>Why Hunterz</span>
              </div>

              <h2 id="why-hunterz-heading" className={styles.heading}>
                <span {...reveal(80, styles.headingWhite)}>The Difference</span>
                <span {...reveal(160, styles.headingLine)}>
                  <span className={styles.headingWhiteInline}>Is in the </span>
                  <span className={styles.headingCrimsonInline}>Detail.</span>
                </span>
              </h2>
            </div>

            <div {...reveal(220, styles.copyCol)}>
              <p className={styles.description}>
                Your vehicle deserves more than a product. It deserves the right
                product, the right installation and the right attention to detail.
              </p>
            </div>
          </div>

          {/* ── Staggered Pinned Cards + Animated Dashed SVG Path ──── */}
          <div {...reveal(280, styles.boardWrap)}>
            <div
              className={styles.boardCanvas}
              style={{ "--why-board-height": `${height}px` } as React.CSSProperties}
            >
              {data.length > 1 && pathD ? (
                <svg
                  className={styles.connectorSvg}
                  viewBox={`0 0 1000 ${height}`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="whyPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255, 143, 69, 0.78)" />
                      <stop offset="45%" stopColor="rgba(255, 224, 198, 0.55)" />
                      <stop offset="100%" stopColor="rgba(255, 106, 18, 0.84)" />
                    </linearGradient>
                  </defs>

                  {/* Soft flame-orange glow trace beneath the animated dashed line */}
                  <path
                    d={pathD}
                    stroke="rgba(255, 106, 18, 0.24)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />

                  <m.path
                    d={pathD}
                    stroke="url(#whyPathGrad)"
                    strokeWidth="2.2"
                    strokeDasharray="8 6"
                    fill="none"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -140 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </svg>
              ) : null}

              {data.map((step, index) => {
                const customPos = stepPositions?.[index % stepPositions.length];
                const defaultPosClass = customPos
                  ? undefined
                  : POS_CLASSES[index % POS_CLASSES.length];

                return (
                  <PinnedCard
                    key={step.title}
                    number={`0${index + 1}`}
                    title={step.title}
                    description={step.description}
                    colorTheme={step.colorTheme ?? "crimson"}
                    colors={step.colors}
                    positionClass={defaultPosClass}
                    customClass={customPos?.className}
                    customRotate={customPos?.rotate}
                  />
                );
              })}
            </div>
          </div>

          {/* ── Values Rail ────────────────────────────────────────── */}
          <div {...reveal(440, styles.valuesRail)}>
            <span aria-hidden="true" className={styles.railLineLeft} />
            <div className={styles.valuesGroup}>
              {VALUES.map((value, i) => (
                <span key={value} className={styles.valueItem}>
                  {i > 0 ? (
                    <span aria-hidden="true" className={styles.valueDiamond} />
                  ) : null}
                  <span className={styles.valueText}>{value}</span>
                </span>
              ))}
            </div>
            <span aria-hidden="true" className={styles.railLineRight} />
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
