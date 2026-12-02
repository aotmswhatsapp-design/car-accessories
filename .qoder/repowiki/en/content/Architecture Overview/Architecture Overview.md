# Architecture Overview

<cite>
**Referenced Files in This Document**
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [Services.tsx](file://frontend/components/Services.tsx)
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [ceramic-coating page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [package.json](file://frontend/package.json)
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
This document describes the architecture of the Hunterz Car Accessories frontend built with Next.js App Router. It explains how the root layout, home page, and service pages are composed from reusable components, how navigation is implemented with a responsive navbar and dropdown menus, and how data flows between shared and service-specific components. The goal is to make the structure clear for both developers and non-technical readers.

The application uses:
- Next.js App Router for routing and metadata.
- React client components for interactive UI such as the navbar, scroll behavior, and enquiry form.
- Tailwind CSS for styling and animations.
- A single source of truth for service links that keeps the homepage services wall and navbar consistent.

## Project Structure
The frontend follows a feature-oriented layout under `app/` and `components/`:
- `app/` contains route-based pages and the global layout.
- `app/services/<service>/page.tsx` defines one dedicated page per service category.
- `components/` contains shared UI (navbar, footer, enquiry form) and grouped service sections under folders like `accessories/`, `ceramic/`, `interior/`, etc.
- `lib/services.ts` exports the canonical list of service links used by both the homepage and navbar.

```mermaid
graph TB
Root["Root Layout<br/>app/layout.tsx"] --> Home["Home Page<br/>app/page.tsx"]
Root --> ServicePages["Service Pages<br/>app/services/*/page.tsx"]
Home --> SharedComponents["Shared Components<br/>Navbar, Services, Enquiry, Footer"]
ServicePages --> ServiceSections["Service Sections<br/>accessories/, ceramic/, interior/, ..."]
Navbar["Navbar<br/>components/Navbar.tsx"] --> ServiceLinks["Service Links<br/>lib/services.ts"]
ServicesWall["Services Wall<br/>components/Services.tsx"] --> ServicePages
Home --> Enquiry["Enquiry Form<br/>components/Enquiry.tsx"]
ServicePages --> Enquiry
```

**Diagram sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [Navbar.tsx:1-16](file://frontend/components/Navbar.tsx#L1-L16)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [car-accessories page.tsx:68-93](file://frontend/app/services/car-accessories/page.tsx#L68-L93)
- [ceramic-coating page.tsx:67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)

**Section sources**
- [layout.tsx:1-47](file://frontend/app/layout.tsx#L1-L47)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)

## Core Components
The most important building blocks are:
- Root layout: sets fonts, metadata, global styles, and the WhatsApp floating button.
- Home page: composes the hero, trusted brands, experience, services wall, why section, commitment, reach, statement, and enquiry.
- Navbar: fixed header with desktop dropdown and mobile panel; drives anchor scrolling and active state.
- Services wall: photographic grid linking to each service page.
- Service pages: compose a standard sequence of sections plus an enquiry form preselected for that service.
- Enquiry form: local state form that opens WhatsApp with a prefilled message.

Key responsibilities:
- Routing and metadata live in `app/layout.tsx` and each `app/services/*/*.tsx`.
- Navigation logic lives in `components/Navbar.tsx`.
- Shared content and interaction live in `components/Services.tsx` and `components/Enquiry.tsx`.
- Service-specific visuals and copy live in `components/<service>/...`.

**Section sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [Navbar.tsx:41-203](file://frontend/components/Navbar.tsx#L41-L203)
- [Services.tsx:79-258](file://frontend/components/Services.tsx#L79-L258)
- [car-accessories page.tsx:68-93](file://frontend/app/services/car-accessories/page.tsx#L68-L93)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

## Architecture Overview
The application uses a layered composition model:
- Route layer: Next.js App Router pages define metadata and assemble sections.
- Presentation layer: Reusable sections render content and interactions.
- Navigation layer: Navbar coordinates cross-page links and in-page anchor scrolling.
- Data layer: Service links are centralized so the homepage and navbar stay synchronized.

```mermaid
graph TB
subgraph "Route Layer"
RootLayout["Root Layout<br/>app/layout.tsx"]
HomePage["Home Page<br/>app/page.tsx"]
ServicePage["Service Page<br/>app/services/*/page.tsx"]
end
subgraph "Presentation Layer"
Navbar["Navbar<br/>components/Navbar.tsx"]
ServicesWall["Services Wall<br/>components/Services.tsx"]
EnquiryForm["Enquiry Form<br/>components/Enquiry.tsx"]
HeroSection["Service Hero<br/>components/accessories/AccessoriesHero.tsx"]
end
subgraph "Data Layer"
ServiceConfig["Service Links<br/>lib/services.ts"]
end
RootLayout --> HomePage
RootLayout --> ServicePage
HomePage --> Navbar
HomePage --> ServicesWall
HomePage --> EnquiryForm
ServicePage --> Navbar
ServicePage --> HeroSection
ServicePage --> EnquiryForm
Navbar --> ServiceConfig
ServicesWall --> ServicePage
```

**Diagram sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [Navbar.tsx:1-16](file://frontend/components/Navbar.tsx#L1-L16)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [car-accessories page.tsx:68-93](file://frontend/app/services/car-accessories/page.tsx#L68-L93)
- [AccessoriesHero.tsx:30-34](file://frontend/components/accessories/AccessoriesHero.tsx#L30-L34)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

## Detailed Component Analysis

### Root Layout and Global Shell
The root layout configures Google fonts, global metadata, and wraps every page with the HTML shell. It also mounts the WhatsApp floating button globally.

Responsibilities:
- Define site-wide metadata including title, description, and keywords.
- Apply font variables and base classes.
- Render children pages and the global WhatsApp button.

```mermaid
flowchart TD
Start(["Next.js renders root"]) --> Metadata["Set metadata<br/>title, description, keywords"]
Metadata --> Shell["Render html/body with fonts and globals"]
Shell --> Children["Render page component"]
Children --> WhatsApp["Mount WhatsAppButton"]
WhatsApp --> End(["Page visible"])
```

**Diagram sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)

**Section sources**
- [layout.tsx:1-47](file://frontend/app/layout.tsx#L1-L47)

### Home Page Composition
The home page composes a sequence of sections:
- Navbar
- Hero
- Trusted brands
- Experience
- Services wall
- Why Hunterz
- Commitment
- Reach
- Statement
- Enquiry
- Footer

This pattern makes the landing page easy to extend or reorder without changing shared components.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Home as "Home Page"
participant Navbar as "Navbar"
participant Services as "Services Wall"
participant Enquiry as "Enquiry"
Browser->>Home : Load "/"
Home->>Navbar : Render
Home->>Services : Render
Home->>Enquiry : Render
Services-->>Browser : Click service card
Browser->>Home : Navigate to "/services/<slug>"
```

**Diagram sources**
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [Services.tsx:137-231](file://frontend/components/Services.tsx#L137-L231)

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

### Service Pages Pattern
Each service page follows the same composition pattern:
- Import its own set of sections.
- Set page metadata and Open Graph fields.
- Include JSON-LD structured data describing the service.
- Compose sections in a consistent order: hero, intro, what, benefits, process, comparison, fit, care, FAQ, local info, and enquiry.
- Pass a `defaultService` prop to the enquiry form.

Example references:
- Car accessories page: imports accessories sections and passes `"Car Accessories"` to the enquiry form.
- Ceramic coating page: imports ceramic sections and passes `"Ceramic Coating"` to the enquiry form.

```mermaid
flowchart TD
Entry(["Service Page Component"]) --> Meta["Define metadata and JSON-LD"]
Meta --> Sections["Compose ordered sections"]
Sections --> EnquiryPreselect["Pass defaultService to Enquiry"]
EnquiryPreselect --> Rendered(["Service Page Rendered"])
```

**Diagram sources**
- [car-accessories page.tsx:18-93](file://frontend/app/services/car-accessories/page.tsx#L18-L93)
- [ceramic-coating page.tsx:18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)

**Section sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [ceramic-coating page.tsx:1-97](file://frontend/app/services/ceramic-coating/page.tsx#L1-L97)

### Navigation System: Dropdowns and Mobile Responsiveness
The navbar implements:
- Fixed header that becomes solid on scroll.
- Desktop hover dropdown listing all eight services.
- Mobile panel with accordion-style services list.
- Anchor scrolling with precise offset handling.
- Active link highlighting based on current route and scroll position.
- Keyboard and pointer event handling for accessibility.

```mermaid
classDiagram
class Navbar {
+state scrolled
+state open
+state servicesOpen
+state mobileServicesOpen
+state activeId
+goTo(id)
+openServices()
+closeServices()
}
class ServiceLinks {
+serviceLinks : ServiceLink[]
}
class EnquiryForm {
+state form
+onSubmit(event)
}
Navbar --> ServiceLinks : "reads"
Navbar --> EnquiryForm : "scrolls to #enquiry"
```

**Diagram sources**
- [Navbar.tsx:41-203](file://frontend/components/Navbar.tsx#L41-L203)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

Key behaviors:
- The services dropdown opens on hover and closes after a short delay to allow reaching links.
- The mobile menu locks body scroll while open and closes on Escape.
- Anchor links compute an exact scroll offset using the navbar height.
- When navigating away, the navbar resets open states and scrolls to the top unless a hash target exists.

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)

### Services Wall and Service Link Consistency
The services wall renders eight cards with images, categories, and links. Its data is separate from the navbar’s service configuration but intentionally mirrors it.

Important points:
- Each card links to `/services/<slug>`.
- Hover effects and reveal animations are handled by CSS and `useReveal`.
- The wall acts as a visual index of services and reinforces the same ordering as the navbar.

```mermaid
flowchart TD
Config["Services Wall Data<br/>components/Services.tsx"] --> Cards["Render Service Cards"]
Cards --> Link["Link to /services/<slug>"]
Link --> ServicePage["Service Page"]
```

**Diagram sources**
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [Services.tsx:137-231](file://frontend/components/Services.tsx#L137-L231)

**Section sources**
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)

### Enquiry Flow and State Management
The enquiry form manages local state for name, phone, vehicle, service, and requirement. On submit, it builds a message and opens WhatsApp with a prefilled text.

State flow:
- User edits inputs → local state updates.
- Submit handler prevents default → composes message → opens WhatsApp URL.
- Service pages pass `defaultService` to prefill the service field.

```mermaid
sequenceDiagram
participant User as "User"
participant Enquiry as "Enquiry Form"
participant WhatsApp as "WhatsApp"
User->>Enquiry : Fill form fields
Enquiry->>Enquiry : Update local state
User->>Enquiry : Submit
Enquiry->>Enquiry : Build message
Enquiry->>WhatsApp : Open wa.me link with text
WhatsApp-->>User : Chat window
```

**Diagram sources**
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [Enquiry.tsx:235-355](file://frontend/components/Enquiry.tsx#L235-L355)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

### Service-Specific Hero Example
The car accessories hero demonstrates how service pages present their identity, CTAs, specs, and imagery. It uses pure CSS animations for entrance effects and includes breadcrumb navigation back to services.

Highlights:
- Breadcrumb links to home and services.
- Primary CTAs point to the enquiry section.
- Visual framing and motion effects are declarative in JSX and CSS.

```mermaid
flowchart TD
Hero["AccessoriesHero"] --> Breadcrumb["Breadcrumb"]
Hero --> Copy["Headline and description"]
Hero --> CTAs["CTA buttons"]
Hero --> Specs["Specs grid"]
Hero --> Image["Fitted accessory image"]
CTAs --> EnquiryAnchor["Scroll to #enquiry"]
```

**Diagram sources**
- [AccessoriesHero.tsx:60-157](file://frontend/components/accessories/AccessoriesHero.tsx#L60-L157)
- [AccessoriesHero.tsx:159-267](file://frontend/components/accessories/AccessoriesHero.tsx#L159-L267)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)

## Dependency Analysis
The main dependency relationships are:
- Pages depend on shared components and service-specific sections.
- Navbar depends on the centralized service links.
- Service pages depend on their own section components and the shared enquiry form.
- The services wall depends on its own data array and links to service pages.

```mermaid
graph LR
ServicesTS["lib/services.ts"] --> NavbarTSX["components/Navbar.tsx"]
ServicesTSX["components/Services.tsx"] --> ServicePages["app/services/*/page.tsx"]
PageTSX["app/page.tsx"] --> NavbarTSX
PageTSX --> ServicesTSX
PageTSX --> EnquiryTSX["components/Enquiry.tsx"]
ServicePages --> EnquiryTSX
ServicePages --> SectionDirs["components/<service>/..."]
```

**Diagram sources**
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)
- [Navbar.tsx:1-16](file://frontend/components/Navbar.tsx#L1-L16)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [car-accessories page.tsx:68-93](file://frontend/app/services/car-accessories/page.tsx#L68-L93)

**Section sources**
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [Navbar.tsx:1-16](file://frontend/components/Navbar.tsx#L1-L16)
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)

## Performance Considerations
- Client-only interactivity is isolated to components that need it, such as the navbar and enquiry form.
- Entrance animations use CSS classes and delays to avoid heavy JavaScript during initial paint.
- Images use Next.js optimized image loading with appropriate sizes and priorities where needed.
- Scroll listeners use requestAnimationFrame and passive listeners to reduce jank.
- The services wall and navbar keep data small and declarative.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Navbar does not highlight the correct section:
  - Ensure the target section has the expected `id` attribute.
  - Verify the navbar’s active-state logic only applies on the home route.
- Anchor scroll lands behind the navbar:
  - Confirm the custom scroll function computes the header height and offset.
- Mobile menu does not close:
  - Check keyboard Escape handling and media query reset when switching to desktop.
- Enquiry form does not prefill service:
  - Confirm the service page passes `defaultService` to the enquiry component.
- Service links drift between navbar and homepage:
  - Keep the canonical list in `lib/services.ts` and mirror the homepage services wall carefully.

**Section sources**
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:179-191](file://frontend/components/Navbar.tsx#L179-L191)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

## Conclusion
The Hunterz Car Accessories frontend uses a clean, scalable architecture:
- Next.js App Router organizes routes and metadata.
- The home page and service pages follow a consistent composition pattern.
- Shared components provide navigation, contact capture, and common visual language.
- Service-specific sections keep content modular and maintainable.
- Centralized service links ensure consistency across the services wall and navbar.

This structure supports adding new services, improving UX, and maintaining performance while keeping the codebase readable and testable.

[No sources needed since this section summarizes without analyzing specific files]