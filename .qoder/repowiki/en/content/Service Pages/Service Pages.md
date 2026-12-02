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
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [WheelsHero.tsx](file://frontend/components/wheels/WheelsHero.tsx)
- [CeramicHero.tsx](file://frontend/components/ceramic/CeramicHero.tsx)
- [InteriorHero.tsx](file://frontend/components/interior/InteriorHero.tsx)
- [PpfHero.tsx](file://frontend/components/ppf/PpfHero.tsx)
- [SoundHero.tsx](file://frontend/components/sound/SoundHero.tsx)
- [OffroadHero.tsx](file://frontend/components/offroad/OffroadHero.tsx)
- [TharHero.tsx](file://frontend/components/thar/TharHero.tsx)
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
This document explains the service landing pages system for eight car accessory and modification services. Each service page follows a consistent structure, composes pre-built section components, and customizes content per service. The pages also implement SEO through Next.js metadata and JSON-LD structured data.

The eight service categories are:
- Car Accessories
- Alloy Wheels & Tyres
- Ceramic Coating
- Interior Upgrades
- Paint Protection Film (PPF)
- Sound Proofing
- 4x4 Modification
- Thar Mods

Each page is built from reusable section components such as hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, and enquiry. Some services include additional sections tailored to their domain, such as coverage, zones, stages, or preparation.

## Project Structure
Service pages live under `app/services/<service-slug>/page.tsx`. Each page imports its own set of section components from feature folders under `components/<feature>/`, then renders them in a fixed order inside `<main>`. Shared layout elements like `Navbar` and `Footer` wrap every page.

```mermaid
graph TB
subgraph "Next.js App Router"
CA["Car Accessories Page"]
AW["Alloy Wheels & Tyres Page"]
CC["Ceramic Coating Page"]
IU["Interior Upgrades Page"]
PPF["Paint Protection Film Page"]
SP["Sound Proofing Page"]
O4["4x4 Modification Page"]
TH["Thar Mods Page"]
end
subgraph "Section Components"
H["Hero Sections"]
I["Intro / What / Benefits"]
S["Services / Standards / Process"]
C["Compare / Fit / Care / FAQ / Local"]
E["Enquiry Form"]
end
CA --> H
AW --> H
CC --> H
IU --> H
PPF --> H
SP --> H
O4 --> H
TH --> H
CA --> I
AW --> I
CC --> I
IU --> I
PPF --> I
SP --> I
O4 --> I
TH --> I
CA --> S
AW --> S
CC --> S
IU --> S
PPF --> S
SP --> S
O4 --> S
TH --> S
CA --> C
AW --> C
CC --> C
IU --> C
PPF --> C
SP --> C
O4 --> C
TH --> C
CA --> E
AW --> E
CC --> E
IU --> E
PPF --> E
SP --> E
O4 --> E
TH --> E
```

**Diagram sources**
- [car-accessories page.tsx:68-92](file://frontend/app/services/car-accessories/page.tsx#L68-L92)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [ceramic-coating page.tsx:67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [interior-upgrades page.tsx:69-95](file://frontend/app/services/interior-upgrades/page.tsx#L69-L95)
- [paint-protection-film page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [sound-proofing page.tsx:70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [4x4-modification page.tsx:68-95](file://frontend/app/services/4x4-modification/page.tsx#L68-L95)
- [thar-mods page.tsx:70-100](file://frontend/app/services/thar-mods/page.tsx#L70-L100)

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
Every service page composes the same structural sequence:
- Hero
- Intro
- What
- Benefits
- Services
- Standards
- Process
- Compare
- Fit
- Care
- FAQ
- Local
- Enquiry

Some services replace or extend this sequence with domain-specific sections:
- Ceramic Coating uses Areas and Prep instead of Services and Standards.
- PPF uses Why, Coverage, Films, Precision, and omits many standard sections.
- Sound Proofing uses Zones and Standards.
- 4x4 Modification uses Services and Standards.
- Thar Mods uses Stages and Standards.

The shared pattern is that each page renders a single ordered list of section components inside `<main>`, followed by the global `Enquiry` form with a service-specific default value.

```mermaid
flowchart TD
Start(["Service Page Render"]) --> Hero["Hero Section"]
Hero --> Intro["Intro Section"]
Intro --> What["What Section"]
What --> Benefits["Benefits Section"]
Benefits --> Branch{"Service Type?"}
Branch --> |Standard| Services["Services Section"]
Branch --> |Ceramic| Areas["Areas Section"]
Branch --> |PPF| Why["Why Section"]
Services --> Standards["Standards Section"]
Areas --> Prep["Prep Section"]
Why --> Coverage["Coverage Section"]
Standards --> Process["Process Section"]
Prep --> Process
Coverage --> Films["Films Section"]
Films --> Precision["Precision Section"]
Process --> Compare["Compare Section"]
Precision --> Compare
Compare --> Fit["Fit Section"]
Fit --> Care["Care Section"]
Care --> FAQ["FAQ Section"]
FAQ --> Local["Local Section"]
Local --> Enquiry["Enquiry Form"]
Enquiry --> End(["Page Complete"])
```

**Diagram sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)
- [ceramic-coating page.tsx:73-85](file://frontend/app/services/ceramic-coating/page.tsx#L73-L85)
- [paint-protection-film page.tsx:64-72](file://frontend/app/services/paint-protection-film/page.tsx#L64-L72)
- [sound-proofing page.tsx:76-88](file://frontend/app/services/sound-proofing/page.tsx#L76-L88)
- [4x4-modification page.tsx:73-85](file://frontend/app/services/4x4-modification/page.tsx#L73-L85)
- [thar-mods page.tsx:76-88](file://frontend/app/services/thar-mods/page.tsx#L76-L88)

**Section sources**
- [car-accessories page.tsx:68-92](file://frontend/app/services/car-accessories/page.tsx#L68-L92)
- [ceramic-coating page.tsx:67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [paint-protection-film page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [sound-proofing page.tsx:70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [4x4-modification page.tsx:68-95](file://frontend/app/services/4x4-modification/page.tsx#L68-L95)
- [thar-mods page.tsx:70-100](file://frontend/app/services/thar-mods/page.tsx#L70-L100)

## Architecture Overview
Each service page is a server-rendered Next.js page component. It exports:
- `metadata`: page title, description, keywords, and Open Graph fields.
- A default function component that renders the page shell and section components.
- A JSON-LD script block describing the service using Schema.org `Service`.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js Server"
participant Page as "Service Page Component"
participant Sections as "Section Components"
participant Enq as "Enquiry Form"
Browser->>Next : Request service URL
Next->>Page : Render page component
Page->>Sections : Render ordered sections
Sections-->>Page : HTML for hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local
Page->>Enq : Render enquiry with default service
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
All eight service pages follow the same composition contract:
- Import Next.js `Metadata`.
- Export `metadata` with localized title, description, keywords, and Open Graph values.
- Define a `serviceSchema` object for JSON-LD.
- Render `Navbar`, ordered section components, `Enquiry` with a service-specific default, and `Footer`.
- Inject JSON-LD via a script tag.

```mermaid
classDiagram
class ServicePage {
+metadata : Metadata
+serviceSchema : Object
+render() JSX
}
class Navbar
class Footer
class Enquiry
class SectionComponents {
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
}
ServicePage --> Navbar : "wraps"
ServicePage --> SectionComponents : "composes"
ServicePage --> Enquiry : "preselects service"
ServicePage --> Footer : "wraps"
```

**Diagram sources**
- [car-accessories page.tsx:68-92](file://frontend/app/services/car-accessories/page.tsx#L68-L92)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [ceramic-coating page.tsx:67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [interior-upgrades page.tsx:69-95](file://frontend/app/services/interior-upgrades/page.tsx#L69-L95)
- [paint-protection-film page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [sound-proofing page.tsx:70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [4x4-modification page.tsx:68-95](file://frontend/app/services/4x4-modification/page.tsx#L68-L95)
- [thar-mods page.tsx:70-100](file://frontend/app/services/thar-mods/page.tsx#L70-L100)

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [alloy-wheels-tyres page.tsx:18-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-93](file://frontend/app/services/ceramic-coating/page.tsx#L18-L93)
- [interior-upgrades page.tsx:18-92](file://frontend/app/services/interior-upgrades/page.tsx#L18-L92)
- [paint-protection-film page.tsx:15-78](file://frontend/app/services/paint-protection-film/page.tsx#L15-L78)
- [sound-proofing page.tsx:18-96](file://frontend/app/services/sound-proofing/page.tsx#L18-L96)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [thar-mods page.tsx:18-96](file://frontend/app/services/thar-mods/page.tsx#L18-L96)

### Hero Section Pattern
Each service hero component shares a common visual and structural pattern:
- Dark background with ambient glow and grid overlays.
- Breadcrumb navigation linking Home and Services.
- Eyebrow label identifying the service location.
- Large headline with shimmer styling.
- Short tagline and descriptive paragraph.
- Two call-to-action links, typically pointing to the enquiry anchor.
- Three-item spec grid.
- Image panel with overlay, light sweep, scanner line, corner brackets, and caption.
- Bottom rail listing service-specific details.

```mermaid
flowchart TD
HStart["Hero Entry"] --> Breadcrumb["Breadcrumb Navigation"]
Breadcrumb --> Eyebrow["Eyebrow Label"]
Eyebrow --> Headline["Headline and Tagline"]
Headline --> Copy["Descriptive Paragraph"]
Copy --> CTAs["Call-to-Action Buttons"]
CTAs --> Specs["Spec Grid"]
Specs --> ImagePanel["Image Panel with Overlays"]
ImagePanel --> Rail["Detail Rail"]
Rail --> HEnd["Hero Exit"]
```

**Diagram sources**
- [AccessoriesHero.tsx:30-271](file://frontend/components/accessories/AccessoriesHero.tsx#L30-L271)
- [WheelsHero.tsx:31-273](file://frontend/components/wheels/WheelsHero.tsx#L31-L273)
- [CeramicHero.tsx:31-272](file://frontend/components/ceramic/CeramicHero.tsx#L31-L272)
- [InteriorHero.tsx:30-272](file://frontend/components/interior/InteriorHero.tsx#L30-L272)
- [PpfHero.tsx:31-265](file://frontend/components/ppf/PpfHero.tsx#L31-L265)
- [SoundHero.tsx:30-272](file://frontend/components/sound/SoundHero.tsx#L30-L272)
- [OffroadHero.tsx:31-272](file://frontend/components/offroad/OffroadHero.tsx#L31-L272)
- [TharHero.tsx:30-272](file://frontend/components/thar/TharHero.tsx#L30-L272)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)

### SEO Implementation
Each service page implements two layers of SEO:

1. **Next.js Metadata**
   - Title includes the service name and city.
   - Description summarizes the service offering and location.
   - Keywords target local search terms.
   - Open Graph provides social preview title and description.

2. **JSON-LD Structured Data**
   - Uses `@type: "Service"`.
   - Includes `name`, `serviceType`, and `description`.
   - Declares `areaServed` as Vijayawada.
   - Declares provider as an `AutoRepair` business with contact and address details.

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

### Service-Specific Section Variants

#### Car Accessories
- Standard sequence: hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to “Car Accessories”.

**Section sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)

#### Alloy Wheels & Tyres
- Standard sequence with wheel-specific terminology.
- Enquiry defaults to “Alloy Wheels & Tyres”.

**Section sources**
- [alloy-wheels-tyres page.tsx:73-85](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L73-L85)

#### Ceramic Coating
- Replaces Services and Standards with Areas and Prep.
- Keeps process, compare, fit, care, FAQ, local, and enquiry.
- Enquiry defaults to “Ceramic Coating”.

**Section sources**
- [ceramic-coating page.tsx:73-85](file://frontend/app/services/ceramic-coating/page.tsx#L73-L85)

#### Interior Upgrades
- Standard sequence focused on comfort and cabin upgrades.
- Enquiry defaults to “Interior Upgrades”.

**Section sources**
- [interior-upgrades page.tsx:73-85](file://frontend/app/services/interior-upgrades/page.tsx#L73-L85)

#### Paint Protection Film
- Uses Why, Coverage, Films, Precision, Process, Compare, FAQ, and enquiry.
- Omits many standard sections because PPF is more product- and installation-focused.
- Enquiry defaults to “Paint Protection Film (PPF)”.

**Section sources**
- [paint-protection-film page.tsx:64-72](file://frontend/app/services/paint-protection-film/page.tsx#L64-L72)

#### Sound Proofing
- Uses Zones and Standards alongside the standard flow.
- Enquiry defaults to “Sound Proofing”.

**Section sources**
- [sound-proofing page.tsx:76-88](file://frontend/app/services/sound-proofing/page.tsx#L76-L88)

#### 4x4 Modification
- Uses Services and Standards aligned with off-road builds.
- Enquiry defaults to “4x4 Modification”.

**Section sources**
- [4x4-modification page.tsx:73-85](file://frontend/app/services/4x4-modification/page.tsx#L73-L85)

#### Thar Mods
- Uses Stages and Standards to reflect staged build planning.
- Enquiry defaults to “Thar Mods”.

**Section sources**
- [thar-mods page.tsx:76-88](file://frontend/app/services/thar-mods/page.tsx#L76-L88)

## Dependency Analysis
Service pages depend on:
- Feature-scoped section components under `components/<feature>/`.
- Shared layout components `Navbar` and `Footer`.
- Shared conversion component `Enquiry`.

```mermaid
graph LR
CA["Car Accessories Page"] --> ACC_H["AccessoriesHero"]
CA --> ACC_S["Accessories* Sections"]
CA --> ENQ["Enquiry"]
AW["Alloy Wheels & Tyres Page"] --> W_H["WheelsHero"]
AW --> W_S["Wheels* Sections"]
AW --> ENQ
CC["Ceramic Coating Page"] --> C_H["CeramicHero"]
CC --> C_S["Ceramic* Sections"]
CC --> ENQ
IU["Interior Upgrades Page"] --> I_H["InteriorHero"]
IU --> I_S["Interior* Sections"]
IU --> ENQ
PPF["PPF Page"] --> P_H["PpfHero"]
PPF --> P_S["Ppf* Sections"]
PPF --> ENQ
SP["Sound Proofing Page"] --> S_H["SoundHero"]
SP --> S_S["Sound* Sections"]
SP --> ENQ
O4["4x4 Modification Page"] --> O_H["OffroadHero"]
O4 --> O_S["Offroad* Sections"]
O4 --> ENQ
TH["Thar Mods Page"] --> T_H["TharHero"]
TH --> T_S["Thar* Sections"]
TH --> ENQ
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
- Hero sections use CSS-only entrance animations and avoid runtime observers for above-the-fold rendering.
- Images use Next.js optimized image loading with priority hints where appropriate.
- Each page composes static section components, keeping client-side logic minimal.
- JSON-LD is injected as a script block; keep it concise and accurate to avoid unnecessary payload growth.
- Avoid adding heavy interactive libraries to hero sections to preserve initial render performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues when maintaining service pages:

- Missing section import: Ensure every rendered section has a corresponding import statement.
- Incorrect section order: Keep the documented sequence unless intentionally replacing sections for a specific service variant.
- Wrong enquiry default: Verify the `defaultService` prop matches the service name used in metadata and JSON-LD.
- Inconsistent metadata: Update title, description, keywords, and Open Graph together for each service.
- Broken JSON-LD: Validate that `name`, `serviceType`, `description`, `areaServed`, and `provider` are present and consistent.
- Hero image path mismatch: Confirm the hero image asset exists under `/services/` and matches the service slug.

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
The service landing pages system uses a predictable composition model: one page per service, composed of feature-scoped section components, wrapped by shared layout and enquiry components. SEO is implemented consistently through Next.js metadata and JSON-LD structured data. Adding new services should follow the established patterns while allowing domain-specific section variants where necessary.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Guidelines for Adding a New Service Page
1. Create a new folder under `app/services/<service-slug>/` with a `page.tsx` file.
2. Import `Metadata` from Next.js and export a `metadata` object with:
   - Title including the service name and Vijayawada.
   - Description summarizing the service.
   - Keywords targeting local search intent.
   - Open Graph title and description.
3. Define a `serviceSchema` object with:
   - `@type: "Service"`
   - `name`
   - `serviceType`
   - `description`
   - `areaServed` set to Vijayawada
   - `provider` as an `AutoRepair` entity with contact and address details.
4. Render the page shell:
   - `Navbar`
   - `<main>` containing the ordered section components
   - `Enquiry` with `defaultService` set to the service name
   - `Footer`
   - JSON-LD script block
5. Choose the section sequence:
   - Use the standard sequence for most services.
   - Replace or add sections only when the service requires it, such as Coverage, Zones, Stages, or Prep.
6. Create or reuse section components:
   - Place service-specific components under `components/<feature>/`.
   - Follow the hero pattern if creating a new hero.
7. Validate:
   - All imported sections are rendered.
   - Enquiry default matches metadata and JSON-LD.
   - JSON-LD passes validation.
   - Hero images exist under `/services/`.

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [alloy-wheels-tyres page.tsx:18-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-93](file://frontend/app/services/ceramic-coating/page.tsx#L18-L93)
- [interior-upgrades page.tsx:18-92](file://frontend/app/services/interior-upgrades/page.tsx#L18-L92)
- [paint-protection-film page.tsx:15-78](file://frontend/app/services/paint-protection-film/page.tsx#L15-L78)
- [sound-proofing page.tsx:18-96](file://frontend/app/services/sound-proofing/page.tsx#L18-L96)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [thar-mods page.tsx:18-96](file://frontend/app/services/thar-mods/page.tsx#L18-L96)