"use client";

import Image from "next/image";
import * as React from "react";
import accessImage from "@/Images/Access.png";
import { useReveal } from "@/components/useReveal";
import styles from "./Experience.module.css";

const PILLARS = ["Protection", "Styling", "Comfort", "Technology", "Performance"];

/**
 * "More Than Accessories." — Elevated automotive editorial split.
 * Pairs a titanium-grey showroom backdrop and Hero crimson accents with a
 * clean, borderless showcase of genuine car accessories and upgrades.
 */
export default function Experience() {
  const { ref, reveal: revealed } = useReveal<HTMLElement>();

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  // Subtle fine-pointer showroom parallax on the floating accessories cutout.
  React.useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame: number | null = null;
    let targetX = 0;
    let targetY = 0;

    const write = () => {
      section.style.setProperty("--exp-px", `${targetX.toFixed(2)}px`);
      section.style.setProperty("--exp-py", `${targetY.toFixed(2)}px`);
      frame = null;
    };

    const onMove = (event: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / (rect.width || 1) - 0.5;
      const ny = (event.clientY - rect.top) / (rect.height || 1) - 0.5;
      targetX = nx * 14;
      targetY = ny * 10;
      if (frame === null) frame = window.requestAnimationFrame(write);
    };

    const onLeave = () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      section.style.setProperty("--exp-px", "0px");
      section.style.setProperty("--exp-py", "0px");
    };

    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [ref]);

  return (
    <section
      id="experience"
      ref={ref}
      className={styles.section}
      aria-labelledby="experience-heading"
    >
      {/* ── Titanium Grey Studio Backdrop ─────────────────────────── */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.greyWash} />
        <div className={styles.studioGrid} />
        <div className={styles.metallicSheen} />
        <div className={styles.crimsonGlowLeft} />
        <div className={styles.crimsonGlowRight} />
        <div className={styles.bottomRim} />
      </div>

      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          {/* ── Left Column: Editorial Copy ──────────────────────── */}
          <div>
            <div {...reveal(0, styles.eyebrowRow)}>
              <span aria-hidden="true" className={styles.eyebrowDot} />
              <span aria-hidden="true" className={styles.eyebrowLine} />
              <span className={styles.eyebrowText}>The Hunterz Experience</span>
            </div>

            <h2 id="experience-heading" className={styles.heading}>
              <span {...reveal(80, styles.headingWhite)}>More Than</span>
              <span {...reveal(160, styles.headingCrimson)}>Accessories.</span>
            </h2>

            <p {...reveal(230, styles.leadStatement)}>
              We enhance the way you experience your car.
            </p>

            <div aria-hidden="true" {...reveal(290, styles.accentRule)}>
              <span className={styles.accentRuleBar} />
              <span className={styles.accentRuleHair} />
            </div>

            <div {...reveal(350, styles.bodyCopy)}>
              <p>
                Hunterz Car Accessories is a premium automotive customization and
                enhancement destination in Vijayawada, bringing together protection,
                styling, comfort, technology and performance solutions for modern
                vehicles.
              </p>
              <p>
                From everyday cars to premium vehicles and off-road builds, we combine
                quality products, precise installation and personalized recommendations
                to create solutions that match the way you drive.
              </p>
            </div>

            <ul {...reveal(420, styles.pillarList)}>
              {PILLARS.map((pillar) => (
                <li key={pillar} className={styles.pillarItem}>
                  <span aria-hidden="true" className={styles.pillarDiamond} />
                  {pillar}
                </li>
              ))}
            </ul>

            <div {...reveal(500, styles.ctaRow)}>
              <a href="#enquiry" className={styles.primaryCta}>
                <span aria-hidden="true" className={styles.ctaSheen} />
                <span className="relative">Book an Appointment</span>
                <span aria-hidden="true" className={`relative ${styles.ctaArrow}`}>
                  →
                </span>
              </a>

              <a href="#brands" className={styles.secondaryCta}>
                <span>See our partners</span>
                <span aria-hidden="true" className={styles.ctaArrow}>
                  →
                </span>
              </a>
            </div>
          </div>

          {/* ── Right Column: Clean Floating Accessories Image ────── */}
          <div {...reveal(220, styles.mediaColumn)}>
            <div className={styles.hardwareStage}>
              <Image
                src={accessImage}
                alt="Curated car accessories and performance upgrades including machined alloy wheels, red brake calipers, coilover suspension, sport steering wheel, and chrome twin exhaust"
                sizes="(max-width: 1024px) 94vw, 50vw"
                className={styles.hardwareImg}
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
