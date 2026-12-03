# Service-Specific Components

<cite>
**Referenced Files in This Document**
- [page.tsx (ceramic-coating)](file://frontend/app/services/ceramic-coating/page.tsx)
- [page.tsx (alloy-wheels-tyres)](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [page.tsx (paint-protection-film)](file://frontend/app/services/paint-protection-film/page.tsx)
- [page.tsx (car-accessories)](file://frontend/app/services/car-accessories/page.tsx)
- [page.tsx (interior-upgrades)](file://frontend/app/services/interior-upgrades/page.tsx)
- [page.tsx (sound-proofing)](file://frontend/app/services/sound-proofing/page.tsx)
- [page.tsx (thar-mods)](file://frontend/app/services/thar-mods/page.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
</cite>

## Update Summary
**Changes Made**
- Updated architecture overview to reflect the removal of service-specific component folders
- Revised project structure documentation to show current centralized approach
- Updated dependency analysis to reflect new component organization
- Modified troubleshooting guide for current codebase state
- Removed references to non-existent component directories while preserving service page functionality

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
This document explains how service-specific pages are organized and maintained in the current centralized product catalog approach. Each service page follows a consistent composition pattern using shared components from `components/<category>/` directories, with the platform now focusing on a unified product catalog system rather than isolated service-specific component folders. The service pages maintain their individual identity while leveraging shared UI patterns and the centralized Enquiry component for lead capture.

The repository implements this pattern using Next.js App Router service pages that compose standard sections: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local, and Enquiry. Some services add domain-specific sections such as Areas, Prep, Coverage, Films, Precision, Stages, or Zones based on their specific requirements.

## Project Structure
Service pages live under `app/services/<service-slug>/page.tsx`. Each page imports its own category components from `components/<category>/`, composes the standard sections in a fixed order, and injects SEO metadata plus structured data. The current architecture maintains service-specific pages while centralizing common functionality.

```mermaid
graph TB
subgraph "App Pages"
PPF["paint-protection-film/page.tsx"]
CER["ceramic-coating/page.tsx"]
WHEELS["alloy-wheels-tyres/page.tsx"]
ACC["car-accessories/page.tsx"]
INT["interior-upgrades/page.tsx"]
SOUND["sound-proofing/page.tsx"]
THAR["thar-mods/page.tsx"]
end
subgraph "Shared UI"
ENQ["components/Enquiry.tsx"]
REVEAL["components/useReveal.ts"]
NAV["components/SiteNavbar.tsx"]
FOOT["components/Footer.tsx"]
end
subgraph "Category Components"
CAT["components/<category>/*"]
end
PPF --> CAT
CER --> CAT
WHEELS --> CAT
ACC --> CAT
INT --> CAT
SOUND --> CAT
THAR --> CAT
PPF --> ENQ
CER --> ENQ
WHEELS --> ENQ
ACC --> ENQ
INT --> ENQ
SOUND --> ENQ
THAR --> ENQ
CAT --> REVEAL
```

**Diagram sources**
- [page.tsx (ceramic-coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (alloy-wheels-tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (paint-protection-film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [page.tsx (car-accessories):1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [page.tsx (interior-upgrades):1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [page.tsx (sound-proofing):1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)
- [page.tsx (thar-mods):1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)

**Section sources**
- [page.tsx (ceramic-coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (alloy-wheels-tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (paint-protection-film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

## Core Components
- Service page shell: Each service page composes its category components in a consistent sequence and passes a preselected service name to the shared enquiry form.
- Shared Enquiry form: Collects name, phone, vehicle, service, and requirement, then opens WhatsApp with a prefilled message. It also displays contact details and location.
- Reveal animation hook: Provides scroll-triggered reveal behavior with graceful fallbacks for reduced motion and missing observers.

Key responsibilities:
- Page shells define metadata, structured data, and section ordering.
- Category components render service-specific content blocks.
- Enquiry centralizes lead capture and WhatsApp handoff.
- useReveal standardizes entrance animations across sections.

**Section sources**
- [page.tsx (ceramic-coating):67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [page.tsx (alloy-wheels-tyres):67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [page.tsx (paint-protection-film):59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [useReveal.ts:5-52](file://frontend/components/useReveal.ts#L5-L52)

## Architecture Overview
Each service page follows the same composition model with the current centralized approach:
- Import Navbar, Footer, and category components.
- Define page-level metadata and Open Graph fields.
- Inject JSON-LD structured data describing the service and provider.
- Render sections in a consistent narrative flow: Hero → Intro → What → Benefits → Services → Standards → Process → Compare → Fit → Care → FAQ → Local → Enquiry.
- Pass the service label to Enquiry so the form's service field is preselected.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Page as "Service Page"
participant Sections as "Category Sections"
participant Enq as "Enquiry Form"
participant WA as "WhatsApp"
User->>Page : Load service URL
Page->>Sections : Render Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local
Sections-->>User : Scrollable content
User->>Enq : Submit form
Enq->>WA : Open wa.me link with prefilled message
WA-->>User : Chat window
```

**Diagram sources**
- [page.tsx (ceramic-coating):67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Detailed Component Analysis

### Service Page Composition Pattern
Every service page composes the same high-level sections and adds domain-specific ones where needed. The ceramic coating page includes Areas and Prep; wheels includes Services and Standards; PPF includes Coverage, Films, and Precision.

Common elements:
- Metadata and Open Graph configuration.
- JSON-LD Service schema with provider details.
- Section ordering tailored to the service narrative.
- Preselected service passed to Enquiry.

```mermaid
flowchart TD
Start(["Service Page"]) --> Meta["Define Metadata + OG"]
Meta --> Schema["Inject JSON-LD Service Schema"]
Schema --> Compose["Compose Sections"]
Compose --> Hero["Hero"]
Hero --> Intro["Intro"]
Intro --> What["What"]
What --> Benefits["Benefits"]
Benefits --> DomainA["Domain Section A"]
DomainA --> DomainB["Domain Section B"]
DomainB --> Process["Process"]
Process --> Compare["Compare"]
Compare --> Fit["Fit"]
Fit --> Care["Care"]
Care --> FAQ["FAQ"]
FAQ --> Local["Local"]
Local --> Enq["Enquiry with defaultService"]
Enq --> End(["Rendered Page"])
```

**Diagram sources**
- [page.tsx (ceramic-coating):18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [page.tsx (alloy-wheels-tyres):18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [page.tsx (paint-protection-film):15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)

**Section sources**
- [page.tsx (ceramic-coating):18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [page.tsx (alloy-wheels-tyres):18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [page.tsx (paint-protection-film):15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)

### Enquiry Flow
The Enquiry component:
- Accepts a `defaultService` prop to preselect the service dropdown.
- Maintains local state for name, phone, vehicle, service, and requirement.
- On submit, builds a formatted message and opens WhatsApp with a prefilled text payload.
- Displays contact options: phone, WhatsApp, email, and address.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Form as "Enquiry Form"
participant State as "Local State"
participant WA as "WhatsApp"
User->>Form : Fill fields
Form->>State : Update on change
User->>Form : Submit
Form->>State : Read values
Form->>WA : Open wa.me with encoded message
WA-->>User : Chat window
```

**Diagram sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Enquiry.tsx:126-367](file://frontend/components/Enquiry.tsx#L126-L367)

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Enquiry.tsx:126-367](file://frontend/components/Enquiry.tsx#L126-L367)

### Animation and Reveal Behavior
The useReveal hook:
- Uses IntersectionObserver to flip a boolean once when the element enters the viewport.
- Immediately reveals if already visible during hydration.
- Disables observer logic when reduced motion is preferred or Observer is unavailable.
- Lets child components apply CSS-only animations (`animate-rise`) with staggered delays.

```mermaid
flowchart TD
Init["Initialize Hook"] --> CheckEnv{"Observer available<br/>and no reduced motion?"}
CheckEnv --> |No| ForceShow["Set ready=true, shown=true"]
CheckEnv --> |Yes| CheckVisible{"Element already visible?"}
CheckVisible --> |Yes| ForceShow
CheckVisible --> |No| Observe["Create IntersectionObserver"]
Observe --> Intersect{"Intersecting?"}
Intersect --> |Yes| Show["Set shown=true"]
Intersect --> |No| Wait["Keep hidden until intersect"]
Show --> Done["Return ref + reveal flag"]
ForceShow --> Done
```

**Diagram sources**
- [useReveal.ts:5-52](file://frontend/components/useReveal.ts#L5-L52)

**Section sources**
- [useReveal.ts:5-52](file://frontend/components/useReveal.ts#L5-L52)

## Dependency Analysis
Service pages depend on:
- Category components for each section.
- Shared Enquiry component for lead capture.
- Shared useReveal hook for entrance animations.
- Global styles and Tailwind utilities for layout and motion.

Navigation and catalog consistency:
- The current architecture maintains service-specific pages while centralizing common functionality through shared components.

```mermaid
graph LR
NAV["SiteNavbar"] --> SL["Service Links"]
SL --> PAGES["Service Pages"]
PAGES --> CAT["Category Components"]
CAT --> REVEAL["useReveal"]
PAGES --> ENQ["Enquiry"]
```

**Diagram sources**
- [page.tsx (ceramic-coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (alloy-wheels-tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (paint-protection-film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

## Performance Considerations
- Above-the-fold heroes avoid JavaScript-driven animations; they rely on pure CSS keyframes and inline animation delays for instant entrance.
- useReveal uses IntersectionObserver only after initial render and falls back gracefully when unavailable or when reduced motion is requested.
- Images use Next.js optimized loading with priority hints and responsive sizes to improve perceived performance.
- Sections compose lightweight arrays for content rather than fetching remote data, reducing runtime overhead.

## Troubleshooting Guide
- Enquiry not sending messages:
  - Verify the WhatsApp number and that the browser allows opening external links.
  - Ensure the form fields are filled; required fields trigger native validation.
  - Confirm the service dropdown contains the expected option if you pass a custom defaultService.
- Reduced motion issues:
  - If animations do not appear, check the system preference for reduced motion; the hook disables observer-based reveals in that case.
- Missing sections on a new service page:
  - Ensure all required category components are imported and rendered in the correct order.
  - Confirm the Enquiry component receives the correct defaultService value matching the service label used elsewhere.
- Component import errors:
  - Verify that category components exist in the expected `components/<category>/` directory structure.
  - Check that the service page imports match the actual component file names and locations.

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)

## Conclusion
The service-specific component architecture has evolved to support a centralized product catalog approach while maintaining service-specific page functionality. Every service page follows a predictable composition pattern, enabling maintainable updates and clear content structure. Category components reuse shared visual and interaction patterns, while service pages customize copy, imagery, and domain-specific sections. The shared Enquiry component centralizes lead capture, and useReveal ensures accessible, performant animations. The current structure balances service-specific customization with centralized functionality.

## Appendices

### Creating a New Service Component Group
Follow these steps to add a new service category in the current architecture:

1. Create the service page:
   - Add `app/services/<service-slug>/page.tsx`.
   - Import Navbar, Footer, Enquiry, and your category components.
   - Define metadata and Open Graph fields.
   - Inject JSON-LD Service schema with provider details.
   - Compose sections in the standard order and pass `defaultService`.

2. Create category components:
   - Add files under `components/<category>/`.
   - Implement at least Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local.
   - Use useReveal for entrance animations and Tailwind classes for styling.
   - Keep copy concise and focused on fitment, safety, and outcomes.

3. Test:
   - Verify metadata and OG tags.
   - Validate JSON-LD structure.
   - Confirm Enquiry preselection and WhatsApp handoff.
   - Check animations under normal and reduced-motion preferences.

**Section sources**
- [page.tsx (ceramic-coating):18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [page.tsx (alloy-wheels-tyres):18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [page.tsx (paint-protection-film):15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [useReveal.ts:5-52](file://frontend/components/useReveal.ts#L5-L52)