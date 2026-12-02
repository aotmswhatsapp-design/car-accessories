# Scroll Animation System

<cite>
**Referenced Files in This Document**
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [globals.css](file://frontend/app/globals.css)
- [Commitment.tsx](file://frontend/components/Commitment.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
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
This document explains the scroll-triggered animation system built with React and CSS animations. The core is a lightweight hook that uses Intersection Observer to reveal elements as they enter the viewport. Animations are driven by CSS keyframes and Tailwind utilities, while React manages lifecycle events and timing through component props. Accessibility is handled via reduced-motion preferences, ensuring users who prefer less motion still receive a usable experience.

## Project Structure
The scroll animation system spans a small set of focused files:
- A client-side hook that observes visibility and exposes a boolean flag for revealing content.
- Global CSS defining reusable animations and a global reduced-motion override.
- React components that attach the hook to sections and apply reveal classes with staggered delays.

```mermaid
graph TB
subgraph "React Components"
Commitment["Commitment.tsx"]
Enquiry["Enquiry.tsx"]
end
Hook["useReveal.ts"]
Styles["globals.css"]
Commitment --> Hook
Enquiry --> Hook
Commitment --> Styles
Enquiry --> Styles
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [Commitment.tsx:1-224](file://frontend/components/Commitment.tsx#L1-L224)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Core Components
- useReveal hook: Provides a ref and a reveal boolean. It initializes an IntersectionObserver unless the environment lacks support or the user prefers reduced motion. It also handles immediate reveal if the element is already visible on mount.
- CSS animations: Centralized in globals.css, including the primary reveal animation (rise), plus other decorative animations used across the site.
- React components: Use the hook to wire section refs and conditionally apply reveal classes with per-element delays.

Key responsibilities:
- Hook: Observe intersection, manage state transitions, disconnect observers on cleanup.
- CSS: Define keyframes and expose them as theme variables for Tailwind usage.
- Components: Compose reveal behavior with delay-based staggering and ensure markup remains visible before observer readiness.

**Section sources**
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)

## Architecture Overview
The system follows a simple, composable pattern:
- Components call useReveal and attach the returned ref to a container element.
- The hook sets up an IntersectionObserver with a threshold and rootMargin.
- When the element intersects, the hook flips a shown flag; components then add the reveal class to children.
- Children animate using CSS keyframes with staggered delays.

```mermaid
sequenceDiagram
participant Comp as "Component (e.g., Commitment)"
participant Hook as "useReveal"
participant IO as "IntersectionObserver"
participant CSS as "CSS Keyframes"
Comp->>Hook : Call useReveal()
Hook->>IO : Create observer with threshold/rootMargin
Hook->>Comp : Return { ref, reveal }
Comp->>Comp : Attach ref to section
Comp->>CSS : Apply reveal class + animation-delay
IO-->>Hook : Entry isIntersecting = true
Hook->>Comp : Set shown = true
CSS-->>Comp : Animate children with rise
Hook->>IO : Disconnect after first reveal
```

**Diagram sources**
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)

## Detailed Component Analysis

### useReveal Hook
The hook encapsulates all scroll-trigger logic:
- Returns a ref and a reveal boolean.
- If IntersectionObserver is unavailable or reduced motion is preferred, it immediately marks the element as revealed.
- If the element is already within the viewport on mount, it reveals immediately without waiting for observer callbacks.
- Otherwise, it creates an observer with a configurable threshold and negative bottom margin to trigger slightly before full entry.
- On first intersection, it sets shown to true and disconnects the observer to avoid repeated work.
- Cleanup disconnects the observer on unmount.

```mermaid
flowchart TD
Start(["Mount"]) --> CheckEnv["Check IntersectionObserver availability<br/>and prefers-reduced-motion"]
CheckEnv --> |Unavailable or Reduced Motion| Immediate["Set ready=true, shown=true"]
CheckEnv --> |Available| CheckVisible["Compute getBoundingClientRect()"]
CheckVisible --> Visible{"Already in viewport?"}
Visible --> |Yes| Immediate
Visible --> |No| Setup["Create IntersectionObserver<br/>with threshold and rootMargin"]
Setup --> Observe["Observe element"]
Observe --> Intersect{"Entry.isIntersecting?"}
Intersect --> |Yes| Reveal["Set ready=true, shown=true<br/>Disconnect observer"]
Intersect --> |No| Wait["Wait for next entry"]
Reveal --> End(["Ready"])
Wait --> Intersect
```

**Diagram sources**
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### CSS Animation Layer
The reveal animation is defined as a keyframe and exposed as a theme variable for Tailwind:
- The rise animation fades in and translates upward into place.
- Additional animations (glow, sweep, scan, bracket, etc.) provide decorative effects used throughout components.
- A global reduced-motion media query shortens durations and iteration counts to respect user preferences.

```mermaid
classDiagram
class ThemeAnimations {
"+--animate-rise"
"+--animate-fade"
"+--animate-glow"
"+--animate-sweep"
"+--animate-bracket"
}
class Keyframes {
"+rise(from opacity 0 translateY 26px -> to opacity 1 translateY 0)"
"+fade(from opacity 0 -> to opacity 1)"
"+glow(opacity/scale oscillation)"
"+sweep(translateX/rotate/opacity)"
"+bracket(scale/opacity)"
}
ThemeAnimations --> Keyframes : "uses"
```

**Diagram sources**
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [globals.css:69-96](file://frontend/app/globals.css#L69-L96)
- [globals.css:177-186](file://frontend/app/globals.css#L177-L186)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

**Section sources**
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

### Integration in React Components
Components integrate the hook by:
- Calling useReveal with a threshold when needed.
- Attaching the returned ref to a section element.
- Creating a local reveal helper that applies the reveal class and a per-child animation delay.
- Rendering children with the reveal helper to achieve staggered entrance.

Examples:
- Commitment section: Uses default threshold, applies reveal to headings, paragraphs, cards, and decorative elements with increasing delays.
- Enquiry section: Uses a custom threshold (0.1), applies reveal to contact rows and form fields with staggered delays.

```mermaid
sequenceDiagram
participant Section as "Section Element"
participant Comp as "Component"
participant Hook as "useReveal"
participant Child as "Child Elements"
Comp->>Hook : useReveal(threshold?)
Hook-->>Comp : { ref, reveal }
Comp->>Section : ref={ref}
Comp->>Child : render with reveal(delay, extraClasses)
Note over Child : className includes reveal ? "animate-rise" : "opacity-0"<br/>style.animationDelay = delay ms
Section->>Hook : Intersection observed
Hook-->>Comp : shown = true
Child->>Child : animate-rise with staggered delays
```

**Diagram sources**
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)

**Section sources**
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)

## Dependency Analysis
- useReveal depends on:
  - React hooks (useEffect, useRef, useState).
  - Browser APIs (IntersectionObserver, window.matchMedia, getBoundingClientRect).
- Components depend on:
  - useReveal for visibility detection.
  - Tailwind utilities and global CSS animations for visual effects.
- CSS depends on:
  - Tailwind theme configuration for exposing animation variables.
  - Media queries for accessibility compliance.

```mermaid
graph LR
React["React Hooks"] --> Hook["useReveal.ts"]
Browser["Browser APIs"] --> Hook
Hook --> Commitment["Commitment.tsx"]
Hook --> Enquiry["Enquiry.tsx"]
CSS["globals.css"] --> Commitment
CSS --> Enquiry
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [Commitment.tsx:39-44](file://frontend/components/Commitment.tsx#L39-L44)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [Commitment.tsx:1-224](file://frontend/components/Commitment.tsx#L1-L224)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Performance Considerations
- Minimal re-renders: The hook flips a single boolean once upon intersection, avoiding frequent state updates.
- Early exit paths: If IntersectionObserver is unavailable or reduced motion is preferred, the hook avoids observer setup entirely.
- Immediate reveal for in-viewport elements: Prevents flash by checking bounds on mount and revealing instantly if already visible.
- Observer cleanup: The observer disconnects after first intersection and on unmount, preventing memory leaks.
- CSS-driven motion: All animation frames run on the compositor thread via transform and opacity, reducing layout thrash.
- Staggered delays: Delays are applied via inline styles, keeping JavaScript work minimal during scroll.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- No animation appears:
  - Ensure the section has the ref attached from useReveal.
  - Verify the child elements receive the reveal class and animation-delay style.
  - Confirm the CSS keyframes and theme variables are present in globals.css.
- Animation does not trigger:
  - Check that the element is actually entering the viewport; adjust threshold or rootMargin in useReveal if necessary.
  - Inspect console for missing IntersectionObserver support in older environments.
- Reduced motion not respected:
  - Confirm the global reduced-motion media query exists and overrides animation durations.
  - Ensure the hook’s early path checks prefers-reduced-motion and sets shown to true.
- Flash on initial load:
  - The hook already reveals immediately if the element is in view; verify getBoundingClientRect logic is executing.
- Performance jank on low-end devices:
  - Prefer transform and opacity animations (already used).
  - Reduce heavy blur or large animated areas; keep animation durations reasonable.

**Section sources**
- [useReveal.ts:20-33](file://frontend/components/useReveal.ts#L20-L33)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Conclusion
The scroll-triggered animation system combines a lean Intersection Observer hook with CSS-driven animations and React composition. It prioritizes performance by minimizing JavaScript work during scroll and leveraging compositor-friendly properties. Accessibility is addressed through reduced-motion handling, and the design allows easy extension with custom reveal effects and timing configurations.

[No sources needed since this section summarizes without analyzing specific files]