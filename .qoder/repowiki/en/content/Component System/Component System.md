# Component System

<cite>
**Referenced Files in This Document**
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [CeramicHero.tsx](file://frontend/components/ceramic/CeramicHero.tsx)
- [WheelsHero.tsx](file://frontend/components/wheels/WheelsHero.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [AccessoriesBenefits.tsx](file://frontend/components/accessories/AccessoriesBenefits.tsx)
- [CeramicBenefits.tsx](file://frontend/components/ceramic/CeramicBenefits.tsx)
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
This document explains the component system architecture used across the application. It covers:
- The organization pattern for shared components and service-specific components
- The component lifecycle, prop interfaces, and event handling patterns
- The scroll-triggered animation system built with Intersection Observer
- Guidelines for creating new components following established patterns
- Examples of composition and reusability strategies used throughout the app

The goal is to make the system understandable for both technical and non-technical readers while providing precise references to source files.

## Project Structure
The frontend uses a Next.js App Router layout with:
- Shared UI components under `frontend/components` (e.g., Navbar, Hero, Enquiry, Footer)
- Service-specific sections grouped by feature folders (e.g., `accessories`, `ceramic`, `wheels`)
- A single root layout that injects global fonts and the WhatsApp floating button
- A home page that composes shared sections into a long-scrolling landing page
- Dedicated service pages that compose per-service sections and reuse shared components like Navbar and Enquiry

```mermaid
graph TB
subgraph "App Shell"
L["Root Layout<br/>app/layout.tsx"]
H["Home Page<br/>app/page.tsx"]
end
subgraph "Shared Components"
N["Navbar<br/>components/Navbar.tsx"]
HE["Hero<br/>components/Hero.tsx"]
E["Enquiry<br/>components/Enquiry.tsx"]
F["Footer<br/>components/Footer.tsx"]
UR["useReveal hook<br/>components/useReveal.ts"]
end
subgraph "Service Pages"
SP["Car Accessories Page<br/>app/services/car-accessories/page.tsx"]
end
subgraph "Service Sections"
AH["AccessoriesHero<br/>components/accessories/AccessoriesHero.tsx"]
AB["AccessoriesBenefits<br/>components/accessories/AccessoriesBenefits.tsx"]
CH["CeramicHero<br/>components/ceramic/CeramicHero.tsx"]
CB["CeramicBenefits<br/>components/ceramic/CeramicBenefits.tsx"]
WH["WheelsHero<br/>components/wheels/WheelsHero.tsx"]
end
L --> H
H --> N
H --> HE
H --> E
H --> F
SP --> N
SP --> AH
SP --> AB
SP --> E
SP --> F
AH --> UR
AB --> UR
CH --> UR
CB --> UR
WH --> UR
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-L159)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-L161)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

## Core Components
Key shared components and their responsibilities:
- Navbar: Fixed navigation with active section detection, services dropdown, mobile panel, and anchor scrolling behavior.
- Hero: Landing hero with ambient visuals, animated stats, and marquee lists.
- Enquiry: Contact form that composes a message and opens WhatsApp; supports preselecting a service via props.
- Footer: Global footer with explore links, services list, contact details, and social links.
- useReveal: Client-side hook that reveals elements on scroll using Intersection Observer.

Prop interfaces and event patterns:
- Enquiry accepts an optional `defaultService` prop to prefill the service field.
- Event handlers are defined inline or as closures within components, updating local state and triggering side effects (e.g., opening WhatsApp).
- Scroll-driven behaviors use requestAnimationFrame throttling and passive listeners where appropriate.

Accessibility and UX:
- Skip-to-content link in Navbar.
- aria attributes for expanded states, labels, and current location.
- Reduced motion support checked before running animations.

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Architecture Overview
The application follows a layered composition model:
- Root layout sets up global fonts and wraps content with a floating WhatsApp button.
- Home page composes shared sections in a fixed order.
- Service pages import per-service sections and compose them alongside shared Navbar, Enquiry, and Footer.
- Shared hooks and utilities (like useReveal) provide consistent scroll-triggered reveal behavior across sections.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Layout as "Root Layout"
participant Home as "Home Page"
participant Navbar as "Navbar"
participant Hero as "Hero"
participant Enq as "Enquiry"
participant Footer as "Footer"
Browser->>Layout : Render app shell
Layout-->>Home : Provide children
Home->>Navbar : Mount navbar
Home->>Hero : Mount hero
Home->>Enq : Mount enquiry
Home->>Footer : Mount footer
Navbar->>Navbar : Track scroll & active section
Enq->>Enq : Handle form submit -> open WhatsApp
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

## Detailed Component Analysis

### useReveal Hook (Scroll-Triggered Reveal)
Purpose:
- Provides a ref and a boolean reveal flag based on Intersection Observer.
- Ensures immediate visibility if already in view or when reduced motion is preferred.
- Disables observer when unsupported or when user prefers reduced motion.

Lifecycle:
- On mount, checks element presence and environment.
- If already visible, sets ready and shown immediately.
- Creates an IntersectionObserver with threshold and rootMargin.
- Sets initial hidden state, observes the element, and disconnects on unmount.

Usage:
- Components pass the returned ref to the root element and conditionally apply CSS classes based on the reveal flag.

```mermaid
flowchart TD
Start(["Mount"]) --> CheckEl["Check element exists"]
CheckEl --> |No| End(["Return null ref"])
CheckEl --> |Yes| CheckEnv{"IntersectionObserver available<br/>and reduced motion off?"}
CheckEnv --> |No| Immediate["Set ready=true, shown=true"]
CheckEnv --> |Yes| InView{"Already in viewport?"}
InView --> |Yes| Immediate
InView --> |No| Observe["Create IntersectionObserver<br/>observe element"]
Observe --> SetHidden["Set ready=true, shown=false"]
SetHidden --> Intersect{"Entry intersects?"}
Intersect --> |Yes| Show["Set shown=true<br/>disconnect observer"]
Intersect --> |No| Wait["Wait for intersection"]
Show --> End
Wait --> Intersect
Immediate --> End
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### Navbar Component
Responsibilities:
- Fixed header that transitions from transparent to solid on scroll.
- Active section highlighting on the home page.
- Services dropdown with hover/focus management and keyboard support.
- Mobile panel with accordion-style services list and body scroll lock.
- Anchor navigation with exact offset calculation and smooth scrolling respecting reduced motion.

Event Handling:
- Scroll listener updates scrolled state using requestAnimationFrame.
- Escape key closes panels.
- Pointer events manage dropdown open/close with a short delay to allow interaction.
- Route changes close menus and reset scroll position.

Accessibility:
- aria-expanded, aria-controls, aria-current, and skip-to-content link.
- Keyboard navigation for Escape and focus management.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar"
participant Window as "Window"
participant DOM as "DOM Sections"
User->>Nav : Click anchor link
Nav->>Nav : goTo(id)
Nav->>DOM : findSection(id)
DOM-->>Nav : Target element or null
alt Found
Nav->>Window : scrollTo({ top, behavior })
Nav->>Nav : Update URL hash
else Not found
Nav-->>User : Let default link behavior run
end
```

**Diagram sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

### Hero Component
Responsibilities:
- Renders the landing hero with ambient backgrounds, animated sparks, orbiting rings, and text-safe gradients.
- Implements a scroll-scrubbed depth effect by writing a CSS custom property during scroll.
- Includes animated stats with a count-up helper and marquee lists for services and brands.

Animation Patterns:
- Uses CSS animations (`animate-rise`, `animate-marquee`, etc.) with staggered delays.
- Respects `prefers-reduced-motion` for animations and interactions.

Composition:
- Self-contained section with internal helpers (e.g., CountUp) and data arrays.

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)

### Enquiry Component
Props:
- `defaultService?: string`: Preselects the service field when rendered on a dedicated service page.

Event Handling:
- Form submission prevents default, composes a message, and opens WhatsApp in a new tab with security flags.

Reveal Integration:
- Uses `useReveal` to animate entrance of the entire section and its child elements.

Accessibility:
- Labels, required fields, and clear instructions.

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

### Footer Component
Responsibilities:
- Displays brand info, explore links, services list, contact details, and social links.
- Includes a closing CTA row and back-to-top link.

Data Organization:
- Static arrays define explore and services links.
- Icon component renders SVGs based on name prop.

Caching:
- Marked as server component with cache directive for performance.

**Section sources**
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

### Service-Specific Components Pattern
Each service folder contains a set of sections following a consistent structure:
- Hero: Above-the-fold introduction with breadcrumb, headline, copy, CTAs, specs grid, and visual card.
- Benefits: Six benefit cards with reveal-on-scroll and hover effects.
- Additional sections (e.g., Process, Compare, Fit, Care, FAQ, Local) follow similar patterns.

Examples:
- AccessoriesHero, CeramicHero, WheelsHero share identical structural patterns but differ in content and imagery.
- AccessoriesBenefits and CeramicBenefits demonstrate the reusable benefits card pattern with useReveal integration.

```mermaid
classDiagram
class AccessoriesHero {
+render()
}
class CeramicHero {
+render()
}
class WheelsHero {
+render()
}
class AccessoriesBenefits {
+render()
}
class CeramicBenefits {
+render()
}
class useReveal {
+ref
+reveal
}
AccessoriesBenefits --> useReveal : "uses"
CeramicBenefits --> useReveal : "uses"
AccessoriesHero <.. AccessoriesBenefits : "composed on page"
CeramicHero <.. CeramicBenefits : "composed on page"
WheelsHero <.. AccessoriesBenefits : "pattern similarity"
```

**Diagram sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-L159)
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-L161)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-L159)
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-L161)

### Service Page Composition Example
The Car Accessories service page demonstrates how per-service sections are composed alongside shared components:
- Imports Navbar, Footer, Enquiry, and all Accessories sections.
- Defines metadata and structured data for SEO.
- Composes sections in a logical flow: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local, then Enquiry.

```mermaid
sequenceDiagram
participant Page as "Car Accessories Page"
participant Navbar as "Navbar"
participant Sections as "Accessories Sections"
participant Enq as "Enquiry"
participant Footer as "Footer"
Page->>Navbar : Mount
Page->>Sections : Mount Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local
Page->>Enq : Mount with defaultService="Car Accessories"
Page->>Footer : Mount
```

**Diagram sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)

**Section sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)

## Dependency Analysis
Centralized service links ensure consistency between the Navbar’s dropdown and the Footer’s services list:
- `serviceLinks` defines index, label, category, and href for each service.
- Both Navbar and Footer consume this array to avoid drift.

```mermaid
graph LR
SL["serviceLinks<br/>lib/services.ts"] --> NAV["Navbar<br/>components/Navbar.tsx"]
SL --> FOOT["Footer<br/>components/Footer.tsx"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

## Performance Considerations
- Use Intersection Observer for scroll-triggered animations to avoid heavy scroll calculations.
- Respect `prefers-reduced-motion` to disable animations for users who prefer reduced motion.
- Throttle scroll handlers with requestAnimationFrame to minimize layout thrashing.
- Prefer CSS animations for visual effects to leverage GPU acceleration.
- Keep above-the-fold animations pure CSS to avoid waiting for observers.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Elements not revealing: Ensure the root element has the ref from `useReveal` and that the section is scrollable into view.
- Animations not starting: Verify IntersectionObserver availability and that reduced motion is not enabled.
- Navbar anchor jumps to wrong place: Confirm target section exists and that the computed offset accounts for header height.
- Dropdown closes unexpectedly: Check pointerdown and escape handlers; ensure timers are cleared on unmount.

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

## Conclusion
The component system emphasizes:
- Clear separation between shared and service-specific components
- Consistent prop interfaces and event handling patterns
- Robust scroll-triggered animations via Intersection Observer
- Centralized configuration for navigation and services
- Accessible and performant user experiences

By following these patterns, new components can be added consistently, ensuring maintainability and a cohesive user experience across the application.

[No sources needed since this section summarizes without analyzing specific files]