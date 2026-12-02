# Animation and Interaction Utilities

<cite>
**Referenced Files in This Document**
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [globals.css](file://frontend/app/globals.css)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Experience.tsx](file://frontend/components/Experience.tsx)
- [TrustedBrands.tsx](file://frontend/components/TrustedBrands.tsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Accessibility Guidelines](#accessibility-guidelines)
9. [Guidelines for New Animations](#guidelines-for-new-animations)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction
This document explains the animation and interaction utilities used across the application, focusing on:
- The `useReveal` hook that triggers scroll-based entrance animations using Intersection Observer.
- CSS custom properties driving scroll-scrubbed parallax effects.
- Shared animation keyframes, transition patterns, and reduced-motion support.
- Practical guidelines for implementing new animations consistently and performantly.

The goal is to make these patterns clear for both developers adding new sections and reviewers evaluating performance and accessibility.

## Project Structure
Animation-related code lives primarily in two places:
- A reusable React hook under `components/useReveal.ts`.
- Global styles and animation tokens under `app/globals.css`.
- Feature components such as `components/Hero.tsx`, `components/Experience.tsx`, and `components/TrustedBrands.tsx` compose these primitives into full sections.

```mermaid
graph TB
Hook["useReveal.ts<br/>Scroll-triggered reveal"] --> Components["Feature Components<br/>Experience.tsx, TrustedBrands.tsx"]
Hook --> Hero["Hero.tsx<br/>Scroll-scrubbed depth"]
Styles["globals.css<br/>Keyframes, themes, scroll layers"] --> Components
Styles --> Hero
```

**Diagram sources**
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [globals.css:12-47](file://frontend/app/globals.css#L12-L47)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)
- [Hero.tsx:89-121](file://frontend/components/Hero.tsx#L89-L121)
- [Experience.tsx:19-25](file://frontend/components/Experience.tsx#L19-L25)
- [TrustedBrands.tsx:48-54](file://frontend/components/TrustedBrands.tsx#L48-L54)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-47](file://frontend/app/globals.css#L1-L47)
- [Hero.tsx:89-121](file://frontend/components/Hero.tsx#L89-L121)
- [Experience.tsx:19-25](file://frontend/components/Experience.tsx#L19-L25)
- [TrustedBrands.tsx:48-54](file://frontend/components/TrustedBrands.tsx#L48-L54)

## Core Components
- `useReveal`: A client-side React hook that observes a DOM element and flips a boolean once when it enters the viewport. It avoids layout thrashing by delegating motion to CSS classes and per-item delays.
- Scroll-scrubbed layers: A small JavaScript snippet writes a normalized progress variable (`--sp`) from 0 to 1 while scrolling; CSS transforms read this variable to produce layered parallax.
- Shared animation system: Centralized keyframes and theme tokens define consistent motion (rise, fade, glow, sweep, orbit, drift, line-grow, line-rise, scroll-line, shimmer, curtain, car-in, tile-glow).

Key responsibilities:
- Hook manages visibility state and observer lifecycle.
- CSS defines reusable motion primitives and scroll-driven transforms.
- Components combine hook output with CSS classes to create polished entrances and ambient motion.

**Section sources**
- [useReveal.ts:5-11](file://frontend/components/useReveal.ts#L5-L11)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [globals.css:12-47](file://frontend/app/globals.css#L12-L47)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)

## Architecture Overview
The animation architecture separates concerns:
- State and observation live in the hook.
- Visual motion lives in CSS.
- Components orchestrate timing via class names and inline animation delays.
- Scroll-scrubbing uses a lightweight JS-to-CSS bridge through a custom property.

```mermaid
sequenceDiagram
participant User as "User"
participant Window as "Window Scroll"
participant Hook as "useReveal"
participant Section as "Section Element"
participant CSS as "CSS Animations"
User->>Window : Scrolls page
Window-->>Hook : IntersectionObserver callback
Hook->>Section : Sets reveal state true
Section->>CSS : Applies animate-rise + delay
CSS-->>User : Smooth entrance animation
```

**Diagram sources**
- [useReveal.ts:35-48](file://frontend/components/useReveal.ts#L35-L48)
- [Experience.tsx:22-25](file://frontend/components/Experience.tsx#L22-L25)
- [TrustedBrands.tsx:51-54](file://frontend/components/TrustedBrands.tsx#L51-L54)
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)

## Detailed Component Analysis

### useReveal Hook
Purpose:
- Provide a single source of truth for scroll-triggered reveals.
- Keep markup visible until the observer is armed or the element is already visible.
- Respect reduced-motion preferences by immediately revealing content without animation.

Behavior:
- Returns `{ ref, reveal }`.
- `ref` attaches to the section root.
- `reveal` is a boolean indicating whether the section should apply its entrance animation.

Implementation highlights:
- Early exit if Intersection Observer is unavailable or reduced motion is preferred.
- Immediate reveal if the element is already within the viewport threshold.
- Uses a single observer with a threshold and negative bottom margin to trigger slightly before full entry.
- Disconnects the observer after first intersection to avoid unnecessary work.

```mermaid
flowchart TD
Start(["Mount hook"]) --> CheckIO["Check IntersectionObserver availability<br/>and prefers-reduced-motion"]
CheckIO --> |Unavailable or reduced motion| ForceShow["Set ready=true, shown=true"]
CheckIO --> |Available| CheckVisible["Check getBoundingClientRect()"]
CheckVisible --> |Already visible| ForceShow
CheckVisible --> |Not visible| CreateObserver["Create IntersectionObserver"]
CreateObserver --> Observe["Observe element"]
Observe --> Intersect{"Entry intersects?"}
Intersect --> |Yes| SetShown["Set ready=true, shown=true<br/>Disconnect observer"]
Intersect --> |No| Wait["Wait for next entry"]
ForceShow --> End(["Return { ref, reveal }"])
SetShown --> End
Wait --> End
```

**Diagram sources**
- [useReveal.ts:16-48](file://frontend/components/useReveal.ts#L16-L48)

Usage pattern:
- Wrap a section with the returned `ref`.
- Apply a conditional class like `animate-rise` when revealed, otherwise keep elements hidden.
- Use incremental `animationDelay` values to stagger children.

Examples in codebase:
- Experience section composes a helper that applies `animate-rise` and computed delays.
- Trusted brands section follows the same pattern for brand tiles and header text.

**Section sources**
- [useReveal.ts:5-11](file://frontend/components/useReveal.ts#L5-L11)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [Experience.tsx:19-25](file://frontend/components/Experience.tsx#L19-L25)
- [TrustedBrands.tsx:48-54](file://frontend/components/TrustedBrands.tsx#L48-L54)

### Scroll-Scrubbed Effects with Custom Properties
Concept:
- A small script calculates how far a hero section has scrolled out of view and normalizes it to a value between 0 and 1.
- That value is written to a CSS custom property `--sp` on the section element.
- CSS classes read `--sp` to compute transforms and opacity changes, creating layered parallax.

Key implementation points:
- The script checks reduced-motion preference and skips work if enabled.
- Uses `requestAnimationFrame` to batch updates and avoid layout thrashing.
- Listens to passive scroll and resize events.
- Cleans up event listeners and cancels pending frames on unmount.

CSS layer classes:
- `.scroll-car`, `.scroll-rings`, `.scroll-grid`, `.scroll-content` each transform based on `--sp`.
- They use `translate3d` and `scale` to leverage GPU acceleration.
- `will-change: transform` hints the compositor to optimize rendering.

```mermaid
flowchart TD
Scroll["User scrolls"] --> RAF["requestAnimationFrame(update)"]
RAF --> Compute["Compute rect.top and height<br/>Normalize to --sp in [0,1]"]
Compute --> SetVar["el.style.setProperty('--sp', progress)"]
SetVar --> CSSRead[".scroll-* classes read --sp<br/>compute transforms and opacity"]
CSSRead --> Render["GPU-accelerated paint"]
```

**Diagram sources**
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)

**Section sources**
- [Hero.tsx:89-121](file://frontend/components/Hero.tsx#L89-L121)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)

### Shared Animation System
The global stylesheet centralizes:
- Theme tokens for animations (e.g., `--animate-rise`, `--animate-fade`, `--animate-glow`).
- Keyframe definitions for common motions (rise, fade, glow, sweep, scan, orbit, floaty, marquee, pulse-dot, bracket, drift, line-grow, line-rise, scroll-line, shimmer, curtain, car-in, tile-glow).
- Utility classes and scroll-scrubbed layer classes.

Design principles:
- Motion is declarative in CSS; hooks only toggle visibility.
- Delays are applied inline where needed to stagger sequences.
- Ambient animations (glow, orbit, floaty, sweep, scan) provide background polish without blocking user interactions.

**Section sources**
- [globals.css:12-47](file://frontend/app/globals.css#L12-L47)
- [globals.css:49-285](file://frontend/app/globals.css#L49-L285)
- [globals.css:304-333](file://frontend/app/globals.css#L304-L333)

## Dependency Analysis
- `useReveal` is imported by multiple feature components to standardize entrance behavior.
- `globals.css` provides all animation tokens and scroll-layer classes consumed by components.
- `Hero.tsx` implements the scroll-scrubbing logic that drives `--sp`, which is then consumed by CSS classes.

```mermaid
graph LR
globals_css["globals.css"] --> experience["Experience.tsx"]
globals_css --> trustedbrands["TrustedBrands.tsx"]
globals_css --> hero["Hero.tsx"]
usereveal["useReveal.ts"] --> experience
usereveal --> trustedbrands
hero --> globals_css
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:12-47](file://frontend/app/globals.css#L12-L47)
- [Experience.tsx:1-25](file://frontend/components/Experience.tsx#L1-L25)
- [TrustedBrands.tsx:1-54](file://frontend/components/TrustedBrands.tsx#L1-L54)
- [Hero.tsx:89-121](file://frontend/components/Hero.tsx#L89-L121)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:12-47](file://frontend/app/globals.css#L12-L47)
- [Experience.tsx:1-25](file://frontend/components/Experience.tsx#L1-L25)
- [TrustedBrands.tsx:1-54](file://frontend/components/TrustedBrands.tsx#L1-L54)
- [Hero.tsx:89-121](file://frontend/components/Hero.tsx#L89-L121)

## Performance Considerations
- Defer motion to CSS: The hook toggles a boolean; actual animation is handled by CSS classes and delays. This avoids expensive JS animation loops.
- Single observer per section: The hook creates one observer per section and disconnects it after the first intersection.
- Passive event listeners: Scroll and resize handlers are passive to minimize main-thread contention.
- Frame batching: Scroll-scrubbing uses `requestAnimationFrame` to coalesce updates.
- GPU-friendly transforms: Parallax layers use `translate3d` and `scale`, plus `will-change: transform`.
- Reduced motion: Both the hook and scroll-scrubbing skip work when users prefer reduced motion.

Recommendations:
- Avoid animating layout properties (width, height, top, left); prefer transform and opacity.
- Limit heavy filters and large blurs on animated layers.
- Reuse shared animation tokens instead of defining ad-hoc keyframes.
- Keep animation durations reasonable and staggered to reduce simultaneous repaints.

[No sources needed since this section provides general guidance]

## Accessibility Guidelines
- Respect reduced motion:
  - The hook immediately reveals content when `prefers-reduced-motion` is set.
  - Scroll-scrubbing is disabled when reduced motion is preferred.
  - Global styles compress animation and transition durations for all elements.
- Preserve content visibility:
  - Markup remains visible until the observer is armed, preventing blank sections on hydration failures.
- Semantic structure:
  - Decorative animated elements should be marked `aria-hidden`.
  - Ensure headings, paragraphs, and interactive controls remain accessible.
- Focus and keyboard navigation:
  - Animations must not trap focus or prevent keyboard interaction.
- Color and contrast:
  - Animated highlights should not obscure readable text; maintain sufficient contrast.

**Section sources**
- [useReveal.ts:20-26](file://frontend/components/useReveal.ts#L20-L26)
- [Hero.tsx:97-97](file://frontend/components/Hero.tsx#L97-L97)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Guidelines for New Animations
Follow these steps to implement new animations consistently:

1. Decide the animation type:
   - Entrance motion: Use `useReveal` and apply `animate-rise` with staggered delays.
   - Ambient motion: Use existing theme tokens like `animate-glow`, `animate-orbit`, `animate-floaty`, `animate-sweep`, `animate-scan`, `animate-bracket`, `animate-drift`, `animate-line-grow`, `animate-line-rise`, `animate-scroll-line`, `animate-curtain`, `animate-car-in`, `animate-tile-glow`.
   - Scroll-driven effect: Add a new scroll layer class that reads `--sp`, and update the hero’s scrubbing logic if needed.

2. Implement entrance motion:
   - Wrap your section with the hook’s `ref`.
   - Create a helper similar to those in Experience or TrustedBrands to conditionally apply `animate-rise` and compute `animationDelay`.
   - Stagger child elements using incremental delays.

3. Implement ambient motion:
   - Apply existing animation tokens to decorative elements.
   - Use `aria-hidden` for purely decorative animated nodes.

4. Implement scroll-scrubbing (if applicable):
   - Extend the hero’s scroll handler to write `--sp` to the target element.
   - Define a new CSS class that computes transforms based on `--sp`.
   - Ensure reduced motion is respected.

5. Validate performance:
   - Prefer transform and opacity.
   - Avoid animating layout-affecting properties.
   - Use `will-change` sparingly and remove it after animations complete if necessary.

6. Validate accessibility:
   - Confirm reduced motion disables animations gracefully.
   - Ensure content remains visible and readable.
   - Verify keyboard and screen reader compatibility.

**Section sources**
- [Experience.tsx:19-25](file://frontend/components/Experience.tsx#L19-L25)
- [TrustedBrands.tsx:48-54](file://frontend/components/TrustedBrands.tsx#L48-L54)
- [globals.css:12-47](file://frontend/app/globals.css#L12-L47)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)

## Troubleshooting Guide
Common issues and resolutions:
- Elements never animate:
  - Ensure the section has the hook’s `ref` attached.
  - Verify the element is inside the viewport or the threshold allows early triggering.
  - Check that no parent container clips or hides the element before the observer fires.
- Flash of unstyled content:
  - The hook keeps content visible until armed; ensure CSS does not hide elements prematurely.
- Reduced motion not respected:
  - Confirm the hook’s reduced-motion branch runs and that global styles compress durations.
- Scroll-scrubbing not working:
  - Verify the element has `--sp` set and that CSS classes reference it.
  - Ensure the scroll handler is attached and cleaned up properly.
- Performance jank:
  - Replace layout-triggering animations with transform/opacity.
  - Remove excessive `will-change` usage.
  - Reduce blur and filter complexity on animated layers.

**Section sources**
- [useReveal.ts:16-48](file://frontend/components/useReveal.ts#L16-L48)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)

## Conclusion
The application’s animation system is intentionally simple and modular:
- `useReveal` handles scroll-triggered visibility with minimal JS.
- CSS owns the motion, enabling consistent, reusable, and performant animations.
- Scroll-scrubbing leverages a lightweight custom property bridge for parallax effects.
- Reduced motion is supported at every layer, ensuring an inclusive experience.

By following the established patterns—delegating motion to CSS, staggering with delays, reusing theme tokens, and respecting reduced motion—you can extend the interface with new animations that are accessible, predictable, and efficient.

[No sources needed since this section summarizes without analyzing specific files]