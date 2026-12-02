# Services Grid Component

<cite>
**Referenced Files in This Document**
- [Services.tsx](file://frontend/components/Services.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [page.tsx](file://frontend/app/page.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [globals.css](file://frontend/app/globals.css)
- [paint-protection-film page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [ceramic-coating page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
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
The Services Grid component renders the main service categories as an interactive, card-based grid on the home page. It provides:
- A responsive photographic wall layout with hover effects and entrance animations
- Navigation to dedicated service pages using Next.js routing
- Accessible labels for screen readers
- Optimized image loading through Next.js Image
- Consistent visual language across sections using shared CSS animations and Tailwind utilities

This document explains how the grid works, how to extend it, and how to maintain performance and accessibility at scale.

## Project Structure
The Services Grid is part of a Next.js application where:
- The home page composes multiple sections, including the Services Grid
- The Services Grid component defines its own data and renders cards
- Each service has a dedicated route under app/services/<slug>/page.tsx
- Shared types for navigation live in lib/services.ts
- Global styles define theme tokens and keyframe animations used by the grid

```mermaid
graph TB
Home["Home Page<br/>app/page.tsx"] --> ServicesGrid["Services Grid<br/>components/Services.tsx"]
ServicesGrid --> ServicePages["Service Pages<br/>app/services/*/page.tsx"]
ServicesGrid --> RevealHook["Scroll Reveal Hook<br/>components/useReveal.ts"]
ServicesGrid --> GlobalCSS["Global Theme & Animations<br/>app/globals.css"]
ServicesGrid --> ServiceTypes["Service Types<br/>lib/services.ts"]
```

**Diagram sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-200](file://frontend/app/globals.css#L1-L200)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)

## Core Components
- Services Grid (components/Services.tsx): Renders the section header, ambient background, and the grid of service cards. It uses a local array of service items and maps them into cards.
- Scroll Reveal Hook (components/useReveal.ts): Provides intersection observer–based reveal behavior with reduced-motion support.
- Global Styles (app/globals.css): Defines color tokens, fonts, and keyframes such as rise, glow, sweep, orbit, and others used by the grid’s hover and entrance effects.
- Service Types (lib/services.ts): Defines a shared type for service links and a list used by navigation components.

Key responsibilities:
- Data-driven rendering of service cards
- Responsive grid layout via Tailwind classes
- Hover interactions via CSS transitions and group modifiers
- Accessibility attributes for images and links
- Integration with Next.js routing for service pages

**Section sources**
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-200](file://frontend/app/globals.css#L1-L200)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Architecture Overview
The Services Grid is a client-side React component that:
- Uses useReveal to trigger entrance animations when scrolled into view
- Maps over a static array of services to render cards
- Renders either a Next.js Link or a standard anchor based on whether the href points to a service page
- Leverages Next.js Image for optimized image loading with responsive sizes
- Applies hover effects through Tailwind group states and global keyframes

```mermaid
sequenceDiagram
participant User as "User"
participant Home as "Home Page"
participant Grid as "Services Grid"
participant Hook as "useReveal"
participant Router as "Next.js Router"
participant Page as "Service Page"
User->>Home : Load home page
Home->>Grid : Render <Services />
Grid->>Hook : Initialize reveal logic
Hook-->>Grid : revealed = true when visible
Grid->>Grid : Map services to cards
User->>Grid : Hover card
Grid-->>User : Show hover effects (scale, shine, bloom)
User->>Grid : Click card
alt Internal service page
Grid->>Router : Navigate to /services/<slug>
Router-->>Page : Render service page
else External link
Grid->>Router : Open href
end
```

**Diagram sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Services.tsx:79-231](file://frontend/components/Services.tsx#L79-L231)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

## Detailed Component Analysis

### Services Grid Component
Responsibilities:
- Define the service data structure locally for the grid
- Render a responsive grid with Tailwind classes
- Provide hover effects and entrance animations
- Ensure accessible labels and semantic markup
- Route users to service-specific pages

Data model for service items:
- index: string — displayed as a small chip on each card
- title: string — primary label shown below the image
- category: string — smaller uppercase label above the title
- image: string — path to the service image asset
- alt: string — descriptive text for screen readers
- href: string — destination URL for the card

Rendering behavior:
- Cards are wrapped in either a Next.js Link or an anchor depending on whether the href targets a service page
- Images use fill sizing and responsive sizes for optimal delivery
- Hover effects include:
  - Image scale and opacity transition
  - Shine wipe effect
  - Bloom overlay
  - Top ignition line animation
  - Orbiting arrow ring around the action icon

Accessibility:
- Images have descriptive alt text
- Links have aria-labels describing the action
- Decorative elements use aria-hidden
- Ambient background layers are non-interactive and hidden from assistive tech

Responsive behavior:
- Single column on small screens
- Two columns on medium screens
- Four columns on large screens
- Card aspect ratio remains consistent via aspect-[4/3]

Entrance animations:
- useReveal triggers a fade-up animation per card with staggered delays
- Reduced motion preference is respected by the hook

```mermaid
flowchart TD
Start(["Render Services Grid"]) --> Init["Initialize useReveal"]
Init --> Visible{"Section visible?"}
Visible --> |Yes| Reveal["Apply reveal state"]
Visible --> |No| Wait["Wait for intersection"]
Reveal --> Map["Map services to cards"]
Wait --> Map
Map --> Loop{"For each service"}
Loop --> Decide{"Is href a service page?"}
Decide --> |Yes| Link["Wrap card in Next.js Link"]
Decide --> |No| Anchor["Wrap card in anchor"]
Link --> Image["Render optimized Image"]
Anchor --> Image
Image --> Effects["Apply hover effects"]
Effects --> End(["Card ready"])
```

**Diagram sources**
- [Services.tsx:79-231](file://frontend/components/Services.tsx#L79-L231)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

**Section sources**
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [Services.tsx:79-231](file://frontend/components/Services.tsx#L79-L231)

### Scroll Reveal Hook
Behavior:
- Observes the section element using IntersectionObserver
- Sets a boolean state to reveal content once visible
- Immediately reveals if already in viewport during hydration
- Respects prefers-reduced-motion by skipping animations
- Disconnects observer after first reveal to avoid unnecessary work

Integration:
- The Services Grid passes a ref to the section and uses the returned reveal helper to apply animated classes and staggered delays

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### Global Styles and Animations
Theme tokens:
- Ink palette for dark backgrounds
- Flame palette for accents and highlights
- Font families for sans and display typography

Animations used by the grid:
- rise: entrance animation for cards
- glow: ambient background pulsation
- sweep: shine wipe effect across cards
- orbit/orbit-slow: rotating decorative rings around action icons

These are defined in globals.css and referenced via Tailwind utility classes.

**Section sources**
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)
- [globals.css:49-123](file://frontend/app/globals.css#L49-L123)

### Service Pages and Routing
Each service has a dedicated page under app/services/<slug>/page.tsx. These pages:
- Import their own set of section components
- Provide metadata for SEO and social sharing
- Include structured data (JSON-LD) for search engines
- Render an enquiry form preselected with the service name

Examples:
- Paint Protection Film page
- Ceramic Coating page

Routing:
- The Services Grid navigates to these pages via Next.js Link when the href starts with "/"
- External links open in the same tab via anchor tags

**Section sources**
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [ceramic-coating page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)

## Dependency Analysis
The Services Grid depends on:
- Next.js Image for optimized images
- Next.js Link for internal navigation
- useReveal hook for scroll-triggered animations
- Tailwind utility classes for layout and styling
- Global CSS for custom animations and theme tokens

Shared types:
- lib/services.ts defines ServiceLink and a central list used by navigation components. The Services Grid currently maintains its own local array for richer fields like image and alt.

```mermaid
graph LR
ServicesGrid["Services Grid<br/>components/Services.tsx"] --> NextImage["Next.js Image"]
ServicesGrid --> NextLink["Next.js Link"]
ServicesGrid --> UseReveal["useReveal Hook"]
ServicesGrid --> Tailwind["Tailwind Utilities"]
ServicesGrid --> GlobalCSS["Global Animations"]
ServicesGrid --> ServicePages["Service Pages"]
NavLinks["Navigation Links<br/>lib/services.ts"] --> ServicePages
```

**Diagram sources**
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Performance Considerations
Optimization strategies implemented:
- Image optimization:
  - Uses Next.js Image with fill and responsive sizes to serve appropriately sized assets
  - Reduces bandwidth and improves load times on mobile devices
- Animation efficiency:
  - Entrance animations are triggered only once via IntersectionObserver
  - Reduced motion preference disables animations automatically
- Layout stability:
  - Fixed aspect ratio prevents layout shifts while images load
- Rendering simplicity:
  - Small static dataset avoids heavy computation

Recommendations for large service lists:
- Virtualize or paginate the grid to limit DOM nodes
- Lazy-load images beyond the initial viewport
- Extract service data to a centralized store or API endpoint
- Debounce or throttle any future scroll-based interactions
- Consider code splitting per service page to reduce initial bundle size

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Images not appearing:
  - Verify image paths exist under public/services/*
  - Ensure file names match exactly
- Animations not triggering:
  - Check that the section is within the viewport
  - Confirm IntersectionObserver is available and not blocked
  - Validate that prefers-reduced-motion is not unexpectedly enabled
- Links not navigating:
  - For internal routes, ensure href matches a valid Next.js route
  - For external links, verify the target URL is correct
- Accessibility warnings:
  - Ensure every image has meaningful alt text
  - Confirm decorative elements use aria-hidden
  - Verify links have descriptive aria-labels

**Section sources**
- [Services.tsx:153-175](file://frontend/components/Services.tsx#L153-L175)
- [Services.tsx:212-231](file://frontend/components/Services.tsx#L212-L231)
- [useReveal.ts:20-48](file://frontend/components/useReveal.ts#L20-L48)

## Conclusion
The Services Grid component delivers a polished, accessible, and performant presentation of service categories. It combines a responsive grid layout, rich hover effects, and seamless navigation to service pages. By following the patterns outlined here, you can extend the grid, customize card appearances, and integrate new services while maintaining consistency and quality.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Adding a New Service
Steps:
- Add a new entry to the local services array in the Services Grid component with index, title, category, image, alt, and href
- Create a corresponding service page under app/services/<slug>/page.tsx
- Update metadata and JSON-LD on the new page
- Add the image asset under public/services/

Example references:
- Services Grid data mapping: [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- Service page example: [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

**Section sources**
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

### Customizing Card Appearance
Approaches:
- Adjust hover effects by modifying Tailwind classes on the card container and image
- Change colors using theme tokens defined in globals.css
- Modify entrance animations by updating delay values passed to the reveal helper
- Replace the default action icon with a different SVG or component

References:
- Card hover and effects: [Services.tsx:145-208](file://frontend/components/Services.tsx#L145-L208)
- Theme tokens and animations: [globals.css:12-48](file://frontend/app/globals.css#L12-L48), [globals.css:49-123](file://frontend/app/globals.css#L49-L123)

**Section sources**
- [Services.tsx:145-208](file://frontend/components/Services.tsx#L145-L208)
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)
- [globals.css:49-123](file://frontend/app/globals.css#L49-L123)

### Integrating With Routing Systems
Guidelines:
- Use Next.js Link for internal service pages
- Use anchor tags for external destinations
- Keep href values aligned with your routing strategy
- Maintain consistent aria-labels for all clickable cards

References:
- Conditional rendering of Link vs anchor: [Services.tsx:212-231](file://frontend/components/Services.tsx#L212-L231)
- Service page examples: [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82), [ceramic-coating page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)

**Section sources**
- [Services.tsx:212-231](file://frontend/components/Services.tsx#L212-L231)
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [ceramic-coating page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)