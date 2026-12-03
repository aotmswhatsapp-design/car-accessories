"use client";

import Image from "next/image";
import { useReveal } from "@/components/useReveal";
import styles from "./Reach.module.css";

/**
 * "Our Reach — Serving Vijayawada & Beyond"
 * Titanium-grey backdrop paired with a sculpted storefront portrait frame,
 * frosted glass location HUD badge, and Hero crimson accents.
 */
export default function Reach() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="reach"
      ref={ref}
      className={styles.section}
      aria-labelledby="reach-heading"
    >
      {/* ── Titanium Grey Backdrop ─────────────────────────────────── */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.greyWash} />
        <div className={styles.studioGrid} />
        <div className={`${styles.crimsonGlowRight} animate-glow`} />
        <div
          className={`${styles.crimsonGlowLeft} animate-glow`}
          style={{ animationDelay: "3.2s" }}
        />
        <div className={styles.bottomRim} />
      </div>

      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          {/* ── Left Column: Storefront Portrait ─────────────────── */}
          <div {...reveal(60, styles.portraitFrame)}>
            <Image
              src="/hunterz-storefront.png"
              alt="Hunterz Car Accessories storefront in Vijayawada with alloy wheels displayed behind glass"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className={styles.storefrontImg}
            />

            <div aria-hidden="true" className={styles.portraitScrim} />
            <div aria-hidden="true" className={styles.portraitSheen} />

            <span
              aria-hidden="true"
              className={`${styles.leadingBeam} animate-line-rise`}
              style={{ animationDelay: "300ms" }}
            />

            <span aria-hidden="true" className={styles.cornerTick} />

            <div {...reveal(320, styles.locationBadge)}>
              <span aria-hidden="true" className={styles.badgeBar} />
              <span className="leading-none">
                <span className={styles.badgeKicker}>Hunterz Car Accessories</span>
                <span className={styles.badgeCity}>Vijayawada</span>
              </span>
            </div>
          </div>

          {/* ── Right Column: Location Story ─────────────────────── */}
          <div>
            <div {...reveal(0, styles.eyebrowRow)}>
              <span aria-hidden="true" className={styles.eyebrowDot} />
              <span aria-hidden="true" className={styles.eyebrowLine} />
              <span className={styles.eyebrowText}>Our Reach</span>
            </div>

            <h2 id="reach-heading" className={styles.heading}>
              <span {...reveal(80, styles.headingWhite)}>Serving</span>
              <span {...reveal(160, styles.headingCrimson)}>Vijayawada</span>
              <span {...reveal(240, styles.headingWhite)}>&amp; Beyond</span>
            </h2>

            <div aria-hidden="true" {...reveal(300, styles.accentRule)}>
              <span className={styles.accentRuleBar} />
              <span className={styles.accentRuleHair} />
            </div>

            <p {...reveal(360, styles.leadCopy)}>
              Located in Vijayawada, Andhra Pradesh, Hunterz Car Accessories serves
              vehicle owners looking for premium automotive accessories, professional
              installations and trusted customization solutions.
            </p>

            <p {...reveal(430, styles.subCopy)}>
              From Paint Protection Film and ceramic coating to alloy wheels, tyres,
              premium audio, interior upgrades and 4×4 modifications, Hunterz brings a
              wide range of automotive solutions together under one roof.
            </p>

            <p {...reveal(490, styles.subCopy)}>
              Serving customers across Vijayawada and surrounding areas, we focus on
              quality products, precise workmanship and solutions designed around the
              vehicle and the way it is used.
            </p>

            <div {...reveal(550, styles.metaFooter)}>
              <div className={styles.metaLeft}>
                <span className={styles.locationPill}>
                  <span aria-hidden="true" className={styles.locationDot} />
                  Vijayawada · Andhra Pradesh
                </span>
                <span className={styles.walkinTag}>Walk-ins welcome</span>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Hunterz+Car+Accessories+Siddhartha+Nagar+Vijayawada"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directionsLink}
              >
                Get Directions
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
