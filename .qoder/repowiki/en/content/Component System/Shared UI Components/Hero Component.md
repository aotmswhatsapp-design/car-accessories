# Hero Component

<cite>
**Referenced Files in This Document**
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [globals.css](file://frontend/app/globals.css)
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
The Hero component is the main landing section for the application. It combines a visually rich car backdrop, animated counters, brand and service marquee rows, floating spec chips, and scroll-driven depth effects. The implementation uses React state and `requestAnimationFrame` for smooth animations, Tailwind CSS for layout and styling, and global CSS custom properties to drive parallax behavior based on scroll position.

Key capabilities:
- Scroll-scrubbed depth using a CSS custom property `--sp`.
- Animated counters with easing functions and reduced-motion support.
- Brand showcase marquee and reverse service ticker.
- Desktop car backdrop with light sweep and scanner line effects.
- Responsive design patterns for mobile versus desktop layouts.
- Accessibility considerations for users who prefer reduced motion.

## Project Structure
The Hero component lives under the shared components directory and relies on global styles for animations and scroll-scrubbed transforms.

```mermaid
graph TB
subgraph "Frontend"
A["components/Hero.tsx"]
B["app/globals.css"]
C["Next.js Image<br/>/hero-car.png"]
end
A --> B
A --> C
```

**Diagram sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)

## Core Components
This section summarizes the primary building blocks inside the Hero component.

- Section root: A full-viewport hero section with dark background, fixed top padding for the navbar, and layered ambient visuals.
- Ambient background: Engineering grid, orange bloom blurs, drifting sparks, and a top hairline light.
- Desktop car backdrop: A large right-aligned car image container with entrance animation, light sweep, scanner line, framing brackets, and text-safe gradients.
- Orbiting rings: Decorative dashed rings that rotate around the car area.
- Content column: Eyebrow pill with rotating beam border, headline with shimmer text, subcopy, CTAs, and stats.
- Floating spec chips: Positioned over the car on desktop to highlight key categories.
- Mobile car card: A responsive card showing the car image with hover sheen and category tags.
- Service ticker and brand marquee: Two infinite scrolling rows with opposite directions and pause-on-hover behavior.

**Section sources**
- [Hero.tsx:123-406](file://frontend/components/Hero.tsx#L123-L406)

## Architecture Overview
The Hero component orchestrates several visual systems:

- JavaScript writes a normalized scroll progress value into `--sp` on the section element.
- Global CSS reads `--sp` to transform and fade layers at different rates.
- Animations are primarily CSS-based; JS only drives scroll-scrubbing and counter updates.
- Marquee and ticker use CSS keyframes for continuous movement.
- Reduced motion preferences disable or simplify animations.

```mermaid
sequenceDiagram
participant User as "User"
participant Window as "Window scroll"
participant JS as "Hero useEffect"
participant DOM as "Section element"
participant CSS as "Scroll-scrubbed classes"
User->>Window : Scrolls page
Window-->>JS : scroll event (passive)
JS->>JS : requestAnimationFrame(update)
JS->>DOM : setProperty("--sp", progress)
DOM-->>CSS : --sp available
CSS->>CSS : apply translate/scale/opacity
CSS-->>User : Smooth parallax effect
```

**Diagram sources**
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)

## Detailed Component Analysis

### Scroll-Scrubbed Depth Effects
The component computes how far the hero has scrolled out of view and normalizes it between 0 and 1. It then writes this value to `--sp` on the section element. Global CSS classes read `--sp` to move and fade different layers at different speeds, creating a depth effect.

Implementation highlights:
- Uses `getBoundingClientRect()` to compute progress.
- Debounces work via `requestAnimationFrame`.
- Skips logic when reduced motion is preferred.
- Cleans up listeners and animation frames on unmount.

```mermaid
flowchart TD
Start(["Mount Hero"]) --> CheckMotion{"Reduced motion?"}
CheckMotion --> |Yes| Skip["Skip scroll-scrubbing"]
CheckMotion --> |No| AddListeners["Add scroll + resize listeners"]
AddListeners --> OnScroll["On scroll: schedule rAF update"]
OnScroll --> Update["Compute rect.top / height → clamp 0..1"]
Update --> SetVar["Set style.setProperty('--sp', progress)"]
SetVar --> CSSApply["CSS applies transforms and opacity"]
CSSApply --> End(["Smooth parallax"])
Skip --> End
```

**Diagram sources**
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)

**Section sources**
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:315-333](file://frontend/app/globals.css#L315-L333)

### Animated Counters with Easing
The internal `CountUp` component animates numeric values from zero to a target using an ease-out cubic function. It respects reduced motion by instantly setting the final value.

Behavior:
- Duration: approximately 1.5 seconds.
- Easing: cubic ease-out.
- Final settle: ensures the exact target value after animation.
- Accessibility: if reduced motion is enabled, no animation occurs.

```mermaid
flowchart TD
Enter(["Render CountUp"]) --> MotionCheck{"Reduced motion?"}
MotionCheck --> |Yes| Instant["Set value = target"]
MotionCheck --> |No| StartAnim["Start requestAnimationFrame loop"]
StartAnim --> Ease["Compute eased progress"]
Ease --> UpdateValue["Update displayed number"]
UpdateValue --> Continue{"Progress < 1?"}
Continue --> |Yes| StartAnim
Continue --> |No| Settle["Set final value after duration"]
Instant --> Exit(["Done"])
Settle --> Exit
```

**Diagram sources**
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)

**Section sources**
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)

### Brand Showcase Marquee and Service Ticker
Two marquee rows provide continuous scrolling content:
- Service ticker: runs right-to-left and pauses on hover.
- Brand marquee: runs left-to-right and pauses on hover.

Both use duplicated content to create seamless loops and rely on CSS keyframes for translation.

```mermaid
flowchart TD
Services["Service list"] --> DuplicateS["Duplicate for seamless loop"]
Brands["Brand list"] --> DuplicateB["Duplicate for seamless loop"]
DuplicateS --> MarqueeS["CSS marquee-reverse animation"]
DuplicateB --> MarqueeB["CSS marquee animation"]
MarqueeS --> HoverPauseS["Hover pauses animation"]
MarqueeB --> HoverPauseB["Hover pauses animation"]
```

**Diagram sources**
- [Hero.tsx:357-405](file://frontend/components/Hero.tsx#L357-L405)
- [globals.css:135-151](file://frontend/app/globals.css#L135-L151)

**Section sources**
- [Hero.tsx:357-405](file://frontend/components/Hero.tsx#L357-L405)
- [globals.css:135-151](file://frontend/app/globals.css#L135-L151)

### Desktop Car Backdrop: Parallax, Light Sweep, Scanner Line
On desktop, a large car image occupies the right side of the hero. It includes:
- Entrance animation for the car image.
- A sweeping light overlay across the bodywork.
- A scanning horizontal line.
- Framing brackets with staggered entrance.
- Gradients to keep text readable.

Parallax is driven by `--sp`, which moves and scales the car layer differently than other elements.

```mermaid
flowchart TD
Viewport["Desktop viewport"] --> CarLayer["Car image container"]
CarLayer --> Parallax["translate3d + scale via --sp"]
CarLayer --> Sweep["Light sweep overlay"]
CarLayer --> Scanner["Scanner line overlay"]
CarLayer --> Brackets["Framing brackets"]
CarLayer --> Gradients["Text-safe gradients"]
```

**Diagram sources**
- [Hero.tsx:158-194](file://frontend/components/Hero.tsx#L158-L194)
- [globals.css:315-319](file://frontend/app/globals.css#L315-L319)

**Section sources**
- [Hero.tsx:158-194](file://frontend/components/Hero.tsx#L158-L194)
- [globals.css:315-319](file://frontend/app/globals.css#L315-L319)

### Responsive Design Patterns
- Desktop layout:
  - Two-column grid with content on the left and floating spec chips on the right.
  - Large car backdrop with parallax and decorative overlays.
- Mobile layout:
  - Single-column layout with a compact car card below the content.
  - Spec chips are hidden; categories appear as tags on the mobile card.
- Typography and spacing adapt using fluid sizing and responsive breakpoints.

```mermaid
flowchart TD
Breakpoint{"Screen size"}
Breakpoint --> |Desktop lg+| DesktopLayout["Two-column grid<br/>Car backdrop + chips"]
Breakpoint --> |Mobile/Tablet| MobileLayout["Single column<br/>Compact car card"]
DesktopLayout --> ParallaxDesktop["Parallax car + rings"]
MobileLayout --> CardMobile["Card with hover sheen"]
```

**Diagram sources**
- [Hero.tsx:208-354](file://frontend/components/Hero.tsx#L208-L354)

**Section sources**
- [Hero.tsx:208-354](file://frontend/components/Hero.tsx#L208-L354)

### Floating Spec Chips and Service Ticker Components
- Floating spec chips:
  - Positioned absolutely within the hero’s right column on desktop.
  - Each chip shows a title and meta label with subtle entrance animations.
- Service ticker:
  - Horizontal row listing services with diamond separators.
  - Pauses on hover for readability.

**Section sources**
- [Hero.tsx:307-353](file://frontend/components/Hero.tsx#L307-L353)
- [Hero.tsx:357-382](file://frontend/components/Hero.tsx#L357-L382)

### Accessibility Considerations
- Reduced motion:
  - Scroll-scrubbing is disabled when the user prefers reduced motion.
  - Counter animation instantly sets the final value instead of animating.
  - Global CSS reduces animation durations and iterations for all elements.
- Semantic structure:
  - Headings and labels are used appropriately.
  - Decorative elements are marked `aria-hidden`.
  - Stat labels are screen-reader-only while numbers remain visible.

**Section sources**
- [Hero.tsx:57-61](file://frontend/components/Hero.tsx#L57-L61)
- [Hero.tsx:97-97](file://frontend/components/Hero.tsx#L97-L97)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

### Performance Optimizations
- Scroll events are passive to avoid layout thrashing.
- Scroll updates are throttled through `requestAnimationFrame`.
- Transform and opacity changes are GPU-friendly and use `will-change` on animated layers.
- Images use Next.js optimization with priority loading where appropriate.
- Marquee animations are CSS-only, minimizing JS overhead.

**Section sources**
- [Hero.tsx:108-114](file://frontend/components/Hero.tsx#L108-L114)
- [globals.css:316-333](file://frontend/app/globals.css#L316-L333)

## Dependency Analysis
The Hero component depends on:
- Next.js Image for optimized images.
- Global CSS for animations, scroll-scrubbed transforms, and reduced-motion handling.
- Tailwind utility classes for layout, typography, colors, and spacing.

```mermaid
graph LR
Hero["Hero.tsx"] --> Image["Next.js Image"]
Hero --> CSS["globals.css"]
Hero --> Tailwind["Tailwind utilities"]
CSS --> Keyframes["@keyframes and animations"]
CSS --> Variables["CSS custom properties (--sp)"]
```

**Diagram sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)

## Performance Considerations
- Prefer CSS animations for continuous motion like marquee and glow effects.
- Keep scroll handlers lightweight; avoid heavy computations inside scroll callbacks.
- Use `requestAnimationFrame` to batch visual updates.
- Limit expensive filters and blurs on large areas; use them sparingly on ambient backgrounds.
- Ensure images are properly sized and prioritized to avoid layout shifts.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Animations not appearing:
  - Verify global CSS is imported and Tailwind scans the correct directories.
  - Confirm animations are defined in the theme and referenced correctly.
- Scroll parallax not working:
  - Ensure the section ref is attached and the element exists before adding listeners.
  - Check that reduced motion preference is not blocking the effect.
- Marquee stuttering:
  - Avoid heavy content inside marquee containers.
  - Keep marquee items simple and avoid layout-triggering changes during animation.
- Counter jumps:
  - Ensure the target value is a valid number.
  - If reduced motion is enabled, expect instant display without animation.

**Section sources**
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Conclusion
The Hero component delivers a polished, high-performance landing experience by combining scroll-driven parallax, accessible animations, and clear responsive layouts. Its architecture separates concerns cleanly: React manages state and scroll logic, while CSS handles most visual motion. Customization points include content arrays, animation timings, and scroll-scrubbed transforms.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Prop Interfaces and Configuration Options
The Hero component currently renders static data directly. To make it configurable, you can introduce props for:
- Stats configuration:
  - `stats`: Array of objects with optional numeric targets, static text, and labels.
- Brands and services:
  - `brands`: Array of objects with name and type.
  - `services`: Array of strings.
- Spec chips:
  - `chips`: Array of objects with title, meta, and positioning class.
- Animation controls:
  - `reducedMotion`: Boolean to override system preference.
  - `counterDuration`: Number for counter animation duration.
  - `marqueeSpeeds`: Object with marquee and marquee-reverse durations.

Example prop interface sketch:
- `StatsItem`: `{ to?: number; text?: string; label: string }`
- `BrandItem`: `{ name: string; type: string }`
- `ChipItem`: `{ title: string; meta: string; pos: string }`
- `HeroProps`: `{ stats?: StatsItem[]; brands?: BrandItem[]; services?: string[]; chips?: ChipItem[]; reducedMotion?: boolean; counterDuration?: number; marqueeSpeeds?: { marquee: number; marqueeReverse: number } }`

[No sources needed since this section proposes interfaces without analyzing specific files]

### How to Customize Hero Content
- Modify stats:
  - Edit the stats array to add new metrics or replace numeric counters with static text.
- Update brands:
  - Extend the brands array with additional partner names and categories.
- Adjust services:
  - Add or remove services in the services array to reflect current offerings.
- Change spec chips:
  - Update titles, meta labels, and positioning classes to match your layout needs.

**Section sources**
- [Hero.tsx:6-35](file://frontend/components/Hero.tsx#L6-L35)

### Modifying Stats Counters
- Numeric counters:
  - Provide a `to` value for automatic counting.
- Static text:
  - Provide a `text` value to bypass animation and render literal content.
- Labels:
  - Always provide a descriptive `label` for accessibility.

**Section sources**
- [Hero.tsx:6-10](file://frontend/components/Hero.tsx#L6-L10)
- [Hero.tsx:285-303](file://frontend/components/Hero.tsx#L285-L303)

### Integrating With Other Page Sections
- Anchor navigation:
  - Use anchor links to sections such as enquiry and services.
  - Global scroll padding ensures fixed headers do not overlap content.
- Consistent styling:
  - Reuse color tokens, fonts, and animation utilities from globals.css.
- Shared components:
  - Combine Hero with other feature sections using consistent layout patterns.

**Section sources**
- [Hero.tsx:260-283](file://frontend/components/Hero.tsx#L260-L283)
- [globals.css:346-349](file://frontend/app/globals.css#L346-L349)