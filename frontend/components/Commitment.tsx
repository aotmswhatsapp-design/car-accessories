"use client";

import Image from "next/image";
import { useReveal } from "@/components/useReveal";
import styles from "./Commitment.module.css";

const PILLARS = [
  {
    index: "01",
    title: "Quality",
    copy: "Carefully selected products and trusted automotive brands.",
  },
  {
    index: "02",
    title: "Precision",
    copy: "Professional installation with attention to every detail.",
  },
  {
    index: "03",
    title: "Relationships",
    copy: "Building lasting customer relationships, one vehicle at a time.",
  },
];

const PROMISE = ["Every Vehicle", "Every Project", "Every Detail"];

/**
 * "Our Commitment — More Than A Product. It's a Promise."
 * Titanium-grey showroom canvas paired with Hero crimson accents, frosted
 * graphite pillar plates, and a chamfered emblem showcase plaque.
 */
export default function Commitment() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="commitment"
      ref={ref}
      className={styles.section}
      aria-labelledby="commitment-heading"
    >
      {/* ── Titanium Grey Backdrop ─────────────────────────────────── */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.greyWash} />
        <div className={styles.studioGrid} />
        <div className={styles.metallicSheen} />
        <div className={`${styles.crimsonGlowRight} animate-glow`} />
        <div
          className={`${styles.crimsonGlowLeft} animate-glow`}
          style={{ animationDelay: "3s" }}
        />
        <div className={styles.bottomRim} />
      </div>

      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          {/* ── Left Column: Copy & Pillars ───────────────────────── */}
          <div className={styles.copyCol}>
            <div {...reveal(0, styles.eyebrowRow)}>
              <span aria-hidden="true" className={styles.eyebrowDot} />
              <span aria-hidden="true" className={styles.eyebrowLine} />
              <span className={styles.eyebrowText}>Our Commitment</span>
            </div>

            <h2 id="commitment-heading" className={styles.heading}>
              <span {...reveal(80, styles.headingWhite)}>More Than A</span>
              <span {...reveal(160, styles.headingCrimson)}>Product.</span>
              <span {...reveal(240, styles.headingWhite)}>It&apos;s a Promise.</span>
            </h2>

            <p {...reveal(310, styles.leadCopy)}>
              Our commitment goes beyond selling automotive products. We aim to build
              long-term relationships through exceptional service, premium brands and
              expert craftsmanship.
            </p>

            <p {...reveal(380, styles.subCopy)}>
              Every project at Hunterz is approached with professionalism, precision and
              genuine attention to detail — creating automotive solutions that enhance the
              way you experience your vehicle.
            </p>

            <div className={styles.pillarGrid}>
              {PILLARS.map((pillar, index) => (
                <article
                  key={pillar.index}
                  {...reveal(440 + index * 80, styles.pillarCard)}
                >
                  <span aria-hidden="true" className={styles.pillarBeam} />
                  <span aria-hidden="true" className={styles.pillarGlow} />
                  <span aria-hidden="true" className={styles.pillarSheen} />

                  <span className={styles.pillarIndex}>{pillar.index}</span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarCopy}>{pillar.copy}</p>
                </article>
              ))}
            </div>
          </div>

          {/* ── Right Column: Chamfered Showroom Crest Plaque ─────── */}
          <div {...reveal(220, styles.crestWrap)}>
            <div className={styles.crestFrameOuter}>
              <div className={styles.crestFrameInner}>
                <div className={styles.crestViewport}>
                  <div aria-hidden="true" className={styles.crestGrid} />
                  <div aria-hidden="true" className={`${styles.crestBloom} animate-glow`} />
                  <div aria-hidden="true" className={`${styles.scanBeam} animate-scan`} />

                  <span aria-hidden="true" className={`${styles.cornerBracket} ${styles.cornerTL}`} />
                  <span aria-hidden="true" className={`${styles.cornerBracket} ${styles.cornerTR}`} />
                  <span aria-hidden="true" className={`${styles.cornerBracket} ${styles.cornerBL}`} />
                  <span aria-hidden="true" className={`${styles.cornerBracket} ${styles.cornerBR}`} />

                  <div className={styles.crestStage}>
                    <span aria-hidden="true" className={`${styles.orbitHalo} animate-orbit-slow`} />
                    <span aria-hidden="true" className={styles.orbitHaloInner} />

                    <Image
                      src="/hunterz-logo.png"
                      alt="Hunterz Car Accessories logo"
                      fill
                      sizes="(max-width: 1024px) 60vw, 26vw"
                      className="object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
                    />

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-[-20%] -left-1/3 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/14 to-transparent blur-2xl"
                    />
                  </div>
                </div>

                <div className={styles.crestCaption}>
                  <div>
                    <p className={styles.captionKicker}>Hunterz Car Accessories</p>
                    <p className={styles.captionTitle}>Automotive Excellence</p>
                  </div>
                  <p className={`hidden sm:block ${styles.captionMeta}`}>
                    Quality · Craft · Precision
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Promise Rail ──────────────────────────────────── */}
        <div {...reveal(580, styles.promiseRail)}>
          <span aria-hidden="true" className={styles.railLineLeft} />
          <div className={styles.promiseGroup}>
            {PROMISE.map((item, i) => (
              <span key={item} className={styles.promiseItem}>
                {i > 0 ? (
                  <span aria-hidden="true" className={styles.promiseDiamond} />
                ) : null}
                <span
                  className={`${styles.promiseText} ${i === 1 ? styles.promiseTextAccent : ""}`}
                >
                  {item}
                </span>
              </span>
            ))}
          </div>
          <span aria-hidden="true" className={styles.railLineRight} />
        </div>
      </div>
    </section>
  );
}
