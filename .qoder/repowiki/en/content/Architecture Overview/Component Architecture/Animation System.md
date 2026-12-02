# Animation System

<cite>
**Referenced Files in This Document**
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [globals.css](file://frontend/app/globals.css)
- [Commitment.tsx](file://frontend/components/Commitment.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [Statement.tsx](file://frontend/components/Statement.tsx)
- [Experience.tsx](file://frontend/components/Experience.tsx)
- [WhyHunterz.tsx](file://frontend/components/WhyHunterz.tsx)
- [Hero.tsx](file://frontend/components/Hero.tsx)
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
This document explains the scroll-triggered animation system used across marketing pages. The core is a lightweight React hook that uses Intersection Observer to detect when a section enters the viewport, then flips a boolean so CSS animations can run. Animations themselves are defined in global CSS and applied through Tailwind utility classes. The design keeps JavaScript minimal: it only decides whether an element should be revealed, while all motion runs on the compositor via CSS transforms and opacity.

The system supports:
- Scroll-triggered reveal with configurable thresholds
- Immediate reveal for elements already visible on load
- Reduced-motion accessibility support
- Staggered child animations using per-element delays
- Consistent visual language through shared keyframes and utilities

## Project Structure
The animation system spans three layers:
- Hook layer: `useReveal` detects visibility and returns a ref plus a reveal flag
- CSS layer: keyframes and utilities define animations such as rise, fade, glow, bracket, scan, and more
- Component layer: sections import the hook, attach the ref to their root element, and apply reveal-driven classes to children

```mermaid
graph TB
A["Components<br/>Commitment.tsx<br/>Enquiry.tsx<br/>Statement.tsx<br/>Experience.tsx<br/>WhyHunterz.tsx"] --> B["Hook<br/>useReveal.ts"]
B --> C["Browser APIs<br/>IntersectionObserver<br/>matchMedia"]
A --> D["Global Styles<br/>globals.css"]
D --> E["Keyframes & Utilities<br/>rise, fade, glow, bracket,<br/>scan, line-rise, etc."]
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:12-285](file://frontend/app/globals.css#L12-L285)
- [Commitment.tsx:1-224](file://frontend/components/Commitment.tsx#L1-L224)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Statement.tsx:1-193](file://frontend/components/Statement.tsx#L1-L193)
- [Experience.tsx:1-200](file://frontend/components/Experience.tsx#L1-L200)
- [WhyHunterz.tsx:1-200](file://frontend/components/WhyHunterz.tsx#L1-L200)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:12-285](file://frontend/app/globals.css#L12-L285)

## Core Components
- useReveal hook: Returns a ref to attach to a container and a boolean indicating whether the element has been revealed. It handles reduced motion, immediate reveal for in-view elements, and observer lifecycle management.
- Global CSS theme: Declares custom keyframes and animation tokens under the theme block, plus a reduced-motion override that collapses durations and iteration counts.
- Section components: Import the hook, bind the returned ref to the section root, and pass reveal-driven props to children to toggle between initial hidden state and animated state.

Key behaviors:
- Default threshold is 0.15; some components pass a lower value (for example, 0.1) to trigger earlier.
- Children receive both a className and inline style for staggered animationDelay.
- When IntersectionObserver is unavailable or reduced motion is preferred, the component immediately reveals without animation.

**Section sources**
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)
- [globals.css:26-285](file://frontend/app/globals.css#L26-L285)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [Enquiry.tsx:88-124](file://frontend/components/Enquiry.tsx#L88-L124)
- [Statement.tsx:34-39](file://frontend/components/Statement.tsx#L34-L39)

## Architecture Overview
The flow is intentionally simple:
1. A section mounts and attaches the ref from useReveal.
2. The hook checks if the element is already visible; if so, it sets shown to true immediately.
3. Otherwise, it creates an IntersectionObserver with a configured threshold and optional rootMargin.
4. On intersection, it sets shown to true and disconnects the observer.
5. Components render children with either a hidden class or an animation class based on the reveal flag.
6. CSS animations handle all motion; the hook never touches styles directly.

```mermaid
sequenceDiagram
participant Comp as "Section Component"
participant Hook as "useReveal"
participant IO as "IntersectionObserver"
participant CSS as "CSS Keyframes"
Comp->>Hook : Mount with ref
Hook->>Hook : Check reduced motion / IO availability
alt Already in view
Hook-->>Comp : reveal = true
else Not in view
Hook->>IO : observe(ref)
IO-->>Hook : entry.isIntersecting
Hook-->>Comp : reveal = true
end
Comp->>CSS : Apply animate-* + delay
CSS-->>User : Smooth reveal animation
```

**Diagram sources**
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)
- [globals.css:26-285](file://frontend/app/globals.css#L26-L285)

## Detailed Component Analysis

### useReveal Hook
Responsibilities:
- Provide a stable ref for the observed element
- Track readiness and shown state
- Short-circuit for reduced motion or missing IntersectionObserver
- Immediately reveal if the element is already within the viewport
- Create and manage an IntersectionObserver with threshold and rootMargin
- Disconnect observer on cleanup

Complexity:
- Time complexity per observation event is O(1)
- Space complexity is O(1) beyond the single observer instance

Optimization notes:
- Uses getBoundingClientRect once to avoid observer callbacks for already-visible content
- Disables observer after first intersection to prevent repeated work
- Threshold and rootMargin allow fine-tuning of trigger timing

Accessibility:
- Honors prefers-reduced-motion by revealing instantly without animation

```mermaid
flowchart TD
Start(["Mount useEffect"]) --> CheckEl["Get element from ref"]
CheckEl --> |Missing| End(["Return early"])
CheckEl --> |Present| CheckReduced{"Reduced motion or no IO?"}
CheckReduced --> |Yes| SetShownTrue["Set ready=true, shown=true"]
CheckReduced --> |No| CheckInView{"Already in viewport?"}
CheckInView --> |Yes| SetShownTrue
CheckInView --> |No| CreateObserver["Create IntersectionObserver"]
CreateObserver --> Observe["observe(element)"]
Observe --> OnIntersect{"entry.isIntersecting?"}
OnIntersect --> |Yes| SetShownTrue
OnIntersect --> |No| Wait["Wait for next entry"]
SetShownTrue --> Cleanup["Cleanup observer on unmount"]
Cleanup --> End
```

**Diagram sources**
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### Commitment Section
Usage pattern:
- Calls useReveal with default threshold
- Defines a local reveal helper that merges extra classes with animate-rise or opacity-0 and applies animationDelay
- Applies reveal props to headings, paragraphs, cards, and decorative elements

Animation integration:
- Children animate with rise keyframe
- Decorative elements use additional animations like glow, scan, bracket, and sweep

```mermaid
classDiagram
class Commitment {
+ref
+reveal(delay, extra)
+render()
}
class useReveal {
+ref
+reveal
}
Commitment --> useReveal : "uses"
```

**Diagram sources**
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)

**Section sources**
- [Commitment.tsx:1-224](file://frontend/components/Commitment.tsx#L1-L224)

### Enquiry Section
Usage pattern:
- Passes a custom threshold of 0.1 to trigger slightly earlier
- Uses the same reveal helper pattern to apply animate-rise and staggered delays
- Integrates form fields and contact rows into the reveal pipeline

Accessibility and UX:
- Form submission opens WhatsApp with prefilled message
- Reveal ensures form and copy appear smoothly as user scrolls

```mermaid
sequenceDiagram
participant Section as "Enquiry"
participant Hook as "useReveal"
participant Child as "Form Row"
Section->>Hook : useReveal(0.1)
Hook-->>Section : ref, reveal
Section->>Child : {...reveal(delay, className)}
Child->>Child : Apply animate-rise + delay
Note over Child : Animation runs when reveal becomes true
```

**Diagram sources**
- [Enquiry.tsx:88-124](file://frontend/components/Enquiry.tsx#L88-L124)
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

### Statement Section
Usage pattern:
- Uses default threshold
- Applies reveal to headline lines, dividers, paragraphs, and framed crest container
- Combines reveal with text-shimmer and flame color utilities

Visual consistency:
- Shared animations (glow, scan, bracket, orbit-slow) create cohesive branding

**Section sources**
- [Statement.tsx:1-193](file://frontend/components/Statement.tsx#L1-L193)

### Experience and WhyHunterz Sections
Both follow the same pattern:
- Import useReveal
- Bind ref to section root
- Use reveal helper to conditionally apply animate-rise and staggered delays
- Combine with hover transitions and ambient animations

These examples demonstrate how reusable reveal logic scales across multiple sections without duplicating observer code.

**Section sources**
- [Experience.tsx:1-200](file://frontend/components/Experience.tsx#L1-L200)
- [WhyHunterz.tsx:1-200](file://frontend/components/WhyHunterz.tsx#L1-L200)

### Hero Section
The hero uses animate-rise directly on top-level elements without the hook, demonstrating that the same CSS animation can be applied statically where scroll detection is not required.

**Section sources**
- [Hero.tsx:215-315](file://frontend/components/Hero.tsx#L215-L315)

## Dependency Analysis
- Components depend on useReveal for scroll-triggered behavior
- useReveal depends on browser APIs: IntersectionObserver and matchMedia
- All components depend on globals.css for keyframes and reduced-motion overrides
- Tailwind utilities compose classes like animate-rise, opacity-0, and transition utilities

```mermaid
graph LR
Commitment["Commitment.tsx"] --> useReveal["useReveal.ts"]
Enquiry["Enquiry.tsx"] --> useReveal
Statement["Statement.tsx"] --> useReveal
Experience["Experience.tsx"] --> useReveal
WhyHunterz["WhyHunterz.tsx"] --> useReveal
Hero["Hero.tsx"] --> CSS["globals.css"]
useReveal --> CSS
```

**Diagram sources**
- [Commitment.tsx:1-224](file://frontend/components/Commitment.tsx#L1-L224)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Statement.tsx:1-193](file://frontend/components/Statement.tsx#L1-L193)
- [Experience.tsx:1-200](file://frontend/components/Experience.tsx#L1-L200)
- [WhyHunterz.tsx:1-200](file://frontend/components/WhyHunterz.tsx#L1-L200)
- [Hero.tsx:215-315](file://frontend/components/Hero.tsx#L215-L315)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:12-285](file://frontend/app/globals.css#L12-L285)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:12-285](file://frontend/app/globals.css#L12-L285)

## Performance Considerations
- Compositor-friendly properties: Animations primarily use transform and opacity, which are handled by the GPU compositor and avoid layout/paint.
- Single observer per section: Each section observes only its own root element; observers disconnect after first intersection.
- Immediate reveal for in-view elements: Avoids unnecessary observer callbacks during mid-page reloads.
- Staggered delays via inline styles: Keeps JavaScript out of the animation frame loop.
- Reduced motion: Collapses animation duration and iteration count globally for users who prefer reduced motion.

Recommendations:
- Keep thresholds modest (0.1–0.2) to balance early triggers and performance
- Prefer transform and opacity for new animations
- Avoid animating expensive properties like width, height, or box-shadow in long-running loops
- Use will-change sparingly; rely on compositor optimization for transform and opacity

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Elements never animate:
  - Ensure the section root has the ref attached
  - Verify the element is actually scrolled into view
  - Check that the reveal helper applies animate-rise when revealed is true
- Animation plays immediately on load:
  - Confirm the element is not initially in viewport; otherwise, the hook sets shown to true immediately
  - If you want delayed reveal, ensure the element starts outside the viewport
- Reduced motion not respected:
  - Verify the global reduced-motion media query is present
  - Ensure your custom animations do not override !important rules
- Inconsistent thresholds:
  - Adjust the threshold passed to useReveal per section needs
  - Remember rootMargin shifts the trigger zone upward by 6%

Debugging steps:
- Inspect the element’s computed styles to confirm animate-rise and animation-delay are applied
- Open DevTools and check IntersectionObserver entries for isIntersecting changes
- Temporarily remove reduced-motion override to confirm animation works normally
- Log the reveal boolean in the component to verify state transitions

**Section sources**
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Conclusion
The animation system combines a minimal, performant React hook with robust CSS animations. useReveal centralizes scroll detection and accessibility handling, while globals.css defines a consistent animation vocabulary. Components stay declarative: they bind refs, compute reveal props, and let CSS handle motion. This separation yields predictable behavior, strong performance, and easy customization across sections.

[No sources needed since this section summarizes without analyzing specific files]