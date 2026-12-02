# Performance Optimization

<cite>
**Referenced Files in This Document**
- [next.config.ts](file://frontend/next.config.ts)
- [package.json](file://frontend/package.json)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [globals.css](file://frontend/app/globals.css)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [Reach.tsx](file://frontend/components/Reach.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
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
This document explains the performance optimization strategies implemented across the Hunterz Car Accessories website. It covers development and production build optimizations with Turbopack, image optimization using Next.js Image, bundle size considerations, code splitting, CSS-in-JS animations driven by Intersection Observer for scroll-triggered effects, loading and lazy-loading strategies, asset optimization techniques, performance monitoring approaches, Core Web Vitals optimization, caching strategies, and guidelines to maintain optimal site performance as the application grows.

## Project Structure
The frontend is a Next.js 16 application using React 19 and Tailwind CSS v4. Key performance-related configuration lives in next.config.ts and package.json. The UI leverages client components for interactive behaviors such as scroll-driven animations and navigation state. Images are loaded via the Next.js Image component with priority hints where appropriate. Global styles define keyframe animations used throughout the site.

```mermaid
graph TB
A["Next Config<br/>next.config.ts"] --> B["Turbopack Rules<br/>Tailwind CSS loader"]
C["Package Scripts<br/>package.json"] --> D["Dev: next dev"]
C --> E["Build: next build"]
F["Root Layout<br/>app/layout.tsx"] --> G["Global Styles<br/>app/globals.css"]
H["Client Components"] --> I["Hero.tsx"]
H --> J["Navbar.tsx"]
H --> K["Reach.tsx"]
L["Scroll Reveal Hook<br/>components/useReveal.ts"] --> M["Sections with reveal"]
```

**Diagram sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [globals.css:36-235](file://frontend/app/globals.css#L36-L235)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Reach.tsx:1-28](file://frontend/components/Reach.tsx#L1-L28)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)

## Core Components
- Turbopack integration for faster development builds and optimized CSS processing via Tailwind’s Turbopack loader.
- Partial prefetching and component caching enabled in Next.js config to improve navigation and runtime performance.
- Scroll-triggered animations powered by a lightweight Intersection Observer hook that flips a boolean once and delegates motion to CSS classes.
- Image optimization through Next.js Image with priority hints for above-the-fold assets and responsive sizing.
- Global CSS keyframes and animation variables used across components to keep JS minimal during animations.

**Section sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:36-235](file://frontend/app/globals.css#L36-L235)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)

## Architecture Overview
The performance architecture centers on three pillars:
- Build-time and dev-time acceleration (Turbopack + Tailwind loader).
- Runtime efficiency (component caching, partial prefetching, minimal JS animations).
- Asset delivery (optimized images, responsive sizes, priority hints).

```mermaid
graph TB
subgraph "Build & Dev"
N["next.config.ts"]
P["package.json scripts"]
T["Turbopack + Tailwind CSS loader"]
end
subgraph "Runtime"
L["app/layout.tsx"]
G["app/globals.css"]
R["components/useReveal.ts"]
H["components/Hero.tsx"]
Na["components/Navbar.tsx"]
end
N --> T
P --> N
L --> G
H --> R
Na --> R
```

**Diagram sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [globals.css:36-235](file://frontend/app/globals.css#L36-L235)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

## Detailed Component Analysis

### Turbopack Configuration and Build Optimizations
- Development:
  - Turbopack rules configure Tailwind CSS processing via @tailwindcss/turbopack for fast rebuilds.
  - Scripts expose standard Next.js commands for dev, build, and start.
- Production:
  - cacheComponents and partialPrefetching are enabled to reduce redundant work and speed up navigation.
  - Tailwind CSS is processed efficiently at build time through the configured Turbopack rule.

```mermaid
flowchart TD
Start(["Dev/Build Entry"]) --> CheckConfig["Read next.config.ts"]
CheckConfig --> EnableFeatures["Enable cacheComponents<br/>and partialPrefetching"]
EnableFeatures --> TurbopackRules["Apply Turbopack rules<br/>for *.css -> @tailwindcss/turbopack"]
TurbopackRules --> RunScripts["Run npm scripts from package.json"]
RunScripts --> End(["Faster Builds / Dev"])
```

**Diagram sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [package.json:1-29](file://frontend/package.json#L1-L29)

**Section sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [package.json:1-29](file://frontend/package.json#L1-L29)

### Image Optimization Strategy
- Hero section uses Next.js Image with priority for critical hero imagery and responsive sizes to avoid layout shifts and reduce bandwidth.
- Navbar logo also uses priority to ensure brand visibility on first paint.
- Alt text and semantic structure support accessibility while optimizing perceived performance.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "Hero.tsx"
participant Img as "Next.js Image"
participant CDN as "Asset Delivery"
User->>Page : Load page
Page->>Img : Render <Image priority ... />
Img->>CDN : Request optimized asset(s)
CDN-->>Img : Return optimized image(s)
Img-->>Page : Paint above-the-fold content
Page-->>User : Visible hero with minimal CLS
```

**Diagram sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

### Scroll-Triggered Animations with Intersection Observer
- useReveal hook sets up an IntersectionObserver with a threshold and rootMargin, immediately revealing if already in view, and gracefully degrades when reduced-motion is preferred or observer is unavailable.
- Motion is delegated to CSS classes (e.g., animate-rise), keeping JS minimal after initial state flip.
- Components like Reach and service sections apply the hook to trigger animations as users scroll.

```mermaid
flowchart TD
Init(["Mount Section"]) --> CheckIO["Check IntersectionObserver availability"]
CheckIO --> |Unavailable| ForceShow["Set shown = true"]
CheckIO --> |Available| CheckRect["Measure element rect"]
CheckRect --> InView{"In viewport?"}
InView --> |Yes| SetShown["Set shown = true"]
InView --> |No| Observe["Create IntersectionObserver"]
Observe --> Intersect{"Intersecting?"}
Intersect --> |Yes| SetShown
Intersect --> |No| Wait["Wait for intersection"]
SetShown --> ApplyCSS["Apply CSS classes for animation"]
ForceShow --> ApplyCSS
ApplyCSS --> Done(["Animation runs in CSS"])
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:36-235](file://frontend/app/globals.css#L36-L235)
- [Reach.tsx:1-28](file://frontend/components/Reach.tsx#L1-L28)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:36-235](file://frontend/app/globals.css#L36-L235)
- [Reach.tsx:1-28](file://frontend/components/Reach.tsx#L1-L28)

### Navigation and Interaction Performance
- Navbar uses requestAnimationFrame-throttled scroll listeners and passive event handlers to minimize main-thread work.
- Active section detection computes only necessary DOM queries and updates state sparingly.
- Mobile panel locks body scroll when open and restores it on close, preventing layout thrash.

```mermaid
sequenceDiagram
participant Nav as "Navbar.tsx"
participant Win as "Window"
participant DOM as "DOM"
Win->>Nav : scroll event (passive)
Nav->>Nav : rAF update()
Nav->>DOM : Measure header height and sections
Nav->>Nav : Update activeId state
Nav-->>Win : render minimal diff
```

**Diagram sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

### Code Splitting and Bundle Size Considerations
- Client-only components are marked with "use client" to enable granular code splitting for interactive features (animations, navigation state).
- Service pages under app/services are organized per feature, encouraging route-level code splitting.
- Avoid heavy third-party libraries; rely on CSS animations and small hooks to keep bundles lean.

[No sources needed since this section provides general guidance]

### Loading Strategies and Lazy Loading
- Above-the-fold images use priority to prioritize critical rendering path.
- Non-critical images and off-screen content benefit from Intersection Observer-based reveal patterns.
- Use responsive sizes and intrinsic dimensions to prevent layout shifts and improve LCP.

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### Asset Optimization Techniques
- Tailwind CSS is processed via Turbopack for efficient builds and minimal CSS output.
- Global keyframes and animation variables centralize motion definitions, reducing duplication and enabling reuse without extra JS.
- Prefer CSS transforms and opacity for animations to leverage compositor benefits.

**Section sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [globals.css:36-235](file://frontend/app/globals.css#L36-L235)

### Performance Monitoring Approaches
- Visual verification scripts capture screenshots and evaluate computed styles to validate animations and layout across devices.
- Reports include metrics such as element counts, opacities, and animation states to ensure consistency.

[No sources needed since this section provides general guidance]

### Core Web Vitals Optimization
- LCP: Prioritize hero images and critical fonts; avoid large blocking resources.
- CLS: Provide explicit width/height and sizes for images; avoid dynamic layout changes.
- INP: Throttle scroll handlers with rAF and passive listeners; keep animations in CSS.

[No sources needed since this section provides general guidance]

### Caching Strategies
- Enable component caching and partial prefetching in Next.js config to reduce redundant work and accelerate navigation.
- Leverage browser caching for static assets; ensure proper HTTP headers for long-lived assets.

**Section sources**
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)

### Guidelines for Maintaining Optimal Site Performance
- Keep interactive logic in small, focused client components; prefer CSS animations.
- Use Intersection Observer for off-screen reveals; avoid heavy JS loops.
- Monitor bundle size and tree-shake unused dependencies.
- Validate performance with visual reports and Core Web Vitals dashboards.
- Review new assets for size and format; prefer modern formats and responsive variants.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The project’s performance-critical dependencies include Next.js, React, Tailwind CSS, and the Turbopack adapter for CSS processing. Scripts orchestrate dev/build/start workflows.

```mermaid
graph LR
P["package.json"] --> N["next"]
P --> R["react / react-dom"]
P --> TW["@tailwindcss/postcss / tailwindcss"]
P --> TP["@tailwindcss/turbopack"]
N --> CFG["next.config.ts"]
CFG --> RULES["Turbopack CSS rules"]
```

**Diagram sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)

## Performance Considerations
- Prefer CSS animations over JS-driven motion; use Intersection Observer to toggle classes.
- Use Next.js Image with priority for critical assets and sizes for responsiveness.
- Keep scroll handlers lightweight with passive listeners and rAF throttling.
- Enable component caching and partial prefetching to improve navigation performance.
- Centralize animations in global CSS to reduce duplication and improve reusability.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- If animations do not trigger:
  - Verify IntersectionObserver availability and reduced-motion preferences in the reveal hook.
  - Ensure elements have correct refs and IDs for observers.
- If images cause layout shifts:
  - Confirm width/height and sizes attributes are set appropriately.
  - Check priority usage for above-the-fold content.
- If builds are slow:
  - Confirm Turbopack rules are applied for CSS and Tailwind is correctly configured.
  - Validate that cacheComponents and partialPrefetching are enabled.

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)

## Conclusion
The Hunterz Car Accessories website applies a cohesive set of performance optimizations: Turbopack-accelerated builds with Tailwind CSS, strategic image prioritization, minimal JS animations driven by Intersection Observer, and thoughtful navigation interactions. These practices collectively improve load times, interactivity, and visual stability. As the application grows, continue to favor CSS animations, lazy reveal patterns, and careful asset management to sustain high performance.