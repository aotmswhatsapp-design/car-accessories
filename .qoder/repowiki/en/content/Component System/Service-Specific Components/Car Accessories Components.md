# Car Accessories Components

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [AccessoriesIntro.tsx](file://frontend/components/accessories/AccessoriesIntro.tsx)
- [AccessoriesWhat.tsx](file://frontend/components/accessories/AccessoriesWhat.tsx)
- [AccessoriesBenefits.tsx](file://frontend/components/accessories/AccessoriesBenefits.tsx)
- [AccessoriesServices.tsx](file://frontend/components/accessories/AccessoriesServices.tsx)
- [AccessoriesStandards.tsx](file://frontend/components/accessories/AccessoriesStandards.tsx)
- [AccessoriesProcess.tsx](file://frontend/components/accessories/AccessoriesProcess.tsx)
- [AccessoriesCompare.tsx](file://frontend/components/accessories/AccessoriesCompare.tsx)
- [AccessoriesFit.tsx](file://frontend/components/accessories/AccessoriesFit.tsx)
- [AccessoriesCare.tsx](file://frontend/components/accessories/AccessoriesCare.tsx)
- [AccessoriesFaq.tsx](file://frontend/components/accessories/AccessoriesFaq.tsx)
- [AccessoriesLocal.tsx](file://frontend/components/accessories/AccessoriesLocal.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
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
The Car Accessories component group builds a single, scroll-driven service page for Hunterz Car Accessories in Vijayawada. The page is composed of 12 focused sections that guide a visitor from awareness to action: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, and Local. Each section follows the same visual language — dark ink backgrounds, flame accents, hairline borders, subtle ambient glows, and reveal-on-scroll motion — while presenting different parts of the user journey.

The components are data-driven. Most sections render arrays of items such as benefits, services, standards, steps, FAQs, or care tips. This makes content easy to update without touching layout code. The page also includes structured metadata and JSON-LD schema for SEO, and ends with an enquiry form preselected for “Car Accessories.”

## Project Structure
The service page is assembled by a Next.js route that imports and renders each accessory section in order. The components live under `frontend/components/accessories` and share a common reveal hook from `frontend/components/useReveal.ts`.

```mermaid
graph TB
Page["Car Accessories Page<br/>frontend/app/services/car-accessories/page.tsx"] --> Hero["AccessoriesHero"]
Page --> Intro["AccessoriesIntro"]
Page --> What["AccessoriesWhat"]
Page --> Benefits["AccessoriesBenefits"]
Page --> Services["AccessoriesServices"]
Page --> Standards["AccessoriesStandards"]
Page --> Process["AccessoriesProcess"]
Page --> Compare["AccessoriesCompare"]
Page --> Fit["AccessoriesFit"]
Page --> Care["AccessoriesCare"]
Page --> Faq["AccessoriesFaq"]
Page --> Local["AccessoriesLocal"]
Local --> Enquiry["Enquiry Form<br/>defaultService = 'Car Accessories'"]
Intro --> Reveal["useReveal Hook"]
What --> Reveal
Benefits --> Reveal
Services --> Reveal
Standards --> Reveal
Process --> Reveal
Compare --> Reveal
Fit --> Reveal
Care --> Reveal
Faq --> Reveal
Local --> Reveal
```

**Diagram sources**
- [page.tsx:68-94](file://frontend/app/services/car-accessories/page.tsx#L68-L94)
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)

**Section sources**
- [page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)

## Core Components
The car accessories page is built from 12 self-contained React components. Each component:
- Renders a `<section>` with consistent background, border, and spacing.
- Uses a shared reveal helper for scroll-triggered entrance animations.
- Exposes content through local arrays rather than props, keeping usage simple.
- Follows the same typography scale, accent color usage, and hover states.

| Section | Purpose | Content Pattern | Key Interaction |
|---|---|---|---|
| Hero | First impression, headline, CTAs, image rail | Static arrays for specs and detail rail | Scroll-free CSS animation; links to enquiry |
| Intro | Framing statement and safety note | Two paragraphs plus sticky honesty card | Reveal on scroll; link to interior upgrades |
| What | Four categories of change | Icon cards with titles and copy | Hover glow and ignition line |
| Benefits | Six reasons to add accessories | Card grid with index, title, copy | Hover lift and border accent |
| Services | Accessory categories offered | Numbered plates with tags | Hover bloom and ghost number |
| Standards | Quality and safety rules | Five standard tiles | Hover highlight |
| Process | Six-stage fitting workflow | Step rail with connecting line | Staggered reveal |
| Compare | Online vs fitted decision aid | Two-column list with VS badge | Hover emphasis |
| Fit | Use-case tiles for different owners | Five tiles with travelling glow | Hover underline |
| Care | Maintenance habits | Ordered rows with numbered entries | Hover accent line |
| FAQ | Common questions | Accordion with one open panel | Click to expand/collapse |
| Local | Local SEO and related services | Copy block + service chips + CTA band | Links to internal pages and contact |

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)
- [AccessoriesWhat.tsx:1-237](file://frontend/components/accessories/AccessoriesWhat.tsx#L1-L237)
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-L159)
- [AccessoriesServices.tsx:1-183](file://frontend/components/accessories/AccessoriesServices.tsx#L1-L183)
- [AccessoriesStandards.tsx:1-141](file://frontend/components/accessories/AccessoriesStandards.tsx#L1-L141)
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)
- [AccessoriesLocal.tsx:1-217](file://frontend/components/accessories/AccessoriesLocal.tsx#L1-L217)

## Architecture Overview
The page composes a linear narrative. The Hero introduces the offering and CTAs. Intro frames fitment-first thinking. What explains categories. Benefits justify value. Services lists offerings. Standards sets expectations. Process shows how work happens. Compare clarifies when to buy online versus fitting here. Fit maps use cases. Care teaches maintenance. FAQ answers objections. Local closes with location, related services, and final CTAs.

```mermaid
flowchart TD
A["Hero"] --> B["Intro"]
B --> C["What"]
C --> D["Benefits"]
D --> E["Services"]
E --> F["Standards"]
F --> G["Process"]
G --> H["Compare"]
H --> I["Fit"]
I --> J["Care"]
J --> K["FAQ"]
K --> L["Local"]
L --> M["Enquiry"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Hero
The Hero establishes brand tone, location, and primary actions. It contains:
- Breadcrumb navigation.
- Eyebrow label with animated beam ring.
- Headline with shimmer and flame accent.
- Short description mentioning mats, covers, cameras, chargers, carriers, and organisers.
- Primary and secondary CTAs linking to the enquiry anchor.
- Specs grid for Mats, Media, Carry.
- Detail rail listing floor mats, seat covers, dash cams, chargers, roof carriers, and organisers.
- An image card with ambient glow, light sweep, scanner line, framing brackets, and caption.

The Hero avoids JavaScript observers so its entrance remains pure CSS.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Hero as "AccessoriesHero"
participant Enquiry as "Enquiry Anchor"
User->>Hero : Scrolls into view
Hero-->>User : Animated headline, image, and rails
User->>Hero : Clicks "Kit Out Your Car"
Hero->>Enquiry : Navigate to #enquiry
```

**Diagram sources**
- [AccessoriesHero.tsx:130-157](file://frontend/components/accessories/AccessoriesHero.tsx#L130-L157)
- [AccessoriesHero.tsx:249-267](file://frontend/components/accessories/AccessoriesHero.tsx#L249-L267)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)

### Intro
The Intro sets the philosophy: choose the part that fits. It presents two framing paragraphs and a sticky “Important” card explaining airbag seams, charger fusing, and roof ratings. It links to interior upgrades if seats need more than covers.

```mermaid
flowchart TD
Start["Intro Section"] --> Frame["Frame the Problem"]
Frame --> Honesty["Honesty Note"]
Honesty --> Link["Link to Interior Upgrades"]
Link --> End["Continue Scrolling"]
```

**Diagram sources**
- [AccessoriesIntro.tsx:6-9](file://frontend/components/accessories/AccessoriesIntro.tsx#L6-L9)
- [AccessoriesIntro.tsx:125-150](file://frontend/components/accessories/AccessoriesIntro.tsx#L125-L150)

**Section sources**
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)

### What
The What section groups accessories into four practical categories: protection, visibility, power, and carrying. Each card has an icon, title, and short explanation.

```mermaid
classDiagram
class EffectCard {
+string index
+string title
+string copy
+svgIcon
}
class EffectsWall {
+EffectCard[] effects
+render()
}
EffectsWall --> EffectCard : "renders many"
```

**Diagram sources**
- [AccessoriesWhat.tsx:5-107](file://frontend/components/accessories/AccessoriesWhat.tsx#L5-L107)
- [AccessoriesWhat.tsx:180-232](file://frontend/components/accessories/AccessoriesWhat.tsx#L180-L232)

**Section sources**
- [AccessoriesWhat.tsx:1-237](file://frontend/components/accessories/AccessoriesWhat.tsx#L1-L237)

### Benefits
The Benefits section lists six outcomes: vehicle-specific fit, cleaner cabin, safer parking, proper charging, load without damage, and retained value. Cards use index numbers, icons, titles, and descriptions.

```mermaid
flowchart TD
Header["Why Accessories?"] --> Grid["Six Benefit Cards"]
Grid --> Card1["Vehicle-Specific Fit"]
Grid --> Card2["A Cleaner Cabin"]
Grid --> Card3["Safer Parking"]
Grid --> Card4["Charging Done Properly"]
Grid --> Card5["Load Without Damage"]
Grid --> Card6["Value That Holds"]
```

**Diagram sources**
- [AccessoriesBenefits.tsx:5-36](file://frontend/components/accessories/AccessoriesBenefits.tsx#L5-L36)
- [AccessoriesBenefits.tsx:98-154](file://frontend/components/accessories/AccessoriesBenefits.tsx#L98-L154)

**Section sources**
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-L159)

### Services
The Services section enumerates six accessory categories with tags: Mats, Seats, Safety, Power, Carrying, Storage. Each plate includes a ghost index, tag, title, and description. A footer rail invites availability questions.

```mermaid
classDiagram
class ServicePlate {
+string index
+string title
+string copy
+string tag
}
class ServicesGrid {
+ServicePlate[] areas
+render()
}
ServicesGrid --> ServicePlate : "renders many"
```

**Diagram sources**
- [AccessoriesServices.tsx:5-42](file://frontend/components/accessories/AccessoriesServices.tsx#L5-L42)
- [AccessoriesServices.tsx:102-156](file://frontend/components/accessories/AccessoriesServices.tsx#L102-L156)

**Section sources**
- [AccessoriesServices.tsx:1-183](file://frontend/components/accessories/AccessoriesServices.tsx#L1-L183)

### Standards
The Standards section defines five non-negotiables: vehicle-specific fitment, wiring and fusing, airbag-safe covers, stock and paperwork, and fitted-and-tested handover.

```mermaid
flowchart TD
Title["Why Hunterz Car Accessories"] --> Rules["Five Standards"]
Rules --> Rule1["Vehicle-Specific Fitment"]
Rules --> Rule2["Wiring & Fusing"]
Rules --> Rule3["Airbag-Safe Covers"]
Rules --> Rule4["Stock & Paperwork"]
Rules --> Rule5["Fitted & Tested"]
```

**Diagram sources**
- [AccessoriesStandards.tsx:5-31](file://frontend/components/accessories/AccessoriesStandards.tsx#L5-L31)
- [AccessoriesStandards.tsx:94-136](file://frontend/components/accessories/AccessoriesStandards.tsx#L94-L136)

**Section sources**
- [AccessoriesStandards.tsx:1-141](file://frontend/components/accessories/AccessoriesStandards.tsx#L1-L141)

### Process
The Process section outlines six stages: tell us the car, shortlist, fitment check, installation, test, and handover. A horizontal line grows once via CSS after reveal.

```mermaid
flowchart TD
S1["Tell Us the Car"] --> S2["Shortlist"]
S2 --> S3["Fitment Check"]
S3 --> S4["Installation"]
S4 --> S5["Test"]
S5 --> S6["Handover"]
```

**Diagram sources**
- [AccessoriesProcess.tsx:5-36](file://frontend/components/accessories/AccessoriesProcess.tsx#L5-L36)
- [AccessoriesProcess.tsx:99-133](file://frontend/components/accessories/AccessoriesProcess.tsx#L99-L133)

**Section sources**
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)

### Compare
The Compare section contrasts ordering online versus fitting at Hunterz. It uses two columns with bullet points and a centered VS medallion on desktop. A decision note recommends professional fitting for anything wired, mounted, or load-bearing.

```mermaid
flowchart TD
Left["Order It Yourself"] --> Points1["Price-first advantages"]
Right["Fitted at Hunterz"] --> Points2["Answerable if it does not work"]
Points1 --> Decision["Simple parts can be DIY"]
Points2 --> Decision
Decision --> Advice["Wired or load-bearing should be fitted"]
```

**Diagram sources**
- [AccessoriesCompare.tsx:6-20](file://frontend/components/accessories/AccessoriesCompare.tsx#L6-L20)
- [AccessoriesCompare.tsx:108-239](file://frontend/components/accessories/AccessoriesCompare.tsx#L108-L239)
- [AccessoriesCompare.tsx:241-262](file://frontend/components/accessories/AccessoriesCompare.tsx#L241-L262)

**Section sources**
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)

### Fit
The Fit section maps accessories to owner types: daily commuters, family SUVs and MPVs, new car first fit-out, touring and highway cars, and older cars still working.

```mermaid
classDiagram
class FitTile {
+string index
+string title
+string copy
}
class FitTiles {
+FitTile[] fits
+render()
}
FitTiles --> FitTile : "renders five"
```

**Diagram sources**
- [AccessoriesFit.tsx:5-31](file://frontend/components/accessories/AccessoriesFit.tsx#L5-L31)
- [AccessoriesFit.tsx:90-130](file://frontend/components/accessories/AccessoriesFit.tsx#L90-L130)

**Section sources**
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)

### Care
The Care section provides five maintenance habits: read ratings before plugging in, keep camera lenses clean, check mats clear pedals, re-torque rack fittings, and ask before cutting or drilling.

```mermaid
flowchart TD
Header["Looking After Accessories"] --> Habits["Five Care Rows"]
Habits --> Habit1["Read the Rating Before You Plug In"]
Habits --> Habit2["Keep Camera Lenses Clean"]
Habits --> Habit3["Check Mats Clear the Pedals"]
Habits --> Habit4["Re-Torque Rack Fittings"]
Habits --> Habit5["Ask Before You Cut or Drill"]
```

**Diagram sources**
- [AccessoriesCare.tsx:5-31](file://frontend/components/accessories/AccessoriesCare.tsx#L5-L31)
- [AccessoriesCare.tsx:111-157](file://frontend/components/accessories/AccessoriesCare.tsx#L111-L157)

**Section sources**
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)

### FAQ
The FAQ section answers eight common questions using a single-open accordion. Panels animate via CSS grid row transitions. Accessibility attributes include `aria-expanded`, `aria-controls`, and labelled regions.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant FAQ as "AccessoriesFaq"
User->>FAQ : Click question
FAQ->>FAQ : Toggle open state
FAQ-->>User : Expand answer with grid-row animation
User->>FAQ : Click another question
FAQ->>FAQ : Close previous, open new
```

**Diagram sources**
- [AccessoriesFaq.tsx:6-47](file://frontend/components/accessories/AccessoriesFaq.tsx#L6-L47)
- [AccessoriesFaq.tsx:136-199](file://frontend/components/accessories/AccessoriesFaq.tsx#L136-L199)

**Section sources**
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)

### Local
The Local section reinforces Vijayawada presence, lists related services, and closes with a strong CTA band including Kit Out Your Car, WhatsApp, and phone links.

```mermaid
flowchart TD
Copy["Local SEO Copy"] --> Chips["Related Services Chips"]
Chips --> CTA["Closing Call-to-Action Band"]
CTA --> Contact["WhatsApp and Phone Links"]
```

**Diagram sources**
- [AccessoriesLocal.tsx:6-17](file://frontend/components/accessories/AccessoriesLocal.tsx#L6-L17)
- [AccessoriesLocal.tsx:139-212](file://frontend/components/accessories/AccessoriesLocal.tsx#L139-L212)

**Section sources**
- [AccessoriesLocal.tsx:1-217](file://frontend/components/accessories/AccessoriesLocal.tsx#L1-L217)

## Dependency Analysis
Each accessory component depends on:
- Tailwind utility classes for layout, spacing, colors, and responsive grids.
- The `useReveal` hook for scroll-triggered entrance animations.
- Next.js primitives like `Image`, `Link`, and client-side hooks where needed.
- The page component for composition and metadata.

```mermaid
graph LR
Page["car-accessories/page.tsx"] --> Comp["accessories/* components"]
Comp --> Hook["useReveal.ts"]
Comp --> Tailwind["Tailwind Utilities"]
Comp --> Next["Next.js Image / Link"]
Page --> Schema["JSON-LD Service Schema"]
Page --> Enquiry["Enquiry Form"]
```

**Diagram sources**
- [page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Performance Considerations
- Entrance animations are CSS-only after the reveal boolean flips. This keeps frame costs low and avoids layout thrashing.
- The hero avoids IntersectionObserver entirely so above-the-fold content animates immediately.
- Images use Next.js `Image` with `priority` and `sizes` for efficient loading.
- Sections reuse similar background patterns and gradients, reducing style duplication.
- Reduced-motion support is handled by the reveal hook, which reveals content immediately when `prefers-reduced-motion` is set.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and fixes:
- Content appears hidden on first load: Ensure the section ref is attached and the reveal hook is used. If IntersectionObserver is unavailable, the hook auto-reveals content.
- Animation does not start: Verify the element is within viewport and not blocked by z-index or overflow clipping.
- Accordion does not respond: Confirm button IDs and panel IDs match `accessories-faq-trigger-*` and `accessories-faq-panel-*`.
- Links do not navigate: For internal routes, use Next.js `Link`; for external or anchor targets, use plain anchors with correct `href`.
- SEO metadata missing: Ensure the page exports metadata and injects JSON-LD schema.

**Section sources**
- [useReveal.ts:16-52](file://frontend/components/useReveal.ts#L16-L52)
- [AccessoriesFaq.tsx:147-199](file://frontend/components/accessories/AccessoriesFaq.tsx#L147-L199)
- [page.tsx:18-61](file://frontend/app/services/car-accessories/page.tsx#L18-L61)

## Conclusion
The Car Accessories component group delivers a cohesive, conversion-focused service page. Twelve sections follow a consistent structure, styling system, and interaction model while addressing distinct parts of the buyer journey. Data arrays make content updates straightforward. The page balances clarity, safety, and trust through honest comparisons, explicit standards, and practical care advice. With structured metadata, local SEO copy, and clear CTAs, it guides visitors from curiosity to booking.

[No sources needed since this section summarizes without analyzing specific files]