# Paint Protection Film Components

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [PpfHero.tsx](file://frontend/components/ppf/PpfHero.tsx)
- [PpfWhy.tsx](file://frontend/components/ppf/PpfWhy.tsx)
- [PpfFilms.tsx](file://frontend/components/ppf/PpfFilms.tsx)
- [PpfCoverage.tsx](file://frontend/components/ppf/PpfCoverage.tsx)
- [PpfPrecision.tsx](file://frontend/components/ppf/PpfPrecision.tsx)
- [PpfProcess.tsx](file://frontend/components/ppf/PpfProcess.tsx)
- [PpfCompare.tsx](file://frontend/components/ppf/PpfCompare.tsx)
- [PpfFaq.tsx](file://frontend/components/ppf/PpfFaq.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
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
This document explains the Paint Protection Film (PPF) component group used on the dedicated service page. It covers all eight PPF sections: Hero, Why, Films, Coverage, Precision, Process, Compare, and FAQ. The focus is on PPF-specific features such as film types, coverage options, precision installation standards, and protection benefits. It also highlights how this component group differs from other services by emphasizing physical protection, brand selection, and a structured installation process.

## Project Structure
The PPF page is composed of a Next.js route that imports and renders each section component in order. Each section is a self-contained React component with consistent styling, reveal animations, and content data. A shared enquiry form and a scroll-reveal hook are reused across components.

```mermaid
graph TB
Page["PaintProtectionFilmPage<br/>Route"] --> Hero["PpfHero"]
Page --> Why["PpfWhy"]
Page --> Coverage["PpfCoverage"]
Page --> Films["PpfFilms"]
Page --> Precision["PpfPrecision"]
Page --> Process["PpfProcess"]
Page --> Compare["PpfCompare"]
Page --> FAQ["PpfFaq"]
Page --> Enquiry["Enquiry"]
Enquiry --> Hook["useReveal"]
Hero --> Hook
Why --> Hook
Coverage --> Hook
Films --> Hook
Precision --> Hook
Process --> Hook
Compare --> Hook
FAQ --> Hook
```

**Diagram sources**
- [page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [PpfHero.tsx:31-265](file://frontend/components/ppf/PpfHero.tsx#L31-L265)
- [PpfWhy.tsx:42-159](file://frontend/components/ppf/PpfWhy.tsx#L42-L159)
- [PpfFilms.tsx:16-176](file://frontend/components/ppf/PpfFilms.tsx#L16-L176)
- [PpfCoverage.tsx:36-170](file://frontend/components/ppf/PpfCoverage.tsx#L36-L170)
- [PpfPrecision.tsx:32-134](file://frontend/components/ppf/PpfPrecision.tsx#L32-L134)
- [PpfProcess.tsx:18-125](file://frontend/components/ppf/PpfProcess.tsx#L18-L125)
- [PpfCompare.tsx:61-236](file://frontend/components/ppf/PpfCompare.tsx#L61-L236)
- [PpfFaq.tsx:44-202](file://frontend/components/ppf/PpfFaq.tsx#L44-L202)
- [Enquiry.tsx:87-367](file://frontend/components/Enquiry.tsx#L87-L367)
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)

**Section sources**
- [page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

## Core Components
- PpfHero: Above-the-fold introduction to PPF with key specs, CTAs, and an image panel.
- PpfWhy: Six benefit cards explaining protection value (rock chips, scratches, UV, hydrophobic, finish preservation).
- PpfFilms: Brand plate wall showcasing available PPF brands.
- PpfCoverage: Four coverage tiers (full car, front-end, partial, high-impact areas).
- PpfPrecision: Installation standards emphasizing preparation, precision, finishing, and product selection.
- PpfProcess: Five-stage timeline (inspect, prepare, apply, finish, inspect).
- PpfCompare: Side-by-side comparison between PPF and ceramic coating.
- PpfFaq: Accordion-style Q&A covering fundamentals, longevity, self-healing, and combinations.

All components use a consistent visual language: dark backgrounds, accent glows, hover interactions, and scroll-triggered reveals via a shared hook.

**Section sources**
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [PpfWhy.tsx:1-160](file://frontend/components/ppf/PpfWhy.tsx#L1-L160)
- [PpfFilms.tsx:1-177](file://frontend/components/ppf/PpfFilms.tsx#L1-L177)
- [PpfCoverage.tsx:1-171](file://frontend/components/ppf/PpfCoverage.tsx#L1-L171)
- [PpfPrecision.tsx:1-135](file://frontend/components/ppf/PpfPrecision.tsx#L1-L135)
- [PpfProcess.tsx:1-126](file://frontend/components/ppf/PpfProcess.tsx#L1-L126)
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)
- [PpfFaq.tsx:1-203](file://frontend/components/ppf/PpfFaq.tsx#L1-L203)

## Architecture Overview
The PPF page composes its sections in a fixed sequence. Each section is independent but shares common patterns:
- Data arrays define content (benefits, films, coverage, steps, FAQs).
- Reusable reveal hook controls entrance animations.
- Consistent layout grid and typography scale.
- Shared CTA anchors point to the enquiry section.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Route as "PaintProtectionFilmPage"
participant Sections as "PPF Sections"
participant Enq as "Enquiry Form"
participant WA as "WhatsApp"
User->>Route : Open PPF page
Route->>Sections : Render Hero → Why → Coverage → Films → Precision → Process → Compare → FAQ
User->>Sections : Interact with CTAs or links
Sections-->>User : Scroll to #coverage / #enquiry
User->>Enq : Submit enquiry
Enq->>WA : Open WhatsApp with prefilled message
WA-->>User : Chat window
```

**Diagram sources**
- [page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [PpfHero.tsx:128-150](file://frontend/components/ppf/PpfHero.tsx#L128-L150)
- [PpfCoverage.tsx:157-165](file://frontend/components/ppf/PpfCoverage.tsx#L157-L165)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Detailed Component Analysis

### PpfHero
Purpose: Introduce PPF, highlight premium positioning, and drive users to coverage and enquiry.

Key behaviors:
- Breadcrumb navigation for context.
- Primary CTA “Get a PPF Quote” scrolls to the enquiry section.
- Secondary CTA “View Coverage” scrolls to the coverage section.
- Specs grid emphasizes Premium, Precision, Complete.
- Exposure rail lists hazards PPF mitigates (rock chips, scratches, UV, grime, self-healing, gloss retention).

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Breadcrumb["Render breadcrumb"]
Breadcrumb --> Headline["Show headline + description"]
Headline --> CTAs["Render CTAs: Quote + View Coverage"]
CTAs --> Specs["Display specs grid"]
Specs --> ImagePanel["Show workshop image panel"]
ImagePanel --> Exposures["List exposure rail items"]
Exposures --> End(["Ready"])
```

**Diagram sources**
- [PpfHero.tsx:62-151](file://frontend/components/ppf/PpfHero.tsx#L62-L151)
- [PpfHero.tsx:153-261](file://frontend/components/ppf/PpfHero.tsx#L153-L261)

**Section sources**
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)

### PpfWhy
Purpose: Communicate core protection benefits through six cards.

Highlights:
- Benefits include rock chip protection, scratch protection, self-healing options, UV/environmental protection, hydrophobic surface, and preserving the finish.
- Cards animate on scroll and have hover effects.

```mermaid
flowchart TD
Enter(["Section enters viewport"]) --> Header["Show header + intro text"]
Header --> Cards["Render benefit cards"]
Cards --> Hover["Hover states: lift, glow, sheen"]
Hover --> Exit(["Section complete"])
```

**Diagram sources**
- [PpfWhy.tsx:5-36](file://frontend/components/ppf/PpfWhy.tsx#L5-L36)
- [PpfWhy.tsx:66-155](file://frontend/components/ppf/PpfWhy.tsx#L66-L155)

**Section sources**
- [PpfWhy.tsx:1-160](file://frontend/components/ppf/PpfWhy.tsx#L1-L160)

### PpfFilms
Purpose: Showcase available PPF brands and invite users to ask for specifications.

Highlights:
- Plate wall displays four brands.
- Note clarifies that performance, finish, warranty, and features vary by product.
- CTA “Ask for specifications” links to the enquiry section.

```mermaid
flowchart TD
Enter(["Section enters viewport"]) --> Header["Show header + intro text"]
Header --> Plates["Render brand plates"]
Plates --> Notes["Show product note"]
Notes --> CTA["CTA: Ask for specifications"]
CTA --> End(["Ready"])
```

**Diagram sources**
- [PpfFilms.tsx:5-10](file://frontend/components/ppf/PpfFilms.tsx#L5-L10)
- [PpfFilms.tsx:40-172](file://frontend/components/ppf/PpfFilms.tsx#L40-L172)

**Section sources**
- [PpfFilms.tsx:1-177](file://frontend/components/ppf/PpfFilms.tsx#L1-L177)

### PpfCoverage
Purpose: Present coverage tiers tailored to vehicle exposure.

Highlights:
- Full Car PPF, Front-End PPF, Partial PPF, High-Impact Areas.
- Footer rail offers “Ask for a recommendation” linking to the enquiry section.

```mermaid
flowchart TD
Enter(["Section enters viewport"]) --> Header["Show header + intro text"]
Header --> Plates["Render coverage plates"]
Plates --> Footer["Footer rail + CTA"]
Footer --> End(["Ready"])
```

**Diagram sources**
- [PpfCoverage.tsx:5-30](file://frontend/components/ppf/PpfCoverage.tsx#L5-L30)
- [PpfCoverage.tsx:60-166](file://frontend/components/ppf/PpfCoverage.tsx#L60-L166)

**Section sources**
- [PpfCoverage.tsx:1-171](file://frontend/components/ppf/PpfCoverage.tsx#L1-L171)

### PpfPrecision
Purpose: Emphasize Hunterz’s installation standards and attention to detail.

Highlights:
- Standards: professional surface preparation, precision installation, clean edge & panel finishing, premium product selection.
- Grid of standard cards with hover effects.

```mermaid
flowchart TD
Enter(["Section enters viewport"]) --> Header["Show header + intro text"]
Header --> Standards["Render standards grid"]
Standards --> End(["Ready"])
```

**Diagram sources**
- [PpfPrecision.tsx:5-26](file://frontend/components/ppf/PpfPrecision.tsx#L5-L26)
- [PpfPrecision.tsx:55-130](file://frontend/components/ppf/PpfPrecision.tsx#L55-L130)

**Section sources**
- [PpfPrecision.tsx:1-135](file://frontend/components/ppf/PpfPrecision.tsx#L1-L135)

### PpfProcess
Purpose: Outline the five-stage installation process.

Highlights:
- Steps: Inspect, Prepare, Apply, Finish, Inspect.
- Timeline connector animates once when revealed.

```mermaid
flowchart TD
Enter(["Section enters viewport"]) --> Header["Show header + intro text"]
Header --> Timeline["Render timeline stages"]
Timeline --> Connector["Animate line-grow connector"]
Connector --> Footer["Footer rail"]
Footer --> End(["Ready"])
```

**Diagram sources**
- [PpfProcess.tsx:5-11](file://frontend/components/ppf/PpfProcess.tsx#L5-L11)
- [PpfProcess.tsx:41-121](file://frontend/components/ppf/PpfProcess.tsx#L41-L121)

**Section sources**
- [PpfProcess.tsx:1-126](file://frontend/components/ppf/PpfProcess.tsx#L1-L126)

### PpfCompare
Purpose: Clarify differences between PPF and ceramic coating and suggest combinations.

Highlights:
- Two panels: PPF (physical protection) vs Ceramic Coating (surface protection).
- VS medion on desktop.
- Combination note encourages pairing both; link to ceramic coating service.

```mermaid
flowchart TD
Enter(["Section enters viewport"]) --> Header["Show header + intro text"]
Header --> Panels["Render two technology panels"]
Panels --> Medallion["Desktop VS medallion"]
Medallion --> Combo["Combination note + link"]
Combo --> End(["Ready"])
```

**Diagram sources**
- [PpfCompare.tsx:6-31](file://frontend/components/ppf/PpfCompare.tsx#L6-L31)
- [PpfCompare.tsx:83-232](file://frontend/components/ppf/PpfCompare.tsx#L83-L232)

**Section sources**
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)

### PpfFaq
Purpose: Answer common questions about PPF.

Highlights:
- Accordion with single-open behavior.
- Topics: definition, PPF vs ceramic, self-healing, front-only coverage, longevity, combination usage.
- Contact call-to-action buttons for phone and WhatsApp.

```mermaid
flowchart TD
Enter(["Section enters viewport"]) --> Header["Show header + intro text"]
Header --> Accordion["Render FAQ list"]
Accordion --> Toggle["Toggle open/close panel"]
Toggle --> Contact["Contact buttons"]
Contact --> End(["Ready"])
```

**Diagram sources**
- [PpfFaq.tsx:6-37](file://frontend/components/ppf/PpfFaq.tsx#L6-L37)
- [PpfFaq.tsx:67-197](file://frontend/components/ppf/PpfFaq.tsx#L67-L197)

**Section sources**
- [PpfFaq.tsx:1-203](file://frontend/components/ppf/PpfFaq.tsx#L1-L203)

## Dependency Analysis
- Shared utilities:
  - useReveal: Provides intersection observer-based reveal state for entrance animations.
  - Enquiry: Handles form state and submits via WhatsApp with prefilled message.
- Page composition:
  - The route imports and renders all PPF sections in order and includes Enquiry at the end.
- Cross-linking:
  - CTAs in Hero, Coverage, Films, and Compare navigate to #coverage or #enquiry.
  - Compare links to the ceramic coating service page.

```mermaid
graph LR
Hook["useReveal"] --> Sections["PPF Sections"]
Enq["Enquiry"] --> WA["WhatsApp"]
Route["PaintProtectionFilmPage"] --> Sections
Route --> Enq
Sections --> |anchors|#Coverage["#coverage"]
Sections --> |anchors|#Enquiry["#enquiry"]
Compare["PpfCompare"] --> Ceramic["Ceramic Coating Service"]
```

**Diagram sources**
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)
- [Enquiry.tsx:87-367](file://frontend/components/Enquiry.tsx#L87-L367)
- [page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [PpfCompare.tsx:223-231](file://frontend/components/ppf/PpfCompare.tsx#L223-L231)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)

## Performance Considerations
- Animations are primarily CSS-driven; JS only toggles reveal state.
- IntersectionObserver is used to trigger animations only when sections enter the viewport.
- Reduced motion preference is respected by immediately showing content when enabled.
- Images use optimized loading attributes and priority hints where appropriate.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- If sections do not animate:
  - Ensure IntersectionObserver is available and not blocked by reduced-motion settings.
  - Verify the section ref is attached and the container is visible in the DOM.
- If CTAs do not scroll correctly:
  - Confirm anchor IDs (#coverage, #enquiry) exist in the rendered page.
- If enquiry submission does not open WhatsApp:
  - Check that the phone number is valid and the browser allows popups for external links.
  - Validate that the form fields are populated before submission.

**Section sources**
- [useReveal.ts:12-52](file://frontend/components/useReveal.ts#L12-L52)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Conclusion
The PPF component group delivers a cohesive, visually consistent experience focused on paint protection. It clearly communicates protection benefits, available film brands, coverage options, installation precision, and process transparency. The structure differentiates PPF from other services by emphasizing physical protection, brand selection, and a measured installation workflow. The shared reveal hook and enquiry form provide reusable UX patterns across the site.

[No sources needed since this section summarizes without analyzing specific files]