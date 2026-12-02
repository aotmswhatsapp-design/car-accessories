# Routing System

<cite>
**Referenced Files in This Document**
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [ceramic-coating page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
- [interior-upgrades page.tsx](file://frontend/app/services/interior-upgrades/page.tsx)
- [4x4-modification page.tsx](file://frontend/app/services/4x4-modification/page.tsx)
- [alloy-wheels-tyres page.tsx](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [paint-protection-film page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [sound-proofing page.tsx](file://frontend/app/services/sound-proofing/page.tsx)
- [thar-mods page.tsx](file://frontend/app/services/thar-mods/page.tsx)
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
This document explains the Next.js App Router routing system used by the Hunterz Car Accessories application. It focuses on:
- File-based routing under the `app` directory
- The relationship between `layout.tsx` and `page.tsx`
- The service-specific routing pattern where each service category has its own dedicated route
- Route definitions, nested routing patterns, and how dynamic routes could be implemented
- Metadata configuration in `layout.tsx` and how it affects SEO across all pages

## Project Structure
The application uses the Next.js App Router with a feature-oriented structure:
- `app/layout.tsx` defines the root layout, global fonts, metadata, and shared UI shell
- `app/page.tsx` renders the home page
- `app/services/<service-slug>/page.tsx` defines one route per service category
- Each service page composes reusable components from `components/` and includes service-specific metadata and structured data

```mermaid
graph TB
Root["Root Layout<br/>app/layout.tsx"] --> Home["Home Page<br/>app/page.tsx"]
Root --> Services["Services Index<br/>app/services/*"]
Services --> ACC["Car Accessories<br/>services/car-accessories/page.tsx"]
Services --> PPF["PPF<br/>services/paint-protection-film/page.tsx"]
Services --> Ceramic["Ceramic Coating<br/>services/ceramic-coating/page.tsx"]
Services --> Interior["Interior Upgrades<br/>services/interior-upgrades/page.tsx"]
Services --> Wheels["Alloy Wheels & Tyres<br/>services/alloy-wheels-tyres/page.tsx"]
Services --> Sound["Sound Proofing<br/>services/sound-proofing/page.tsx"]
Services --> Offroad["4x4 Modification<br/>services/4x4-modification/page.tsx"]
Services --> Thar["Thar Mods<br/>services/thar-mods/page.tsx"]
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)
- [car-accessories page.tsx:68-94](file://frontend/app/services/car-accessories/page.tsx#L68-L94)
- [ceramic-coating page.tsx:67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [interior-upgrades page.tsx:69-95](file://frontend/app/services/interior-upgrades/page.tsx#L69-L95)
- [4x4-modification page.tsx:68-94](file://frontend/app/services/4x4-modification/page.tsx#L68-L94)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [paint-protection-film page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [sound-proofing page.tsx:70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [thar-mods page.tsx:70-99](file://frontend/app/services/thar-mods/page.tsx#L70-L99)

**Section sources**
- [layout.tsx:1-47](file://frontend/app/layout.tsx#L1-L47)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

## Core Components
- Root layout (`app/layout.tsx`)
  - Declares global metadata (title, description, keywords)
  - Loads Google fonts via CSS variables
  - Wraps every page with `<html>` and `<body>`
  - Renders the WhatsApp floating button globally
- Home page (`app/page.tsx`)
  - Composes top-level sections such as hero, brands, experience, services overview, commitment, reach, statement, and enquiry
- Service pages (`app/services/<slug>/page.tsx`)
  - Each file is a dedicated route for a service category
  - Exports page-specific metadata and structured data
  - Composes section components specific to that service
  - Includes an enquiry form preselected for the current service

**Section sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)
- [car-accessories page.tsx:18-94](file://frontend/app/services/car-accessories/page.tsx#L18-L94)
- [ceramic-coating page.tsx:18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [interior-upgrades page.tsx:18-95](file://frontend/app/services/interior-upgrades/page.tsx#L18-L95)
- [4x4-modification page.tsx:18-94](file://frontend/app/services/4x4-modification/page.tsx#L18-L94)
- [alloy-wheels-tyres page.tsx:18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [paint-protection-film page.tsx:15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)
- [sound-proofing page.tsx:18-99](file://frontend/app/services/sound-proofing/page.tsx#L18-L99)
- [thar-mods page.tsx:18-99](file://frontend/app/services/thar-mods/page.tsx#L18-L99)

## Architecture Overview
The routing architecture follows Next.js App Router conventions:
- File paths map directly to URL routes
- `layout.tsx` provides a shared shell and global metadata
- Each service page is self-contained but reuses common components like Navbar, Footer, and Enquiry

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js App Router"
participant Layout as "Root Layout<br/>app/layout.tsx"
participant Page as "Service Page<br/>app/services/*/page.tsx"
participant Components as "Reusable Components"
Browser->>Next : Request "/services/ceramic-coating"
Next->>Layout : Render root layout
Layout-->>Next : HTML shell + global metadata
Next->>Page : Render service page component
Page->>Components : Compose hero, benefits, process, etc.
Page-->>Next : Page content with service metadata
Next-->>Browser : Final HTML with SEO and structured data
```

**Diagram sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [ceramic-coating page.tsx:18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)

## Detailed Component Analysis

### File-Based Routing and Route Definitions
Each service category has a dedicated folder under `app/services/`, containing a `page.tsx`. These folders define static routes:
- `/services/car-accessories` → `app/services/car-accessories/page.tsx`
- `/services/ceramic-coating` → `app/services/ceramic-coating/page.tsx`
- `/services/interior-upgrades` → `app/services/interior-upgrades/page.tsx`
- `/services/4x4-modification` → `app/services/4x4-modification/page.tsx`
- `/services/alloy-wheels-tyres` → `app/services/alloy-wheels-tyres/page.tsx`
- `/services/paint-protection-film` → `app/services/paint-protection-film/page.tsx`
- `/services/sound-proofing` → `app/services/sound-proofing/page.tsx`
- `/services/thar-mods` → `app/services/thar-mods/page.tsx`

The home route is defined by `app/page.tsx` at `/`.

```mermaid
flowchart TD
Start(["App Router Entry"]) --> Root["app/page.tsx"]
Root --> ServicesDir["app/services/*"]
ServicesDir --> ACC["car-accessories/page.tsx"]
ServicesDir --> Ceramic["ceramic-coating/page.tsx"]
ServicesDir --> Interior["interior-upgrades/page.tsx"]
ServicesDir --> Offroad["4x4-modification/page.tsx"]
ServicesDir --> Wheels["alloy-wheels-tyres/page.tsx"]
ServicesDir --> PPF["paint-protection-film/page.tsx"]
ServicesDir --> Sound["sound-proofing/page.tsx"]
ServicesDir --> Thar["thar-mods/page.tsx"]
```

**Diagram sources**
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)
- [car-accessories page.tsx:68-94](file://frontend/app/services/car-accessories/page.tsx#L68-L94)
- [ceramic-coating page.tsx:67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [interior-upgrades page.tsx:69-95](file://frontend/app/services/interior-upgrades/page.tsx#L69-L95)
- [4x4-modification page.tsx:68-94](file://frontend/app/services/4x4-modification/page.tsx#L68-L94)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [paint-protection-film page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [sound-proofing page.tsx:70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [thar-mods page.tsx:70-99](file://frontend/app/services/thar-mods/page.tsx#L70-L99)

**Section sources**
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)
- [car-accessories page.tsx:68-94](file://frontend/app/services/car-accessories/page.tsx#L68-L94)
- [ceramic-coating page.tsx:67-96](file://frontend/app/services/ceramic-coating/page.tsx#L67-L96)
- [interior-upgrades page.tsx:69-95](file://frontend/app/services/interior-upgrades/page.tsx#L69-L95)
- [4x4-modification page.tsx:68-94](file://frontend/app/services/4x4-modification/page.tsx#L68-L94)
- [alloy-wheels-tyres page.tsx:67-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L96)
- [paint-protection-film page.tsx:59-81](file://frontend/app/services/paint-protection-film/page.tsx#L59-L81)
- [sound-proofing page.tsx:70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [thar-mods page.tsx:70-99](file://frontend/app/services/thar-mods/page.tsx#L70-L99)

### Relationship Between layout.tsx and page.tsx
- `layout.tsx` wraps every page with the same `<html>` and `<body>` structure, applies global fonts, and injects the WhatsApp button.
- `page.tsx` (home) and service `page.tsx` files render their own content inside this shared shell.
- Global metadata declared in `layout.tsx` applies to all pages unless overridden by a page-specific `metadata` export.

```mermaid
classDiagram
class RootLayout {
+metadata
+render()
}
class HomePage {
+render()
}
class ServicePage {
+metadata
+render()
}
RootLayout <.. HomePage : "wraps"
RootLayout <.. ServicePage : "wraps"
```

**Diagram sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)
- [car-accessories page.tsx:18-94](file://frontend/app/services/car-accessories/page.tsx#L18-L94)

**Section sources**
- [layout.tsx:21-47](file://frontend/app/layout.tsx#L21-L47)
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)

### Service-Specific Routing Pattern
Each service page:
- Exports a `metadata` object with title, description, keywords, and Open Graph fields
- Defines a JSON-LD `Service` schema for structured data
- Composes service-specific sections using components from `components/<category>/`
- Preselects the service name in the enquiry form via a prop

Examples:
- Car Accessories: `/services/car-accessories`
- Ceramic Coating: `/services/ceramic-coating`
- Interior Upgrades: `/services/interior-upgrades`
- 4x4 Modification: `/services/4x4-modification`
- Alloy Wheels & Tyres: `/services/alloy-wheels-tyres`
- Paint Protection Film: `/services/paint-protection-film`
- Sound Proofing: `/services/sound-proofing`
- Thar Mods: `/services/thar-mods`

```mermaid
flowchart TD
A["User navigates to /services/<slug>"] --> B["Next.js resolves app/services/<slug>/page.tsx"]
B --> C["Render service page component"]
C --> D["Compose service sections"]
D --> E["Inject page metadata and JSON-LD"]
E --> F["Return final HTML"]
```

**Diagram sources**
- [car-accessories page.tsx:18-94](file://frontend/app/services/car-accessories/page.tsx#L18-L94)
- [ceramic-coating page.tsx:18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [interior-upgrades page.tsx:18-95](file://frontend/app/services/interior-upgrades/page.tsx#L18-L95)
- [4x4-modification page.tsx:18-94](file://frontend/app/services/4x4-modification/page.tsx#L18-L94)
- [alloy-wheels-tyres page.tsx:18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [paint-protection-film page.tsx:15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)
- [sound-proofing page.tsx:18-99](file://frontend/app/services/sound-proofing/page.tsx#L18-L99)
- [thar-mods page.tsx:18-99](file://frontend/app/services/thar-mods/page.tsx#L18-L99)

**Section sources**
- [car-accessories page.tsx:18-94](file://frontend/app/services/car-accessories/page.tsx#L18-L94)
- [ceramic-coating page.tsx:18-96](file://frontend/app/services/ceramic-coating/page.tsx#L18-L96)
- [interior-upgrades page.tsx:18-95](file://frontend/app/services/interior-upgrades/page.tsx#L18-L95)
- [4x4-modification page.tsx:18-94](file://frontend/app/services/4x4-modification/page.tsx#L18-L94)
- [alloy-wheels-tyres page.tsx:18-96](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L96)
- [paint-protection-film page.tsx:15-81](file://frontend/app/services/paint-protection-film/page.tsx#L15-L81)
- [sound-proofing page.tsx:18-99](file://frontend/app/services/sound-proofing/page.tsx#L18-L99)
- [thar-mods page.tsx:18-99](file://frontend/app/services/thar-mods/page.tsx#L18-L99)

### Nested Routing Patterns
The current structure uses a single level of nesting under `app/services/`:
- `/services/<service-slug>` maps to `app/services/<service-slug>/page.tsx`
- There are no deeper nested routes currently; additional levels can be added by creating subfolders under `app/services/<service-slug>/...`

To add nested routes in the future:
- Create a folder under a service, e.g., `app/services/ceramic-coating/packages/page.tsx`
- Access it via `/services/ceramic-coating/packages`

### Dynamic Routes Implementation
Dynamic segments can be introduced by wrapping a folder segment in square brackets:
- Example: `app/services/[category]/page.tsx` would match `/services/car-accessories`, `/services/ceramic-coating`, etc.
- Inside the page, you can read the dynamic parameter from the route segment to customize content or fetch data

For more granular dynamic routing:
- `app/services/[category]/[variant]/page.tsx` could match `/services/ceramic-coating/full-car`
- Use Next.js parameters to conditionally render sections or load data

Note: The current codebase does not use dynamic routes; all service routes are static.

### Metadata Configuration and SEO Impact
- Root metadata in `layout.tsx` sets a default title, description, and keywords applied across all pages
- Each service page overrides or extends metadata with:
  - Title and description tailored to the service
  - Keywords relevant to the service
  - Open Graph metadata for social sharing
- Structured data:
  - Each service page includes a JSON-LD block describing the service, area served, and provider details
  - This improves search engine understanding and potential rich results

```mermaid
flowchart TD
L["Root metadata in layout.tsx"] --> P["Service page metadata"]
P --> OG["Open Graph tags"]
P --> LD["JSON-LD structured data"]
L --> OG
L --> LD
```

**Diagram sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [car-accessories page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [ceramic-coating page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)
- [interior-upgrades page.tsx:18-36](file://frontend/app/services/interior-upgrades/page.tsx#L18-L36)
- [4x4-modification page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [alloy-wheels-tyres page.tsx:18-36](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L36)
- [paint-protection-film page.tsx:15-33](file://frontend/app/services/paint-protection-film/page.tsx#L15-L33)
- [sound-proofing page.tsx:18-38](file://frontend/app/services/sound-proofing/page.tsx#L18-L38)
- [thar-mods page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)

**Section sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [car-accessories page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [ceramic-coating page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)
- [interior-upgrades page.tsx:18-36](file://frontend/app/services/interior-upgrades/page.tsx#L18-L36)
- [4x4-modification page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [alloy-wheels-tyres page.tsx:18-36](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L36)
- [paint-protection-film page.tsx:15-33](file://frontend/app/services/paint-protection-film/page.tsx#L15-L33)
- [sound-proofing page.tsx:18-38](file://frontend/app/services/sound-proofing/page.tsx#L18-L38)
- [thar-mods page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)

## Dependency Analysis
The routing layer depends on shared UI components:
- Navbar and Footer appear on both home and service pages
- Enquiry forms are reused across service pages with a preselected service name
- Service-specific sections are imported from categorized component folders

```mermaid
graph LR
Layout["layout.tsx"] --> WhatsApp["WhatsAppButton"]
Home["app/page.tsx"] --> Navbar["Navbar"]
Home --> Footer["Footer"]
Home --> Sections["Home Sections"]
ServicePages["Service Pages"] --> Navbar
ServicePages --> Footer
ServicePages --> Enquiry["Enquiry"]
ServicePages --> SectionACC["accessories/*"]
ServicePages --> SectionCeramic["ceramic/*"]
ServicePages --> SectionInterior["interior/*"]
ServicePages --> SectionOffroad["offroad/*"]
ServicePages --> SectionWheels["wheels/*"]
ServicePages --> SectionPpf["ppf/*"]
ServicePages --> SectionSound["sound/*"]
ServicePages --> SectionThar["thar/*"]
```

**Diagram sources**
- [layout.tsx:3-4](file://frontend/app/layout.tsx#L3-L4)
- [page.tsx:1-11](file://frontend/app/page.tsx#L1-L11)
- [car-accessories page.tsx:2-16](file://frontend/app/services/car-accessories/page.tsx#L2-L16)
- [ceramic-coating page.tsx:2-16](file://frontend/app/services/ceramic-coating/page.tsx#L2-L16)
- [interior-upgrades page.tsx:2-16](file://frontend/app/services/interior-upgrades/page.tsx#L2-L16)
- [4x4-modification page.tsx:2-16](file://frontend/app/services/4x4-modification/page.tsx#L2-L16)
- [alloy-wheels-tyres page.tsx:2-16](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L2-L16)
- [paint-protection-film page.tsx:3-13](file://frontend/app/services/paint-protection-film/page.tsx#L3-L13)
- [sound-proofing page.tsx:2-16](file://frontend/app/services/sound-proofing/page.tsx#L2-L16)
- [thar-mods page.tsx:2-16](file://frontend/app/services/thar-mods/page.tsx#L2-L16)

**Section sources**
- [page.tsx:1-11](file://frontend/app/page.tsx#L1-L11)
- [car-accessories page.tsx:2-16](file://frontend/app/services/car-accessories/page.tsx#L2-L16)
- [ceramic-coating page.tsx:2-16](file://frontend/app/services/ceramic-coating/page.tsx#L2-L16)
- [interior-upgrades page.tsx:2-16](file://frontend/app/services/interior-upgrades/page.tsx#L2-L16)
- [4x4-modification page.tsx:2-16](file://frontend/app/services/4x4-modification/page.tsx#L2-L16)
- [alloy-wheels-tyres page.tsx:2-16](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L2-L16)
- [paint-protection-film page.tsx:3-13](file://frontend/app/services/paint-protection-film/page.tsx#L3-L13)
- [sound-proofing page.tsx:2-16](file://frontend/app/services/sound-proofing/page.tsx#L2-L16)
- [thar-mods page.tsx:2-16](file://frontend/app/services/thar-mods/page.tsx#L2-L16)

## Performance Considerations
- Static routes: All service routes are statically generated, which improves initial load performance and SEO.
- Component composition: Reusing Navbar, Footer, and Enquiry reduces duplication and keeps bundle size predictable.
- Fonts: Global font loading in the root layout ensures consistent typography without repeated network requests per page.
- Metadata and structured data: Lightweight JSON-LD blocks improve search visibility without impacting runtime performance.

## Troubleshooting Guide
- Missing service route: Ensure the folder exists under `app/services/` and contains a `page.tsx`.
- Incorrect metadata: Verify each service page exports a `metadata` object if overriding root metadata.
- Broken links: Confirm navigation points to the correct `/services/<slug>` path.
- Enquiry form not preselected: Check that the service page passes the correct service name prop to the Enquiry component.

**Section sources**
- [car-accessories page.tsx:85-85](file://frontend/app/services/car-accessories/page.tsx#L85-L85)
- [ceramic-coating page.tsx:85-85](file://frontend/app/services/ceramic-coating/page.tsx#L85-L85)
- [interior-upgrades page.tsx:86-86](file://frontend/app/services/interior-upgrades/page.tsx#L86-L86)
- [4x4-modification page.tsx:85-85](file://frontend/app/services/4x4-modification/page.tsx#L85-L85)
- [alloy-wheels-tyres page.tsx:85-85](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L85-L85)
- [paint-protection-film page.tsx:72-72](file://frontend/app/services/paint-protection-film/page.tsx#L72-L72)
- [sound-proofing page.tsx:88-88](file://frontend/app/services/sound-proofing/page.tsx#L88-L88)
- [thar-mods page.tsx:88-88](file://frontend/app/services/thar-mods/page.tsx#L88-L88)

## Conclusion
The Hunterz Car Accessories application uses a clear, scalable Next.js App Router setup:
- File-based routing under `app/services/` maps directly to URLs
- `layout.tsx` provides a consistent shell and global metadata
- Each service page is self-contained with tailored metadata and structured data
- The pattern supports easy addition of new services and future dynamic routing needs