# Ceramic Coating Components

<cite>
**Referenced Files in This Document**   
- [page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
- [CeramicHero.tsx](file://frontend/components/ceramic/CeramicHero.tsx)
- [CeramicIntro.tsx](file://frontend/components/ceramic/CeramicIntro.tsx)
- [CeramicWhat.tsx](file://frontend/components/ceramic/CeramicWhat.tsx)
- [CeramicBenefits.tsx](file://frontend/components/ceramic/CeramicBenefits.tsx)
- [CeramicAreas.tsx](file://frontend/components/ceramic/CeramicAreas.tsx)
- [CeramicPrep.tsx](file://frontend/components/ceramic/CeramicPrep.tsx)
- [CeramicProcess.tsx](file://frontend/components/ceramic/CeramicProcess.tsx)
- [CeramicCompare.tsx](file://frontend/components/ceramic/CeramicCompare.tsx)
- [CeramicFit.tsx](file://frontend/components/ceramic/CeramicFit.tsx)
- [CeramicCare.tsx](file://frontend/components/ceramic/CeramicCare.tsx)
- [CeramicFaq.tsx](file://frontend/components/ceramic/CeramicFaq.tsx)
- [CeramicLocal.tsx](file://frontend/components/ceramic/CeramicLocal.tsx)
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
This document explains the Ceramic Coating component group used for the Hunterz Car Accessories service page. It covers all 12 components: Hero, Intro, What, Benefits, Areas, Prep, Process, Compare, Fit, Care, FAQ, and Local. The documentation focuses on ceramic coating-specific features such as coverage areas, preparation steps, application process, maintenance requirements, and how benefits are communicated through the UI. It also includes diagrams showing component relationships, data flows, and key user workflows like area selection and preparation visualization.

## Project Structure
The Ceramic Coating page is a Next.js route that composes 12 dedicated sections. Each section is a self-contained React component with its own styling, content, and interaction patterns. The page also provides metadata, structured data, and an enquiry form preselected for Ceramic Coating.

```mermaid
graph TB
Page["Ceramic Coating Page<br/>Route Entry"] --> Hero["CeramicHero"]
Page --> Intro["CeramicIntro"]
Page --> What["CeramicWhat"]
Page --> Benefits["CeramicBenefits"]
Page --> Areas["CeramicAreas"]
Page --> Prep["CeramicPrep"]
Page --> Process["CeramicProcess"]
Page --> Compare["CeramicCompare"]
Page --> Fit["CeramicFit"]
Page --> Care["CeramicCare"]
Page --> Faq["CeramicFaq"]
Page --> Local["CeramicLocal"]
Page --> Enquiry["Enquiry Form"]
```

**Diagram sources**
- [page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)

**Section sources**
- [page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)

## Core Components
The 12 components follow a consistent design system:
- Dark theme with ink/flame color tokens
- Hairline grid backgrounds and ambient glow
- Scroll-triggered reveal animations via a shared hook
- Numbered cards, timelines, and comparison panels
- Clear CTAs to the enquiry form or WhatsApp/phone contact

Key responsibilities by component:
- Hero: Above-the-fold introduction, exposure rail, and primary CTAs
- Intro: Positioning statement and honesty note about limitations versus PPF
- What: Explanation of coating effects (gloss, hydrophobic behavior, resistance, easier maintenance)
- Benefits: Six benefit cards emphasizing gloss, protection, and maintenance
- Areas: Coverage areas including paint, wheels, glass, and exterior surfaces
- Prep: Preparation standards emphasizing surface readiness and inspection
- Process: Six-stage timeline from inspection to curing and final inspection
- Compare: Side-by-side comparison between ceramic coating and PPF
- Fit: Ownership profiles suited for ceramic coating
- Care: Maintenance habits to preserve performance
- FAQ: Accordion-style answers covering common questions
- Local: Local SEO copy, related services, and closing CTA band

**Section sources**
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [CeramicIntro.tsx:1-156](file://frontend/components/ceramic/CeramicIntro.tsx#L1-L156)
- [CeramicWhat.tsx:1-201](file://frontend/components/ceramic/CeramicWhat.tsx#L1-L201)
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-L161)
- [CeramicAreas.tsx:1-171](file://frontend/components/ceramic/CeramicAreas.tsx#L1-L171)
- [CeramicPrep.tsx:1-142](file://frontend/components/ceramic/CeramicPrep.tsx#L1-L142)
- [CeramicProcess.tsx:1-150](file://frontend/components/ceramic/CeramicProcess.tsx#L1-L150)
- [CeramicCompare.tsx:1-251](file://frontend/components/ceramic/CeramicCompare.tsx#L1-L251)
- [CeramicFit.tsx:1-141](file://frontend/components/ceramic/CeramicFit.tsx#L1-L141)
- [CeramicCare.tsx:1-147](file://frontend/components/ceramic/CeramicCare.tsx#L1-L147)
- [CeramicFaq.tsx:1-205](file://frontend/components/ceramic/CeramicFaq.tsx#L1-L205)
- [CeramicLocal.tsx:1-218](file://frontend/components/ceramic/CeramicLocal.tsx#L1-L218)

## Architecture Overview
The page composes a linear narrative:
1. Hero introduces the service and environment
2. Intro frames expectations and limitations
3. What explains coating effects
4. Benefits highlight value
5. Areas show coverage options
6. Prep emphasizes preparation quality
7. Process visualizes the six-stage workflow
8. Compare clarifies coating vs PPF
9. Fit aligns with owner profiles
10. Care outlines maintenance
11. FAQ resolves doubts
12. Local reinforces location and offers CTAs

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Page as "Ceramic Coating Page"
participant Sections as "12 Ceramic Sections"
participant Enquiry as "Enquiry Form"
User->>Page : Load /services/ceramic-coating
Page->>Sections : Render Hero → Intro → What → Benefits → Areas → Prep → Process → Compare → Fit → Care → FAQ → Local
User->>Sections : Scroll through sections
User->>Enquiry : Click CTA or Book Appointment
Enquiry-->>User : Preselected "Ceramic Coating"
```

**Diagram sources**
- [page.tsx:62-97](file://frontend/app/services/ceramic-coating/page.tsx#L62-L97)

**Section sources**
- [page.tsx:62-97](file://frontend/app/services/ceramic-coating/page.tsx#L62-L97)

## Detailed Component Analysis

### Hero
Purpose:
- Introduce ceramic coating in Vijayawada
- Communicate core promises: deep gloss, hydrophobic protection, easier maintenance
- Provide primary CTAs to quote and booking
- Show environmental exposures the coating helps manage

UI highlights:
- Ambient background with subtle grid and glow
- Breadcrumb navigation
- Eyebrow label with animated beam ring
- Specs strip: Professional Application, Paint Preparation, Premium Finish
- Workshop image with light sweep and framing brackets
- Exposure rail listing sunlight, rain, dust, road grime, bird droppings, tree sap

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Copy["Headline + Subheadline"]
Copy --> Exposures["Exposure Rail"]
Copy --> CTAs["Quote + Book CTAs"]
CTAs --> EnquiryAnchor["Scroll to Enquiry"]
Exposures --> Context["Environmental Protection Context"]
```

**Diagram sources**
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)

**Section sources**
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)

### Intro
Purpose:
- Set realistic expectations
- Explain what ceramic coating does and does not do
- Link to PPF when physical impact protection is needed

Key messaging:
- Not permanent or scratch-proof
- Does not provide the same impact protection as PPF
- Focus on complete process: preparation, correction where required, precise application, final inspection

```mermaid
flowchart TD
Start(["Intro Entry"]) --> Statement["Protection Statement"]
Statement --> Honesty["Limitations Note"]
Honesty --> PPFLink["Explore PPF"]
```

**Diagram sources**
- [CeramicIntro.tsx:1-156](file://frontend/components/ceramic/CeramicIntro.tsx#L1-L156)

**Section sources**
- [CeramicIntro.tsx:1-156](file://frontend/components/ceramic/CeramicIntro.tsx#L1-L156)

### What
Purpose:
- Explain coating effects clearly
- Differentiate from traditional wax

Effects presented:
- Gloss enhancement
- Hydrophobic protection
- Environmental resistance
- Easier maintenance

```mermaid
classDiagram
class Effects {
+Gloss Enhancement
+Hydrophobic Protection
+Environmental Resistance
+Easier Maintenance
}
```

**Diagram sources**
- [CeramicWhat.tsx:1-201](file://frontend/components/ceramic/CeramicWhat.tsx#L1-L201)

**Section sources**
- [CeramicWhat.tsx:1-201](file://frontend/components/ceramic/CeramicWhat.tsx#L1-L201)

### Benefits
Purpose:
- Summarize value propositions
- Reinforce long-lasting protection compared to conventional waxes

Benefits listed:
- Deep gloss and paint clarity
- Hydrophobic water repellency
- UV and environmental protection
- Chemical and contaminant resistance
- Easier car cleaning
- Long-lasting surface protection

```mermaid
flowchart TD
Start(["Benefits Entry"]) --> Cards["Six Benefit Cards"]
Cards --> Value["More Shine · More Protection · Less Maintenance"]
```

**Diagram sources**
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-L161)

**Section sources**
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-L161)

### Areas
Purpose:
- Show coverage areas beyond paint
- Encourage consultation for suitability

Coverage areas:
- Paint ceramic coating
- Wheel ceramic coating
- Glass protection
- Exterior surface protection (trim and compatible materials)

Area selection UX:
- Numbered plates with tags
- Hover interactions
- Footer rail inviting consultation

```mermaid
flowchart TD
Start(["Areas Entry"]) --> Selection["Area Cards"]
Selection --> Consultation["Ask what suits your car"]
```

**Diagram sources**
- [CeramicAreas.tsx:1-171](file://frontend/components/ceramic/CeramicAreas.tsx#L1-L171)

**Section sources**
- [CeramicAreas.tsx:1-171](file://frontend/components/ceramic/CeramicAreas.tsx#L1-L171)

### Prep
Purpose:
- Emphasize that preparation determines final finish
- Highlight professional standards

Standards:
- Professional surface preparation
- Paint correction where required
- Precision application
- Quality inspection
- Premium automotive care

```mermaid
flowchart TD
Start(["Prep Entry"]) --> Standards["Preparation Standards Wall"]
Standards --> Outcome["Final Finish Starts With Proper Preparation"]
```

**Diagram sources**
- [CeramicPrep.tsx:1-142](file://frontend/components/ceramic/CeramicPrep.tsx#L1-L142)

**Section sources**
- [CeramicPrep.tsx:1-142](file://frontend/components/ceramic/CeramicPrep.tsx#L1-L142)

### Process
Purpose:
- Visualize the six-stage application workflow
- Reassure customers about measured sequence and inspection

Stages:
- Vehicle inspection
- Wash and decontamination
- Paint correction
- Surface preparation
- Coating application
- Curing and inspection

```mermaid
sequenceDiagram
participant Customer as "Customer"
participant Technician as "Technician"
participant Coating as "Coating Layer"
Customer->>Technician : Vehicle Inspection
Technician->>Technician : Wash & Decontamination
Technician->>Technician : Paint Correction
Technician->>Technician : Surface Preparation
Technician->>Coating : Coating Application
Technician->>Technician : Curing & Inspection
Technician-->>Customer : Delivery After Final Check
```

**Diagram sources**
- [CeramicProcess.tsx:1-150](file://frontend/components/ceramic/CeramicProcess.tsx#L1-L150)

**Section sources**
- [CeramicProcess.tsx:1-150](file://frontend/components/ceramic/CeramicProcess.tsx#L1-L150)

### Compare
Purpose:
- Clarify differences between ceramic coating and PPF
- Help users choose the right protection

Comparison points:
- Ceramic coating: surface protection, gloss, hydrophobic behavior, easier cleaning, no physical impact protection equal to PPF
- PPF: physical layer, stone chip protection, scratch reduction, potential self-healing, designed for physical protection

Decision support:
- VS medion
- Decision note encouraging consultation

```mermaid
flowchart TD
Start(["Compare Entry"]) --> Panels["Two Panels: Coating vs PPF"]
Panels --> Decision["Not sure which protection is right?"]
Decision --> Consultation["Speak with the Hunterz team"]
```

**Diagram sources**
- [CeramicCompare.tsx:1-251](file://frontend/components/ceramic/CeramicCompare.tsx#L1-L251)

**Section sources**
- [CeramicCompare.tsx:1-251](file://frontend/components/ceramic/CeramicCompare.tsx#L1-L251)

### Fit
Purpose:
- Align ceramic coating with ownership profiles
- Help users identify if it suits their vehicle use case

Audiences:
- Daily drivers
- New cars
- Luxury vehicles
- Performance cars
- Recently detailed cars

```mermaid
flowchart TD
Start(["Fit Entry"]) --> Profiles["Ownership Profiles"]
Profiles --> Suitability["Right coating depends on usage, storage, expectations"]
```

**Diagram sources**
- [CeramicFit.tsx:1-141](file://frontend/components/ceramic/CeramicFit.tsx#L1-L141)

**Section sources**
- [CeramicFit.tsx:1-141](file://frontend/components/ceramic/CeramicFit.tsx#L1-L141)

### Care
Purpose:
- Communicate maintenance requirements
- Preserve coating performance over time

Care habits:
- Regular washing
- Use recommended products
- Avoid abrasive cleaning
- Remove contaminants promptly
- Periodic inspection

```mermaid
flowchart TD
Start(["Care Entry"]) --> Habits["Five Care Habits"]
Habits --> Performance["Your Coating Performs Better With the Right Care"]
```

**Diagram sources**
- [CeramicCare.tsx:1-147](file://frontend/components/ceramic/CeramicCare.tsx#L1-L147)

**Section sources**
- [CeramicCare.tsx:1-147](file://frontend/components/ceramic/CeramicCare.tsx#L1-L147)

### FAQ
Purpose:
- Address common questions
- Provide clear guidance on longevity, compatibility, and limitations

Topics covered:
- Definition of ceramic coating
- Benefits overview
- Scratch protection limits
- Longevity factors
- Application on new cars
- Compatibility over PPF
- Non-permanent nature
- Relationship to PPF

Interaction:
- Single-open accordion
- Accessible attributes and keyboard focus styles
- Contact CTAs for further help

```mermaid
flowchart TD
Start(["FAQ Entry"]) --> Accordion["Accordion Panels"]
Accordion --> Contact["Call or WhatsApp for Guidance"]
```

**Diagram sources**
- [CeramicFaq.tsx:1-205](file://frontend/components/ceramic/CeramicFaq.tsx#L1-L205)

**Section sources**
- [CeramicFaq.tsx:1-205](file://frontend/components/ceramic/CeramicFaq.tsx#L1-L205)

### Local
Purpose:
- Reinforce local presence in Vijayawada
- Cross-link related services
- Close with strong CTAs

Features:
- Local SEO copy
- Related services chips
- Closing CTA band with book, WhatsApp, and phone links

```mermaid
flowchart TD
Start(["Local Entry"]) --> Copy["Local Presence + Services Overview"]
Copy --> Chips["Related Services Chips"]
Chips --> CTAs["Book · WhatsApp · Call"]
```

**Diagram sources**
- [CeramicLocal.tsx:1-218](file://frontend/components/ceramic/CeramicLocal.tsx#L1-L218)

**Section sources**
- [CeramicLocal.tsx:1-218](file://frontend/components/ceramic/CeramicLocal.tsx#L1-L218)

## Dependency Analysis
Shared dependencies and patterns:
- useReveal hook: Provides scroll-triggered reveal animations across most components
- Next.js Image and Link: Used for optimized images and routing
- Tailwind CSS classes: Consistent dark theme, typography, spacing, and hover states
- Shared motion language: Glow, beam, orbit, rise, line-grow animations

Component coupling:
- Page.tsx composes all 12 components in order
- Components are mostly independent; they share styling and animation patterns rather than direct imports
- Some components link to other service pages (e.g., PPF) for cross-promotion

```mermaid
graph LR
Hook["useReveal Hook"] --> All["All Ceramic Sections"]
NextImage["Next.js Image"] --> Hero["CeramicHero"]
NextLink["Next.js Link"] --> Local["CeramicLocal"]
Tailwind["Tailwind Styles"] --> All
```

**Diagram sources**
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [CeramicLocal.tsx:1-218](file://frontend/components/ceramic/CeramicLocal.tsx#L1-L218)

**Section sources**
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [CeramicLocal.tsx:1-218](file://frontend/components/ceramic/CeramicLocal.tsx#L1-L218)

## Performance Considerations
- Static hero image uses priority loading to improve perceived performance
- Animations are primarily CSS-based to avoid heavy JavaScript overhead
- Reveal animations are triggered on scroll using a shared hook, minimizing initial render cost
- Grid layouts and responsive breakpoints ensure efficient rendering across devices
- Avoid excessive DOM nesting within cards to maintain smooth hover transitions

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing imagery: Ensure the ceramic coating image path exists at the expected public directory
- Broken links: Verify internal routes for PPF and other services exist
- Accessibility: Confirm aria attributes and focus styles are present in interactive elements like FAQ buttons
- Animation glitches: Validate CSS animation classes and delays; ensure reveal hook is properly attached to section refs
- Mobile responsiveness: Test grid layouts and text scaling across breakpoints

**Section sources**
- [CeramicHero.tsx:192-204](file://frontend/components/ceramic/CeramicHero.tsx#L192-L204)
- [CeramicFaq.tsx:147-195](file://frontend/components/ceramic/CeramicFaq.tsx#L147-L195)

## Conclusion
The Ceramic Coating component group delivers a cohesive, visually consistent, and informative experience. It communicates ceramic coating benefits clearly, sets realistic expectations, guides users through coverage areas and preparation, visualizes the application process, compares alternatives, and provides actionable next steps. The architecture favors modular, reusable components with shared styling and animation patterns, making it maintainable and scalable for future enhancements.

[No sources needed since this section summarizes without analyzing specific files]