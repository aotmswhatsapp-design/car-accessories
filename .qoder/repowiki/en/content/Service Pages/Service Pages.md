# Service Pages

<cite>
**Referenced Files in This Document**
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [alloy-wheels-tyres page.tsx](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [ceramic-coating page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
- [interior-upgrades page.tsx](file://frontend/app/services/interior-upgrades/page.tsx)
- [paint-protection-film page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [sound-proofing page.tsx](file://frontend/app/services/sound-proofing/page.tsx)
- [4x4-modification page.tsx](file://frontend/app/services/4x4-modification/page.tsx)
- [thar-mods page.tsx](file://frontend/app/services/thar-mods/page.tsx)
- [AccessoriesBenefits.tsx](file://frontend/components/accessories/AccessoriesBenefits.tsx)
- [AccessoriesCare.tsx](file://frontend/components/accessories/AccessoriesCare.tsx)
- [AccessoriesCompare.tsx](file://frontend/components/accessories/AccessoriesCompare.tsx)
- [AccessoriesFaq.tsx](file://frontend/components/accessories/AccessoriesFaq.tsx)
- [CeramicAreas.tsx](file://frontend/components/ceramic/CeramicAreas.tsx)
- [PpfCoverage.tsx](file://frontend/components/ppf/PpfCoverage.tsx)
- [SoundZones.tsx](file://frontend/components/sound/SoundZones.tsx)
- [TharStages.tsx](file://frontend/components/thar/TharStages.tsx)
</cite>

## Update Summary
**Changes Made**
- Updated to reflect the complete set of eight service-specific landing pages now present under `frontend/app/services`
- Added comprehensive documentation for all eight service pages: car accessories, alloy wheels & tyres, ceramic coating, interior upgrades, paint protection film, sound proofing, 4x4 modification, and Thar modifications
- Expanded section composition analysis to cover service-specific section variants including CeramicAreas, PpfCoverage, SoundZones, and TharStages
- Clarified that all eight pages follow the same metadata, JSON-LD, and enquiry preselection contract while using feature-scoped section components
- Revised guidelines for adding new service pages and maintaining consistency across the full service catalog
- Enhanced detailed component analysis with specific examples from each service's benefit, care, comparison, and FAQ sections

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Service Page Catalog](#service-page-catalog)
7. [SEO Implementation](#seo-implementation)
8. [Section Composition Patterns](#section-composition-patterns)
9. [Adding a New Service Page](#adding-a-new-service-page)
10. [Dependency Analysis](#dependency-analysis)
11. [Performance Considerations](#performance-considerations)
12. [Troubleshooting Guide](#troubleshooting-guide)
13. [Conclusion](#conclusion)

## Introduction
This document describes the current service landing pages system for car accessories, alloy wheels & tyres, ceramic coating, interior upgrades, paint protection film, sound proofing, 4x4 modification, and Thar mods. Each service has its own Next.js route under `app/services/<service-slug>/page.tsx`, imports a feature-scoped set of section components, renders those sections in a consistent order, and ends with an enquiry form preselected for that service.

All eight pages share the same structural contract:
- Export Next.js `Metadata`.
- Define a JSON-LD `serviceSchema` object.
- Render `SiteNavbar`, ordered section components, `Enquiry` with a service-specific default, and `Footer`.
- Inject structured data through a `script[type="application/ld+json"]` block.

The pages are not a generic template; each service composes its own hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, and related variant sections from a dedicated component folder.

## Project Structure
Each service lives in its own directory under `frontend/app/services`:

| Service | Route slug | Feature folder | Default enquiry value |
|---|---|---|---|
| Car Accessories | `/services/car-accessories` | `components/accessories` | `Car Accessories` |
| Alloy Wheels & Tyres | `/services/alloy-wheels-tyres` | `components/wheels` | `Alloy Wheels & Tyres` |
| Ceramic Coating | `/services/ceramic-coating` | `components/ceramic` | `Ceramic Coating` |
| Interior Upgrades | `/services/interior-upgrades` | `components/interior` | `Interior Upgrades` |
| Paint Protection Film | `/services/paint-protection-film` | `components/ppf` | `Paint Protection Film (PPF)` |
| Sound Proofing | `/services/sound-proofing` | `components/sound` | `Sound Proofing` |
| 4x4 Modification | `/services/4x4-modification` | `components/offroad` | `4x4 Modification` |
| Thar Mods | `/services/thar-mods` | `components/thar` | `Thar Mods` |

```mermaid
graph TB
subgraph "Service Routes"
CA["/services/car-accessories"]
AW["/services/alloy-wheels-tyres"]
CC["/services/ceramic-coating"]
IU["/services/interior-upgrades"]
PPF["/services/paint-protection-film"]
SP["/services/sound-proofing"]
O4["/services/4x4-modification"]
THAR["/services/thar-mods"]
end
subgraph "Feature Sections"
ACC["Accessories*"]
WHEELS["Wheels*"]
CERAMIC["Ceramic*"]
INTERIOR["Interior*"]
PPF_SEC["Ppf*"]
SOUND["Sound*"]
OFFROAD["Offroad*"]
THAR_SEC["Thar*"]
end
subgraph "Shared"
NAV["SiteNavbar"]
ENQ["Enquiry"]
FOOTER["Footer"]
LD["JSON-LD Script"]
end
CA --> ACC
AW --> WHEELS
CC --> CERAMIC
IU --> INTERIOR
PPF --> PPF_SEC
SP --> SOUND
O4 --> OFFROAD
THAR --> THAR_SEC
CA --> NAV
CA --> ENQ
CA --> FOOTER
CA --> LD
```

**Diagram sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [alloy-wheels-tyres page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [ceramic-coating page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [interior-upgrades page.tsx:1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [sound-proofing page.tsx:1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)
- [4x4-modification page.tsx:1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [thar-mods page.tsx:1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)

**Section sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [alloy-wheels-tyres page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [ceramic-coating page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [interior-upgrades page.tsx:1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [sound-proofing page.tsx:1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)
- [4x4-modification page.tsx:1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [thar-mods page.tsx:1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)

## Core Components
Every service page composes the same high-level sequence:
1. Hero
2. Intro
3. What
4. Benefits
5. Services or equivalent variant
6. Standards or equivalent variant
7. Process
8. Compare
9. Fit
10. Care
11. FAQ
12. Local
13. Enquiry

Some services add or replace sections for domain specificity:
- Ceramic coating adds `CeramicAreas` and `CeramicPrep`.
- Paint protection film uses `PpfWhy`, `PpfCoverage`, `PpfFilms`, and `PpfPrecision` instead of the standard intro/what/benefits trio.
- Sound proofing adds `SoundZones`.
- Thar mods replaces the standard services section with `TharStages`.

```mermaid
flowchart TD
Start(["Service Page"]) --> Hero["Hero"]
Hero --> Intro["Intro"]
Intro --> What["What"]
What --> Benefits["Benefits"]
Benefits --> Variant["Services / Stages / Coverage"]
Variant --> Standards["Standards / Precision"]
Standards --> Process["Process"]
Process --> Compare["Compare"]
Compare --> Fit["Fit"]
Fit --> Care["Care"]
Care --> FAQ["FAQ"]
FAQ --> Local["Local"]
Local --> Enquiry["Enquiry with defaultService"]
Enquiry --> End(["Page Complete"])
```

**Diagram sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)
- [ceramic-coating page.tsx:73-85](file://frontend/app/services/ceramic-coating/page.tsx#L73-L85)
- [paint-protection-film page.tsx:64-72](file://frontend/app/services/paint-protection-film/page.tsx#L64-L72)
- [sound-proofing page.tsx:76-88](file://frontend/app/services/sound-proofing/page.tsx#L76-L88)
- [thar-mods page.tsx:76-88](file://frontend/app/services/thar-mods/page.tsx#L76-L88)

**Section sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)
- [alloy-wheels-tyres page.tsx:73-85](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L73-L85)
- [ceramic-coating page.tsx:73-85](file://frontend/app/services/ceramic-coating/page.tsx#L73-L85)
- [interior-upgrades page.tsx:74-86](file://frontend/app/services/interior-upgrades/page.tsx#L74-L86)
- [paint-protection-film page.tsx:64-72](file://frontend/app/services/paint-protection-film/page.tsx#L64-L72)
- [sound-proofing page.tsx:76-88](file://frontend/app/services/sound-proofing/page.tsx#L76-L88)
- [4x4-modification page.tsx:73-85](file://frontend/app/services/4x4-modification/page.tsx#L73-L85)
- [thar-mods page.tsx:76-88](file://frontend/app/services/thar-mods/page.tsx#L76-L88)

## Architecture Overview
Each service page is a server-rendered Next.js page component. It exports metadata, defines a JSON-LD schema, and returns a layout containing:
- The shared navigation bar.
- A `<main>` element with ordered section components.
- The shared footer.
- An enquiry form with the correct `defaultService` value.
- A JSON-LD script block.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js Server"
participant Page as "Service Page Component"
participant Sections as "Feature Section Components"
participant Enq as "Enquiry Form"
Browser->>Next : Request /services/<slug>
Next->>Page : Render page component
Page->>Sections : Render ordered sections
Sections-->>Page : HTML for hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local
Page->>Enq : Render enquiry with defaultService
Enq-->>Page : Enquiry form HTML
Page-->>Next : Full page HTML with metadata and JSON-LD
Next-->>Browser : Response with structured data and content
```

**Diagram sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [alloy-wheels-tyres page.tsx:18-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-93](file://frontend/app/services/ceramic-coating/page.tsx#L18-L93)
- [interior-upgrades page.tsx:18-92](file://frontend/app/services/interior-upgrades/page.tsx#L18-L92)
- [paint-protection-film page.tsx:15-78](file://frontend/app/services/paint-protection-film/page.tsx#L15-L78)
- [sound-proofing page.tsx:18-96](file://frontend/app/services/sound-proofing/page.tsx#L18-L96)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [thar-mods page.tsx:18-96](file://frontend/app/services/thar-mods/page.tsx#L18-L96)

## Detailed Component Analysis

### Service Page Composition Pattern
Each page follows the same contract:
- Import `Metadata` from Next.js.
- Import feature-scoped section components.
- Import shared `SiteNavbar`, `Enquiry`, and `Footer`.
- Export `metadata` with title, description, keywords, and Open Graph values.
- Define `serviceSchema` for JSON-LD.
- Return the page shell with ordered sections and the preselected enquiry form.

```mermaid
classDiagram
class ServicePage {
+metadata : Metadata
+serviceSchema : Object
+render() JSX
}
class SiteNavbar
class Footer
class Enquiry
class FeatureSections {
+Hero
+Intro
+What
+Benefits
+Services
+Standards
+Process
+Compare
+Fit
+Care
+FAQ
+Local
+DomainVariants
}
ServicePage --> SiteNavbar : "wraps"
ServicePage --> FeatureSections : "composes"
ServicePage --> Enquiry : "preselects service"
ServicePage --> Footer : "wraps"
```

**Diagram sources**
- [car-accessories page.tsx:68-92](file://frontend/app/services/car-accessories/page.tsx#L68-L92)
- [alloy-wheels-tyres page.tsx:67-95](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L95)
- [ceramic-coating page.tsx:67-95](file://frontend/app/services/ceramic-coating/page.tsx#L67-L95)
- [interior-upgrades page.tsx:69-94](file://frontend/app/services/interior-upgrades/page.tsx#L69-L94)
- [paint-protection-film page.tsx:59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [sound-proofing page.tsx:70-98](file://frontend/app/services/sound-proofing/page.tsx#L70-98)
- [4x4-modification page.tsx:68-93](file://frontend/app/services/4x4-modification/page.tsx#L68-L93)
- [thar-mods page.tsx:70-98](file://frontend/app/services/thar-mods/page.tsx#L70-L98)

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [alloy-wheels-tyres page.tsx:18-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-93](file://frontend/app/services/ceramic-coating/page.tsx#L18-L93)
- [interior-upgrades page.tsx:18-92](file://frontend/app/services/interior-upgrades/page.tsx#L18-L92)
- [paint-protection-film page.tsx:15-78](file://frontend/app/services/paint-protection-film/page.tsx#L15-L78)
- [sound-proofing page.tsx:18-96](file://frontend/app/services/sound-proofing/page.tsx#L18-L96)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [thar-mods page.tsx:18-96](file://frontend/app/services/thar-mods/page.tsx#L18-L96)

## Service Page Catalog

### Car Accessories
- Route: `/services/car-accessories`
- Sections: hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to `Car Accessories`.
- Demonstrates the complete standard section sequence.
- Features six benefit cards covering vehicle-specific fit, cleaner cabin, safer parking, proper charging, load without damage, and value retention.
- Includes five care habits focusing on rating checks, lens cleaning, pedal clearance, rack fitting, and professional consultation.
- Provides comparison between online ordering and professional fitting with honest trade-offs.
- Contains eight frequently asked questions addressing warranty, airbag compatibility, sensor universality, battery drain, installation time, DIY options, paperwork requirements, and removability.

**Section sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)
- [AccessoriesBenefits.tsx:5-36](file://frontend/components/accessories/AccessoriesBenefits.tsx#L5-L36)
- [AccessoriesCare.tsx:5-31](file://frontend/components/accessories/AccessoriesCare.tsx#L5-L31)
- [AccessoriesCompare.tsx:6-20](file://frontend/components/accessories/AccessoriesCompare.tsx#L6-L20)
- [AccessoriesFaq.tsx:6-47](file://frontend/components/accessories/AccessoriesFaq.tsx#L6-L47)

### Alloy Wheels & Tyres
- Route: `/services/alloy-wheels-tyres`
- Sections: hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to `Alloy Wheels & Tyres`.
- Focuses on wheel fitment, tyre selection, mounting, balancing, and alignment.

**Section sources**
- [alloy-wheels-tyres page.tsx:73-85](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L73-L85)

### Ceramic Coating
- Route: `/services/ceramic-coating`
- Sections: hero, intro, what, benefits, areas, prep, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to `Ceramic Coating`.
- Adds `CeramicAreas` and `CeramicPrep` because surface preparation and coverage zones matter for this service.
- Covers four coating areas: paintwork, wheels, glass protection, and exterior surfaces.

**Section sources**
- [ceramic-coating page.tsx:73-85](file://frontend/app/services/ceramic-coating/page.tsx#L73-L85)
- [CeramicAreas.tsx:5-30](file://frontend/components/ceramic/CeramicAreas.tsx#L5-L30)

### Interior Upgrades
- Route: `/services/interior-upgrades`
- Sections: hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to `Interior Upgrades`.
- Covers seat covers, re-upholstery, roof lining, floor mats, ambient lighting, and trim repair.

**Section sources**
- [interior-upgrades page.tsx:74-86](file://frontend/app/services/interior-upgrades/page.tsx#L74-L86)

### Paint Protection Film
- Route: `/services/paint-protection-film`
- Sections: hero, why, coverage, films, precision, process, compare, FAQ, enquiry.
- Enquiry defaults to `Paint Protection Film (PPF)`.
- Uses a specialized structure focused on protection rationale, coverage options, film types, installation precision, and process rather than the standard intro/what/benefits trio.
- Offers four coverage tiers: full car, front-end, partial, and high-impact areas.

**Section sources**
- [paint-protection-film page.tsx:64-72](file://frontend/app/services/paint-protection-film/page.tsx#L64-L72)
- [PpfCoverage.tsx:5-30](file://frontend/components/ppf/PpfCoverage.tsx#L5-L30)

### Sound Proofing
- Route: `/services/sound-proofing`
- Sections: hero, intro, what, benefits, zones, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to `Sound Proofing`.
- Adds `SoundZones` because damping, absorption, and sealing are planned per panel or cabin zone.
- Details six treatment zones: doors, floor pans, wheel arches, roof & pillars, boot & tailgate, and firewall & bonnet.

**Section sources**
- [sound-proofing page.tsx:76-88](file://frontend/app/services/sound-proofing/page.tsx#L76-L88)
- [SoundZones.tsx:5-42](file://frontend/components/sound/SoundZones.tsx#L5-L42)

### 4x4 Modification
- Route: `/services/4x4-modification`
- Sections: hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to `4x4 Modification`.
- Covers suspension, lift kits, wheels and tyres, underbody protection, recovery gear, and lighting.

**Section sources**
- [4x4-modification page.tsx:73-85](file://frontend/app/services/4x4-modification/page.tsx#L73-L85)

### Thar Mods
- Route: `/services/thar-mods`
- Sections: hero, intro, what, benefits, stages, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to `Thar Mods`.
- Replaces the standard services section with `TharStages` to show how a custom build is measured, staged, fitted, and road tested.
- Outlines six build stages: armour, suspension & lift, wheels & tyres, snorkel & underbody, lighting & electrical, and storage solutions.

**Section sources**
- [thar-mods page.tsx:76-88](file://frontend/app/services/thar-mods/page.tsx#L76-L88)
- [TharStages.tsx:5-42](file://frontend/components/thar/TharStages.tsx#L5-L42)

## SEO Implementation
Every service page implements two layers of SEO.

### Next.js Metadata
Each page exports:
- `title` including the service name and Vijayawada.
- `description` summarizing the offering and in-house fitting approach.
- `keywords` targeting local search terms.
- `openGraph.title` and `openGraph.description` for social previews.

### JSON-LD Structured Data
Each page defines a `serviceSchema` object and injects it into the page:
- `@type: "Service"`
- `name` matching the service
- `serviceType` describing the offering
- `description` explaining scope and location
- `areaServed` set to Vijayawada
- `provider` as an `AutoRepair` business with telephone, email, and postal address

```mermaid
flowchart TD
Meta["Next.js Metadata"] --> Title["Title"]
Meta --> Description["Description"]
Meta --> Keywords["Keywords"]
Meta --> OG["Open Graph"]
JSONLD["JSON-LD Script"] --> ServiceNode["Service Node"]
ServiceNode --> Name["Name"]
ServiceNode --> ServiceType["Service Type"]
ServiceNode --> DescriptionNode["Description"]
ServiceNode --> Area["Area Served"]
ServiceNode --> Provider["Provider AutoRepair"]
Meta --> SearchEngines["Search Engines"]
JSONLD --> SearchEngines
```

**Diagram sources**
- [car-accessories page.tsx:18-61](file://frontend/app/services/car-accessories/page.tsx#L18-L61)
- [alloy-wheels-tyres page.tsx:18-60](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L60)
- [ceramic-coating page.tsx:18-60](file://frontend/app/services/ceramic-coating/page.tsx#L18-L60)
- [interior-upgrades page.tsx:18-61](file://frontend/app/services/interior-upgrades/page.tsx#L18-L61)
- [paint-protection-film page.tsx:15-57](file://frontend/app/services/paint-protection-film/page.tsx#L15-L57)
- [sound-proofing page.tsx:18-63](file://frontend/app/services/sound-proofing/page.tsx#L18-L63)
- [4x4-modification page.tsx:18-61](file://frontend/app/services/4x4-modification/page.tsx#L18-L61)
- [thar-mods page.tsx:18-63](file://frontend/app/services/thar-mods/page.tsx#L18-L63)

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [alloy-wheels-tyres page.tsx:18-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-93](file://frontend/app/services/ceramic-coating/page.tsx#L18-L93)
- [interior-upgrades page.tsx:18-92](file://frontend/app/services/interior-upgrades/page.tsx#L18-L92)
- [paint-protection-film page.tsx:15-78](file://frontend/app/services/paint-protection-film/page.tsx#L15-L78)
- [sound-proofing page.tsx:18-96](file://frontend/app/services/sound-proofing/page.tsx#L18-L96)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [thar-mods page.tsx:18-96](file://frontend/app/services/thar-mods/page.tsx#L18-L96)

## Section Composition Patterns
All eight pages compose their sections inside `<main className="flex-1">`. The base pattern is:

1. Hero
2. Intro
3. What
4. Benefits
5. Services or domain-specific variant
6. Standards or domain-specific variant
7. Process
8. Compare
9. Fit
10. Care
11. FAQ
12. Local
13. Enquiry

Domain-specific variations include:
- **Ceramic coating**: inserts `CeramicAreas` after benefits and `CeramicPrep` before process.
- **Paint protection film**: replaces intro/what/benefits with `PpfWhy`, `PpfCoverage`, `PpfFilms`, and `PpfPrecision`.
- **Sound proofing**: inserts `SoundZones` after benefits.
- **Thar mods**: replaces services with `TharStages`.

```mermaid
flowchart TD
Base["Standard Base Sequence"] --> Hero["Hero"]
Base --> Intro["Intro"]
Base --> What["What"]
Base --> Benefits["Benefits"]
Base --> Services["Services"]
Base --> Standards["Standards"]
Base --> Process["Process"]
Base --> Compare["Compare"]
Base --> Fit["Fit"]
Base --> Care["Care"]
Base --> FAQ["FAQ"]
Base --> Local["Local"]
Base --> Enquiry["Enquiry"]
Variant["Domain Variants"] --> Ceramic["CeramicAreas + CeramicPrep"]
Variant --> PPF["PpfWhy + Coverage + Films + Precision"]
Variant --> Sound["SoundZones"]
Variant --> Thar["TharStages"]
```

**Diagram sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)
- [ceramic-coating page.tsx:73-85](file://frontend/app/services/ceramic-coating/page.tsx#L73-L85)
- [paint-protection-film page.tsx:64-72](file://frontend/app/services/paint-protection-film/page.tsx#L64-L72)
- [sound-proofing page.tsx:76-88](file://frontend/app/services/sound-proofing/page.tsx#L76-L88)
- [thar-mods page.tsx:76-88](file://frontend/app/services/thar-mods/page.tsx#L76-L88)

**Section sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)
- [alloy-wheels-tyres page.tsx:73-85](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L73-L85)
- [ceramic-coating page.tsx:73-85](file://frontend/app/services/ceramic-coating/page.tsx#L73-L85)
- [interior-upgrades page.tsx:74-86](file://frontend/app/services/interior-upgrades/page.tsx#L74-L86)
- [paint-protection-film page.tsx:64-72](file://frontend/app/services/paint-protection-film/page.tsx#L64-L72)
- [sound-proofing page.tsx:76-88](file://frontend/app/services/sound-proofing/page.tsx#L76-L88)
- [4x4-modification page.tsx:73-85](file://frontend/app/services/4x4-modification/page.tsx#L73-L85)
- [thar-mods page.tsx:76-88](file://frontend/app/services/thar-mods/page.tsx#L76-L88)

## Adding a New Service Page
To add a new service page consistently:

1. Create `frontend/app/services/<service-slug>/page.tsx`.
2. Import `Metadata` from Next.js.
3. Import feature-scoped section components from a new folder under `components/<feature>/`.
4. Import shared `SiteNavbar`, `Enquiry`, and `Footer`.
5. Export `metadata` with localized title, description, keywords, and Open Graph values.
6. Define `serviceSchema` with `@type: "Service"`, `name`, `serviceType`, `description`, `areaServed`, and `provider`.
7. Render `SiteNavbar`, ordered sections, `Enquiry` with the correct `defaultService`, and `Footer`.
8. Inject JSON-LD via a `script[type="application/ld+json"]` block.
9. Keep the section order aligned with the established pattern unless the service genuinely requires a different flow.
10. Test metadata rendering, JSON-LD validation, and enquiry preselection.

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [alloy-wheels-tyres page.tsx:18-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-93](file://frontend/app/services/ceramic-coating/page.tsx#L18-L93)
- [interior-upgrades page.tsx:18-92](file://frontend/app/services/interior-upgrades/page.tsx#L18-L92)
- [paint-protection-film page.tsx:15-78](file://frontend/app/services/paint-protection-film/page.tsx#L15-L78)
- [sound-proofing page.tsx:18-96](file://frontend/app/services/sound-proofing/page.tsx#L18-L96)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [thar-mods page.tsx:18-96](file://frontend/app/services/thar-mods/page.tsx#L18-L96)

## Dependency Analysis
Each service page depends on:
- Feature-scoped section components under `components/<feature>/`.
- Shared layout components `SiteNavbar` and `Footer`.
- Shared conversion component `Enquiry`.
- Next.js `Metadata` type and runtime metadata export.
- JSON-LD injection via a script tag.

```mermaid
graph LR
CA["Car Accessories Page"] --> ACC["Accessories* Sections"]
AW["Alloy Wheels & Tyres Page"] --> WHEELS["Wheels* Sections"]
CC["Ceramic Coating Page"] --> CERAMIC["Ceramic* Sections"]
IU["Interior Upgrades Page"] --> INTERIOR["Interior* Sections"]
PPF["Paint Protection Film Page"] --> PPF_SEC["Ppf* Sections"]
SP["Sound Proofing Page"] --> SOUND["Sound* Sections"]
O4["4x4 Modification Page"] --> OFFROAD["Offroad* Sections"]
THAR["Thar Mods Page"] --> THAR_SEC["Thar* Sections"]
ALL["All Pages"] --> NAV["SiteNavbar"]
ALL --> ENQ["Enquiry"]
ALL --> FOOTER["Footer"]
ALL --> LD["JSON-LD Script"]
```

**Diagram sources**
- [car-accessories page.tsx:2-16](file://frontend/app/services/car-accessories/page.tsx#L2-L16)
- [alloy-wheels-tyres page.tsx:2-16](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L2-L16)
- [ceramic-coating page.tsx:2-16](file://frontend/app/services/ceramic-coating/page.tsx#L2-L16)
- [interior-upgrades page.tsx:2-16](file://frontend/app/services/interior-upgrades/page.tsx#L2-L16)
- [paint-protection-film page.tsx:3-13](file://frontend/app/services/paint-protection-film/page.tsx#L3-L13)
- [sound-proofing page.tsx:2-16](file://frontend/app/services/sound-proofing/page.tsx#L2-L16)
- [4x4-modification page.tsx:2-16](file://frontend/app/services/4x4-modification/page.tsx#L2-L16)
- [thar-mods page.tsx:2-16](file://frontend/app/services/thar-mods/page.tsx#L2-L16)

**Section sources**
- [car-accessories page.tsx:2-16](file://frontend/app/services/car-accessories/page.tsx#L2-L16)
- [alloy-wheels-tyres page.tsx:2-16](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L2-L16)
- [ceramic-coating page.tsx:2-16](file://frontend/app/services/ceramic-coating/page.tsx#L2-L16)
- [interior-upgrades page.tsx:2-16](file://frontend/app/services/interior-upgrades/page.tsx#L2-L16)
- [paint-protection-film page.tsx:3-13](file://frontend/app/services/paint-protection-film/page.tsx#L3-L13)
- [sound-proofing page.tsx:2-16](file://frontend/app/services/sound-proofing/page.tsx#L2-L16)
- [4x4-modification page.tsx:2-16](file://frontend/app/services/4x4-modification/page.tsx#L2-L16)
- [thar-mods page.tsx:2-16](file://frontend/app/services/thar-mods/page.tsx#L2-L16)

## Performance Considerations
- Each page is a server-rendered Next.js page component.
- Sections are imported statically by the page.
- Hero and section components should avoid heavy client-side logic above the fold.
- JSON-LD is injected as a script block; keep it concise and accurate.
- Avoid unnecessary runtime observers or large interactive libraries in hero sections.
- Keep image assets under the expected public paths so Next.js can optimize them.
- Maintain consistent section ordering so users and crawlers receive predictable content structure.

## Troubleshooting Guide
Common issues when maintaining or adding service pages:

- Missing section import: ensure every rendered section has a corresponding import statement.
- Incorrect section order: follow the documented sequence unless the service genuinely requires a different flow.
- Wrong enquiry default: verify `defaultService` matches the service name used in metadata and JSON-LD.
- Inconsistent metadata: update title, description, keywords, and Open Graph together for each service.
- Broken JSON-LD: validate that `name`, `serviceType`, `description`, `areaServed`, and `provider` are present and consistent.
- Hero image path mismatch: confirm the hero image asset exists under the expected public path.
- Missing feature folder: create the matching `components/<feature>/` folder and section components before importing them.
- Route mismatch: ensure the file path matches the intended URL slug under `app/services`.

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [alloy-wheels-tyres page.tsx:18-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-93](file://frontend/app/services/ceramic-coating/page.tsx#L18-L93)
- [interior-upgrades page.tsx:18-92](file://frontend/app/services/interior-upgrades/page.tsx#L18-L92)
- [paint-protection-film page.tsx:15-78](file://frontend/app/services/paint-protection-film/page.tsx#L15-L78)
- [sound-proofing page.tsx:18-96](file://frontend/app/services/sound-proofing/page.tsx#L18-L96)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [thar-mods page.tsx:18-96](file://frontend/app/services/thar-mods/page.tsx#L18-L96)

## Conclusion
The service landing pages system now includes eight fully implemented service pages: car accessories, alloy wheels & tyres, ceramic coating, interior upgrades, paint protection film, sound proofing, 4x4 modification, and Thar mods. All pages follow the same structural contract while using feature-scoped section components tailored to each service. The consistent metadata, JSON-LD structured data, and preselected enquiry form make the catalog easy to extend, maintain, and optimize for search engines. When adding a new service, use the existing pages as templates and preserve the established section composition, SEO, and user experience patterns.