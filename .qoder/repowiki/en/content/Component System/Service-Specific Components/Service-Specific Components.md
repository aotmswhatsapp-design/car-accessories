# Service-Specific Components

<cite>
**Referenced Files in This Document**
- [services.ts](file://frontend/lib/services.ts)
- [page.tsx (ceramic-coating)](file://frontend/app/services/ceramic-coating/page.tsx)
- [page.tsx (alloy-wheels-tyres)](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [page.tsx (paint-protection-film)](file://frontend/app/services/paint-protection-film/page.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [CeramicHero.tsx](file://frontend/components/ceramic/CeramicHero.tsx)
- [WheelsHero.tsx](file://frontend/components/wheels/WheelsHero.tsx)
- [PpfHero.tsx](file://frontend/components/ppf/PpfHero.tsx)
- [AccessoriesIntro.tsx](file://frontend/components/accessories/AccessoriesIntro.tsx)
- [AccessoriesWhat.tsx](file://frontend/components/accessories/AccessoriesWhat.tsx)
- [AccessoriesBenefits.tsx](file://frontend/components/accessories/AccessoriesBenefits.tsx)
- [AccessoriesServices.tsx](file://frontend/components/accessories/AccessoriesServices.tsx)
- [AccessoriesProcess.tsx](file://frontend/components/accessories/AccessoriesProcess.tsx)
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
This document explains how service-specific component groups are organized by service category and how to create new service pages following established conventions. Each service page is composed of a consistent set of sections: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local, and Enquiry. Some services add domain-specific sections such as Areas, Prep, Coverage, Films, Precision, Stages, or Zones. The pattern keeps content structure predictable while allowing service-specific customization.

The repository implements this pattern using Next.js App Router service pages that import category-scoped components from `components/<category>/`. A shared `Enquiry` component collects user details and sends them via WhatsApp. A shared `useReveal` hook provides scroll-triggered entrance animations for section content.

## Project Structure
Service pages live under `app/services/<service-slug>/page.tsx`. Each page imports its own category components from `components/<category>/`, composes the standard sections in a fixed order, and injects SEO metadata plus structured data.

```mermaid
graph TB
subgraph "App Pages"
PPF["paint-protection-film/page.tsx"]
CER["ceramic-coating/page.tsx"]
WHEELS["alloy-wheels-tyres/page.tsx"]
end
subgraph "Shared UI"
ENQ["components/Enquiry.tsx"]
REVEAL["components/useReveal.ts"]
end
subgraph "Category Components"
ACC["components/accessories/*"]
CERM["components/ceramic/*"]
WHEE["components/wheels/*"]
PPFC["components/ppf/*"]
end
PPF --> PPFC
CER --> CERM
WHEELS --> WHEE
PPF --> ENQ
CER --> ENQ
WHEELS --> ENQ
ACC --> REVEAL
CERM --> REVEAL
WHEE --> REVEAL
PPFC --> REVEAL
```

**Diagram sources**
- [page.tsx (paint-protection-film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [page.tsx (ceramic-coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (alloy-wheels-tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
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
- [page.tsx (ceramic-coating):18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [page.tsx (alloy-wheels-tyres):18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [page.tsx (paint-protection-film):15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [useReveal.ts:5-52](file://frontend/components/useReveal.ts#L5-L52)

## Architecture Overview
Each service page follows the same composition model:
- Import Navbar, Footer, and category components.
- Define page-level metadata and Open Graph fields.
- Inject JSON-LD structured data describing the service and provider.
- Render sections in a consistent narrative flow: Hero → Intro → What → Benefits → Services → Standards → Process → Compare → Fit → Care → FAQ → Local → Enquiry.
- Pass the service label to Enquiry so the form’s service field is preselected.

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

### Hero Section Pattern
All hero components share a consistent layout:
- Breadcrumb navigation.
- Eyebrow label with city context.
- Large headline with shimmer accent.
- Short tagline and descriptive paragraph.
- Two CTAs: primary quote button and secondary appointment button.
- Specs grid with index/title/meta items.
- Visual panel with image, overlays, scanner effect, framing brackets, caption, and location badge.
- Bottom rail listing service-relevant tags.

Customization points per service:
- Headline and eyebrow text.
- Tagline and description copy.
- Spec items and rail tags.
- Image asset path and alt text.
- CTA labels and secondary anchor targets.

```mermaid
classDiagram
class Hero {
+breadcrumb()
+eyebrow()
+headline()
+tagline()
+description()
+ctas()
+specs()
+visualPanel()
+bottomRail()
}
```

**Diagram sources**
- [AccessoriesHero.tsx:26-271](file://frontend/components/accessories/AccessoriesHero.tsx#L26-L271)
- [CeramicHero.tsx:26-272](file://frontend/components/ceramic/CeramicHero.tsx#L26-L272)
- [WheelsHero.tsx:26-273](file://frontend/components/wheels/WheelsHero.tsx#L26-L273)
- [PpfHero.tsx:26-265](file://frontend/components/ppf/PpfHero.tsx#L26-L265)

**Section sources**
- [AccessoriesHero.tsx:26-271](file://frontend/components/accessories/AccessoriesHero.tsx#L26-L271)
- [CeramicHero.tsx:26-272](file://frontend/components/ceramic/CeramicHero.tsx#L26-L272)
- [WheelsHero.tsx:26-273](file://frontend/components/wheels/WheelsHero.tsx#L26-L273)
- [PpfHero.tsx:26-265](file://frontend/components/ppf/PpfHero.tsx#L26-L265)

### Intro, What, Benefits, Services, Process Patterns
These sections follow a common visual language:
- Ambient background with subtle grid and glow orbs.
- Header with eyebrow line and large heading.
- Supporting copy block.
- Content grid or rail with numbered items.
- Hover effects using CSS-only transitions.
- Entrance animations driven by useReveal.

Examples:
- Accessories Intro sets the fitment-first philosophy and includes an “Important” callout linking to related services.
- Accessories What presents four categories of accessories with icons and short descriptions.
- Accessories Benefits shows six benefit cards with hover interactions.
- Accessories Services lists accessory categories with tags and descriptions.
- Accessories Process outlines a six-stage workflow with a connecting line and step markers.

```mermaid
flowchart TD
S["Section Container"] --> H["Header: Eyebrow + Heading"]
H --> C["Supporting Copy"]
C --> Grid["Content Grid/Rail"]
Grid --> Items["Numbered Items / Cards / Steps"]
Items --> Footer["Optional Footer Rail / CTA"]
```

**Diagram sources**
- [AccessoriesIntro.tsx:11-157](file://frontend/components/accessories/AccessoriesIntro.tsx#L11-L157)
- [AccessoriesWhat.tsx:109-236](file://frontend/components/accessories/AccessoriesWhat.tsx#L109-L236)
- [AccessoriesBenefits.tsx:38-158](file://frontend/components/accessories/AccessoriesBenefits.tsx#L38-L158)
- [AccessoriesServices.tsx:44-182](file://frontend/components/accessories/AccessoriesServices.tsx#L44-L182)
- [AccessoriesProcess.tsx:38-159](file://frontend/components/accessories/AccessoriesProcess.tsx#L38-L159)

**Section sources**
- [AccessoriesIntro.tsx:11-157](file://frontend/components/accessories/AccessoriesIntro.tsx#L11-L157)
- [AccessoriesWhat.tsx:109-236](file://frontend/components/accessories/AccessoriesWhat.tsx#L109-L236)
- [AccessoriesBenefits.tsx:38-158](file://frontend/components/accessories/AccessoriesBenefits.tsx#L38-L158)
- [AccessoriesServices.tsx:44-182](file://frontend/components/accessories/AccessoriesServices.tsx#L44-L182)
- [AccessoriesProcess.tsx:38-159](file://frontend/components/accessories/AccessoriesProcess.tsx#L38-L159)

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
- The shared `serviceLinks` array defines the eight service categories and their hrefs, keeping navbar and home page aligned.

```mermaid
graph LR
NAV["Navbar / Home"] --> SL["serviceLinks"]
SL --> PAGES["Service Pages"]
PAGES --> CAT["Category Components"]
CAT --> REVEAL["useReveal"]
PAGES --> ENQ["Enquiry"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [page.tsx (ceramic-coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (alloy-wheels-tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (paint-protection-film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Performance Considerations
- Above-the-fold heroes avoid JavaScript-driven animations; they rely on pure CSS keyframes and inline animation delays for instant entrance.
- useReveal uses IntersectionObserver only after initial render and falls back gracefully when unavailable or when reduced motion is requested.
- Images use Next.js optimized loading with priority hints and responsive sizes to improve perceived performance.
- Sections compose lightweight arrays for content rather than fetching remote data, reducing runtime overhead.

[No sources needed since this section provides general guidance]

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

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)

## Conclusion
The service-specific component architecture balances consistency with flexibility. Every service page follows a predictable composition pattern, enabling maintainable updates and clear content structure. Category components reuse shared visual and interaction patterns, while service pages customize copy, imagery, and domain-specific sections. The shared Enquiry component centralizes lead capture, and useReveal ensures accessible, performant animations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Creating a New Service Component Group
Follow these steps to add a new service category:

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

3. Wire navigation:
   - Add the new service to `lib/services.ts` with index, label, category, and href.
   - Ensure the homepage and navbar reference the same list.

4. Test:
   - Verify metadata and OG tags.
   - Validate JSON-LD structure.
   - Confirm Enquiry preselection and WhatsApp handoff.
   - Check animations under normal and reduced-motion preferences.

**Section sources**
- [page.tsx (ceramic-coating):18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [page.tsx (alloy-wheels-tyres):18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [page.tsx (paint-protection-film):15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [useReveal.ts:5-52](file://frontend/components/useReveal.ts#L5-L52)