# Design Consistency Guidelines

<cite>
**Referenced Files in This Document**
- [globals.css](file://frontend/app/globals.css)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Services.tsx](file://frontend/components/Services.tsx)
- [WhyHunterz.tsx](file://frontend/components/WhyHunterz.tsx)
- [Commitment.tsx](file://frontend/components/Commitment.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [services.ts](file://frontend/lib/services.ts)
- [package.json](file://frontend/package.json)
- [next.config.ts](file://frontend/next.config.ts)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document establishes the design consistency guidelines for the application. It defines the color system, typography hierarchy, spacing conventions, brand identity implementation, component styling patterns, and accessibility requirements. The goal is to ensure every new UI element aligns with the established visual language while remaining performant and accessible.

## Project Structure
The frontend is a Next.js application using Tailwind CSS v4 with custom theme tokens defined in the global stylesheet. Components are organized by feature (for example, accessories, ceramic, interior, offroad, ppf, sound, thar, wheels), with shared layout components at the root of the components directory. Global styles, animations, fonts, and brand colors live in the global stylesheet. Configuration for Tailwind processing and performance optimizations lives in the Next.js config and package manifest.

```mermaid
graph TB
A["Next App<br/>app/layout.tsx"] --> B["Global Styles<br/>app/globals.css"]
A --> C["Layout Shell<br/>components/Navbar.tsx"]
C --> D["Sections<br/>components/Hero.tsx<br/>components/Services.tsx<br/>components/WhyHunterz.tsx<br/>components/Commitment.tsx<br/>components/Enquiry.tsx"]
D --> E["Service Pages<br/>components/accessories/*<br/>components/ceramic/*<br/>..."]
D --> F["Shared Utilities<br/>components/useReveal.ts"]
C --> G["Navigation Data<br/>lib/services.ts"]
H["Build Config<br/>next.config.ts"] --> B
I["Dependencies<br/>package.json"] --> B
```

**Diagram sources**
- [globals.css:1-30](file://frontend/app/globals.css#L1-L30)
- [Navbar.tsx:1-20](file://frontend/components/Navbar.tsx#L1-L20)
- [Hero.tsx:1-30](file://frontend/components/Hero.tsx#L1-L30)
- [Services.tsx:1-30](file://frontend/components/Services.tsx#L1-L30)
- [WhyHunterz.tsx:1-30](file://frontend/components/WhyHunterz.tsx#L1-L30)
- [Commitment.tsx:1-30](file://frontend/components/Commitment.tsx#L1-L30)
- [Enquiry.tsx:1-30](file://frontend/components/Enquiry.tsx#L1-L30)
- [useReveal.ts:1-20](file://frontend/components/useReveal.ts#L1-L20)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [package.json:1-35](file://frontend/package.json#L1-L35)

**Section sources**
- [globals.css:1-30](file://frontend/app/globals.css#L1-L30)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [package.json:1-35](file://frontend/package.json#L1-L35)

## Core Components
- Navbar: Fixed header with transparent-to-solid transition, active section detection, services dropdown, mobile panel, and consistent typography and accent usage.
- Hero: Full-viewport hero with ambient glows, animated text shimmer, CTAs, stats, and service ticker.
- Services: Photographic wall of eight categories with hover effects, index chips, and orbiting arrow rings.
- WhyHunterz: Four reason cards with ignition lines, sheen, and rotating plus icons.
- Commitment: Brand promise panel with framed crest and pillars.
- Enquiry: Contact form that composes a WhatsApp message; includes contact rows and form fields styled consistently.
- AccessoriesHero: Service page hero with breadcrumb, eyebrow badge, specs grid, and image treatment.

These components share:
- Color tokens from the theme (ink and flame palettes).
- Typography via font-display and font-sans variables.
- Spacing through Tailwind utilities and clamp-based responsive sizing.
- Animation primitives defined in the global stylesheet.

**Section sources**
- [Navbar.tsx:260-488](file://frontend/components/Navbar.tsx#L260-L488)
- [Hero.tsx:123-407](file://frontend/components/Hero.tsx#L123-L407)
- [Services.tsx:87-258](file://frontend/components/Services.tsx#L87-L258)
- [WhyHunterz.tsx:43-174](file://frontend/components/WhyHunterz.tsx#L43-L174)
- [Commitment.tsx:46-224](file://frontend/components/Commitment.tsx#L46-L224)
- [Enquiry.tsx:126-367](file://frontend/components/Enquiry.tsx#L126-L367)
- [AccessoriesHero.tsx:30-272](file://frontend/components/accessories/AccessoriesHero.tsx#L30-L272)

## Architecture Overview
The design system is centralized in the global stylesheet and consumed across components via Tailwind utility classes. Animations, fonts, and colors are declared once and reused consistently. Components follow a common structure:
- Section wrapper with background and border treatments.
- Ambient background layers (grids, glows, hairlines).
- Content grid with eyebrow, heading, subcopy, and CTAs.
- Reusable card or list patterns with hover states.
- Optional reveal animation via useReveal hook.

```mermaid
flowchart TD
Start(["App Load"]) --> Theme["Theme Tokens<br/>colors, fonts, animations"]
Theme --> Components["Components<br/>Navbar, Hero, Services, etc."]
Components --> Patterns["Patterns<br/>Eyebrow, Heading, Subcopy, CTA, Card"]
Patterns --> Accessibility["Accessibility<br/>Contrast, Semantics, Focus"]
Components --> Motion["Motion<br/>animate-rise, shimmer, glow"]
Motion --> Reduced["Reduced Motion<br/>prefers-reduced-motion"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Color System
- Ink palette (dark backgrounds): ink-950, ink-900, ink-800, ink-700.
- Flame palette (brand accents): flame-300, flame-400, flame-500 (#ff6a12), flame-600.
- Foreground: white (#ffffff) on dark backgrounds.
- Selection highlight uses flame-500.

Usage patterns:
- Backgrounds: ink-950 sections with subtle gradients and glows.
- Accents: flame-500 for primary CTAs, highlights, and active states.
- Text: white for body and headings; muted whites for secondary copy.

Guidelines:
- Always reference theme tokens rather than hardcoding hex values.
- Use flame-500 as the primary accent; reserve lighter/darker variants for hover and emphasis.
- Maintain high contrast between text and background; prefer white over ink-950 for readability.

**Section sources**
- [globals.css:12-24](file://frontend/app/globals.css#L12-L24)
- [globals.css:287-302](file://frontend/app/globals.css#L287-L302)

### Typography Hierarchy
- Display font: Oswald via font-display variable.
- Sans font: Geist sans-serif via font-sans variable.
- Headings: uppercase, tight leading, small letter-spacing, clamp-based responsive sizes.
- Eyebrows: small, uppercase, wide tracking, flame accent.
- Body: readable sizes with relaxed line-height and muted whites.

Guidelines:
- Use font-display for headlines, labels, and navigation.
- Use font-sans for body copy and inputs.
- Maintain consistent tracking and leading per role (eyebrow vs heading vs body).
- Prefer clamp() for fluid type scaling.

**Section sources**
- [globals.css:23-24](file://frontend/app/globals.css#L23-L24)
- [Hero.tsx:228-258](file://frontend/components/Hero.tsx#L228-L258)
- [Services.tsx:103-134](file://frontend/components/Services.tsx#L103-L134)
- [WhyHunterz.tsx:59-89](file://frontend/components/WhyHunterz.tsx#L59-L89)
- [Enquiry.tsx:226-233](file://frontend/components/Enquiry.tsx#L226-L233)

### Spacing Conventions
- Vertical rhythm: clamp-based padding/margins for sections and content blocks.
- Grid gaps: small gaps for dense grids; larger gaps for spacious layouts.
- Horizontal spacing: px-6 on mobile, lg:px-10 on desktop within max-w-7xl containers.
- Button and input padding: compact but legible; focus states add visible outlines.

Guidelines:
- Use clamp() for vertical spacing to scale smoothly across viewports.
- Keep container widths consistent (max-w-7xl) and horizontal padding predictable.
- Reserve generous spacing for hero and section headers; tighten spacing for lists and grids.

**Section sources**
- [Hero.tsx:209-212](file://frontend/components/Hero.tsx#L209-L212)
- [Services.tsx:102-103](file://frontend/components/Services.tsx#L102-L103)
- [WhyHunterz.tsx:58-59](file://frontend/components/WhyHunterz.tsx#L58-L59)
- [Commitment.tsx:60-61](file://frontend/components/Commitment.tsx#L60-L61)
- [Enquiry.tsx:140-141](file://frontend/components/Enquiry.tsx#L140-L141)

### Brand Identity Implementation
- Primary accent: flame-500 (#ff6a12) used for CTAs, active states, and highlights.
- Dark ink backgrounds: ink-950 base with layered glows and gradients.
- White foreground elements: headings, body text, and borders for clarity.
- Shimmer effect for display text to emphasize premium feel.

Guidelines:
- Apply flame-500 sparingly to draw attention to key actions and status indicators.
- Use white text on dark backgrounds; avoid low-opacity white on complex imagery without overlays.
- Employ shimmer only on headline words to maintain impact.

**Section sources**
- [globals.css:18-21](file://frontend/app/globals.css#L18-L21)
- [globals.css:305-313](file://frontend/app/globals.css#L305-L313)
- [Hero.tsx:228-249](file://frontend/components/Hero.tsx#L228-L249)
- [Services.tsx:113-123](file://frontend/components/Services.tsx#L113-L123)

### Component Styling Patterns
- Eyebrow badges: rounded pill with beam-ring border and pulse dot.
- Headings: uppercase, tight leading, optional shimmer or outline stroke.
- Subcopy: muted white, readable size, relaxed line-height.
- CTAs: rounded-full, flame-500 primary with shadow; secondary outlined variant.
- Cards: bordered panels with gradient overlays, index chips, and hover bloom/sheen.
- Lists and rails: divider lines, diamond separators, and orbiting arrows.

Guidelines:
- Reuse eyebrow, heading, subcopy, and CTA patterns across sections.
- Keep card interactions consistent: ignition line, bloom overlay, shine wipe, and orbit ring.
- Use index chips for ordered items; keep category labels small and uppercase.

**Section sources**
- [Hero.tsx:214-283](file://frontend/components/Hero.tsx#L214-L283)
- [Services.tsx:137-232](file://frontend/components/Services.tsx#L137-L232)
- [WhyHunterz.tsx:92-147](file://frontend/components/WhyHunterz.tsx#L92-L147)
- [Commitment.tsx:101-131](file://frontend/components/Commitment.tsx#L101-L131)
- [Enquiry.tsx:332-355](file://frontend/components/Enquiry.tsx#L332-L355)

### Layout Structures
- Sections: isolate, overflow-hidden, top border, consistent padding.
- Grids: responsive columns with gap control; images fill containers with aspect ratios.
- Overlays: gradients for legibility; hairlines and brackets for framing.
- Tickers and marquees: infinite loops with pause on hover.

Guidelines:
- Wrap each major section in a consistent container with top border and padding.
- Use responsive grids to adapt from single-column to multi-column layouts.
- Ensure image overlays maintain text legibility.

**Section sources**
- [Services.tsx:87-101](file://frontend/components/Services.tsx#L87-L101)
- [Hero.tsx:123-156](file://frontend/components/Hero.tsx#L123-L156)
- [AccessoriesHero.tsx:30-57](file://frontend/components/accessories/AccessoriesHero.tsx#L30-L57)

### Button Styles
- Primary: rounded-full, flame-500 background, ink-950 text, shadow, hover to flame-400.
- Secondary: outlined with white border, hover to white background and text.
- Form submit: full-width, flame-500, with sheen and arrow icon.

Guidelines:
- Use primary CTAs for main actions; secondary for exploratory links.
- Maintain consistent padding, font-size, and tracking across buttons.
- Add focus-visible outlines for keyboard accessibility.

**Section sources**
- [Hero.tsx:265-283](file://frontend/components/Hero.tsx#L265-L283)
- [Enquiry.tsx:332-355](file://frontend/components/Enquiry.tsx#L332-L355)
- [Navbar.tsx:449-457](file://frontend/components/Navbar.tsx#L449-L457)

### Card Designs
- Image cards: aspect ratio, gradient overlay, index chip, category label, title, and orbiting arrow.
- Reason cards: gradient background, ignition line, sheen, rotating plus, underline accent.
- Pillars: bordered boxes with hover lift and flame glow.

Guidelines:
- Keep image overlays consistent for legibility.
- Use index chips for ordered sequences; category labels for grouping.
- Apply hover effects uniformly: lift, bloom, sheen, and orbit ring.

**Section sources**
- [Services.tsx:137-232](file://frontend/components/Services.tsx#L137-L232)
- [WhyHunterz.tsx:92-147](file://frontend/components/WhyHunterz.tsx#L92-L147)
- [Commitment.tsx:101-131](file://frontend/components/Commitment.tsx#L101-L131)

### Accessibility Compliance
- Contrast: white text on ink-950 backgrounds; flame-500 on ink-950 for CTAs.
- Semantic markup: headings, lists, nav, aria-labels, aria-expanded, aria-current.
- Focus states: visible outlines on interactive elements.
- Reduced motion: respects prefers-reduced-motion; animations disabled when requested.

Guidelines:
- Ensure all text meets contrast thresholds against backgrounds.
- Use semantic HTML roles and attributes for screen readers.
- Provide visible focus indicators and keyboard support.
- Respect reduced motion preferences globally.

**Section sources**
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)
- [Navbar.tsx:270-276](file://frontend/components/Navbar.tsx#L270-L276)
- [Navbar.tsx:311-329](file://frontend/components/Navbar.tsx#L311-L329)
- [Enquiry.tsx:332-355](file://frontend/components/Enquiry.tsx#L332-L355)

### Adding New UI Elements
- Colors: reference theme tokens (flame-*, ink-*); avoid hardcoding hex values.
- Typography: use font-display for headings/labels and font-sans for body/inputs.
- Spacing: apply clamp-based vertical spacing and consistent horizontal padding.
- Patterns: reuse eyebrow, heading, subcopy, CTA, and card structures.
- Motion: leverage existing animations (rise, shimmer, glow) and respect reduced motion.
- Accessibility: include proper labels, roles, focus states, and contrast checks.

**Section sources**
- [globals.css:12-24](file://frontend/app/globals.css#L12-L24)
- [globals.css:26-48](file://frontend/app/globals.css#L26-L48)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Dependency Analysis
- Tailwind CSS v4 processes styles with explicit source scanning for app, components, and lib directories.
- Next.js config enables Turbopack rules for CSS and performance optimizations.
- Dependencies include React, Next, Tailwind, Radix UI primitives, class-variance-authority, clsx, tailwind-merge, and motion.

```mermaid
graph LR
P["package.json"] --> T["Tailwind CSS v4"]
P --> N["Next.js 16"]
P --> R["React 19"]
P --> M["motion"]
N --> Cfg["next.config.ts"]
Cfg --> TCSS["@tailwindcss/turbopack"]
G["globals.css"] --> U["Utility Classes"]
U --> Comp["Components"]
```

**Diagram sources**
- [package.json:11-33](file://frontend/package.json#L11-L33)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)

**Section sources**
- [package.json:11-33](file://frontend/package.json#L11-L33)
- [next.config.ts:1-18](file://frontend/next.config.ts#L1-L18)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)

## Performance Considerations
- Use CSS-only animations where possible; defer JS-driven reveals to IntersectionObserver.
- Respect prefers-reduced-motion to disable heavy animations.
- Optimize images with next/image and appropriate sizes.
- Leverage Tailwind’s purge and Turbopack for efficient builds.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing utilities: ensure @source directives include new directories added to app, components, or lib.
- Font loading: verify font-display and font-sans variables map to loaded fonts.
- Animation issues: check prefers-reduced-motion media query and animation names.
- Contrast problems: validate text color against background using theme tokens.
- Focus visibility: confirm focus-visible outlines on interactive elements.

**Section sources**
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Conclusion
By centralizing colors, typography, spacing, and animations in the global theme and reusing consistent component patterns, the application maintains a cohesive brand identity and user experience. Following these guidelines ensures new UI elements integrate seamlessly, remain accessible, and perform well across devices and user preferences.