# Component Patterns and Architecture

<cite>
**Referenced Files in This Document**
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [page.tsx (Car Accessories)](file://frontend/app/services/car-accessories/page.tsx)
- [page.tsx (Ceramic Coating)](file://frontend/app/services/ceramic-coating/page.tsx)
- [page.tsx (Interior Upgrades)](file://frontend/app/services/interior-upgrades/page.tsx)
- [page.tsx (Sound Proofing)](file://frontend/app/services/sound-proofing/page.tsx)
- [page.tsx (Alloy Wheels & Tyres)](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [page.tsx (Paint Protection Film)](file://frontend/app/services/paint-protection-film/page.tsx)
- [page.tsx (4x4 Modification)](file://frontend/app/services/4x4-modification/page.tsx)
- [page.tsx (Thar Mods)](file://frontend/app/services/thar-mods/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [AccessoriesIntro.tsx](file://frontend/components/accessories/AccessoriesIntro.tsx)
- [AccessoriesWhat.tsx](file://frontend/components/accessories/AccessoriesWhat.tsx)
- [AccessoriesBenefits.tsx](file://frontend/components/accessories/AccessoriesBenefits.tsx)
- [AccessoriesServices.tsx](file://frontend/components/accessories/AccessoriesServices.tsx)
- [AccessoriesStandards.tsx](file://frontend/components/accessories/AccessoriesStandards.tsx)
- [AccessoriesProcess.tsx](file://frontend/components/accessories/AccessoriesProcess.tsx)
- [AccessoriesCompare.tsx](file://frontend/components/accessories/AccessoriesCompare.tsx)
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
This document explains the consistent component patterns used across all service categories on the site. Each service page follows a standardized section structure that communicates what the service is, why it matters, how it is delivered, and how to proceed. The pattern is composed from small, self-contained sections that share styling, motion behavior, and integration points.

The goal is to make it easy to understand:
- Which sections belong on every service page.
- How components are composed into pages.
- How Tailwind CSS classes keep visual consistency.
- How animations are applied with the useReveal hook.
- How responsive design is handled.
- How to extend the pattern for new services without breaking consistency.

## Project Structure
Service pages live under app/services and import one section component per block. Each category folder contains its own set of section components. Pages compose these sections in a fixed order and append a shared Enquiry form at the end.

```mermaid
graph TB
subgraph "Service Pages"
P1["Car Accessories Page"]
P2["Ceramic Coating Page"]
P3["Interior Upgrades Page"]
P4["Sound Proofing Page"]
P5["Alloy Wheels & Tyres Page"]
P6["PPF Page"]
P7["4x4 Modification Page"]
P8["Thar Mods Page"]
end
subgraph "Shared Sections"
H["Hero"]
I["Intro"]
W["What"]
B["Benefits"]
S["Services"]
SD["Standards"]
PR["Process"]
C["Compare"]
F["Fit"]
CA["Care"]
FAQ["FAQ"]
L["Local"]
E["Enquiry"]
end
P1 --> H --> I --> W --> B --> S --> SD --> PR --> C --> F --> CA --> FAQ --> L --> E
P2 --> H --> I --> W --> B --> S --> SD --> PR --> C --> F --> CA --> FAQ --> L --> E
P3 --> H --> I --> W --> B --> S --> SD --> PR --> C --> F --> CA --> FAQ --> L --> E
P4 --> H --> I --> W --> B --> S --> SD --> PR --> C --> F --> CA --> FAQ --> L --> E
P5 --> H --> I --> W --> B --> S --> SD --> PR --> C --> F --> CA --> FAQ --> L --> E
P6 --> H --> W --> B --> S --> SD --> PR --> C --> FAQ --> E
P7 --> H --> I --> W --> B --> S --> SD --> PR --> C --> F --> CA --> FAQ --> L --> E
P8 --> H --> I --> W --> B --> S --> SD --> PR --> C --> F --> CA --> FAQ --> L --> E
```

**Diagram sources**
- [page.tsx (Car Accessories):68-94](file://frontend/app/services/car-accessories/page.tsx#L68-L94)
- [page.tsx (Ceramic Coating):67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [page.tsx (Interior Upgrades):69-95](file://frontend/app/services/interior-upgrades/page.tsx#L69-L95)
- [page.tsx (Sound Proofing):70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [page.tsx (Alloy Wheels & Tyres):67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [page.tsx (Paint Protection Film):59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [page.tsx (4x4 Modification):68-94](file://frontend/app/services/4x4-modification/page.tsx#L68-L94)
- [page.tsx (Thar Mods):70-99](file://frontend/app/services/thar-mods/page.tsx#L70-L99)

**Section sources**
- [page.tsx (Car Accessories):1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [page.tsx (Ceramic Coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (Interior Upgrades):1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [page.tsx (Sound Proofing):1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)
- [page.tsx (Alloy Wheels & Tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (Paint Protection Film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [page.tsx (4x4 Modification):1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [page.tsx (Thar Mods):1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)

## Core Components
Every service page composes the same sequence of sections. The following table summarizes the standard sections and their purpose.

| Section | Purpose | Typical Props or Data | Notes |
|---|---|---|---|
| Hero | Above-the-fold introduction with headline, short tagline, CTAs, and supporting visuals | None; content is inline | Uses pure CSS entrance animations so it never waits for observers |
| Intro | Opening statement and honesty note about fitment, wiring, and reversibility | Paragraph data array | Uses useReveal for scroll-triggered reveal |
| What | Explains what changes for the customer | Effects or feature list | Often uses a grid of cards |
| Benefits | Lists concrete benefits | Benefit items with index, title, copy | Card grid with hover effects |
| Services | Enumerates service categories or product groups | Service items with tags | Numbered plates or cards |
| Standards | States quality and safety standards | Standard items | Grid wall of principles |
| Process | Describes the step-by-step workflow | Steps array | Timeline rail with connecting line |
| Compare | Contrasts online purchase vs fitted service | Two lists | VS medallion on desktop |
| Fit | Details fitment specifics | Fit details | Varies by service |
| Care | Post-installation care guidance | Care tips | Varies by service |
| FAQ | Answers common questions | Q&A pairs | Varies by service |
| Local | Highlights local presence and availability | Location info | Varies by service |
| Enquiry | Captures leads with preselected service | defaultService string | Shared component at bottom |

Common props and patterns:
- useReveal returns ref and reveal boolean. Components pass ref to the root section element and apply reveal-driven classes to children.
- Reveal helper function creates className and style objects with animationDelay values.
- Sections use Tailwind utility classes for layout, spacing, typography, color, borders, gradients, and responsive breakpoints.
- Animations rely on CSS keyframes such as animate-rise, animate-glow, animate-pulse-dot, and others defined elsewhere in the project.

**Section sources**
- [AccessoriesHero.tsx:26-30](file://frontend/components/accessories/AccessoriesHero.tsx#L26-L30)
- [AccessoriesIntro.tsx:11-16](file://frontend/components/accessories/AccessoriesIntro.tsx#L11-L16)
- [AccessoriesWhat.tsx:109-114](file://frontend/components/accessories/AccessoriesWhat.tsx#L109-L114)
- [AccessoriesBenefits.tsx:38-43](file://frontend/components/accessories/AccessoriesBenefits.tsx#L38-L43)
- [AccessoriesServices.tsx:44-49](file://frontend/components/accessories/AccessoriesServices.tsx#L44-L49)
- [AccessoriesStandards.tsx:33-38](file://frontend/components/accessories/AccessoriesStandards.tsx#L33-L38)
- [AccessoriesProcess.tsx:38-43](file://frontend/components/accessories/AccessoriesProcess.tsx#L38-L43)
- [AccessoriesCompare.tsx:47-52](file://frontend/components/accessories/AccessoriesCompare.tsx#L47-L52)

## Architecture Overview
The architecture is composition-first. Each service page imports its category’s section components and renders them in a consistent order. Shared utilities like useReveal provide scroll-triggered animations. Styling is entirely utility-based through Tailwind classes, ensuring visual consistency across categories.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Page as "Service Page"
participant Sections as "Section Components"
participant Hook as "useReveal"
participant CSS as "Tailwind + Keyframes"
Browser->>Page : Load service route
Page->>Sections : Render ordered sections
Sections->>Hook : Call useReveal()
Hook-->>Sections : { ref, reveal }
Sections->>CSS : Apply reveal classes and delays
CSS-->>Browser : Animate elements on scroll
Page->>Browser : Inject metadata and schema
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [page.tsx (Car Accessories):68-94](file://frontend/app/services/car-accessories/page.tsx#L68-L94)

## Detailed Component Analysis

### Standardized Section Pattern
Each section follows the same structural contract:
- Root section element with background, border-top, padding, and text color.
- Ambient background layer with subtle grid and glow orbs.
- Header row with eyebrow label, heading, and optional explanatory paragraph.
- Content grid or list using Tailwind grids.
- Footer rail with status text and call-to-action link.
- Scroll-triggered reveal via useReveal.

```mermaid
flowchart TD
Start(["Section Mount"]) --> Observe["Attach IntersectionObserver"]
Observe --> CheckVisible{"Already visible?"}
CheckVisible --> |Yes| SetShown["Set shown = true"]
CheckVisible --> |No| Wait["Wait for intersection"]
Wait --> SetShown
SetShown --> ApplyClasses["Apply reveal classes<br/>animate-rise + delays"]
ApplyClasses --> End(["Rendered"])
```

**Diagram sources**
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)

**Section sources**
- [AccessoriesIntro.tsx:15-23](file://frontend/components/accessories/AccessoriesIntro.tsx#L15-L23)
- [AccessoriesWhat.tsx:113-126](file://frontend/components/accessories/AccessoriesWhat.tsx#L113-L126)
- [AccessoriesBenefits.tsx:42-55](file://frontend/components/accessories/AccessoriesBenefits.tsx#L42-L55)
- [AccessoriesServices.tsx:48-61](file://frontend/components/accessories/AccessoriesServices.tsx#L48-L61)
- [AccessoriesStandards.tsx:37-50](file://frontend/components/accessories/AccessoriesStandards.tsx#L37-L50)
- [AccessoriesProcess.tsx:42-55](file://frontend/components/accessories/AccessoriesProcess.tsx#L42-L55)
- [AccessoriesCompare.tsx:51-64](file://frontend/components/accessories/AccessoriesCompare.tsx#L51-L64)

### Hero Section
The hero is above the fold and uses pure CSS entrance animations. It includes:
- Breadcrumb navigation.
- Eyebrow label with animated beam ring.
- Large headline with shimmer effect.
- Short tagline and descriptive paragraph.
- Primary and secondary CTAs.
- Specs grid and detail rail.
- Image frame with light sweep, scanner line, and corner brackets.

Responsive behavior:
- Typography scales with clamp().
- Layout switches from stacked to multi-column on larger screens.
- Visual framing adapts with grid columns and spacing.

**Section sources**
- [AccessoriesHero.tsx:26-30](file://frontend/components/accessories/AccessoriesHero.tsx#L26-L30)
- [AccessoriesHero.tsx:31-272](file://frontend/components/accessories/AccessoriesHero.tsx#L31-L272)

### Intro Section
The intro provides an opening statement and an honesty note. It uses useReveal to trigger reveal animations. The section includes:
- Eyebrow label and large heading.
- Paragraphs with staggered delays.
- Important note card with hover bloom and ignition line.
- Cross-link to related service.

**Section sources**
- [AccessoriesIntro.tsx:11-16](file://frontend/components/accessories/AccessoriesIntro.tsx#L11-L16)
- [AccessoriesIntro.tsx:15-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L15-L158)

### What Section
The what section explains what changes for the customer. It uses a grid of cards with icons, titles, and short descriptions. Each card has hover glow and ignition line.

**Section sources**
- [AccessoriesWhat.tsx:109-114](file://frontend/components/accessories/AccessoriesWhat.tsx#L109-L114)
- [AccessoriesWhat.tsx:113-237](file://frontend/components/accessories/AccessoriesWhat.tsx#L113-L237)

### Benefits Section
The benefits section lists concrete benefits in a card grid. Cards include index labels, icon containers, titles, and descriptions. Hover states rotate icons and highlight borders.

**Section sources**
- [AccessoriesBenefits.tsx:38-43](file://frontend/components/accessories/AccessoriesBenefits.tsx#L38-L43)
- [AccessoriesBenefits.tsx:42-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L42-L159)

### Services Section
The services section enumerates categories or product groups. It uses numbered plates or cards with tags and short descriptions. A footer rail reinforces in-house fitting and links to enquiry.

**Section sources**
- [AccessoriesServices.tsx:44-49](file://frontend/components/accessories/AccessoriesServices.tsx#L44-L49)
- [AccessoriesServices.tsx:48-183](file://frontend/components/accessories/AccessoriesServices.tsx#L48-L183)

### Standards Section
The standards section states quality and safety principles. It uses a grid wall of principle cards with index labels and short descriptions.

**Section sources**
- [AccessoriesStandards.tsx:33-38](file://frontend/components/accessories/AccessoriesStandards.tsx#L33-L38)
- [AccessoriesStandards.tsx:37-141](file://frontend/components/accessories/AccessoriesStandards.tsx#L37-L141)

### Process Section
The process section describes the step-by-step workflow. It uses a timeline rail with connecting line and numbered steps. Each step has a dot indicator and description.

**Section sources**
- [AccessoriesProcess.tsx:38-43](file://frontend/components/accessories/AccessoriesProcess.tsx#L38-L43)
- [AccessoriesProcess.tsx:42-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L42-L160)

### Compare Section
The compare section contrasts online purchase versus fitted service. It uses two columns with checklists and a VS medallion on desktop. A decision note guides users toward fitting when appropriate.

**Section sources**
- [AccessoriesCompare.tsx:47-52](file://frontend/components/accessories/AccessoriesCompare.tsx#L47-L52)
- [AccessoriesCompare.tsx:51-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L51-L267)

### Enquiry Integration
Every service page ends with the shared Enquiry component, passing defaultService so the form knows which service the user is interested in. This ensures consistent lead capture across categories.

**Section sources**
- [page.tsx (Car Accessories):85-86](file://frontend/app/services/car-accessories/page.tsx#L85-L86)
- [page.tsx (Ceramic Coating):85-86](file://frontend/app/services/ceramic-coating/page.tsx#L85-L86)
- [page.tsx (Interior Upgrades):86-87](file://frontend/app/services/interior-upgrades/page.tsx#L86-L87)
- [page.tsx (Sound Proofing):88-89](file://frontend/app/services/sound-proofing/page.tsx#L88-L89)
- [page.tsx (Alloy Wheels & Tyres):85-86](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L85-L86)
- [page.tsx (Paint Protection Film):72-73](file://frontend/app/services/paint-protection-film/page.tsx#L72-L73)
- [page.tsx (4x4 Modification):85-86](file://frontend/app/services/4x4-modification/page.tsx#L85-L86)
- [page.tsx (Thar Mods):88-89](file://frontend/app/services/thar-mods/page.tsx#L88-L89)

## Dependency Analysis
Service pages depend on their category’s section components and shared utilities. The primary dependency chain is:
- Page imports Navbar, Footer, Enquiry, and category sections.
- Category sections import useReveal for scroll-triggered animations.
- All sections rely on Tailwind utility classes for styling and animations.

```mermaid
graph LR
Page["Service Page"] --> Sections["Category Sections"]
Sections --> Hook["useReveal"]
Sections --> Tailwind["Tailwind Utilities"]
Page --> Enquiry["Enquiry Form"]
Page --> Schema["Metadata + JSON-LD"]
```

**Diagram sources**
- [page.tsx (Car Accessories):1-17](file://frontend/app/services/car-accessories/page.tsx#L1-L17)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [page.tsx (Car Accessories):1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Performance Considerations
- Use pure CSS animations for above-the-fold content to avoid observer latency.
- Defer reveal logic to useReveal for sections below the fold.
- Keep IntersectionObserver thresholds low and disconnect after first intersection to reduce overhead.
- Prefer Tailwind utility classes for predictable performance and minimal custom CSS.
- Avoid heavy DOM mutations inside reveal callbacks; let CSS handle transitions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Animation does not trigger: Ensure the section root has ref={ref} from useReveal and that the element is within the viewport.
- Reduced motion preference: useReveal detects prefers-reduced-motion and reveals immediately to respect accessibility settings.
- Missing IntersectionObserver: If unavailable, useReveal sets ready and shown to true to prevent blank sections.
- Staggered delays not applying: Verify delay values passed to the reveal helper and that className concatenation includes animate-rise.

**Section sources**
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)

## Conclusion
The consistent component pattern across service categories provides a reliable, scalable foundation. Pages compose sections in a fixed order, sections share styling and motion behavior, and useReveal delivers accessible scroll-triggered animations. Extending the pattern for new services requires adding category-specific sections while preserving the standard structure, props, and Tailwind-based styling.

[No sources needed since this section summarizes without analyzing specific files]