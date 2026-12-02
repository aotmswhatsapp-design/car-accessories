# Custom Animations System

<cite>
**Referenced Files in This Document**
- [globals.css](file://frontend/app/globals.css)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [WheelsBenefits.tsx](file://frontend/components/wheels/WheelsBenefits.tsx)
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
10. [Appendices](#appendices)

## Introduction
This document explains the custom animation system used across the frontend. It covers keyframe animations, utility classes, timing functions, scroll-driven parallax effects using a CSS custom property, and accessibility considerations. The goal is to help you understand how animations are defined, applied, and optimized, and how to create new animations that fit the existing patterns.

## Project Structure
The animation system lives primarily in one global stylesheet and is consumed by React components:
- Global styles define keyframes, theme animation tokens, scroll-scrubbed layer utilities, and reduced-motion behavior.
- React components apply animation classes and drive scroll-based state through a JavaScript helper.

```mermaid
graph TB
A["frontend/app/globals.css"] --> B["frontend/components/Hero.tsx"]
A --> C["frontend/components/wheels/WheelsBenefits.tsx"]
B --> D["Scroll layers<br/>scroll-car / scroll-rings / scroll-grid / scroll-content"]
C --> E["Reveal helpers<br/>(uses animate-rise)"]
```

**Diagram sources**
- [globals.css:12-47](file://frontend/app/globals.css#L12-L47)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)
- [Hero.tsx:123-206](file://frontend/components/Hero.tsx#L123-L206)
- [WheelsBenefits.tsx:40-62](file://frontend/components/wheels/WheelsBenefits.tsx#L40-L62)

**Section sources**
- [globals.css:1-47](file://frontend/app/globals.css#L1-L47)
- [Hero.tsx:123-206](file://frontend/components/Hero.tsx#L123-L206)
- [WheelsBenefits.tsx:40-62](file://frontend/components/wheels/WheelsBenefits.tsx#L40-L62)

## Core Components
This section documents the core building blocks of the animation system.

### Keyframe Animations
The following keyframes are defined and exposed as Tailwind-compatible animation tokens:
- rise: entrance from below with opacity fade-in.
- fade: simple opacity transition.
- glow: pulsing scale and opacity for ambient blurs.
- sweep: diagonal light sweep across surfaces.
- scan: vertical scanning line effect.
- orbit: continuous rotation (used for rings and beams).
- floaty: gentle vertical bobbing.
- marquee / marquee-reverse: horizontal scrolling marquees.
- car-in: hero car entrance slide and fade.
- tile-glow: spotlight walking across tiles.

These are registered under the theme and referenced via `--animate-*` tokens.

**Section sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)
- [globals.css:49-284](file://frontend/app/globals.css#L49-L284)

### Animation Utility Classes
Utility classes provide reusable motion behaviors:
- text-shimmer: animated gradient highlight over text.
- beam-ring: rotating conic-gradient border ring.
- scroll-car, scroll-rings, scroll-grid, scroll-content: parallax layers driven by a scroll progress variable.

These utilities are composed with Tailwind classes in components.

**Section sources**
- [globals.css:305-333](file://frontend/app/globals.css#L305-L333)

### Timing Functions and Tokens
- Cubic-bezier easing is used for entrance animations like rise, bracket, line-grow, line-rise, curtain, and car-in.
- Linear easing is used for continuous rotations such as orbit and drift.
- Animation durations vary widely: short entrances (~900–1900ms), medium loops (~6–13s), and long ambient loops (e.g., marquee at ~32–46s).

Tokens are centralized in the theme so components can reference them consistently.

**Section sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)

### Scroll-Based Parallax with --sp
Parallax layers are controlled by a CSS custom property `--sp`, written by JavaScript during scroll. Each layer transforms based on this value:
- scroll-car: moves up slightly and scales up as the hero scrolls out.
- scroll-rings: moves up more aggressively and rotates slightly.
- scroll-grid: moves down to create depth contrast.
- scroll-content: moves up and fades out as it leaves the viewport.

The Hero component computes scroll progress and writes `--sp` to the root element of the section.

```mermaid
sequenceDiagram
participant User as "User"
participant Window as "Window Scroll"
participant Hero as "Hero.tsx"
participant Section as "Section Element"
participant Layers as "CSS Layers"
User->>Window : Scrolls page
Window-->>Hero : scroll event (passive)
Hero->>Hero : compute progress from rect.top and height
Hero->>Section : setProperty("--sp", progress)
Section-->>Layers : CSS calc() reads --sp
Layers->>Layers : apply transform/opacity per layer
```

**Diagram sources**
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)

**Section sources**
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)

## Architecture Overview
The animation architecture separates concerns into three layers:
- Definition Layer: keyframes and theme tokens in globals.css.
- Composition Layer: utility classes and component-level class composition.
- Runtime Layer: JS-driven scroll state updating `--sp`.

```mermaid
graph LR
subgraph "Definition Layer"
KF["Keyframes<br/>rise/fade/glow/sweep/scan/orbit/floaty/marquee/car-in/tile-glow"]
TK["Theme Tokens<br/>--animate-*"]
end
subgraph "Composition Layer"
UT["Utilities<br/>text-shimmer, beam-ring,<br/>scroll-car/rings/grid/content"]
CMP["Components<br/>Hero.tsx, WheelsBenefits.tsx"]
end
subgraph "Runtime Layer"
JS["JS Scroll Scrubber<br/>writes --sp"]
end
KF --> TK
TK --> UT
UT --> CMP
JS --> CMP
CMP --> UT
```

**Diagram sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)
- [globals.css:305-333](file://frontend/app/globals.css#L305-L333)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)

## Detailed Component Analysis

### Keyframe Animations Reference
- rise: entrance from below; used for text and chips.
- fade: basic fade-in; foundational building block.
- glow: ambient pulse; applied to blurred background blobs.
- sweep: diagonal light sweep; overlays car bodywork.
- scan: vertical scanner line; adds tech feel.
- orbit: rotation; powers rings and beam borders.
- floaty: subtle floating; optional ambient motion.
- marquee / marquee-reverse: infinite marquees for services and brands.
- car-in: hero car entrance; slides in from right while fading.
- tile-glow: spotlight moving across brand tiles.

These animations are declared once and reused via Tailwind’s animation tokens.

**Section sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)
- [globals.css:49-284](file://frontend/app/globals.css#L49-L284)

### Scroll-Scrubbed Layers
- scroll-car: translate3d + scale based on --sp.
- scroll-rings: translate3d + rotate based on --sp.
- scroll-grid: translate3d based on --sp.
- scroll-content: translate3d + opacity based on --sp.

These classes are applied to nested elements inside the Hero section to create layered parallax.

**Section sources**
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)
- [Hero.tsx:158-206](file://frontend/components/Hero.tsx#L158-L206)

### Hero Component Animation Usage
The Hero component demonstrates:
- Ambient glows with animate-glow.
- Drifting sparks with animate-drift.
- Car entrance with animate-car-in.
- Light sweep with animate-sweep.
- Scanner line with animate-scan.
- Framing brackets with animate-bracket.
- Orbiting rings with animate-orbit and animate-orbit-slow.
- Content entrance with animate-rise and staggered delays.
- Marquees with animate-marquee and animate-marquee-reverse.
- Beam ring with animate-beam.

It also drives the scroll scrubber that updates --sp.

**Section sources**
- [Hero.tsx:123-206](file://frontend/components/Hero.tsx#L123-L206)
- [Hero.tsx:208-354](file://frontend/components/Hero.tsx#L208-L354)
- [Hero.tsx:357-406](file://frontend/components/Hero.tsx#L357-L406)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)

### Reveal Helpers and Staggered Entrances
Other components use reveal helpers to conditionally apply animate-rise when elements enter the viewport. For example, WheelsBenefits composes reveal logic and applies animate-rise with staggered delays.

**Section sources**
- [WheelsBenefits.tsx:40-62](file://frontend/components/wheels/WheelsBenefits.tsx#L40-L62)

## Dependency Analysis
- globals.css defines all keyframes and theme tokens.
- Hero.tsx consumes these tokens and utilities to build the hero experience.
- WheelsBenefits.tsx uses the same animation tokens for consistent motion language.
- Scroll-driven behavior depends on the presence of --sp on the target element.

```mermaid
graph TD
G["globals.css"] --> H["Hero.tsx"]
G --> W["WheelsBenefits.tsx"]
H --> L["Scroll Layers<br/>scroll-car/rings/grid/content"]
```

**Diagram sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)
- [Hero.tsx:123-206](file://frontend/components/Hero.tsx#L123-L206)
- [WheelsBenefits.tsx:40-62](file://frontend/components/wheels/WheelsBenefits.tsx#L40-L62)

**Section sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)
- [Hero.tsx:123-206](file://frontend/components/Hero.tsx#L123-L206)
- [WheelsBenefits.tsx:40-62](file://frontend/components/wheels/WheelsBenefits.tsx#L40-L62)

## Performance Considerations
- Prefer GPU-accelerated properties: transforms and opacity are used throughout.
- Use will-change sparingly: only on actively animated layers (e.g., scroll-car, scroll-rings).
- Avoid layout thrashing: animations avoid triggering reflow by animating composited properties.
- Respect user preferences: reduced motion is handled globally and in JS paths.
- Keep animation durations reasonable: entrances are short; ambient loops are longer but low-intensity.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Animations not playing: ensure the element has the correct animation class or token.
- Scroll parallax not working: verify that --sp is being written to the section element and that the layer classes are applied.
- Excessive jank: check for missing will-change on frequently transformed layers and reduce heavy filters or shadows.
- Accessibility problems: confirm prefers-reduced-motion is respected; animations should be disabled or minimized when the user prefers reduced motion.

**Section sources**
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)
- [Hero.tsx:58-84](file://frontend/components/Hero.tsx#L58-L84)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)

## Conclusion
The animation system centralizes definitions in a single stylesheet and exposes them through Tailwind-compatible tokens. Components compose these animations for entrances, ambient effects, and marquees. Scroll-driven parallax is implemented cleanly with a CSS custom property updated by JavaScript. The system prioritizes performance and accessibility, making it straightforward to extend with new animations while maintaining consistency.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Guidelines for Creating New Animations
- Define a keyframe in globals.css within the theme block.
- Register a token under --animate-* referencing the keyframe, duration, easing, and iteration settings.
- Apply the token via Tailwind’s animation utilities in components.
- If the animation is scroll-driven, add a corresponding layer class that reads --sp and update the Hero (or relevant section) to write --sp.
- Add will-change only if the element is frequently transformed during scroll or animation.
- Ensure reduced motion is respected: rely on the global media query and any JS checks.

**Section sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)