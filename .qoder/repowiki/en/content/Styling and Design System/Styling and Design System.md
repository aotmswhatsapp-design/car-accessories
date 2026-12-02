# Styling and Design System

<cite>
**Referenced Files in This Document**
- [globals.css](file://frontend/app/globals.css)
- [next.config.ts](file://frontend/next.config.ts)
- [postcss.config.mjs](file://postcss.config.mjs)
- [package.json](file://frontend/package.json)
- [useReveal.ts](file://frontend/components/useReveal.ts)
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
This document explains the styling and design system used across the frontend application. It covers Tailwind CSS integration, custom theme tokens, animations, typography, responsive behavior, dynamic effects driven by CSS custom properties, and guidelines for maintaining consistency and performance. The goal is to help designers and developers extend the system safely while keeping bundle size small and cross-browser behavior predictable.

## Project Structure
The styling system lives primarily in a single global stylesheet that imports Tailwind and defines the design tokens, animations, and shared utilities. Build-time configuration wires Tailwind into Next.js via PostCSS and Turbopack. A lightweight React hook provides scroll-triggered reveal animations that compose with the CSS animation system.

```mermaid
graph TB
A["Next.js App"] --> B["Tailwind CSS (PostCSS)"]
B --> C["Global Stylesheet<br/>tokens + animations + utilities"]
A --> D["React Components"]
D --> E["useReveal Hook"]
E --> C
```

**Diagram sources**
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Core Components
- Global stylesheet: Defines Tailwind import, explicit source scanning, theme tokens (colors, fonts), keyframes, custom utilities, CSS custom properties for parallax, and accessibility overrides.
- Build configuration: Wires Tailwind into Next.js using PostCSS and Turbopack for fast development builds.
- Reveal hook: Provides scroll-triggered entrance animations that toggle between hidden and animated states without moving layout.

Key responsibilities:
- Centralize design tokens and animations.
- Keep component markup clean by composing utility classes and animation classes.
- Provide consistent scroll-based interactions through a reusable hook.

**Section sources**
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Architecture Overview
The styling architecture follows a layered approach:
- Layer 1: Framework integration (Next.js + PostCSS + Tailwind).
- Layer 2: Global design tokens and animations defined in the global stylesheet.
- Layer 3: Component-level composition using Tailwind utilities and animation classes.
- Layer 4: Dynamic behaviors via CSS custom properties and a minimal JS hook.

```mermaid
flowchart TD
Dev["Developer writes JSX"] --> Util["Tailwind utilities<br/>+ custom animation classes"]
Util --> Tokens["Theme tokens<br/>colors, fonts, animations"]
Tokens --> Runtime["Browser runtime"]
Runtime --> Effects["Parallax via CSS variables<br/>Reduced motion support"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Tailwind CSS Configuration and Integration
- PostCSS plugin: Uses `@tailwindcss/postcss` to process styles.
- Next.js Turbopack: Configured to load CSS with `@tailwindcss/turbopack`, improving build speed during development.
- Source scanning: Explicitly scans app, components, and lib directories to ensure utilities are included even when files change at runtime.

Recommendations:
- Keep Tailwind processing centralized in these config files.
- Avoid duplicating Tailwind setup elsewhere.

**Section sources**
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)

### Color Scheme and Typography
- Colors:
  - Ink palette: dark neutrals from 950 to 700 for backgrounds and surfaces.
  - Flame palette: warm accent tones from 300 to 600 for highlights and interactive elements.
- Fonts:
  - Sans font stack prioritizes Geist Sans, falling back to system sans-serif.
  - Display font stack prioritizes Oswald for headings and emphasis.

Guidelines:
- Use ink shades for backgrounds and text contrast.
- Use flame shades sparingly for calls-to-action and accents.
- Prefer display font for headlines; use sans for body copy.

**Section sources**
- [globals.css:12-25](file://frontend/app/globals.css#L12-L25)

### Custom Animations and Motion System
- Animation registry: All animations are declared as CSS variables under `--animate-*` and paired with `@keyframes`.
- Categories:
  - Entrance: rise, fade, bracket, car-in.
  - Ambient: glow, floaty, orbit, drift, marquee variants.
  - UI feedback: pulse-dot, pulse-dot-green.
  - Decorative: sweep, scan, line-grow, line-rise, scroll-line, shimmer, curtain, tile-glow.
- Composition: Components apply animation classes like `animate-rise` and rely on CSS `animation-delay` for staggered reveals.

Accessibility:
- Respects `prefers-reduced-motion` by collapsing durations and iteration counts.

Best practices:
- Prefer transform and opacity for smooth, composable animations.
- Use short durations for micro-interactions and longer durations for ambient effects.
- Avoid animating expensive properties like width or height.

**Section sources**
- [globals.css:26-285](file://frontend/app/globals.css#L26-L285)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

### Responsive Design Approach
- Mobile-first: Utilities are applied directly in JSX, allowing progressive enhancement for larger screens.
- Breakpoints: Standard Tailwind breakpoints are used implicitly via utility classes (e.g., sm:, md:, lg:).
- Spacing and sizing: Use spacing utilities consistently to maintain rhythm across devices.

Guidelines:
- Start with mobile layouts and add complexity for larger screens.
- Test touch targets and readability on small viewports.
- Use relative units and fluid typography where appropriate.

[No sources needed since this section provides general guidance]

### CSS Custom Properties for Dynamic Effects
- Parallax layers: Classes such as `.scroll-car`, `.scroll-rings`, `.scroll-grid`, and `.scroll-content` compute transforms based on a CSS variable `--sp` set by JavaScript during scroll events.
- Beam ring: A rotating conic gradient utility class creates an animated border effect.
- Scroll padding: `html { scroll-padding-top }` ensures anchor jumps clear the fixed navbar.

Implementation notes:
- Keep `--sp` updates efficient and avoid layout thrashing.
- Use `will-change: transform` only on elements actively being transformed.

**Section sources**
- [globals.css:315-349](file://frontend/app/globals.css#L315-L349)

### Scroll-Triggered Reveals with useReveal
- Purpose: Fade-in and slide-up entrance animations triggered when elements enter the viewport.
- Behavior:
  - Initializes state to keep content visible until the observer is armed.
  - Immediately reveals if already in view.
  - Disables animation logic when reduced motion is preferred.
  - Uses IntersectionObserver with a threshold and bottom margin to trigger slightly before full visibility.
- Composition: Components wrap children with a helper that applies `animate-rise` once revealed and initial `opacity-0` otherwise.

```mermaid
sequenceDiagram
participant Comp as "Component"
participant Hook as "useReveal"
participant IO as "IntersectionObserver"
participant CSS as "CSS Animations"
Comp->>Hook : Initialize ref and state
Hook->>IO : Observe element
IO-->>Hook : Entry intersects?
alt Intersects
Hook->>Comp : Set shown = true
Comp->>CSS : Apply animate-rise
else Not intersecting
Hook->>Comp : Keep opacity-0
end
```

**Diagram sources**
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### Accessibility and Cross-Browser Compatibility
- Reduced motion: Global rule collapses all animations and transitions for users who prefer reduced motion.
- Font smoothing: Enables antialiasing for better text rendering.
- Selection color: Applies brand accent color for text selection.
- Browser support: Relies on standard CSS features widely supported in modern browsers. For older environments, animations degrade gracefully.

**Section sources**
- [globals.css:287-302](file://frontend/app/globals.css#L287-L302)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Dependency Analysis
The styling pipeline depends on the following packages and configurations:

```mermaid
graph LR
Pkg["package.json"] --> TW["tailwindcss"]
Pkg --> PostCSS["@tailwindcss/postcss"]
Pkg --> TP["@tailwindcss/turbopack"]
CFG["next.config.ts"] --> TP
PCFG["postcss.config.mjs"] --> PostCSS
CSS["globals.css"] --> TW
```

**Diagram sources**
- [package.json:11-26](file://frontend/package.json#L11-L26)
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)

**Section sources**
- [package.json:11-26](file://frontend/package.json#L11-L26)
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)

## Performance Considerations
- Bundle size:
  - Rely on Tailwind’s utility extraction to include only used classes.
  - Keep source scanning paths accurate to avoid unused utilities.
- Animation performance:
  - Prefer transform and opacity animations.
  - Limit long-running ambient animations; consider pausing off-screen.
  - Use `will-change` judiciously on active animated elements.
- Build performance:
  - Turbopack improves dev-time CSS processing.
  - Keep PostCSS configuration minimal and focused on Tailwind.
- Memory and reflow:
  - Avoid heavy DOM queries inside scroll handlers.
  - Debounce or throttle scroll updates if extending parallax logic.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing utilities after adding new files:
  - Ensure the file path is covered by the `@source` directives in the global stylesheet.
- Animations not playing:
  - Verify the correct `animate-*` class is applied.
  - Check for `prefers-reduced-motion` settings that may suppress animations.
- Parallax not responding:
  - Confirm the relevant CSS variable is being updated by JavaScript.
  - Validate that the target elements have the expected classes.
- Slow dev builds:
  - Confirm Turbopack CSS loader is configured in Next.js.
  - Reduce unnecessary CSS rules and animations.

**Section sources**
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)
- [next.config.ts:7-14](file://frontend/next.config.ts#L7-L14)

## Conclusion
The design system centers on a well-scoped global stylesheet that defines tokens, animations, and utilities, integrated cleanly with Tailwind and Next.js. The reveal hook complements the CSS animation layer with performant, accessible scroll interactions. By adhering to the provided guidelines—mobile-first composition, token-driven colors and typography, careful animation choices, and respect for reduced motion—you can extend the system consistently while maintaining performance and cross-browser compatibility.