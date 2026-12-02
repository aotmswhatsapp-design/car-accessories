"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { useReveal } from "@/components/useReveal";

const WHATSAPP_NUMBER = "919959895500";

const services = [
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

const contact: { icon: IconName; label: string; value: string; href?: string; wide?: boolean }[] = [
  { icon: "phone", label: "Call Us", value: "+91 99598 95500", href: "tel:+919959895500" },
  { icon: "whatsapp", label: "WhatsApp", value: "Chat With Us", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { icon: "mail", label: "Email", value: "hunterzvijaywada@gmail.com", href: "mailto:hunterzvijaywada@gmail.com" },
  {
    icon: "pin",
    label: "Visit Us",
    value: "Siddhartha Nagar,\nVijayawada, Andhra Pradesh 520010",
    wide: true,
  },
];

function Icon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-[15px] w-[15px]">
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

const field =
  "w-full border border-white/10 bg-white/[0.02] px-3.5 py-3 text-[16px] text-white placeholder:text-white/25 outline-none transition-colors duration-300 focus:border-flame-500/60 focus:bg-white/[0.04] sm:text-[12.5px]";

const labelClass = "block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/35";

type EnquiryProps = {
  /** Preselects the service field, e.g. on a dedicated service page. */
  defaultService?: string;
};

/**
 * Enquiry section — the `#enquiry` target used by every CTA on the page.
 *
 * Submitting records the lead through the API first; the admin dashboard is the
 * source of truth. WhatsApp and a phone call are then offered as optional
 * shortcuts on the confirmation, so a blocked popup can never cost a lead.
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

  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "failed">("idle");

  /**
   * The chat text is only used if the visitor asks for WhatsApp afterwards, so
   * it is built at click time. Nothing is sent automatically.
   */
  const whatsappHref = () => {
    const message = [
      "New enquiry — Hunterz Car Accessories",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Vehicle: ${form.vehicle || "—"}`,
      `Service: ${form.service || "General enquiry"}`,
      `Requirement: ${form.requirement || "—"}`,
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const resetForm = () => {
    setForm({ name: "", phone: "", vehicle: "", service: defaultService, requirement: "" });
    setSaveState("idle");
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saveState === "saving") return;

    // The select is optional on purpose: refusing a lead because the visitor
    // skipped one dropdown costs more than a vague service name.
    const service = form.service || "General enquiry";

    // Empty fields are omitted rather than sent as "": the API validates an
    // optional email only when it is actually present.
    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      service,
      ...(form.vehicle.trim() ? { vehicle: form.vehicle.trim() } : {}),
      ...(form.requirement.trim() ? { requirement: form.requirement.trim() } : {}),
      source: window.location.pathname,
    };

    setSaveState("saving");

    apiFetch("/enquiries", { method: "POST", body: JSON.stringify(payload) })
      .then(() => setSaveState("saved"))
      .catch(() => setSaveState("failed"));
  };

  const firstName = form.name.trim().split(/\s+/)[0] ?? "";

  const reveal = (delay: number, extra = "") => ({
    className: `${extra} ${revealed ? "animate-rise" : "opacity-0"}`,
    style: { animationDelay: `${delay}ms` },
  });

  return (
    <section
      id="enquiry"
      ref={ref}
      className="relative isolate overflow-hidden border-t border-white/[0.07] bg-ink-950 py-[clamp(3.5rem,8vw,6.5rem)] text-white"
    >
      {/* ── Ambient background ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(80%_75%_at_18%_8%,black_0%,transparent_70%)]" />

        <div className="absolute -left-24 top-[-10%] h-[420px] w-[420px] rounded-full bg-flame-600/10 blur-[150px] animate-glow" />
        <div className="absolute -right-20 bottom-[-16%] h-[380px] w-[380px] rounded-full bg-flame-500/8 blur-[140px] animate-glow [animation-delay:3.4s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ── Contact copy ───────────────────────────────────────── */}
          <div className="lg:col-span-5">
            <div {...reveal(0, "flex items-center gap-2.5")}>
              <span aria-hidden className="h-1.5 w-1.5 bg-flame-500" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.34em] text-flame-400">
                Get in Touch
              </span>
            </div>

            <h2 className="font-display mt-6 text-[clamp(2.3rem,min(5.4vw,7.4vh),4.2rem)] font-medium uppercase leading-[0.88] tracking-[0.005em]">
              <span {...reveal(80, "block text-white")}>Let&apos;s Talk</span>
              <span {...reveal(150, "block text-white")}>About Your</span>
              <span {...reveal(220, "block text-flame-500")}>Car.</span>
            </h2>

            <p
              {...reveal(
                300,
                "mt-6 max-w-md text-[13.5px] leading-relaxed text-white/55",
              )}
            >
              Looking for the right upgrade, protection solution or customization for
              your vehicle? Talk to the Hunterz team and let us help you find the right
              solution.
            </p>

            {/* contact rows */}
            <div className="mt-9 border-t border-white/10">
              {contact.map((item, index) => {
                const body = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-flame-400 transition-colors duration-300 group-hover:border-flame-500/45 group-hover:bg-flame-500/10">
                      <Icon name={item.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
                        {item.label}
                      </span>
                      <span className="mt-1.5 block whitespace-pre-line text-[12.5px] font-medium leading-snug text-white/85 transition-colors duration-300 group-hover:text-flame-300">
                        {item.value}
                      </span>
                    </span>
                  </>
                );

                const rowClass =
                  "group flex items-center gap-4 border-b border-white/10 py-4 transition-colors duration-300";

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    {...reveal(360 + index * 70, rowClass)}
                  >
                    {body}
                  </a>
                ) : (
                  <div key={item.label} {...reveal(360 + index * 70, rowClass)}>
                    {body}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Enquiry form ───────────────────────────────────────── */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div
              {...reveal(
                180,
                "relative overflow-hidden rounded-[1.25rem] border border-white/[0.09] bg-gradient-to-b from-ink-800/75 via-ink-900/60 to-ink-950/50 p-6 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.95)] sm:p-8 lg:p-9",
              )}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame-500/50 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-flame-600/12 blur-[90px]"
              />

              <p className="relative text-[8px] font-semibold uppercase tracking-[0.3em] text-flame-400/90">
                Book a Consultation
              </p>

              <h3 className="font-display relative mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium uppercase leading-[0.95] tracking-[0.01em]">
                <span className="block text-white">Tell Us What</span>
                <span className="block text-flame-500">Your Car Needs.</span>
              </h3>

              {saveState === "saved" ? (
                <div className="relative mt-7">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden
                      className="grid h-5 w-5 place-items-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-[10px] text-emerald-300"
                    >
                      ✓
                    </span>
                    <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-emerald-300/90">
                      Enquiry received
                    </p>
                  </div>

                  <h4 className="font-display mt-4 text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium uppercase leading-[0.95] tracking-[0.01em]">
                    <span className="block text-white">
                      {firstName ? `Thanks, ${firstName}.` : "Thank you."}
                    </span>
                    <span className="block text-flame-500">We&apos;ll Call You.</span>
                  </h4>

                  <p className="mt-4 text-[12px] leading-relaxed text-white/50">
                    Your enquiry is on the Hunterz desk — we ring back on{" "}
                    <span className="text-white/80">{form.phone.trim()}</span> during store
                    hours. Nothing else is needed from you.
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.26em] text-white/30">
                      Optional — talk to us now
                    </p>

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <a
                        href={whatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-between gap-3 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-4 py-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#8ff0b7] transition-colors duration-300 hover:border-[#25D366]/60 hover:bg-[#25D366]/20"
                      >
                        <span className="flex items-center gap-2">
                          <Icon name="whatsapp" /> WhatsApp
                        </span>
                        <span
                          aria-hidden
                          className="text-[11px] transition-transform duration-300 group-hover:translate-x-0.5"
                        >
                          ↗
                        </span>
                      </a>

                      <a
                        href="tel:+919959895500"
                        className="group inline-flex items-center justify-between gap-3 rounded-full border border-white/12 px-4 py-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/65 transition-colors duration-300 hover:border-flame-500/45 hover:text-flame-200"
                      >
                        <span className="flex items-center gap-2">
                          <Icon name="phone" /> Call The Store
                        </span>
                        <span aria-hidden className="text-[11px]">
                          ↗
                        </span>
                      </a>
                    </div>

                    <p className="mt-3 text-[9.5px] leading-relaxed text-white/25">
                      Skip both if you like — the team already has your enquiry.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 font-display text-[9.5px] font-medium uppercase tracking-[0.2em] text-white/40 transition-colors duration-300 hover:text-flame-300"
                  >
                    ← Send another enquiry
                  </button>
                </div>
              ) : (
              <form onSubmit={onSubmit} className="relative mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-name" className={labelClass}>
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
                      className={`${field} mt-2`}
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-phone" className={labelClass}>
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
                      className={`${field} mt-2`}
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-vehicle" className={labelClass}>
                      Your Vehicle
                    </label>
                    <input
                      id="enq-vehicle"
                      name="vehicle"
                      value={form.vehicle}
                      onChange={update("vehicle")}
                      placeholder="e.g. Toyota Fortuner"
                      className={`${field} mt-2`}
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-service" className={labelClass}>
                      Service
                    </label>
                    <div className="relative mt-2">
                      <select
                        id="enq-service"
                        name="service"
                        value={form.service}
                        onChange={update("service")}
                        className={`${field} appearance-none pr-9 ${form.service ? "text-white" : "text-white/40"}`}
                      >
                        <option value="" disabled className="bg-ink-900">
                          Select a service
                        </option>
                        {services.map((service) => (
                          <option key={service} value={service} className="bg-ink-900 text-white">
                            {service}
                          </option>
                        ))}
                      </select>
                      <svg
                        aria-hidden
                        viewBox="0 0 12 8"
                        className="pointer-events-none absolute right-3.5 top-1/2 h-2 w-3 -translate-y-1/2 text-flame-500"
                      >
                        <path d="M1 1.2 6 6.5l5-5.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-requirement" className={labelClass}>
                    Tell Us About Your Requirement{" "}
                    <span className="normal-case tracking-normal text-white/20">(optional)</span>
                  </label>
                  <textarea
                    id="enq-requirement"
                    name="requirement"
                    rows={5}
                    value={form.requirement}
                    onChange={update("requirement")}
                    placeholder="Tell us what you would like to upgrade or customize..."
                    className={`${field} mt-2 resize-none leading-relaxed`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={saveState === "saving"}
                  className="group relative flex w-full items-center justify-between overflow-hidden bg-flame-500 px-5 py-3.5 text-left transition-colors duration-300 hover:bg-flame-400 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flame-300"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  <span className="relative font-display text-[12px] font-medium uppercase tracking-[0.16em] text-ink-950">
                    {saveState === "saving" ? "Sending Enquiry…" : "Send Enquiry"}
                  </span>
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/15 text-ink-950 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5">
                      <path
                        d="M5 15 15 5M7 5h8v8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <p
                  aria-live="polite"
                  className="text-center text-[9px] leading-relaxed text-white/25"
                >
                  {saveState === "failed"
                    ? "We couldn't send that just now. Try again — or reach us on WhatsApp or by phone."
                    : saveState === "saving"
                      ? "Sending your enquiry to the Hunterz desk…"
                      : "Goes straight to the Hunterz desk. Only your name and number are required."}
                </p>
              </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}