# Service-Specific Components

<cite>
**Referenced Files in This Document**
- [services.ts](file://frontend/lib/services.ts)
- [page.tsx (Paint Protection Film)](file://frontend/app/services/paint-protection-film/page.tsx)
- [page.tsx (Ceramic Coating)](file://frontend/app/services/ceramic-coating/page.tsx)
- [page.tsx (Alloy Wheels & Tyres)](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [page.tsx (4x4 Modification)](file://frontend/app/services/4x4-modification/page.tsx)
- [page.tsx (Interior Upgrades)](file://frontend/app/services/interior-upgrades/page.tsx)
- [page.tsx (Car Accessories)](file://frontend/app/services/car-accessories/page.tsx)
- [page.tsx (Thar Mods)](file://frontend/app/services/thar-mods/page.tsx)
- [page.tsx (Sound Proofing)](file://frontend/app/services/sound-proofing/page.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [CeramicHero.tsx](file://frontend/components/ceramic/CeramicHero.tsx)
- [WheelsHero.tsx](file://frontend/components/wheels/WheelsHero.tsx)
- [OffroadHero.tsx](file://frontend/components/offroad/OffroadHero.tsx)
- [InteriorHero.tsx](file://frontend/components/interior/InteriorHero.tsx)
- [TharHero.tsx](file://frontend/components/thar/TharHero.tsx)
- [SoundHero.tsx](file://frontend/components/sound/SoundHero.tsx)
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
This document explains the service-specific component architecture used across eight service categories: Paint Protection Film, Ceramic Coating, Alloy Wheels & Tyres, 4x4 Modification, Interior Upgrades, Car Accessories, Thar Mods, and Sound Proofing. Each service page follows a consistent composition strategy: a Next.js route page composes standardized sections such as Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local, and Enquiry. The pattern keeps visual structure consistent while allowing service-specific content through dedicated components and page-level metadata.

The documentation covers:
- How service pages are composed from reusable section components.
- How service-specific content is managed through page-level configuration and component data.
- Data flow patterns for navigation, SEO metadata, structured data, and enquiries.
- Examples for extending existing service components and creating new service categories.

## Project Structure
The project uses a feature-based layout under `frontend/app/services`, where each service category has its own route page. Section components live under `frontend/components/<service-slug>`. Shared UI components like Navbar, Footer, and Enquiry are reused across all service pages.

```mermaid
graph TB
subgraph "Service Pages"
PPF["paint-protection-film/page.tsx"]
CERAMIC["ceramic-coating/page.tsx"]
WHEELS["alloy-wheels-tyres/page.tsx"]
OFFROAD["4x4-modification/page.tsx"]
INTERIOR["interior-upgrades/page.tsx"]
ACCESSORIES["car-accessories/page.tsx"]
THAR["thar-mods/page.tsx"]
SOUND["sound-proofing/page.tsx"]
end
subgraph "Section Components"
HERO["*Hero.tsx"]
INTRO["*Intro.tsx"]
WHAT["*What.tsx"]
BENEFITS["*Benefits.tsx"]
SERVICES["*Services.tsx"]
STANDARDS["*Standards.tsx"]
PROCESS["*Process.tsx"]
COMPARE["*Compare.tsx"]
FIT["*Fit.tsx"]
CARE["*Care.tsx"]
FAQ["*Faq.tsx"]
LOCAL["*Local.tsx"]
end
SHARED["Navbar / Footer / Enquiry"]
NAV["lib/services.ts"]
PPF --> HERO
CERAMIC --> HERO
WHEELS --> HERO
OFFROAD --> HERO
INTERIOR --> HERO
ACCESSORIES --> HERO
THAR --> HERO
SOUND --> HERO
PPF --> SHARED
CERAMIC --> SHARED
WHEELS --> SHARED
OFFROAD --> SHARED
INTERIOR --> SHARED
ACCESSORIES --> SHARED
THAR --> SHARED
SOUND --> SHARED
NAV --> SHARED
```

**Diagram sources**
- [page.tsx (Paint Protection Film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [page.tsx (Ceramic Coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (Alloy Wheels & Tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (4x4 Modification):1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [page.tsx (Interior Upgrades):1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [page.tsx (Car Accessories):1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [page.tsx (Thar Mods):1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)
- [page.tsx (Sound Proofing):1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Core Components
Each service page is a thin composition layer that imports:
- Page-level metadata (`title`, `description`, `keywords`, Open Graph).
- Structured data (`@type: Service` JSON-LD).
- Shared shell components (`Navbar`, `Footer`).
- Service-specific section components (e.g., `*Hero`, `*Intro`, `*What`, `*Benefits`, `*Services`, `*Standards`, `*Process`, `*Compare`, `*Fit`, `*Care`, `*Faq`, `*Local`).
- The shared `Enquiry` component with a preselected service name.

Key responsibilities:
- Route page: orchestrates section order, injects SEO metadata, and passes the selected service into the enquiry form.
- Section components: render service-specific copy, visuals, and CTAs using a consistent visual language.
- Shared components: provide global navigation, footer, and the WhatsApp-driven enquiry flow.

Examples of composition patterns:
- Ceramic Coating includes Intro, What, Benefits, Areas, Prep, Process, Compare, Fit, Care, FAQ, Local, then Enquiry.
- Alloy Wheels & Tyres includes Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local, then Enquiry.
- 4x4 Modification mirrors the same standard sequence.
- Interior Upgrades mirrors the same standard sequence.
- Car Accessories mirrors the same standard sequence.
- Thar Mods replaces some generic sections with domain-specific ones like Stages while keeping the overall flow.
- Sound Proofing replaces some generic sections with Zones while keeping the overall flow.
- Paint Protection Film uses a more compact set of sections tailored to protection coverage and film types.

**Section sources**
- [page.tsx (Ceramic Coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (Alloy Wheels & Tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (4x4 Modification):1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [page.tsx (Interior Upgrades):1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [page.tsx (Car Accessories):1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [page.tsx (Thar Mods):1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)
- [page.tsx (Sound Proofing):1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)
- [page.tsx (Paint Protection Film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)

## Architecture Overview
The service pages follow a predictable rendering pipeline:
1. The route page loads and defines page metadata and structured data.
2. It renders `Navbar`, then the main content area composed of service-specific sections.
3. It renders `Enquiry` with the service preselected via `defaultService`.
4. It renders `Footer` and injects JSON-LD structured data.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Route as "Service Route Page"
participant Sections as "Service Sections"
participant Enq as "Enquiry Form"
participant WhatsApp as "WhatsApp"
Browser->>Route : Load service URL
Route->>Route : Build metadata + schema
Route->>Sections : Render Hero → ... → Local
Sections-->>Route : Sections rendered
Route->>Enq : Render with defaultService
Enq-->>Route : Form state ready
Browser->>Enq : Submit form
Enq->>WhatsApp : Open prefilled message link
WhatsApp-->>Browser : New conversation window
```

**Diagram sources**
- [page.tsx (Ceramic Coating):62-96](file://frontend/app/services/ceramic-coating/page.tsx#L62-L96)
- [Enquiry.tsx:82-119](file://frontend/components/Enquiry.tsx#L82-L119)

## Detailed Component Analysis

### Service Page Composition Pattern
Every service page composes a consistent set of sections. While not every service includes every section, the ordering remains stable:
- Hero: Above-the-fold introduction with breadcrumb, headline, short tagline, description, CTAs, specs grid, and image panel.
- Intro: Optional contextual introduction.
- What: Definition of the service and scope.
- Benefits: Value propositions and outcomes.
- Services: Offered options or packages.
- Standards: Quality, safety, or process standards.
- Process: Step-by-step workflow.
- Compare: Comparison against alternatives or baseline.
- Fit: Fitment, compatibility, or installation notes.
- Care: Maintenance and aftercare guidance.
- FAQ: Common questions and answers.
- Local: Location, availability, or local presence.
- Enquiry: Contact and booking form.

```mermaid
flowchart TD
Start(["Service Page"]) --> Meta["Define Metadata + Schema"]
Meta --> Shell["Render Navbar"]
Shell --> Sections["Compose Sections<br/>Hero → Intro → What → Benefits → Services → Standards → Process → Compare → Fit → Care → FAQ → Local"]
Sections --> Enquiry["Render Enquiry with defaultService"]
Enquiry --> Footer["Render Footer"]
Footer --> Schema["Inject JSON-LD"]
Schema --> End(["Page Ready"])
```

**Diagram sources**
- [page.tsx (Alloy Wheels & Tyres):62-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L62-L96)
- [page.tsx (4x4 Modification):63-94](file://frontend/app/services/4x4-modification/page.tsx#L63-L94)
- [page.tsx (Interior Upgrades):63-95](file://frontend/app/services/interior-upgrades/page.tsx#L63-L95)
- [page.tsx (Car Accessories):63-94](file://frontend/app/services/car-accessories/page.tsx#L63-L94)
- [page.tsx (Thar Mods):65-99](file://frontend/app/services/thar-mods/page.tsx#L65-L99)
- [page.tsx (Sound Proofing):65-99](file://frontend/app/services/sound-proofing/page.tsx#L65-L99)
- [page.tsx (Ceramic Coating):62-96](file://frontend/app/services/ceramic-coating/page.tsx#L62-L96)
- [page.tsx (Paint Protection Film):59-82](file://frontend/app/services/paint-protection-film/page.tsx#L59-L82)

**Section sources**
- [page.tsx (Alloy Wheels & Tyres):62-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L62-L96)
- [page.tsx (4x4 Modification):63-94](file://frontend/app/services/4x4-modification/page.tsx#L63-L94)
- [page.tsx (Interior Upgrades):63-95](file://frontend/app/services/interior-upgrades/page.tsx#L63-L95)
- [page.tsx (Car Accessories):63-94](file://frontend/app/services/car-accessories/page.tsx#L63-L94)
- [page.tsx (Thar Mods):65-99](file://frontend/app/services/thar-mods/page.tsx#L65-L99)
- [page.tsx (Sound Proofing):65-99](file://frontend/app/services/sound-proofing/page.tsx#L65-L99)
- [page.tsx (Ceramic Coating):62-96](file://frontend/app/services/ceramic-coating/page.tsx#L62-L96)
- [page.tsx (Paint Protection Film):59-82](file://frontend/app/services/paint-protection-film/page.tsx#L59-L82)

### Hero Section Pattern
All hero components share a consistent structure:
- Breadcrumb linking Home and Services.
- Eyebrow label identifying the service and location.
- Headline with shimmer styling and location emphasis.
- Short tagline and descriptive paragraph.
- Two CTAs: primary action and appointment booking, both scrolling to the enquiry section.
- Specs grid summarizing three key attributes.
- Image panel with overlay, light sweep, scanner line, framing brackets, caption, and location badge.
- Detail rail listing relevant keywords or checks.

```mermaid
classDiagram
class Hero {
+breadcrumb()
+eyebrow()
+headline()
+tagline()
+description()
+ctas()
+specsGrid()
+imagePanel()
+detailRail()
}
```

**Diagram sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)

### Enquiry Flow
The shared `Enquiry` component:
- Preselects the service based on the page’s `defaultService`.
- Collects name, phone, vehicle, service, and requirement.
- On submit, builds a formatted message and opens WhatsApp with a prefilled text.
- Provides contact rows for phone, WhatsApp, email, and address.

```mermaid
sequenceDiagram
participant User as "User"
participant Enq as "Enquiry.tsx"
participant WA as "WhatsApp Link"
User->>Enq : Fill form fields
User->>Enq : Click Send Enquiry
Enq->>Enq : Compose message
Enq->>WA : Open wa.me link with encoded text
WA-->>User : WhatsApp app/web opened
```

**Diagram sources**
- [Enquiry.tsx:82-119](file://frontend/components/Enquiry.tsx#L82-L119)
- [Enquiry.tsx:235-359](file://frontend/components/Enquiry.tsx#L235-L359)

**Section sources**
- [Enquiry.tsx:82-119](file://frontend/components/Enquiry.tsx#L82-L119)
- [Enquiry.tsx:235-359](file://frontend/components/Enquiry.tsx#L235-L359)

### Service Navigation Configuration
The central `serviceLinks` array defines the eight services in a single source of truth. It is used by the navbar and ensures consistency between dropdown menus and mobile lists.

```mermaid
flowchart TD
Config["services.ts serviceLinks"] --> Nav["Navbar Dropdown"]
Config --> Mobile["Mobile Sub-list"]
Config --> Routes["Service URLs"]
```

**Diagram sources**
- [services.ts:8-22](file://frontend/lib/services.ts#L8-L22)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Dependency Analysis
The dependency graph shows how service pages depend on section components and shared components.

```mermaid
graph LR
subgraph "Pages"
PPF["PPF Page"]
CER["Ceramic Page"]
WEL["Wheels Page"]
OFF["4x4 Page"]
INT["Interior Page"]
ACC["Accessories Page"]
THR["Thar Page"]
SND["Sound Page"]
end
subgraph "Shared"
NAV["Navbar"]
FTR["Footer"]
ENQ["Enquiry"]
end
subgraph "Sections"
H["*Hero"]
I["*Intro"]
Q["*What"]
B["*Benefits"]
S["*Services"]
D["*Standards"]
P["*Process"]
C["*Compare"]
F["*Fit"]
K["*Care"]
A["*Faq"]
L["*Local"]
end
PPF --> H
CER --> H
WEL --> H
OFF --> H
INT --> H
ACC --> H
THR --> H
SND --> H
PPF --> ENQ
CER --> ENQ
WEL --> ENQ
OFF --> ENQ
INT --> ENQ
ACC --> ENQ
THR --> ENQ
SND --> ENQ
PPF --> NAV
CER --> NAV
WEL --> NAV
OFF --> NAV
INT --> NAV
ACC --> NAV
THR --> NAV
SND --> NAV
PPF --> FTR
CER --> FTR
WEL --> FTR
OFF --> FTR
INT --> FTR
ACC --> FTR
THR --> FTR
SND --> FTR
```

**Diagram sources**
- [page.tsx (Paint Protection Film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [page.tsx (Ceramic Coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (Alloy Wheels & Tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (4x4 Modification):1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [page.tsx (Interior Upgrades):1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [page.tsx (Car Accessories):1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [page.tsx (Thar Mods):1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)
- [page.tsx (Sound Proofing):1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)

**Section sources**
- [page.tsx (Paint Protection Film):1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [page.tsx (Ceramic Coating):1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [page.tsx (Alloy Wheels & Tyres):1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [page.tsx (4x4 Modification):1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [page.tsx (Interior Upgrades):1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [page.tsx (Car Accessories):1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [page.tsx (Thar Mods):1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)
- [page.tsx (Sound Proofing):1-100](file://frontend/app/services/sound-proofing/page.tsx#L1-L100)

## Performance Considerations
- Hero sections use pure CSS animations for entrance effects, avoiding runtime observer overhead above the fold.
- Images are loaded with Next.js optimized image handling and include priority hints for critical visuals.
- Section components are self-contained, enabling predictable rendering and easier code splitting if needed.
- The enquiry form is client-side only and sends messages via WhatsApp, reducing server load.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Enquiry form does not preselect the service:
  - Ensure the route page passes `defaultService` to `<Enquiry defaultService="..." />`.
  - Verify the service string matches one of the options in the enquiry component’s service list.
- WhatsApp link does not open:
  - Confirm the device supports `wa.me` links and that the browser allows popups.
  - Check that the phone number format is correct and accessible.
- Missing section on a service page:
  - Add the corresponding section component import and place it in the desired order within the route page.
- Inconsistent navigation entries:
  - Update `serviceLinks` in `services.ts` to keep navbar and routes synchronized.

**Section sources**
- [Enquiry.tsx:8-17](file://frontend/components/Enquiry.tsx#L8-L17)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [services.ts:8-22](file://frontend/lib/services.ts#L8-L22)

## Conclusion
The service-specific component architecture provides a consistent, scalable pattern for building service pages. Each route page composes standardized sections while retaining service-specific content through dedicated components and page-level configuration. The shared `Enquiry` component centralizes lead capture, and the central `serviceLinks` configuration keeps navigation consistent. This approach makes it straightforward to extend existing services and introduce new categories while preserving visual and structural coherence.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Extending an Existing Service Component
To add a new section to an existing service:
1. Create a new component file under the appropriate service folder, e.g., `components/<service>/<Service>NewSection.tsx`.
2. Implement the section following the established visual language and structure.
3. Import the new component in the service route page.
4. Insert the component in the desired position among the other sections.
5. Test the page layout, responsiveness, and enquiry integration.

Example reference paths:
- Adding a section to Car Accessories:
  - [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
  - [page.tsx (Car Accessories):63-94](file://frontend/app/services/car-accessories/page.tsx#L63-L94)

### Creating a New Service Category
To create a new service category:
1. Create a new route page under `app/services/<new-service>/page.tsx`.
2. Define page metadata and structured data similar to existing pages.
3. Import shared components (`Navbar`, `Footer`, `Enquiry`) and service-specific section components.
4. Compose the page with the standard section order, adding or removing sections as needed.
5. Pass `defaultService` to the `Enquiry` component.
6. Add the service to `serviceLinks` in `lib/services.ts` to keep navigation consistent.

Example reference paths:
- Route page composition:
  - [page.tsx (Ceramic Coating):62-96](file://frontend/app/services/ceramic-coating/page.tsx#L62-L96)
  - [page.tsx (Alloy Wheels & Tyres):62-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L62-L96)
- Navigation configuration:
  - [services.ts:8-22](file://frontend/lib/services.ts#L8-L22)