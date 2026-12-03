/**
 * Shared glassmorphism, typography, and text-decoration primitives for every
 * Hunterz Admin route & interactive component.
 *
 * Palette: Warm Charcoal Showroom Grey (#1f2023–#292a2e) + Smoked Frosted
 * Glass + Flame Orange (#ffb27a / #ff8f45 / #ff6a12 / #e2540a).
 */

/** Main frosted glass container card (KPI tiles, list cards, form panels). */
export const ADMIN_GLASS_CARD =
  "relative rounded-2xl border border-white/[0.16] bg-[linear-gradient(148deg,rgba(255,255,255,0.11)_0%,rgba(255,190,140,0.045)_38%,rgba(30,31,35,0.56)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_20px_42px_-18px_rgba(0,0,0,0.58)] backdrop-blur-xl transition-all duration-300";

/** Interactive frosted glass card with subtle lift & Flame Orange rim glow on hover. */
export const ADMIN_GLASS_CARD_HOVER =
  `${ADMIN_GLASS_CARD} hover:-translate-y-0.5 hover:border-flame-400/50 hover:shadow-[inset_0_1px_0_rgba(255,220,192,0.38),0_24px_48px_-16px_rgba(0,0,0,0.65),0_8px_24px_-12px_rgba(255,106,18,0.34)]`;

/** Secondary nested frosted glass inset block (line-item lists, notes, summaries). */
export const ADMIN_GLASS_INSET =
  "rounded-xl border border-white/[0.11] bg-black/20 backdrop-blur-md";

/** Frosted glass filter / toolbar / pagination strip. */
export const ADMIN_GLASS_BAR =
  "rounded-2xl border border-white/[0.15] bg-[linear-gradient(135deg,rgba(255,255,255,0.09)_0%,rgba(30,31,35,0.52)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_30px_-16px_rgba(0,0,0,0.5)] backdrop-blur-xl";

/** Large readable frosted glass form input / select / textarea. */
export const ADMIN_INPUT =
  "w-full rounded-xl border border-white/[0.16] bg-black/25 px-4 py-2.5 text-[15px] text-white placeholder:text-white/40 outline-none backdrop-blur-md transition-all duration-200 hover:border-white/25 focus:border-flame-400/75 focus:bg-black/35 focus:ring-2 focus:ring-flame-500/25 disabled:cursor-not-allowed disabled:opacity-45";

/** Native `<option>` surface so dropdowns remain high-contrast on charcoal grey. */
export const ADMIN_OPTION = "bg-[#232428] text-white";

/** Uppercase form label — enlarged and warm-tinted for effortless scanning. */
export const ADMIN_LABEL =
  "block text-[12px] font-bold uppercase tracking-[0.16em] text-flame-300/90";

/** Section subheading (`h2`) with Flame Orange underline decoration. */
export const ADMIN_SECTION_HEADING =
  "inline-flex items-center gap-2 font-display text-[15px] sm:text-[16px] font-semibold uppercase tracking-[0.14em] text-white underline decoration-flame-400/75 decoration-2 underline-offset-[6px]";

/** Signature Flame Orange underlined link text decoration across the admin panel. */
export const ADMIN_LINK_DECOR =
  "font-semibold text-flame-300 underline decoration-flame-400/65 decoration-2 underline-offset-[5px] transition-all duration-200 hover:text-flame-200 hover:decoration-flame-300";

/** Subtle white link that lights up with Flame Orange underline decoration on hover. */
export const ADMIN_TITLE_LINK =
  "font-semibold text-white underline decoration-white/25 decoration-[1.5px] underline-offset-[4px] transition-all duration-200 hover:text-flame-200 hover:decoration-flame-400";

/** Primary glowing Flame Orange CTA button / link. */
export const ADMIN_BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e2540a] via-[#ff6a12] to-[#ff8f45] px-5 py-2.5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-[#0c0a09] shadow-[inset_0_1px_0_rgba(255,240,225,0.45),0_10px_24px_-8px_rgba(255,106,18,0.65)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50";

/** Secondary frosted glass pill / button. */
export const ADMIN_BTN_GLASS =
  "inline-flex items-center justify-center gap-1.5 rounded-full border border-white/[0.18] bg-white/[0.07] px-4 py-2 text-[12.5px] font-semibold uppercase tracking-[0.11em] text-white/85 backdrop-blur-md transition-all duration-200 hover:border-flame-400/55 hover:bg-flame-500/15 hover:text-flame-200 disabled:cursor-not-allowed disabled:opacity-45";

/** Compact frosted glass action button for dense row toolbars. */
export const ADMIN_BTN_COMPACT =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.16] bg-white/[0.06] px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-white/80 backdrop-blur-md transition-all duration-200 hover:border-flame-400/55 hover:bg-flame-500/15 hover:text-flame-200 disabled:cursor-not-allowed disabled:opacity-45";

/** Danger-tinted frosted button. */
export const ADMIN_BTN_DANGER =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-400/45 bg-red-500/15 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-red-200 backdrop-blur-md transition-all duration-200 hover:border-red-300/70 hover:bg-red-500/25 disabled:cursor-not-allowed disabled:opacity-45";

/** Filter / period pill — active vs idle. */
export const ADMIN_PILL_ACTIVE =
  "inline-flex items-center gap-2 rounded-full border border-flame-400/60 bg-gradient-to-r from-flame-500/25 to-flame-400/15 px-4 py-2 font-display text-[12.5px] font-semibold uppercase tracking-[0.12em] text-flame-200 shadow-[inset_0_1px_0_rgba(255,214,180,0.4),0_8px_20px_-10px_rgba(255,106,18,0.55)] backdrop-blur-md transition-all duration-200";

export const ADMIN_PILL_IDLE =
  "inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-4 py-2 font-display text-[12.5px] font-medium uppercase tracking-[0.12em] text-white/70 backdrop-blur-md transition-all duration-200 hover:border-flame-400/40 hover:bg-white/[0.1] hover:text-white";

/** Readable status pill base class. */
export const ADMIN_BADGE =
  "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.11em] backdrop-blur-sm";

/** Frosted loading skeleton shimmer card. */
export const ADMIN_SKELETON =
  "animate-pulse rounded-2xl border border-white/[0.12] bg-white/[0.06] backdrop-blur-md";
