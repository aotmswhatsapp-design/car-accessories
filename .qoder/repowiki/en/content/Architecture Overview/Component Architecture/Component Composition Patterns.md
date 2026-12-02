# Component Composition Patterns

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/page.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [Services.tsx](file://frontend/components/Services.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [paint-protection-film page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [ceramic-coating page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
- [alloy-wheels-tyres page.tsx](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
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
This document explains how the Hunterz Car Accessories application composes pages from reusable section components. The home page is a vertical stack of sections, and each service page follows the same pattern: a layout shell, a hero, content blocks, an enquiry form, and a footer. Service definitions live in a single configuration file so routing, navigation, and the services wall stay consistent without duplicating links or labels.

The goal is to make it easy to understand:
- How pages are composed.
- How data flows from parent pages to child components.
- How centralized service configuration drives routing and navigation.
- What patterns keep component hierarchies maintainable.
- How to handle performance when many components are composed together.

## Project Structure
The frontend uses Next.js App Router conventions:
- `app/page.tsx` renders the home page by composing global UI components.
- `app/layout.tsx` provides fonts, metadata, and the WhatsApp floating button.
- `app/services/<slug>/page.tsx` files render dedicated service pages.
- `components/` contains shared UI components and domain-specific section groups such as `ppf`, `ceramic`, `wheels`, `interior`, `offroad`, `thar`, and `sound`.
- `lib/services.ts` exports the canonical list of service links used by both the navbar and the services wall.

```mermaid
graph TB
Root["Root Layout<br/>fonts, metadata, WhatsAppButton"] --> Home["Home Page<br/>composes global sections"]
Root --> ServicesPages["Service Pages<br/>one folder per service"]
Home --> GlobalComponents["Global Components<br/>Navbar, Footer, Enquiry, etc."]
ServicesPages --> SectionGroups["Section Groups<br/>ppf, ceramic, wheels, interior, offroad, thar, sound"]
Navbar["Navbar"] --> ServiceConfig["serviceLinks config"]
ServicesWall["Services Wall"] --> ServiceConfig
```

**Diagram sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Navbar.tsx:354-398](file://frontend/components/Navbar.tsx#L354-L398)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)

**Section sources**
- [layout.tsx:1-47](file://frontend/app/layout.tsx#L1-L47)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)

## Core Components
The most important composition points are:

| Component | Responsibility | Composition Pattern |
|---|---|---|
| `app/page.tsx` | Renders the home page | Imports and stacks global sections in a fixed order. |
| `app/layout.tsx` | Provides root HTML, fonts, metadata, and the WhatsApp button | Wraps all routes with shared layout behavior. |
| `components/Services.tsx` | Renders the “What We Do” services wall | Maps over a local services array and renders image cards. |
| `components/Navbar.tsx` | Provides primary navigation and dropdowns | Reads `serviceLinks` for desktop and mobile menus. |
| `components/Enquiry.tsx` | Renders contact copy and a WhatsApp-based form | Accepts `defaultService` to preselect the service field. |
| Service page files | Render one service’s full story | Compose a hero, content blocks, and the enquiry form. |

Key observations:
- The home page does not fetch data; it composes static sections.
- Each service page imports its own domain-specific section group.
- The enquiry form is reused across pages and receives context through props.
- Navigation and the services wall share the same service definition source where possible.

**Section sources**
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [Services.tsx:79-258](file://frontend/components/Services.tsx#L79-L258)
- [Navbar.tsx:41-662](file://frontend/components/Navbar.tsx#L41-L662)
- [Enquiry.tsx:77-95](file://frontend/components/Enquiry.tsx#L77-L95)

## Architecture Overview
At a high level, the application separates concerns into three layers:

1. **Layout layer**: `layout.tsx` defines the global shell.
2. **Page layer**: `page.tsx` and service pages compose sections.
3. **Component layer**: Shared and domain-specific components render visual blocks.

```mermaid
graph TB
subgraph "Layout"
L1["layout.tsx"]
end
subgraph "Pages"
P1["app/page.tsx"]
P2["app/services/*/*.tsx"]
end
subgraph "Shared Components"
C1["Navbar.tsx"]
C2["Footer.tsx"]
C3["Enquiry.tsx"]
C4["Hero.tsx"]
C5["Services.tsx"]
end
subgraph "Domain Sections"
D1["ppf/*"]
D2["ceramic/*"]
D3["wheels/*"]
D4["interior/*"]
D5["offroad/*"]
D6["thar/*"]
D7["sound/*"]
end
L1 --> P1
L1 --> P2
P1 --> C1
P1 --> C2
P1 --> C3
P1 --> C4
P1 --> C5
P2 --> C1
P2 --> C2
P2 --> C3
P2 --> D1
P2 --> D2
P2 --> D3
P2 --> D4
P2 --> D5
P2 --> D6
P2 --> D7
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [paint-protection-film page.tsx:59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [ceramic-coating page.tsx:67-95](file://frontend/app/services/ceramic-coating/page.tsx#L67-L95)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)

## Detailed Component Analysis

### Home Page Composition
The home page is a straightforward composition of global sections. It imports components such as `Navbar`, `Hero`, `TrustedBrands`, `Experience`, `Services`, `WhyHunterz`, `Commitment`, `Reach`, `Statement`, `Enquiry`, and `Footer`, then renders them inside a main element.

```mermaid
flowchart TD
Start(["Home Page"]) --> Navbar["Render Navbar"]
Navbar --> Hero["Render Hero"]
Hero --> Brands["Render TrustedBrands"]
Brands --> Experience["Render Experience"]
Experience --> ServicesWall["Render Services Wall"]
ServicesWall --> Why["Render WhyHunterz"]
Why --> Commitment["Render Commitment"]
Commitment --> Reach["Render Reach"]
Reach --> Statement["Render Statement"]
Statement --> Enquiry["Render Enquiry"]
Enquiry --> Footer["Render Footer"]
Footer --> End(["Home Page Complete"])
```

**Diagram sources**
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

### Service Page Composition
Each service page follows the same structure:
- Import its domain-specific section components.
- Define page-level metadata.
- Render `Navbar`, a `main` block with ordered sections, `Enquiry` with a preselected service, and `Footer`.
- Inject structured data for SEO.

Examples:
- Paint Protection Film composes `PpfHero`, `PpfWhy`, `PpfCoverage`, `PpfFilms`, `PpfPrecision`, `PpfProcess`, `PpfCompare`, `PpfFaq`, and `Enquiry`.
- Ceramic Coating composes `CeramicHero`, `CeramicIntro`, `CeramicWhat`, `CeramicBenefits`, `CeramicAreas`, `CeramicPrep`, `CeramicProcess`, `CeramicCompare`, `CeramicFit`, `CeramicCare`, `CeramicFaq`, `CeramicLocal`, and `Enquiry`.
- Alloy Wheels & Tyres composes `WheelsHero`, `WheelsIntro`, `WheelsWhat`, `WheelsBenefits`, `WheelsServices`, `WheelsStandards`, `WheelsProcess`, `WheelsCompare`, `WheelsFit`, `WheelsCare`, `WheelsFaq`, `WheelsLocal`, and `Enquiry`.

```mermaid
sequenceDiagram
participant User as "User"
participant Router as "Next.js Router"
participant Page as "Service Page"
participant Navbar as "Navbar"
participant Sections as "Domain Sections"
participant Enquiry as "Enquiry"
participant Footer as "Footer"
User->>Router : Navigate to /services/<slug>
Router->>Page : Render service page
Page->>Navbar : Render shared navigation
Page->>Sections : Render hero and content blocks
Page->>Enquiry : Render with defaultService
Page->>Footer : Render shared footer
Page-->>User : Fully composed service page
```

**Diagram sources**
- [paint-protection-film page.tsx:59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [ceramic-coating page.tsx:67-95](file://frontend/app/services/ceramic-coating/page.tsx#L67-L95)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)

**Section sources**
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [ceramic-coating page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)
- [alloy-wheels-tyres page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)

### Configuration-Driven Service Definitions
The application centralizes service metadata in `lib/services.ts`. This file exports:
- A `ServiceLink` type describing index, label, category, and href.
- A `serviceLinks` array defining the eight service categories in a stable order.

This configuration is consumed by:
- The navbar’s desktop dropdown.
- The navbar’s mobile accordion.
- The services wall on the home page (which has its own local array but mirrors the same logical set).

```mermaid
flowchart LR
Config["services.ts<br/>serviceLinks"] --> NavbarDropdown["Navbar Desktop Dropdown"]
Config --> NavbarMobile["Navbar Mobile Menu"]
ServicesArray["Services.tsx local services array"] --> ServicesWall["Home Services Wall"]
```

**Diagram sources**
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Navbar.tsx:354-398](file://frontend/components/Navbar.tsx#L354-L398)
- [Navbar.tsx:553-578](file://frontend/components/Navbar.tsx#L553-L578)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)

**Section sources**
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Navbar.tsx:354-398](file://frontend/components/Navbar.tsx#L354-L398)
- [Navbar.tsx:553-578](file://frontend/components/Navbar.tsx#L553-L578)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)

### Data Flow Between Parent and Child Components
The clearest example of parent-to-child data flow is the `Enquiry` component:
- Parent service pages pass `defaultService` as a prop.
- `Enquiry` stores that value in its local state.
- On submit, the form builds a message including the selected service and opens WhatsApp.

```mermaid
flowchart TD
Parent["Service Page"] --> Prop["Pass defaultService prop"]
Prop --> EnquiryState["Enquiry component state"]
EnquiryState --> Form["Render select with preselected value"]
Form --> Submit["On submit build message"]
Submit --> WhatsApp["Open WhatsApp with prefilled text"]
```

**Diagram sources**
- [paint-protection-film page.tsx:72](file://frontend/app/services/paint-protection-film/page.tsx#L72)
- [ceramic-coating page.tsx:85](file://frontend/app/services/ceramic-coating/page.tsx#L85)
- [alloy-wheels-tyres page.tsx:85](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L85)
- [Enquiry.tsx:77-95](file://frontend/components/Enquiry.tsx#L77-L95)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)

### Best Practices for Maintaining Component Hierarchy
Based on the current codebase, useful practices include:

| Practice | Current Usage | Recommendation |
|---|---|---|
| Keep page files thin | Service pages only import and arrange sections | Continue using pages as composition roots. |
| Group related sections by domain | `ppf`, `ceramic`, `wheels`, etc. | Keep domain folders co-located with their page. |
| Reuse shared UI components | `Navbar`, `Footer`, `Enquiry` are reused | Extract more shared UI into `components/`. |
| Centralize route-related data | `serviceLinks` drives navigation | Move other shared lists to `lib/`. |
| Pass minimal context via props | `Enquiry.defaultService` | Avoid unnecessary global state for page-specific values. |
| Use semantic section ordering | Hero → content → enquiry → footer | Maintain predictable reading order. |

**Section sources**
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [paint-protection-film page.tsx:59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [ceramic-coating page.tsx:67-95](file://frontend/app/services/ceramic-coating/page.tsx#L67-L95)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [Enquiry.tsx:77-95](file://frontend/components/Enquiry.tsx#L77-L95)

## Dependency Analysis
The following diagram shows how key files depend on each other during normal page rendering and navigation.

```mermaid
graph LR
ServicesTS["lib/services.ts"] --> NavbarTSX["components/Navbar.tsx"]
ServicesTS --> ServicesWallTSX["components/Services.tsx"]
LayoutTSX["app/layout.tsx"] --> HomePageTSX["app/page.tsx"]
LayoutTSX --> ServicePages["app/services/*/page.tsx"]
HomePageTSX --> NavbarTSX
HomePageTSX --> ServicesWallTSX
HomePageTSX --> EnquiryTSX["components/Enquiry.tsx"]
ServicePages --> NavbarTSX
ServicePages --> EnquiryTSX
```

**Diagram sources**
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Navbar.tsx:7](file://frontend/components/Navbar.tsx#L7)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [page.tsx:1-30](file://frontend/app/page.tsx#L1-L30)
- [paint-protection-film page.tsx:3-13](file://frontend/app/services/paint-protection-film/page.tsx#L3-L13)
- [ceramic-coating page.tsx:2-16](file://frontend/app/services/ceramic-coating/page.tsx#L2-L16)
- [alloy-wheels-tyres page.tsx:2-16](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L2-L16)

**Section sources**
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Navbar.tsx:7](file://frontend/components/Navbar.tsx#L7)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [page.tsx:1-30](file://frontend/app/page.tsx#L1-L30)

## Performance Considerations
When composing large numbers of components, consider these strategies:

- Prefer static composition for pages that do not need runtime data. The home page already follows this pattern.
- Avoid heavy work inside frequently rendered components. Keep animations and scroll logic in small, focused hooks like `useReveal`.
- Use Next.js image optimization for images in the services wall and hero sections.
- Defer non-critical interactivity to client components only where needed.
- Keep service pages focused on composition rather than business logic.
- Avoid duplicating service link data across multiple files; prefer a single source of truth.
- Use lazy loading for very large sections if they are rarely viewed.
- Monitor re-renders caused by state changes in shared components like the navbar.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and where to look:

| Symptom | Likely Area | What to Check |
|---|---|---|
| Navbar dropdown does not show correct service | `lib/services.ts` and `components/Navbar.tsx` | Ensure `serviceLinks` includes the new service and href matches the route. |
| Services wall links point to wrong routes | `components/Services.tsx` | Verify the local services array href values match actual service folders. |
| Enquiry form does not preselect service | Service page and `components/Enquiry.tsx` | Confirm `defaultService` prop matches the expected string. |
| Scroll-to-section jumps unexpectedly | `components/Navbar.tsx` | Check anchor IDs and the scroll offset logic. |
| New service page missing sections | Service page file | Compare with another service page to ensure required sections are imported and rendered. |

**Section sources**
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)
- [Navbar.tsx:354-398](file://frontend/components/Navbar.tsx#L354-L398)
- [Navbar.tsx:553-578](file://frontend/components/Navbar.tsx#L553-L578)
- [Services.tsx:138-231](file://frontend/components/Services.tsx#L138-L231)
- [Enquiry.tsx:77-95](file://frontend/components/Enquiry.tsx#L77-L95)

## Conclusion
The Hunterz Car Accessories application uses a clear and repeatable composition model:
- Pages act as composition roots.
- Sections are grouped by domain.
- Shared UI components are reused across pages.
- Service configuration drives consistent routing and navigation.
- Parent-to-child props carry lightweight context such as the selected service.

Following this pattern makes it easier to add new services, keep navigation synchronized, and maintain a predictable component hierarchy. When scaling, continue keeping pages thin, centralizing shared data, and optimizing heavy components and images.

[No sources needed since this section summarizes without analyzing specific files]