import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Footer.module.css";

const EXPLORE = [
  { label: "Home", href: "/#hero" },
  { label: "Brands", href: "/#brands" },
  { label: "The Experience", href: "/#experience" },
  { label: "Why Hunterz", href: "/#why" },
  { label: "Our Commitment", href: "/#commitment" },
  { label: "Our Reach", href: "/#reach" },
  { label: "Contact", href: "/#enquiry" },
];

function Icon({ name }: { name: "phone" | "mail" | "pin" | "instagram" | "facebook" }) {
  const line = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.55,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
        <rect {...line} x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle {...line} cx="12" cy="12" r="3.7" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
        <path
          {...line}
          d="M14.5 8.5h2.2V5.6h-2.6c-2.1 0-3.4 1.4-3.4 3.5v1.6H8.2v3h2.5v7h3.1v-7h2.4l.4-3h-2.8V9.6c0-.7.3-1.1.7-1.1Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[15px] w-[15px]">
      {name === "phone" && (
        <path
          {...line}
          d="M6.6 3.5h2.2l1.4 3.6-1.8 1.3a11.6 11.6 0 0 0 5.4 5.4l1.3-1.8 3.6 1.4v2.2a2.1 2.1 0 0 1-2.3 2.1A15.4 15.4 0 0 1 4.5 5.8 2.1 2.1 0 0 1 6.6 3.5Z"
        />
      )}
      {name === "mail" && (
        <>
          <rect {...line} x="3.3" y="5.5" width="17.4" height="13" rx="2" />
          <path {...line} d="m4 7 8 5.6L20 7" />
        </>
      )}
      {name === "pin" && (
        <>
          <path {...line} d="M12 21s6.3-5.5 6.3-11a6.3 6.3 0 1 0-12.6 0C5.7 15.5 12 21 12 21Z" />
          <circle {...line} cx="12" cy="10" r="2.3" />
        </>
      )}
    </svg>
  );
}

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <p className={styles.columnHeading}>
      <span aria-hidden="true" className={styles.columnHeadingDot} />
      {children}
    </p>
  );
}

export default async function Footer() {
  "use cache";

  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* ── Architectural Gunmetal Grey Backdrop ─────────────────── */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.greyWash} />
        <div className={styles.studioGrid} />
        <div className={styles.crimsonGlowBottom} />
        <div className={styles.topRim} />
      </div>

      <div className={styles.container}>
        {/* ── Closing CTA Banner ─────────────────────────────────── */}
        <div className={styles.ctaBanner}>
          <div>
            <p className={styles.ctaKicker}>Ready when you are</p>
            <p className={styles.ctaHeading}>
              <span className={styles.headingWhite}>Let&apos;s build your </span>
              <span className={styles.headingCrimson}>next upgrade.</span>
            </p>
          </div>

          <div className={styles.ctaActions}>
            <a href="#enquiry" className={styles.primaryCta}>
              <span aria-hidden="true" className={styles.ctaSheen} />
              <span className="relative">Book an Appointment</span>
              <span aria-hidden="true" className="relative">
                →
              </span>
            </a>

            <a href="tel:+919959895500" className={styles.phoneCta}>
              <Icon name="phone" />
              <span className="whitespace-nowrap">+91 99598 95500</span>
            </a>
          </div>
        </div>

        {/* ── Main 3-Column Footer Grid ──────────────────────────── */}
        <div className={styles.columnsGrid}>
          {/* Brand */}
          <div>
            <Link
              href="/#hero"
              className={styles.logoLink}
              aria-label="Hunterz Car Accessories"
            >
              <span aria-hidden="true" className={styles.logoHalo} />
              <Image
                src="/hunterz-logo.png"
                alt="Hunterz Car Accessories"
                width={882}
                height={784}
                className="relative h-20 w-auto object-contain"
              />
            </Link>

            <p className={styles.brandCopy}>
              Premium car accessories, protection and customization — professionally
              installed under one roof in Vijayawada.
            </p>

            <div className={styles.socialRow}>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hunterz Car Accessories on Instagram"
                className={styles.socialBtn}
              >
                <Icon name="instagram" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hunterz Car Accessories on Facebook"
                className={styles.socialBtn}
              >
                <Icon name="facebook" />
              </a>
              <a
                href="https://wa.me/919959895500"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Hunterz on WhatsApp"
                className={styles.whatsappPill}
              >
                <span aria-hidden="true" className={styles.whatsappDot} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Explore">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className={styles.navList}>
              {EXPLORE.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={styles.navLink}>
                    <span aria-hidden="true" className={styles.navLinkBar} />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit & Contact */}
          <div>
            <ColumnHeading>Visit &amp; Contact</ColumnHeading>

            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <Icon name="pin" />
                </span>
                <span className={styles.contactValue}>
                  Siddhartha Nagar,
                  <br />
                  Vijayawada, Andhra Pradesh 520010
                </span>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <Icon name="phone" />
                </span>
                <a
                  href="tel:+919959895500"
                  className={`${styles.contactValue} ${styles.contactValueLink}`}
                >
                  +91 99598 95500
                </a>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <Icon name="mail" />
                </span>
                <a
                  href="mailto:hunterzvijaywada@gmail.com"
                  className={`${styles.contactValue} ${styles.contactValueLink} break-all`}
                >
                  hunterzvijaywada@gmail.com
                </a>
              </li>
            </ul>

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

        {/* ── Oversized Engraved Wordmark ────────────────────────── */}
        <div aria-hidden="true" className={styles.wordmarkBand}>
          <p className={styles.wordmark}>Hunterz</p>
        </div>

        {/* ── Bottom Bar ─────────────────────────────────────────── */}
        <div className={styles.bottomBar}>
          <p>© {year} Hunterz Car Accessories</p>
          <p className="hidden sm:block">Vijayawada · Andhra Pradesh</p>
          <Link href="/#hero" className={styles.backTopLink}>
            Back to top
            <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
