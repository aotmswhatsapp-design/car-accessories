"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import carImage from "@/Images/car.png";
import chipImage from "@/Images/Chip.png";
import engineImage from "@/Images/Engine.png";
import gearImage from "@/Images/Gear.png";

import { useAccountUser } from "@/components/auth/account-nav";
import { isStaff } from "@/lib/types";

import styles from "./Herosection.module.css";
import { FallingLeaves } from "falling-leaves/react";

const cx = (...names: Array<string | false | null | undefined>) =>
  names.filter(Boolean).join(" ");

/* ==========================================================================
   Content
   ========================================================================== */

type Feature = {
  num: string;
  /** Dial label, one entry per line so the mockup's break positions survive. */
  labelLines: string[];
  title: string;
  subtitleLines: string[];
  menuLabel: string;
  keywords: string[];
  car: { x: number; y: number; tilt: number; scale: number };
  icon: React.ReactNode;
};

/**
 * The five dial segments (01–05). `03` is the default selection, matching the
 * showroom mockup. Editing titles or subtitles here updates the dial, the
 * drawer and the search overlay at once.
 */
const FEATURES: Feature[] = [
  {
    num: "01",
    labelLines: ["CUSTOM", "BODY KITS"],
    title: "CUSTOM BODY KITS",
    subtitleLines: ["CARBON SPLITTERS, WIDEBODY DIFFUSERS & AERO MODS IN", "VIJAYAWADA"],
    menuLabel: "Custom Body Kits",
    keywords: ["body kit", "bumper", "spoiler", "carbon", "diffuser", "aero", "widebody"],
    car: { x: 0, y: 0, tilt: 0, scale: 1 },
    icon: (
      <svg
        viewBox="0 0 64 52"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="7" y="10" width="12" height="10" rx="2.5" />
        <rect x="45" y="10" width="12" height="10" rx="2.5" />
        <rect x="7" y="32" width="12" height="10" rx="2.5" />
        <rect x="45" y="32" width="12" height="10" rx="2.5" />
        <line x1="19" y1="15" x2="45" y2="15" />
        <line x1="19" y1="37" x2="45" y2="37" />
        <line x1="32" y1="15" x2="32" y2="37" />
        <circle cx="32" cy="26" r="6" fill="currentColor" fillOpacity="0.22" />
        <circle cx="32" cy="26" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    num: "02",
    labelLines: ["ALLOY WHEELS", "& STANCE"],
    title: "ALLOY WHEELS & STANCE",
    subtitleLines: ["FORGED PERFORMANCE RIMS, CALIPER PAINT & COILOVERS IN", "VIJAYAWADA"],
    menuLabel: "Alloy Wheels & Stance",
    keywords: ["alloy", "wheels", "rims", "tires", "tyres", "stance", "suspension", "caliper"],
    car: { x: -8, y: -2, tilt: -0.7, scale: 1.015 },
    icon: (
      <svg viewBox="0 0 64 52" fill="none" aria-hidden="true">
        <path d="M20 7 L8 45 L26 45 L30 7 Z" fill="currentColor" fillOpacity="0.72" />
        <path d="M34 7 L38 45 L56 45 L44 7 Z" fill="currentColor" fillOpacity="0.72" />
        <path
          d="M32 10 L32 17 M32 23 L32 32 M32 38 L32 45"
          stroke="#262625"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M16 7 L4 45 M48 7 L60 45"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    num: "03",
    labelLines: ["CAR MODS & STUDIO"],
    title: "PREMIUM CAR ACCESSORIES",
    subtitleLines: ["PREMIUM CAR ACCESSORIES & CAR MODIFICATION IN", "VIJAYAWADA"],
    menuLabel: "Premium Car Accessories",
    keywords: [
      "accessories",
      "modification",
      "vijayawada",
      "studio",
      "ppf",
      "ceramic",
      "wrap",
      "hunterz",
    ],
    car: { x: 0, y: 0, tilt: 0, scale: 1 },
    icon: (
      <svg viewBox="0 0 72 44" fill="none" aria-hidden="true">
        <path d="M10 38 A26 26 0 0 1 62 38" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
        <path
          d="M16 38 A20 20 0 0 1 56 38"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="3 4"
          opacity="0.65"
        />
        <line x1="14" y1="36" x2="19" y2="34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="20" y1="22" x2="24" y2="25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="36" y1="14" x2="36" y2="19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="52" y1="22" x2="48" y2="25" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="58" y1="36" x2="53" y2="34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="36" y1="38" x2="44" y2="17" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="36" cy="38" r="4.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: "04",
    labelLines: ["PERFORMANCE", "& EXHAUST"],
    title: "PERFORMANCE & EXHAUST",
    subtitleLines: ["VALVETRONIC EXHAUSTS, ECU REMAPPING & AIR INTAKES IN", "VIJAYAWADA"],
    menuLabel: "Performance & Exhaust",
    keywords: ["exhaust", "performance", "remap", "ecu", "tuning", "speed", "intake", "valvetronic"],
    car: { x: 8, y: -2, tilt: 0.7, scale: 1.015 },
    icon: (
      <svg viewBox="0 0 64 52" fill="none" aria-hidden="true">
        <rect x="10" y="30" width="8" height="14" rx="1.8" fill="currentColor" fillOpacity="0.55" />
        <rect x="22" y="23" width="8" height="21" rx="1.8" fill="currentColor" fillOpacity="0.72" />
        <rect x="34" y="16" width="8" height="28" rx="1.8" fill="currentColor" fillOpacity="0.88" />
        <rect x="46" y="9" width="8" height="35" rx="1.8" fill="currentColor" />
        <path d="M10 24 Q28 21 49 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "05",
    labelLines: ["AMBIENT &", "AUDIO TECH"],
    title: "AMBIENT & AUDIO TECH",
    subtitleLines: [
      "64-COLOR AMBIENT LIGHTING, HI-FI AUDIO & ANDROID HEAD UNITS IN",
      "VIJAYAWADA",
    ],
    menuLabel: "Ambient & Audio Tech",
    keywords: [
      "ambient",
      "lighting",
      "led",
      "audio",
      "speakers",
      "subwoofer",
      "android",
      "battery",
      "interior",
    ],
    car: { x: 16, y: 2, tilt: 1.4, scale: 1.02 },
    icon: (
      <svg
        viewBox="0 0 64 52"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="10" y="14" width="40" height="26" rx="4" />
        <rect x="50" y="21" width="5" height="12" rx="1.5" fill="currentColor" stroke="none" />
        <path d="M31 19 L25 28 H32 L29 36 L37 26 H30 L31 19 Z" fill="currentColor" stroke="none" />
        <line x1="16" y1="20" x2="16" y2="34" strokeOpacity="0.45" />
        <line x1="44" y1="20" x2="44" y2="34" strokeOpacity="0.45" />
      </svg>
    ),
  },
];

const DEFAULT_INDEX = 2;

/** Dwell time per feature before the dial advances on its own. */
const AUTOPLAY_MS = 3000;

/** 02 — Alloy Wheels & Stance swaps the car for the rim photo. */
const WHEEL_INDEX = 1;

/** 03 — Car Mods & Studio swaps the car for the tools emblem. */
const STUDIO_INDEX = 2;

/** 04 — Performance & Exhaust swaps the car for the engine cut-out. */
const PERFORMANCE_INDEX = 3;

/** 05 — Ambient & Audio Tech swaps the car for the control chip board. */
const AMBIENT_INDEX = 4;

/** Exact angular coordinates (degrees) along the bottom arc of the dome ellipse. */
const DIVIDER_ANGLES_DEG = [122.2, 100.6, 79.4, 57.8];
const ITEM_ANGLES_DEG = [135.2, 111.4, 90.0, 68.6, 44.8];

/* ==========================================================================
   Ellipse mathematics — the dial is locked to the red dome's curve
   ========================================================================== */

type Ellipse = { W: number; H: number; cx: number; cy: number; rx: number; ry: number };

type DialGeometry = {
  W: number;
  H: number;
  rimPath: string;
  sectorRimPaths: string[];
  wedges: string[];
  dividers: Array<{ x1: number; y1: number; x2: number; y2: number }>;
  dots: Array<{ cx: number; cy: number }>;
  items: Array<{ left: number; top: number; rotate: number }>;
};

function ellipsePoint(e: Ellipse, deg: number) {
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const x = e.cx + e.rx * cos;
  const y = e.cy + e.ry * sin;

  // Left-to-right tangent as the angle decreases from 150° to 30°.
  const tx = e.rx * sin;
  const ty = -e.ry * cos;
  const tLen = Math.hypot(tx, ty) || 1;
  const ux = tx / tLen;
  const uy = ty / tLen;

  // Outward unit normal, pointing away from the red dome into the dark dial.
  const nx = -uy;
  const ny = ux;

  return { x, y, nx, ny, tangentDeg: (Math.atan2(uy, ux) * 180) / Math.PI };
}

const round1 = (value: number) => Number(value.toFixed(1));

function computeDialGeometry(W: number, H: number): DialGeometry {
  // Figma BG red ellipse on a 1440 × 950 artboard:
  // x −105, y −593, width 1650, height 1443.
  const rx = (1.145833 * W) / 2;
  const ry = (1.518947 * H) / 2;
  const e: Ellipse = { W, H, cx: -0.072917 * W + rx, cy: -0.62421 * H + ry, rx, ry };

  // Visible arc endpoints: where the ellipse crosses x = 0 and x = W.
  const edgeCos = Math.min(0.995, W / 2 / rx);
  const tLeftDeg = (Math.acos(-edgeCos) * 180) / Math.PI + 2;
  const tRightDeg = (Math.acos(edgeCos) * 180) / Math.PI - 2;

  // Glowing rim along the bottom edge of the red dome.
  const rimSamples = 80;
  let rimPath = "";
  for (let i = 0; i <= rimSamples; i++) {
    const deg = tLeftDeg - ((tLeftDeg - tRightDeg) * i) / rimSamples;
    const p = ellipsePoint(e, deg);
    rimPath += `${i === 0 ? "M" : "L"} ${round1(p.x)} ${round1(p.y)} `;
  }

  // Five wedges & matching rim arc segments so the active tab carries a glowing
  // orange arc + beam wedge as the dial switches through 01–05.
  const sectorBounds = [tLeftDeg, ...DIVIDER_ANGLES_DEG, tRightDeg];
  const outerExtend = Math.max(W, H) * 0.45;
  const sectorRimPaths: string[] = [];
  const wedges = sectorBounds.slice(0, 5).map((aStart, i) => {
    const aEnd = sectorBounds[i + 1];
    const pts: string[] = [];
    let arcPath = "";
    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      const deg = aStart - ((aStart - aEnd) * s) / steps;
      const p = ellipsePoint(e, deg);
      const x = round1(p.x);
      const y = round1(p.y);
      pts.push(`${x},${y}`);
      arcPath += `${s === 0 ? "M" : "L"} ${x} ${y} `;
    }
    sectorRimPaths.push(arcPath);
    const pEnd = ellipsePoint(e, aEnd);
    const pStart = ellipsePoint(e, aStart);
    pts.push(`${round1(pEnd.x + pEnd.nx * outerExtend)},${round1(pEnd.y + pEnd.ny * outerExtend)}`);
    pts.push(
      `${round1(pStart.x + pStart.nx * outerExtend)},${round1(pStart.y + pStart.ny * outerExtend)}`
    );
    return pts.join(" ");
  });

  // Four divider grooves plus the dots that sit on the rim between segments.
  const dividers: DialGeometry["dividers"] = [];
  const dots: DialGeometry["dots"] = [];
  for (const deg of DIVIDER_ANGLES_DEG) {
    const p = ellipsePoint(e, deg);
    dividers.push({
      x1: round1(p.x),
      y1: round1(p.y),
      x2: round1(p.x + p.nx * outerExtend),
      y2: round1(p.y + p.ny * outerExtend),
    });
    dots.push({ cx: round1(p.x), cy: round1(p.y) });
  }

  // Dial buttons ride the outward normal: the number stays inside the red rim,
  // the icon and label sit outside in the charcoal dial.
  const baseOffset = Math.max(24, Math.min(38, H * 0.039));
  const items = ITEM_ANGLES_DEG.map((deg, idx) => {
    const p = ellipsePoint(e, deg);
    // The centre slot is pulled in so its label never clips the viewport bottom.
    const offset = idx === DEFAULT_INDEX ? baseOffset * 0.62 : baseOffset * 0.96;
    return {
      left: round1(p.x + p.nx * offset),
      top: round1(p.y + p.ny * offset),
      rotate: Number(p.tangentDeg.toFixed(2)),
    };
  });

  return { W, H, rimPath, sectorRimPaths, wedges, dividers, dots, items };
}

/* ==========================================================================
   Small render helpers
   ========================================================================== */

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <React.Fragment key={index}>
          {index > 0 ? <br /> : null}
          {line}
        </React.Fragment>
      ))}
    </>
  );
}

/* ==========================================================================
   Component
   ========================================================================== */

export default function Herosection() {
  const heroRef = React.useRef<HTMLElement | null>(null);
  const profileRef = React.useRef<HTMLDivElement | null>(null);
  const { user, signOut } = useAccountUser();

  const [activeIndex, setActiveIndex] = React.useState(DEFAULT_INDEX);
  // The copy lags the dial by the length of its fade-out, so the swap happens
  // while the text is invisible instead of mid-sentence.
  const [copyIndex, setCopyIndex] = React.useState(DEFAULT_INDEX);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [geometry, setGeometry] = React.useState<DialGeometry | null>(null);

  // Signed out (or still resolving) keeps the plain icon; signed in shows a chip
  // with the visitor's initial, so the session is visible from the navbar.
  const accountName = user ? user.name.trim() || user.email.split("@")[0] : "";
  const accountFirst = accountName.split(/\s+/)[0];
  const accountInitial = accountName ? accountName.slice(0, 1).toUpperCase() : "H";

  const selectIndex = React.useCallback((index: number) => {
    const count = FEATURES.length;
    setActiveIndex(((index % count) + count) % count);
  }, []);

  const stepIndex = React.useCallback((delta: number) => {
    setActiveIndex((current) => (current + delta + FEATURES.length) % FEATURES.length);
  }, []);

  // Always open at the top Hero Navbar on route entry (e.g. after login or
  // sign-up redirecting to `/`), overriding smooth scroll and preventing any
  // jump down to the Footer section unless an explicit URL hash is targeted.
  React.useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const frame = window.requestAnimationFrame(() => {
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  React.useEffect(() => {
    if (copyIndex === activeIndex) return;
    const timer = window.setTimeout(() => setCopyIndex(activeIndex), 170);
    return () => window.clearTimeout(timer);
  }, [activeIndex, copyIndex]);

  // Auto-play keeps the showcase moving through 01 → 02 → 03 → 04 → 05 on its
  // own, using the same transition as a click. The countdown restarts from the
  // new feature every time, so a manual pick always gets a full read-time.
  const [tabHidden, setTabHidden] = React.useState(false);
  const [keyboardInside, setKeyboardInside] = React.useState(false);

  React.useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === "hidden");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Keyboard visitors get to stop the rotation by tabbing into it; a mouse click
  // does not match :focus-visible, so pointer users keep the automatic flow.
  React.useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      setKeyboardInside(Boolean(target && target.matches(":focus-visible")));
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!hero.contains(event.relatedTarget as Node | null)) setKeyboardInside(false);
    };

    hero.addEventListener("focusin", onFocusIn);
    hero.addEventListener("focusout", onFocusOut);
    return () => {
      hero.removeEventListener("focusin", onFocusIn);
      hero.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  React.useEffect(() => {
    if (tabHidden || keyboardInside) return;
    if (drawerOpen || searchOpen || profileOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => stepIndex(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, tabHidden, keyboardInside, drawerOpen, searchOpen, profileOpen, stepIndex]);

  // The rim gets the reference hero's slow idle spin: 4.5°/s, so the spokes
  // drift without ever competing with the copy. Stops for reduced motion.
  const wheelRotorRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (activeIndex !== WHEEL_INDEX) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rotor = wheelRotorRef.current;
    if (!rotor) return;

    let angle = 0;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      // Clamp the step so a backgrounded tab never snaps the wheel round.
      angle = (angle + Math.min(64, now - last) * 0.0045) % 360;
      last = now;
      rotor.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [activeIndex]);

  // Measure after the first paint, then keep the rim locked on resize.
  React.useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const measure = () => {
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      if (W > 0 && H > 0) setGeometry(computeDialGeometry(W, H));
    };

    const frame = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(hero);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  // Showroom parallax: a few pixels of drift under a fine pointer only.
  React.useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame: number | null = null;
    let targetX = 0;
    let targetY = 0;

    const write = () => {
      hero.style.setProperty("--px", `${targetX.toFixed(2)}px`);
      hero.style.setProperty("--py", `${targetY.toFixed(2)}px`);
      frame = null;
    };

    const onMove = (event: MouseEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 16;
      targetY = (event.clientY / window.innerHeight - 0.5) * 10;
      if (frame === null) frame = window.requestAnimationFrame(write);
    };

    const onLeave = () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      hero.style.setProperty("--px", "0px");
      hero.style.setProperty("--py", "0px");
    };

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Freeze the page behind the drawer and the search overlay.
  React.useEffect(() => {
    if (!drawerOpen && !searchOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen, searchOpen]);

  React.useEffect(() => {
    if (!profileOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [profileOpen]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setDrawerOpen(false);
        setProfileOpen(false);
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      if (event.key === "ArrowLeft") {
        stepIndex(-1);
      } else if (event.key === "ArrowRight") {
        stepIndex(1);
      } else if (event.key >= "1" && event.key <= "5") {
        selectIndex(Number(event.key) - 1);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectIndex, stepIndex]);

  const shown = FEATURES[copyIndex];
  const subtitle = shown.subtitleLines;
  const switching = copyIndex !== activeIndex;
  const car = FEATURES[activeIndex].car;

  const carVars = {
    "--car-shift-x": `${car.x}px`,
    "--car-shift-y": `${car.y}px`,
    "--car-tilt": `${car.tilt}deg`,
    "--car-scale": String(car.scale),
  } as React.CSSProperties;

  const query = searchQuery.trim().toLowerCase();
  const matches = FEATURES.map((feature, index) => ({ feature, index })).filter(({ feature }) => {
    if (!query) return true;
    return (
      feature.title.toLowerCase().includes(query) ||
      feature.subtitleLines.join(" ").toLowerCase().includes(query) ||
      feature.keywords.some((keyword) => keyword.includes(query))
    );
  });

  const openSearch = () => {
    setDrawerOpen(false);
    setSearchQuery("");
    setSearchOpen(true);
  };

  return (
    <div className={styles.hzRoot}>
      {/* A section, not a main: the page owns the one main landmark. */}
      <section
        id="hero"
        ref={heroRef}
        className={styles.hero}
        data-active={activeIndex}
        style={carVars}
        aria-label="Hunterz hero showcase"
      >
        <div className={styles["dial-base-bg"]} aria-hidden="true" />

        <div className={styles["hero-dome"]} aria-hidden="true">
          <div className={styles["hero-spotlight"]} />
          <div className={styles["hero-vignette"]} />
        </div>

        {geometry ? (
          <svg
            className={styles["dial-geometry-svg"]}
            viewBox={`0 0 ${geometry.W} ${geometry.H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="rimGlow" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="orangeArcGlow" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="rimStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.28)" />
                <stop offset="22%" stopColor="rgba(255, 210, 178, 0.65)" />
                <stop offset="50%" stopColor="rgba(255, 240, 228, 0.9)" />
                <stop offset="78%" stopColor="rgba(255, 210, 178, 0.65)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.28)" />
              </linearGradient>
              <linearGradient id="activeArcStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff6a12" />
                <stop offset="50%" stopColor="#ffd1aa" />
                <stop offset="100%" stopColor="#ff6a12" />
              </linearGradient>
              <linearGradient id="activeSectorGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 118, 32, 0.34)" />
                <stop offset="48%" stopColor="rgba(255, 106, 18, 0.14)" />
                <stop offset="100%" stopColor="rgba(255, 106, 18, 0.02)" />
              </linearGradient>
            </defs>

            <g>
              {geometry.wedges.map((points, index) => (
                <polygon
                  key={index}
                  points={points}
                  data-sector={index}
                  className={cx(
                    styles["dial-sector-wedge"],
                    index === activeIndex && styles["is-active"]
                  )}
                />
              ))}
            </g>

            <g>
              {geometry.dividers.map((divider, index) => (
                <React.Fragment key={index}>
                  <line
                    x1={divider.x1}
                    y1={divider.y1}
                    x2={divider.x2}
                    y2={divider.y2}
                    className={styles["dial-divider-line"]}
                  />
                  <line
                    x1={divider.x1 + 1.5}
                    y1={divider.y1}
                    x2={divider.x2 + 1.5}
                    y2={divider.y2}
                    className={styles["dial-divider-highlight"]}
                  />
                </React.Fragment>
              ))}
            </g>

            <path
              className={styles["dial-rim-glow"]}
              filter="url(#rimGlow)"
              d={geometry.rimPath}
            />
            <path className={styles["dial-rim-stroke"]} d={geometry.rimPath} />

            {/* Active switching tab orange rim glow along the dome curve */}
            {geometry.sectorRimPaths[activeIndex] ? (
              <>
                <path
                  className={styles["dial-active-arc-glow"]}
                  filter="url(#orangeArcGlow)"
                  d={geometry.sectorRimPaths[activeIndex]}
                />
                <path
                  className={styles["dial-active-arc-stroke"]}
                  d={geometry.sectorRimPaths[activeIndex]}
                />
              </>
            ) : null}

            <g>
              {geometry.dots.map((dot, index) => {
                const nearActive = index === activeIndex - 1 || index === activeIndex;
                return (
                  <circle
                    key={index}
                    cx={dot.cx}
                    cy={dot.cy}
                    r={nearActive ? 4.8 : 3.4}
                    opacity={nearActive ? 1 : 0.72}
                    filter="url(#dotGlow)"
                    className={cx(
                      styles["dial-rim-dot"],
                      nearActive && styles["is-active-dot"]
                    )}
                  />
                );
              })}
            </g>
          </svg>
        ) : null}

        <header className={styles.navbar}>
          <button
            type="button"
            className={styles["brand-logo-link"]}
            aria-label="Hunterz — reset showcase"
            onClick={() => selectIndex(DEFAULT_INDEX)}
          >
            <span className={styles["brand-logo-box"]}>
              <Image
                src="/hunterz-logo.png"
                alt="Hunterz Car Accessories logo"
                width={882}
                height={784}
                sizes="60px"
                className={styles["brand-logo-img"]}
              />
            </span>
          </button>

          <nav className={styles["nav-center"]} aria-label="Primary navigation">
            <Link href="/#hero" className={styles["nav-link"]}>
              Home
            </Link>
            <button
              type="button"
              className={styles["nav-link"]}
              onClick={() => setDrawerOpen(true)}
            >
              Service
            </button>
            <Link href="/#products" className={styles["nav-link"]}>
              Products
            </Link>
            <button type="button" className={styles["nav-link"]} onClick={openSearch}>
              Search
            </button>
          </nav>

          <div className={styles["nav-right"]}>
            {user ? (
              <div ref={profileRef} className={cx(styles.profile, profileOpen && styles.open)}>
                <button
                  type="button"
                  className={styles["profile-trigger"]}
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  aria-label={`Account menu for ${accountName}`}
                  onClick={() => setProfileOpen((open) => !open)}
                >
                  <span className={styles["profile-avatar"]} aria-hidden="true">
                    {accountInitial}
                  </span>
                  <span className={styles["profile-name"]}>{accountFirst}</span>
                  <span className={styles["profile-chevron"]} aria-hidden="true">
                    ▾
                  </span>
                </button>

                <div className={styles["profile-menu"]} role="menu" aria-label="Your account">
                  <div className={styles["profile-id"]}>
                    <span className={styles["profile-id-name"]}>{user.name || accountName}</span>
                    <span className={styles["profile-id-email"]}>{user.email}</span>
                  </div>

                  {isStaff(user) ? (
                    <Link
                      href="/admin"
                      role="menuitem"
                      className={styles["profile-item"]}
                      onClick={() => setProfileOpen(false)}
                    >
                      Admin dashboard
                    </Link>
                  ) : (
                    <Link
                      href="/account"
                      role="menuitem"
                      className={styles["profile-item"]}
                      onClick={() => setProfileOpen(false)}
                    >
                      My orders
                    </Link>
                  )}

                  <button
                    type="button"
                    role="menuitem"
                    className={styles["profile-item"]}
                    onClick={() => {
                      setProfileOpen(false);
                      void signOut();
                    }}
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login?next=%2F"
                className={styles["icon-btn"]}
                aria-label="Sign in"
                title="Sign in"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.5 20c1.4-3.6 4.1-5.5 7.5-5.5s6.1 1.9 7.5 5.5" />
                </svg>
              </Link>
            )}

            <button
              type="button"
              className={cx(styles["icon-btn"], styles["hamburger-btn"])}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        <section className={styles["hero-stage"]} aria-label="Featured showcase">
          <div className={styles["hero-wordmark-wrap"]}>
            <h1 className={styles["hero-wordmark"]}>HUNTERZ</h1>
          </div>

          <div className={styles["hero-car-stage"]}>
            <div className={styles["car-ground-shadow"]} aria-hidden="true" />
            <div className={styles["hero-car-wrap"]}>
              <Image
                src={carImage}
                alt="Top-down car photographed for the Hunterz showroom hero"
                className={styles["hero-car-img"]}
                sizes="(max-width: 960px) 112vw, 1200px"
                priority
                draggable={false}
              />
            </div>
          </div>

          <div
            className={styles["hero-wheel-stage"]}
            aria-hidden={activeIndex !== WHEEL_INDEX}
          >
            <div className={styles["hero-wheel-glow"]} aria-hidden="true" />
            <div ref={wheelRotorRef} className={styles["hero-wheel-rotor"]}>
              <Image
                src="/products/alloy-wheels.png"
                alt="Polished alloy wheel with a low-profile tyre from the Hunterz wheel range"
                width={800}
                height={800}
                sizes="(max-width: 960px) 56vw, 420px"
                className={styles["hero-wheel-img"]}
                draggable={false}
              />
            </div>
          </div>

          <div
            className={styles["hero-gear-stage"]}
            aria-hidden={activeIndex !== STUDIO_INDEX}
          >
            <div className={styles["hero-gear-glow"]} aria-hidden="true" />
            <Image
              src={gearImage}
              alt="Chrome gear, wrench and spring emblem for the Hunterz car mods and studio"
              sizes="(max-width: 960px) 96vw, 54vw"
              className={styles["hero-gear-img"]}
              draggable={false}
            />
          </div>

          <div
            className={styles["hero-engine-stage"]}
            aria-hidden={activeIndex !== PERFORMANCE_INDEX}
          >
            <div className={styles["hero-engine-glow"]} aria-hidden="true" />
            <Image
              src={engineImage}
              alt="Chrome twin-turbo engine build for Hunterz performance and exhaust work"
              sizes="(max-width: 960px) 62vw, 32vw"
              className={styles["hero-engine-img"]}
              draggable={false}
            />
          </div>

          <div
            className={styles["hero-chip-stage"]}
            aria-hidden={activeIndex !== AMBIENT_INDEX}
          >
            <div className={styles["hero-chip-glow"]} aria-hidden="true" />
            <Image
              src={chipImage}
              alt="Circuit board with an audio control chip for Hunterz ambient lighting and audio upgrades"
              sizes="(max-width: 960px) 78vw, 36vw"
              className={styles["hero-chip-img"]}
              draggable={false}
            />
          </div>
        </section>

        {/* No aria-live here: the copy now rotates on its own, so announcing
            every swap would talk over the page. The dial buttons carry the
            state instead, via aria-pressed. */}
        <section
          className={cx(styles["hero-copy"], switching && styles["is-switching"])}
        >
          <h2 className={styles["hero-title"]}>{shown.title}</h2>
          <p className={styles["hero-subtitle"]}>
            <Lines lines={subtitle} />
          </p>
        </section>

        <nav className={styles["radial-dial"]} aria-label="Hunterz services and features">
          {geometry
            ? FEATURES.map((feature, index) => {
                const item = geometry.items[index];
                return (
                  <button
                    key={feature.num}
                    type="button"
                    data-index={index}
                    className={cx(
                      styles["dial-item"],
                      index === activeIndex && styles["is-active"]
                    )}
                    style={{
                      left: `${item.left}px`,
                      top: `${item.top}px`,
                      transform: `translate(-50%, -50%) rotate(${item.rotate}deg)`,
                    }}
                    aria-label={`${feature.num} ${feature.title}`}
                    aria-pressed={index === activeIndex}
                    onClick={() => selectIndex(index)}
                  >
                    <span className={styles["dial-num"]}>{feature.num}</span>
                    <span className={styles["dial-icon-box"]}>{feature.icon}</span>
                    <span className={styles["dial-label"]}>
                      <Lines lines={feature.labelLines} />
                    </span>
                  </button>
                );
              })
            : null}
        </nav>

        {/* Bottom curve — the page colour rises into the hero so the full-height
            canvas ends on an arc instead of a straight cut. The curve falls back
            to the bottom edge under the dial legend, so the "03" caption is never
            clipped no matter how short the screen is. */}
        <div className={styles["hero-end-curve"]} aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id="heroCurveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.14)" />
                <stop offset="50%" stopColor="rgba(255, 143, 69, 0.45)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.14)" />
              </linearGradient>
            </defs>
            <path d="M0 34 C 300 146 1140 146 1440 34 L 1440 120 L 0 120 Z" fill="#1e1f21" />
            <path
              d="M0 34 C 300 146 1140 146 1440 34"
              fill="none"
              stroke="url(#heroCurveStroke)"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </section>

      <div
        className={styles["drawer-backdrop"]}
        hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        className={cx(styles["side-drawer"], drawerOpen && styles.open)}
        aria-label="Navigation menu"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
      >
        <div className={styles["drawer-header"]}>
          <div className={styles["drawer-brand"]}>
            <Image
              src="/hunterz-logo.png"
              alt=""
              width={882}
              height={784}
              sizes="44px"
              className={styles["drawer-logo"]}
            />
            <div>
              <span className={styles["drawer-brand-name"]}>HUNTERZ</span>
              <span className={styles["drawer-brand-loc"]}>VIJAYAWADA STUDIO</span>
            </div>
          </div>
          <button
            type="button"
            className={styles["close-btn"]}
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          >
            &times;
          </button>
        </div>

        <ul className={styles["drawer-nav"]}>
          {FEATURES.map((feature, index) => (
            <li key={feature.num}>
              <button
                type="button"
                className={cx(styles["drawer-item"], index === activeIndex && styles.active)}
                onClick={() => {
                  selectIndex(index);
                  setDrawerOpen(false);
                }}
              >
                <span>{feature.num}</span> {feature.menuLabel}
              </button>
            </li>
          ))}
        </ul>

        <div className={styles["drawer-footer"]}>
          {user ? (
            <div className={styles["drawer-account"]}>
              <div className={styles["drawer-account-row"]}>
                <span className={styles["profile-avatar"]} aria-hidden="true">
                  {accountInitial}
                </span>
                <div className={styles["drawer-account-meta"]}>
                  <span className={styles["profile-id-name"]}>{user.name || accountName}</span>
                  <span className={styles["profile-id-email"]}>{user.email}</span>
                </div>
              </div>
              <div className={styles["drawer-account-actions"]}>
                <Link
                  href={isStaff(user) ? "/admin" : "/account"}
                  className={styles["drawer-account-btn"]}
                  onClick={() => setDrawerOpen(false)}
                >
                  {isStaff(user) ? "Admin dashboard" : "My orders"}
                </Link>
                <button
                  type="button"
                  className={styles["drawer-account-btn"]}
                  onClick={() => {
                    setDrawerOpen(false);
                    void signOut();
                  }}
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login?next=%2F"
              className={styles["drawer-account-btn"]}
              onClick={() => setDrawerOpen(false)}
            >
              Sign in
            </Link>
          )}

          <p className={styles["drawer-meta-label"]}>SHOWROOM &amp; MOD BAY</p>
          <p className={styles["drawer-meta-val"]}>MG Road / Benz Circle, Vijayawada, AP</p>
          <Link href="/#enquiry" className={styles["drawer-cta"]} onClick={() => setDrawerOpen(false)}>
            Book consultation
          </Link>
        </div>
      </aside>

      {searchOpen ? (
        <div
          className={styles["overlay-modal"]}
          role="dialog"
          aria-modal="true"
          aria-labelledby="heroSearchTitle"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSearchOpen(false);
          }}
        >
          <div className={cx(styles["modal-card"], styles["search-card"])}>
            <div className={styles["modal-top"]}>
              <h3 id="heroSearchTitle">SEARCH ACCESSORIES &amp; MODS</h3>
              <button
                type="button"
                className={styles["close-btn"]}
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className={styles["search-input-wrap"]}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Try body kits, alloys, exhaust, ambient lighting..."
                autoComplete="off"
                autoFocus
                aria-label="Search accessories and modifications"
              />
            </div>

            <div className={styles["search-results"]}>
              {matches.length === 0 ? (
                <p className={styles["modal-desc"]} style={{ margin: "6px 0 0" }}>
                  No matching accessories found. Try &ldquo;body kits&rdquo;, &ldquo;alloys&rdquo;,
                  &ldquo;exhaust&rdquo; or &ldquo;ambient&rdquo;.
                </p>
              ) : (
                matches.map(({ feature, index }) => (
                  <button
                    key={feature.num}
                    type="button"
                    className={styles["search-result-btn"]}
                    onClick={() => {
                      setSearchOpen(false);
                      selectIndex(index);
                    }}
                  >
                    <span className={styles["search-result-title"]}>
                      {feature.num} — {feature.title}
                    </span>
                    <span className={styles["search-result-sub"]}>
                      {feature.subtitleLines.join(" ")}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
