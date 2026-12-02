# Paint Protection Film (PPF) Page

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [PpfHero.tsx](file://frontend/components/ppf/PpfHero.tsx)
- [PpfWhy.tsx](file://frontend/components/ppf/PpfWhy.tsx)
- [PpfCoverage.tsx](file://frontend/components/ppf/PpfCoverage.tsx)
- [PpfFilms.tsx](file://frontend/components/ppf/PpfFilms.tsx)
- [PpfPrecision.tsx](file://frontend/components/ppf/PpfPrecision.tsx)
- [PpfProcess.tsx](file://frontend/components/ppf/PpfProcess.tsx)
- [PpfCompare.tsx](file://frontend/components/ppf/PpfCompare.tsx)
- [PpfFaq.tsx](file://frontend/components/ppf/PpfFaq.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [services.ts](file://frontend/lib/services.ts)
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
This document explains the Paint Protection Film service page implementation. It covers the PPF-specific sections: hero with film showcase, why choose PPF benefits, film types and coverage options, precision installation process, comparison with other protection methods, and FAQ. It also documents SEO metadata, JSON-LD schema for PPF services, and how the enquiry form is preconfigured for PPF services. Finally, it provides guidelines for customizing PPF content while maintaining consistency with the overall design system.

## Project Structure
The PPF page is a Next.js App Router route that composes multiple feature components under a shared layout. The page exports metadata and injects structured data for search engines. Each section component follows a consistent visual language and uses a scroll-triggered reveal utility for entrance animations.

```mermaid
graph TB
A["Page<br/>app/services/paint-protection-film/page.tsx"] --> B["Navbar"]
A --> C["Footer"]
A --> D["PpfHero"]
A --> E["PpfWhy"]
A --> F["PpfCoverage"]
A --> G["PpfFilms"]
A --> H["PpfPrecision"]
A --> I["PpfProcess"]
A --> J["PpfCompare"]
A --> K["PpfFaq"]
A --> L["Enquiry"]
L --> M["WhatsApp Enquiry Flow"]
```

**Diagram sources**
- [page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [PpfWhy.tsx:1-160](file://frontend/components/ppf/PpfWhy.tsx#L1-L160)
- [PpfCoverage.tsx:1-171](file://frontend/components/ppf/PpfCoverage.tsx#L1-L171)
- [PpfFilms.tsx:1-177](file://frontend/components/ppf/PpfFilms.tsx#L1-L177)
- [PpfPrecision.tsx:1-135](file://frontend/components/ppf/PpfPrecision.tsx#L1-L135)
- [PpfProcess.tsx:1-126](file://frontend/components/ppf/PpfProcess.tsx#L1-L126)
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)
- [PpfFaq.tsx:1-203](file://frontend/components/ppf/PpfFaq.tsx#L1-L203)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

**Section sources**
- [page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

## Core Components
- Hero: Introduces PPF with headline, exposure tags, CTAs, and workshop image.
- Why PPF: Six benefit cards explaining protection value.
- Coverage: Four coverage tiers from full car to high-impact areas.
- Films: Brand plate wall showcasing available PPF brands.
- Precision: Installation standards and quality focus.
- Process: Five-stage timeline from inspect to finish.
- Compare: Side-by-side comparison with ceramic coating.
- FAQ: Accordion with six common questions.
- Enquiry: Preconfigured form targeting WhatsApp with default service set to PPF.

**Section sources**
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [PpfWhy.tsx:1-160](file://frontend/components/ppf/PpfWhy.tsx#L1-L160)
- [PpfCoverage.tsx:1-171](file://frontend/components/ppf/PpfCoverage.tsx#L1-L171)
- [PpfFilms.tsx:1-177](file://frontend/components/ppf/PpfFilms.tsx#L1-L177)
- [PpfPrecision.tsx:1-135](file://frontend/components/ppf/PpfPrecision.tsx#L1-L135)
- [PpfProcess.tsx:1-126](file://frontend/components/ppf/PpfProcess.tsx#L1-L126)
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)
- [PpfFaq.tsx:1-203](file://frontend/components/ppf/PpfFaq.tsx#L1-L203)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Architecture Overview
The page composes modular components that share a dark theme, grid-based layouts, and CSS-only hover effects. Scroll-triggered reveals are handled by a single hook used across components. The enquiry form routes submissions to WhatsApp without a backend.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Page as "PPF Page"
participant Sections as "PPF Sections"
participant Form as "Enquiry Form"
participant WA as "WhatsApp"
User->>Page : Load /services/paint-protection-film
Page->>Sections : Render Hero → Why → Coverage → Films → Precision → Process → Compare → FAQ
User->>Form : Click "Get a PPF Quote" or "Send Enquiry"
Form->>Form : Compose prefilled message with defaultService="Paint Protection Film (PPF)"
Form->>WA : Open wa.me link with encoded text
WA-->>User : WhatsApp chat with prefilled message
```

**Diagram sources**
- [page.tsx:59-82](file://frontend/app/services/paint-protection-film/page.tsx#L59-L82)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

## Detailed Component Analysis

### Hero Section
- Purpose: Introduce PPF, highlight key exposures, and drive users to quote or view coverage.
- Key elements: Eyebrow tag, headline, description, two CTAs, specs list, workshop image with overlays, exposure rail.
- Accessibility: Uses aria-hidden for decorative elements, semantic headings, and descriptive alt text for images.
- Performance: Above-the-fold animation is pure CSS; image uses priority loading and responsive sizes.

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Headline["Headline + Description"]
Headline --> CTAs["CTAs: Get a PPF Quote, View Coverage"]
CTAs --> Specs["Specs: Premium, Precision, Complete"]
Specs --> Image["Workshop Image with Overlays"]
Image --> Exposures["Exposure Rail: Rock chips, Scratches, UV, Grime, Self-healing, Gloss"]
Exposures --> End(["End"])
```

**Diagram sources**
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)

**Section sources**
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)

### Why Choose PPF Benefits
- Purpose: Communicate core benefits through six cards.
- Data model: Array of benefit objects with index, title, copy.
- Interaction: Hover lift, ignition line, orbiting node, sheen; entrance via useReveal.

```mermaid
classDiagram
class Benefit {
+string index
+string title
+string copy
}
class PpfWhy {
+render() JSX
}
PpfWhy --> Benefit : "renders cards"
```

**Diagram sources**
- [PpfWhy.tsx:1-160](file://frontend/components/ppf/PpfWhy.tsx#L1-L160)

**Section sources**
- [PpfWhy.tsx:1-160](file://frontend/components/ppf/PpfWhy.tsx#L1-L160)

### Film Types and Coverage Options
- Coverage tiers: Full Car PPF, Front-End PPF, Partial PPF, High-Impact Areas.
- Brands: XPEL, LLumar, RhinoPro, 3M.
- Notes: Product performance varies; ask team for vehicle-specific specifications.

```mermaid
flowchart TD
A["Coverage Tiers"] --> A1["Full Car PPF"]
A --> A2["Front-End PPF"]
A --> A3["Partial PPF"]
A --> A4["High-Impact Areas"]
B["Brands"] --> B1["XPEL"]
B --> B2["LLumar"]
B --> B3["RhinoPro"]
B --> B4["3M"]
```

**Diagram sources**
- [PpfCoverage.tsx:1-171](file://frontend/components/ppf/PpfCoverage.tsx#L1-L171)
- [PpfFilms.tsx:1-177](file://frontend/components/ppf/PpfFilms.tsx#L1-L177)

**Section sources**
- [PpfCoverage.tsx:1-171](file://frontend/components/ppf/PpfCoverage.tsx#L1-L171)
- [PpfFilms.tsx:1-177](file://frontend/components/ppf/PpfFilms.tsx#L1-L177)

### Precision Installation Process
- Standards: Professional surface preparation, precision installation, clean edge finishing, premium product selection.
- Timeline: Inspect → Prepare → Apply → Finish → Inspect.

```mermaid
flowchart TD
S1["Inspect"] --> S2["Prepare"]
S2 --> S3["Apply"]
S3 --> S4["Finish"]
S4 --> S5["Inspect"]
```

**Diagram sources**
- [PpfPrecision.tsx:1-135](file://frontend/components/ppf/PpfPrecision.tsx#L1-L135)
- [PpfProcess.tsx:1-126](file://frontend/components/ppf/PpfProcess.tsx#L1-L126)

**Section sources**
- [PpfPrecision.tsx:1-135](file://frontend/components/ppf/PpfPrecision.tsx#L1-L135)
- [PpfProcess.tsx:1-126](file://frontend/components/ppf/PpfProcess.tsx#L1-L126)

### Comparison With Other Protection Methods
- Focus: PPF vs Ceramic Coating.
- Highlights: PPF offers physical barrier and chip protection; ceramic coating adds gloss and hydrophobic properties.
- Combination note: Many owners pair both for impact protection plus gloss/maintenance.

```mermaid
flowchart LR
PPF["PPF<br/>Physical protection"] --- CER["Ceramic Coating<br/>Surface protection"]
PPF --> COMB["Used together for best results"]
CER --> COMB
```

**Diagram sources**
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)

**Section sources**
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)

### FAQ Section
- Content: Six Q&As covering definition, self-healing, front-end only, longevity, combination with ceramic coating.
- Interaction: Single-open accordion using CSS grid row transitions; accessible attributes on triggers and panels.

```mermaid
stateDiagram-v2
[*] --> Closed
Closed --> Open : "Click question"
Open --> Closed : "Click same question"
```

**Diagram sources**
- [PpfFaq.tsx:1-203](file://frontend/components/ppf/PpfFaq.tsx#L1-L203)

**Section sources**
- [PpfFaq.tsx:1-203](file://frontend/components/ppf/PpfFaq.tsx#L1-L203)

### Enquiry Form Preconfiguration for PPF
- Default service: Set to "Paint Protection Film (PPF)".
- Submission: Composes a prefilled message including name, phone, vehicle, service, requirement and opens WhatsApp.
- Contact rows: Phone, WhatsApp, Email, Visit Us.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Form as "Enquiry Form"
participant WA as "WhatsApp"
User->>Form : Fill fields
Form->>Form : onSubmit() builds message
Form->>WA : window.open(wa.me?text=encodedMessage)
WA-->>User : Opens chat with prefilled message
```

**Diagram sources**
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Dependency Analysis
- Page composition: The route imports all PPF sections and the shared Enquiry component.
- Reveal utility: All interactive sections use useReveal for scroll-triggered entrance animations.
- Service links: The global service navigation includes PPF at the correct path.

```mermaid
graph LR
Page["page.tsx"] --> PpfHero
Page --> PpfWhy
Page --> PpfCoverage
Page --> PpfFilms
Page --> PpfPrecision
Page --> PpfProcess
Page --> PpfCompare
Page --> PpfFaq
Page --> Enq["Enquiry.tsx"]
Enq --> UseReveal["useReveal.ts"]
Nav["services.ts"] --> Page
```

**Diagram sources**
- [page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Performance Considerations
- Avoid heavy JS animations above the fold; hero uses CSS-only motion for immediate perceived performance.
- Images use Next.js Image with priority and responsive sizes to optimize loading.
- IntersectionObserver is guarded for reduced-motion preferences and missing support.
- Keep arrays of content small and static to minimize re-renders.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing reveal animations: Ensure useReveal is imported and ref is attached to the root element. Check browser support for IntersectionObserver and prefers-reduced-motion.
- Enquiry not prefilling service: Confirm the page passes defaultService prop to Enquiry.
- WhatsApp link not opening: Verify WHATSAPP_NUMBER constant and that the device supports wa.me links.
- SEO metadata not rendering: Ensure metadata export exists in the page file and script injection for JSON-LD is present.

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

## Conclusion
The PPF page delivers a cohesive, conversion-focused experience with clear sections for benefits, coverage, films, installation standards, process, comparison, and FAQs. SEO metadata and JSON-LD improve discoverability, while the enquiry form streamlines lead capture through WhatsApp. Following the customization guidelines ensures consistency with the design system and maintains performance and accessibility.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### SEO Metadata and JSON-LD Schema
- Title and description target local intent and PPF keywords.
- Open Graph metadata sets social preview title and description.
- JSON-LD defines a Service entity with provider details and area served.

```mermaid
flowchart TD
Meta["Metadata Export"] --> OG["Open Graph"]
Meta --> Keywords["Keywords"]
Schema["JSON-LD Script"] --> LD["@type Service"]
LD --> Provider["Provider AutoRepair"]
LD --> Area["AreaServed City"]
```

**Diagram sources**
- [page.tsx:15-57](file://frontend/app/services/paint-protection-film/page.tsx#L15-L57)

**Section sources**
- [page.tsx:15-57](file://frontend/app/services/paint-protection-film/page.tsx#L15-L57)

### Customization Guidelines
- Update content arrays within each component to change benefits, coverage, brands, steps, or FAQs.
- Maintain consistent structure: index, title, copy/note/tag where applicable.
- Keep visual tokens consistent: colors, spacing, typography classes, and hover states.
- Preserve accessibility: keep aria-hidden on decorative elements, provide meaningful alt text, and ensure buttons have proper roles and labels.
- For new sections, follow the existing pattern: wrap in a section with id, attach useReveal ref, and add ambient background layers.

**Section sources**
- [PpfWhy.tsx:1-160](file://frontend/components/ppf/PpfWhy.tsx#L1-L160)
- [PpfCoverage.tsx:1-171](file://frontend/components/ppf/PpfCoverage.tsx#L1-L171)
- [PpfFilms.tsx:1-177](file://frontend/components/ppf/PpfFilms.tsx#L1-L177)
- [PpfProcess.tsx:1-126](file://frontend/components/ppf/PpfProcess.tsx#L1-L126)
- [PpfCompare.tsx:1-237](file://frontend/components/ppf/PpfCompare.tsx#L1-L237)
- [PpfFaq.tsx:1-203](file://frontend/components/ppf/PpfFaq.tsx#L1-L203)