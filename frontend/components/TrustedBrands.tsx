"use client";

import Image from "next/image";
import * as React from "react";
import { useReveal } from "@/components/useReveal";
import styles from "./TrustedBrands.module.css";

type BrandId = "hertz" | "blaupunkt" | "rhine-pro" | "aozoom" | "audison";

type BrandCard = {
  idx: number;
  id: BrandId;
  wordmark: string;
  category: string;
  title: string;
  products: string[];
  img: string;
  alt: string;
  href: string;
};

const BRAND_CARDS: BrandCard[] = [
  {
    idx: 1,
    id: "hertz",
    wordmark: "HERTZ",
    category: "Audio",
    title: "Hi-Res Speakers, Amplifiers & Subwoofers",
    products: ["Component Speakers", "Multi-Channel Amps", "Subwoofers"],
    img: "/brands/hertz-audio.jpg",
    alt: "Matte-black automotive audio amplifier alongside carbon-cone speaker and tweeter",
    href: "#products",
  },
  {
    idx: 2,
    id: "blaupunkt",
    wordmark: "BLAUPUNKT",
    category: "Audio & Automotive",
    title: "Smart Head Units, Dash Cams & Safety Tech",
    products: ["Android Head Units", "360° Dash Cameras", "Coaxial Audio"],
    img: "/brands/BLAUPUNKT.jpeg",
    alt: "Luxury car cabin upgraded with wide touchscreen Android infotainment head unit",
    href: "#products",
  },
  {
    idx: 3,
    id: "rhine-pro",
    wordmark: "RHINE PRO",
    category: "Protection",
    title: "Self-Healing PPF & 9H Ceramic Coating",
    products: ["Gloss & Matte PPF", "9H Ceramic Shield", "Paint Defense"],
    img: "/brands/RHINE PRO.jpg",
    alt: "Technician applying self-healing paint protection film over a glossy black car headlight and fender",
    href: "#enquiry",
  },
  {
    idx: 4,
    id: "aozoom",
    wordmark: "AOZOOM",
    category: "Automotive Lighting",
    title: "Bi-LED Laser Headlights & Off-Road Pods",
    products: ["Bi-LED Projectors", "Laser Fog Lamps", "Aux Off-Road LEDs"],
    img: "/brands/AOZOOM.jpeg",
    alt: "Luxury car illuminated in dark studio with bright Bi-LED projector headlight beams",
    href: "#products",
  },
  {
    idx: 5,
    id: "audison",
    wordmark: "audison",
    category: "Premium Audio",
    title: "Reference DSP Amplifiers & Hi-Fi Sound Tuning",
    products: ["Bit DSP Processors", "Prima Speakers", "Studio Tuning"],
    img: "/brands/Reference DSP Amplifiers & Hi-Fi Sound Tuning car.jpeg",
    alt: "Reference DSP amplifiers, component speakers, and custom subwoofer installed inside a car cabin",
    href: "#products",
  },
];

const ASSURANCES = [
  {
    title: "Genuine products",
    copy: "Authentic automotive products",
  },
  {
    title: "Professional installation",
    copy: "Precision-focused workmanship",
  },
  {
    title: "Expert support",
    copy: "Guidance for the right solution",
  },
];

const ArrowIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/**
 * Authentic partner wordmark lockups shown inside the expanded accordion panel.
 */
function BrandWordmark({ id }: { id: BrandId }) {
  switch (id) {
    case "hertz":
      return (
        <span
          className="inline-block whitespace-nowrap font-bold uppercase tracking-[0.11em] text-white"
          style={{
            fontSize: "clamp(1.05rem, 1.45vw, 1.42rem)",
            lineHeight: 1,
            textShadow: "0 4px 16px rgba(0, 0, 0, 0.55)",
          }}
        >
          HERTZ
        </span>
      );

    case "blaupunkt":
      return (
        <span className="inline-flex items-center gap-[0.45rem] whitespace-nowrap">
          <span
            aria-hidden="true"
            className="inline-block shrink-0 rounded-full"
            style={{
              width: "clamp(0.75rem, 1vw, 0.95rem)",
              height: "clamp(0.75rem, 1vw, 0.95rem)",
              background: "radial-gradient(circle at 35% 30%, #64b8ff 0%, #1d8cf8 55%, #0f68c8 100%)",
              boxShadow: "0 0 12px rgba(29, 140, 248, 0.6)",
            }}
          />
          <span
            className="font-extrabold uppercase tracking-[0.04em] text-white"
            style={{
              fontSize: "clamp(0.95rem, 1.25vw, 1.24rem)",
              lineHeight: 1,
              textShadow: "0 4px 16px rgba(0, 0, 0, 0.55)",
            }}
          >
            BLAUPUNKT
          </span>
        </span>
      );

    case "rhine-pro":
      return (
        <span className="inline-flex items-baseline gap-[0.24rem] whitespace-nowrap text-white">
          <span
            className="font-medium uppercase tracking-[0.06em] text-white/90"
            style={{
              fontSize: "clamp(0.68rem, 0.82vw, 0.86rem)",
              lineHeight: 1,
            }}
          >
            RHINE
          </span>
          <span
            className="font-black uppercase tracking-[-0.02em] text-white"
            style={{
              fontSize: "clamp(1.08rem, 1.42vw, 1.4rem)",
              lineHeight: 1,
              textShadow: "0 4px 16px rgba(0, 0, 0, 0.55)",
            }}
          >
            PRO
          </span>
        </span>
      );

    case "aozoom":
      return (
        <span
          className="inline-block whitespace-nowrap font-extrabold uppercase italic tracking-[0.04em]"
          style={{
            fontSize: "clamp(1.05rem, 1.4vw, 1.38rem)",
            lineHeight: 1.08,
            paddingInline: "0.14em",
            transform: "skewX(-6deg)",
            background: "linear-gradient(180deg, #ff8488 0%, #ea3c43 56%, #c9181f 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 4px 14px rgba(225, 56, 63, 0.45))",
          }}
        >
          AOZOOM
        </span>
      );

    case "audison":
      return (
        <span
          className="inline-block whitespace-nowrap font-extrabold lowercase tracking-[-0.025em]"
          style={{
            fontSize: "clamp(1.12rem, 1.5vw, 1.48rem)",
            lineHeight: 1.08,
            paddingInline: "0.06em",
            background: "linear-gradient(180deg, #56c6ff 0%, #1d9bf0 62%, #147ec9 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 4px 14px rgba(29, 155, 240, 0.36))",
          }}
        >
          audison
        </span>
      );
  }
}

/**
 * Authorized Brand Partners & Related Products showcase.
 * Combines the titanium-grey showroom backdrop and Hero crimson theme with an
 * interactive 5-card horizontal collapsing accordion.
 */
export default function TrustedBrands() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();
  const [activeIdx, setActiveIdx] = React.useState(1);

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  const handleCardKeyDown = (
    event: React.KeyboardEvent<HTMLElement>,
    idx: number,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveIdx(idx);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIdx((current) => (current % BRAND_CARDS.length) + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIdx((current) => ((current - 2 + BRAND_CARDS.length) % BRAND_CARDS.length) + 1);
    }
  };

  return (
    <section
      id="brands"
      ref={ref}
      className={styles.section}
      aria-labelledby="trusted-brands-heading"
    >
      {/* ── Titanium Grey Studio Backdrop & Crimson Bounce ────────── */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.greyStudioWash} />
        <div className={styles.studioGrid} />
        <div className={styles.metallicSheen} />
        <div className={styles.crimsonBloomLeft} />
        <div className={styles.crimsonBloomRight} />
        <div className={styles.bottomRim} />
      </div>

      <div className={styles.container}>
        {/* ── Asymmetric Header ───────────────────────────────────── */}
        <div className={styles.headerGrid}>
          <div>
            <div {...reveal(0, styles.eyebrowRow)}>
              <span aria-hidden="true" className={styles.eyebrowDot} />
              <span aria-hidden="true" className={styles.eyebrowLine} />
              <span className={styles.eyebrowText}>Authorized brand partners</span>
            </div>

            <h2 id="trusted-brands-heading" className={styles.heading}>
              <span {...reveal(80, styles.headingWhite)}>Trusted brands.</span>
              <span {...reveal(160, styles.headingCrimson)}>Verified</span>
              <span {...reveal(240, styles.headingCrimson)}>Products.</span>
            </h2>
          </div>

          <div {...reveal(190, styles.copyCol)}>
            <div className={styles.copyWrap}>
              <p className={styles.description}>
                Hunterz Car Accessories proudly offers genuine products from globally
                recognized automotive brands, backed by professional installation and
                expert support.
              </p>
            </div>

            <div className={styles.metaBar}>
              <span className={styles.metaPill}>
                <span aria-hidden="true" className={styles.metaDot} />
                05 Official Partners
              </span>
              <span aria-hidden="true" className={styles.metaDivider} />
              <span>100% Authentic</span>
              <span aria-hidden="true" className={styles.metaDivider} />
              <span>Warranty Backed</span>
            </div>
          </div>
        </div>

        {/* ── 5-Card Collapsing Brand & Related Products Accordion ── */}
        <div {...reveal(260, styles.accordionStage)}>
          <div className={styles.accordionTrack} role="list" aria-label="Authorized brand partners and related products">
            {BRAND_CARDS.map((card) => {
              const isActive = activeIdx === card.idx;

              return (
                <article
                  key={card.id}
                  role="listitem"
                  tabIndex={0}
                  data-active={isActive}
                  className={`${styles.accCard} ${isActive ? styles.isActive : ""}`}
                  onMouseEnter={() => setActiveIdx(card.idx)}
                  onFocus={() => setActiveIdx(card.idx)}
                  onClick={() => setActiveIdx(card.idx)}
                  onKeyDown={(event) => handleCardKeyDown(event, card.idx)}
                >
                  <span aria-hidden="true" className={styles.accRimBeam} />

                  <Image
                    src={card.img}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 58vw, 48vw"
                    className={styles.accImg}
                  />

                  <div aria-hidden="true" className={styles.accScrim} />

                  {/* Vertical wordmark visible when collapsed */}
                  <div aria-hidden={isActive} className={styles.accVerticalTitle}>
                    {card.wordmark}
                  </div>

                  {/* Expanded card overlay */}
                  <div className={styles.accContent}>
                    <div className={styles.accTopRow}>
                      <span className={styles.accIdx}>
                        {String(card.idx).padStart(2, "0")} / 05
                      </span>
                      <span className={styles.accCategoryPill}>{card.category}</span>
                    </div>

                    <div className={styles.accMeta}>
                      <div className={styles.accDetails}>
                        <div className={styles.accWordmarkRow}>
                          <BrandWordmark id={card.id} />
                        </div>
                        <h3 className={styles.accTitle}>{card.title}</h3>
                        <div className={styles.accProductTags}>
                          {card.products.map((product) => (
                            <span key={product} className={styles.accProductTag}>
                              <span aria-hidden="true" className={styles.accProductDot} />
                              {product}
                            </span>
                          ))}
                        </div>
                      </div>

                      <a
                        href={card.href}
                        className={styles.accCta}
                        onClick={(event) => event.stopPropagation()}
                      >
                        View {ArrowIcon}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ── Separated 3-Column Assurance Strip ──────────────────── */}
        <div {...reveal(420, styles.assuranceStage)}>
          <div className={styles.assuranceOuter}>
            <div className={styles.assuranceInner}>
              <div className={styles.assuranceGrid}>
                {ASSURANCES.map((item) => (
                  <div key={item.title} className={styles.assuranceItem}>
                    <span aria-hidden="true" className={styles.assuranceSheen} />

                    <span aria-hidden="true" className={styles.badgeRing}>
                      <span className={`${styles.badgeOrbit} animate-orbit-slow`} />
                      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                        <path
                          d="M5 12.5 9.8 17.3 19 7.5"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>

                    <span className={styles.assuranceCopy}>
                      <span className={styles.assuranceTitle}>{item.title}</span>
                      <span className={styles.assuranceSub}>{item.copy}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
