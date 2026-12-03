"use client";

import { useState } from "react";
import { useReveal } from "@/components/useReveal";
import styles from "./Enquiry.module.css";

const WHATSAPP_NUMBER = "919959895500";

const SERVICES = [
  "Paint Protection Film (PPF)",
  "Ceramic Coating",
  "Alloy Wheels & Tyres",
  "4x4 Modification",
  "Interior Upgrades",
  "Car Accessories",
  "Thar Mods",
  "Sound Proofing",
];

type IconName = "phone" | "whatsapp" | "mail" | "pin";

const CONTACT: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "phone", label: "Call Us", value: "+91 99598 95500", href: "tel:+919959895500" },
  { icon: "whatsapp", label: "WhatsApp", value: "Chat With Us", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { icon: "mail", label: "Email", value: "hunterzvijaywada@gmail.com", href: "mailto:hunterzvijaywada@gmail.com" },
  {
    icon: "pin",
    label: "Visit Us",
    value: "Siddhartha Nagar,\nVijayawada, Andhra Pradesh 520010",
  },
];

function Icon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.55,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[16px] w-[16px]">
      {name === "phone" && (
        <path
          {...common}
          d="M6.6 3.5h2.2l1.4 3.6-1.8 1.3a11.6 11.6 0 0 0 5.4 5.4l1.3-1.8 3.6 1.4v2.2a2.1 2.1 0 0 1-2.3 2.1A15.4 15.4 0 0 1 4.5 5.8 2.1 2.1 0 0 1 6.6 3.5Z"
        />
      )}
      {name === "whatsapp" && (
        <path
          {...common}
          d="M20 11.7a7.9 7.9 0 0 1-11.7 7L4 20l1.4-4.1A7.9 7.9 0 1 1 20 11.7Zm-5.6-3.2a5.2 5.2 0 0 1 1.9 3.4c-.3.5-1 .8-1.4.9a4 4 0 0 1-3.9-3.8c.1-.5.4-1 .9-1.2.4-.1.7 0 1 .4l.7 1Z"
        />
      )}
      {name === "mail" && (
        <>
          <rect {...common} x="3.3" y="5.5" width="17.4" height="13" rx="2" />
          <path {...common} d="m4 7 8 5.6L20 7" />
        </>
      )}
      {name === "pin" && (
        <>
          <path {...common} d="M12 21s6.3-5.5 6.3-11a6.3 6.3 0 1 0-12.6 0C5.7 15.5 12 21 12 21Z" />
          <circle {...common} cx="12" cy="10" r="2.3" />
        </>
      )}
    </svg>
  );
}

type EnquiryProps = {
  /** Preselects the service field when mounted with a default focus. */
  defaultService?: string;
};

/**
 * Enquiry section — the `#enquiry` target used by every CTA on the page.
 * Composes a prefilled message on submit and hands the conversation to WhatsApp.
 */
export default function Enquiry({ defaultService = "" }: EnquiryProps) {
  const { ref, reveal: revealed } = useReveal<HTMLElement>(0.1);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicle: "",
    service: defaultService,
    requirement: "",
  });

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "New enquiry — Hunterz Car Accessories",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Vehicle: ${form.vehicle || "—"}`,
      `Service: ${form.service || "—"}`,
      `Requirement: ${form.requirement || "—"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="enquiry"
      ref={ref}
      className={styles.section}
      aria-labelledby="enquiry-heading"
    >
      {/* ── Titanium Grey Backdrop ─────────────────────────────────── */}
      <div aria-hidden="true" className={styles.backdrop}>
        <div className={styles.greyWash} />
        <div className={styles.studioGrid} />
        <div className={`${styles.crimsonGlowLeft} animate-glow`} />
        <div
          className={`${styles.crimsonGlowRight} animate-glow`}
          style={{ animationDelay: "3.4s" }}
        />
        <div className={styles.bottomRim} />
      </div>

      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          {/* ── Left Column: Contact Details ──────────────────────── */}
          <div>
            <div {...reveal(0, styles.eyebrowRow)}>
              <span aria-hidden="true" className={styles.eyebrowDot} />
              <span aria-hidden="true" className={styles.eyebrowLine} />
              <span className={styles.eyebrowText}>Get in Touch</span>
            </div>

            <h2 id="enquiry-heading" className={styles.heading}>
              <span {...reveal(80, styles.headingWhite)}>Let&apos;s Talk</span>
              <span {...reveal(150, styles.headingWhite)}>About Your</span>
              <span {...reveal(220, styles.headingCrimson)}>Car.</span>
            </h2>

            <p {...reveal(290, styles.introCopy)}>
              Looking for the right upgrade, protection solution or customization for
              your vehicle? Talk to the Hunterz team and let us help you find the right
              solution.
            </p>

            <div className={styles.contactList}>
              {CONTACT.map((item, index) => {
                const body = (
                  <>
                    {item.href ? <span aria-hidden="true" className={styles.contactSheen} /> : null}
                    <span className={styles.contactIconWrap}>
                      <Icon name={item.icon} />
                    </span>
                    <span className={styles.contactText}>
                      <span className={styles.contactLabel}>{item.label}</span>
                      <span className={styles.contactValue}>{item.value}</span>
                    </span>
                    {item.href ? (
                      <span aria-hidden="true" className={styles.contactArrow}>
                        ↗
                      </span>
                    ) : null}
                  </>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    {...reveal(
                      340 + index * 65,
                      `${styles.contactRow} ${styles.contactRowLink}`,
                    )}
                  >
                    {body}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    {...reveal(340 + index * 65, styles.contactRow)}
                  >
                    {body}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Right Column: Consultation Console ────────────────── */}
          <div {...reveal(180, styles.formCard)}>
            <span aria-hidden="true" className={styles.formTopBeam} />
            <span aria-hidden="true" className={styles.formCornerGlow} />

            <p className={styles.formKicker}>Book a Consultation</p>

            <h3 className={styles.formTitle}>
              <span className={styles.headingWhite}>Tell Us What</span>
              <span className={styles.headingCrimson}>Your Car Needs.</span>
            </h3>

            <form onSubmit={onSubmit} className={styles.form}>
              <div className={styles.fieldGrid}>
                <div>
                  <label htmlFor="enq-name" className={styles.label}>
                    Your Name
                  </label>
                  <input
                    id="enq-name"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Enter your name"
                    className={styles.input}
                  />
                </div>

                <div>
                  <label htmlFor="enq-phone" className={styles.label}>
                    Phone Number
                  </label>
                  <input
                    id="enq-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="Enter your number"
                    className={styles.input}
                  />
                </div>

                <div>
                  <label htmlFor="enq-vehicle" className={styles.label}>
                    Your Vehicle
                  </label>
                  <input
                    id="enq-vehicle"
                    name="vehicle"
                    value={form.vehicle}
                    onChange={update("vehicle")}
                    placeholder="e.g. Toyota Fortuner"
                    className={styles.input}
                  />
                </div>

                <div>
                  <label htmlFor="enq-service" className={styles.label}>
                    Service
                  </label>
                  <div className={styles.selectWrap}>
                    <select
                      id="enq-service"
                      name="service"
                      value={form.service}
                      onChange={update("service")}
                      className={`${styles.input} ${styles.select} ${form.service ? "" : styles.selectPlaceholder}`}
                    >
                      <option value="" disabled className="bg-[#181a20] text-white/60">
                        Select a service
                      </option>
                      {SERVICES.map((service) => (
                        <option key={service} value={service} className="bg-[#181a20] text-white">
                          {service}
                        </option>
                      ))}
                    </select>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 8"
                      className={styles.selectChevron}
                    >
                      <path
                        d="M1 1.2 6 6.5l5-5.3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="enq-requirement" className={styles.label}>
                  Tell Us About Your Requirement
                </label>
                <textarea
                  id="enq-requirement"
                  name="requirement"
                  rows={5}
                  value={form.requirement}
                  onChange={update("requirement")}
                  placeholder="Tell us what you would like to upgrade or customize..."
                  className={`${styles.input} ${styles.textarea}`}
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                <span aria-hidden="true" className={styles.submitSheen} />
                <span className={styles.submitLabel}>Send Enquiry</span>
                <span aria-hidden="true" className={styles.submitArrowBadge}>
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5">
                    <path
                      d="M5 15 15 5M7 5h8v8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <p className={styles.whatsappHint}>
                Your enquiry will be sent directly to the Hunterz team via WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
