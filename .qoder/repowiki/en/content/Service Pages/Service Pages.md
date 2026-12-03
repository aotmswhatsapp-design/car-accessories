# Service Pages

<cite>
**Referenced Files in This Document**
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [4x4-modification page.tsx](file://frontend/app/services/4x4-modification/page.tsx)
- [shop page.tsx](file://frontend/app/shop/page.tsx)
- [shop product page.tsx](file://frontend/app/shop/[slug]/page.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [Products.tsx](file://frontend/components/Products.tsx)
</cite>

## Update Summary
**Changes Made**
- Updated to reflect the removal of individual service page components from the frontend/app/services directory
- Replaced service-specific architecture with unified product catalog system documentation
- Removed references to deleted service pages (alloy-wheels-tyres, ceramic-coating, interior-upgrades, paint-protection-film, sound-proofing, thar-mods)
- Updated section structure to focus on remaining service pages and new shop system
- Revised guidelines for maintaining consistency across the platform

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Unified Product Catalog System](#unified-product-catalog-system)
7. [Dependency Analysis](#dependency-analysis)
8. [Performance Considerations](#performance-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)
11. [Appendices](#appendices)

## Introduction
This document explains the current state of the service landing pages system after the transition to a unified product catalog approach. The platform has moved away from individual service-specific pages toward a centralized shopping experience while maintaining some core service pages that demonstrate the established patterns.

The remaining service pages follow a consistent structure composed of pre-built section components and implement SEO through Next.js metadata and JSON-LD structured data. The unified product catalog system now handles product discovery, cart management, and checkout workflows.

**Updated** Reflects the architectural shift from individual service pages to a unified product catalog system while documenting the remaining service page patterns.

## Project Structure
Service pages now exist only for specific use cases under `app/services/<service-slug>/page.tsx`. The platform primarily uses a unified shop system at `app/shop/` for product browsing and purchasing. Each remaining service page imports its own set of section components and renders them in a fixed order inside `<main>`.

```mermaid
graph TB
subgraph "Remaining Service Pages"
CA["Car Accessories Page"]
O4["4x4 Modification Page"]
end
subgraph "Unified Shop System"
SHOP["Shop Grid Page"]
PRODUCT["Product Detail Page"]
CART["Cart Management"]
end
subgraph "Section Components"
H["Hero Sections"]
I["Intro / What / Benefits"]
S["Services / Standards / Process"]
C["Compare / Fit / Care / FAQ / Local"]
E["Enquiry Form"]
end
CA --> H
CA --> I
CA --> S
CA --> C
CA --> E
O4 --> H
O4 --> I
O4 --> S
O4 --> C
O4 --> E
SHOP --> PRODUCT
PRODUCT --> CART
```

**Diagram sources**
- [car-accessories page.tsx:68-92](file://frontend/app/services/car-accessories/page.tsx#L68-L92)
- [4x4-modification page.tsx:68-95](file://frontend/app/services/4x4-modification/page.tsx#L68-L95)
- [shop page.tsx:29-98](file://frontend/app/shop/page.tsx#L29-L98)
- [shop product page.tsx:32-48](file://frontend/app/shop/[slug]/page.tsx#L32-L48)

**Section sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [4x4-modification page.tsx:1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [shop page.tsx:1-147](file://frontend/app/shop/page.tsx#L1-L147)
- [shop product page.tsx:1-201](file://frontend/app/shop/[slug]/page.tsx#L1-L201)

## Core Components
The remaining service pages compose the same structural sequence as before:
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

Each page renders a single ordered list of section components inside `<main>`, followed by the global `Enquiry` form with a service-specific default value. The unified shop system provides an alternative navigation path for product discovery.

```mermaid
flowchart TD
Start(["Service Page Render"]) --> Hero["Hero Section"]
Hero --> Intro["Intro Section"]
Intro --> What["What Section"]
What --> Benefits["Benefits Section"]
Benefits --> Services["Services Section"]
Services --> Standards["Standards Section"]
Standards --> Process["Process Section"]
Process --> Compare["Compare Section"]
Compare --> Fit["Fit Section"]
Fit --> Care["Care Section"]
Care --> FAQ["FAQ Section"]
FAQ --> Local["Local Section"]
Local --> Enquiry["Enquiry Form"]
Enquiry --> End(["Page Complete"])
```

**Diagram sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)
- [4x4-modification page.tsx:73-85](file://frontend/app/services/4x4-modification/page.tsx#L73-L85)

**Section sources**
- [car-accessories page.tsx:68-92](file://frontend/app/services/car-accessories/page.tsx#L68-L92)
- [4x4-modification page.tsx:68-95](file://frontend/app/services/4x4-modification/page.tsx#L68-L95)

## Architecture Overview
Each remaining service page is a server-rendered Next.js page component that exports metadata, defines a service schema for JSON-LD, and renders the page shell with section components. The unified shop system complements these pages by providing product browsing and purchasing capabilities.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js Server"
participant Page as "Service Page Component"
participant Sections as "Section Components"
participant Enq as "Enquiry Form"
participant Shop as "Shop System"
Browser->>Next : Request service URL
Next->>Page : Render page component
Page->>Sections : Render ordered sections
Sections-->>Page : HTML for hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local
Page->>Enq : Render enquiry with default service
Enq-->>Page : Enquiry form HTML
Page-->>Next : Full page HTML with metadata and JSON-LD
Next-->>Browser : Response with structured data and content
Browser->>Shop : Browse products
Shop-->>Browser : Product catalog and details
```

**Diagram sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)
- [shop page.tsx:29-98](file://frontend/app/shop/page.tsx#L29-L98)

## Detailed Component Analysis

### Service Page Composition Pattern
The remaining service pages follow the same composition contract:
- Import Next.js `Metadata`.
- Export `metadata` with localized title, description, keywords, and Open Graph values.
- Define a `serviceSchema` object for JSON-LD.
- Render `SiteNavbar`, ordered section components, `Enquiry` with a service-specific default, and `Footer`.
- Inject JSON-LD via a script tag.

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
ServicePage --> SiteNavbar : "wraps"
ServicePage --> SectionComponents : "composes"
ServicePage --> Enquiry : "preselects service"
ServicePage --> Footer : "wraps"
```

**Diagram sources**
- [car-accessories page.tsx:68-92](file://frontend/app/services/car-accessories/page.tsx#L68-L92)
- [4x4-modification page.tsx:68-95](file://frontend/app/services/4x4-modification/page.tsx#L68-L95)

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)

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
- [4x4-modification page.tsx:18-61](file://frontend/app/services/4x4-modification/page.tsx#L18-L61)

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)

### Remaining Service-Specific Pages

#### Car Accessories
- Standard sequence: hero, intro, what, benefits, services, standards, process, compare, fit, care, FAQ, local, enquiry.
- Enquiry defaults to "Car Accessories".
- Demonstrates the complete service page pattern with all standard sections.

**Section sources**
- [car-accessories page.tsx:73-85](file://frontend/app/services/car-accessories/page.tsx#L73-L85)

#### 4x4 Modification
- Standard sequence aligned with off-road builds.
- Enquiry defaults to "4x4 Modification".
- Shows how service pages can be maintained alongside the unified shop system.

**Section sources**
- [4x4-modification page.tsx:73-85](file://frontend/app/services/4x4-modification/page.tsx#L73-L85)

## Unified Product Catalog System
The platform now primarily uses a unified product catalog system instead of individual service pages. The shop system provides:

- **Product Discovery**: Browse products by category with filtering and search capabilities
- **Product Details**: Individual product pages with images, pricing, and descriptions
- **Cart Management**: Add-to-cart functionality with persistent cart state
- **Checkout Flow**: Integrated ordering system with fitting slot booking

```mermaid
flowchart TD
SHOP["Shop Grid"] --> CATEGORY["Category Filter"]
CATEGORY --> PRODUCTS["Product List"]
PRODUCTS --> DETAIL["Product Detail"]
DETAIL --> CART["Add to Cart"]
CART --> CHECKOUT["Checkout Process"]
CHECKOUT --> CONFIRMATION["Order Confirmation"]
```

**Diagram sources**
- [shop page.tsx:29-98](file://frontend/app/shop/page.tsx#L29-L98)
- [shop product page.tsx:32-48](file://frontend/app/shop/[slug]/page.tsx#L32-L48)

**Section sources**
- [shop page.tsx:1-147](file://frontend/app/shop/page.tsx#L1-L147)
- [shop product page.tsx:1-201](file://frontend/app/shop/[slug]/page.tsx#L1-L201)

## Dependency Analysis
Service pages depend on:
- Feature-scoped section components under `components/<feature>/`.
- Shared layout components `SiteNavbar` and `Footer`.
- Shared conversion component `Enquiry`.

```mermaid
graph LR
CA["Car Accessories Page"] --> ACC_H["AccessoriesHero"]
CA --> ACC_S["Accessories* Sections"]
CA --> ENQ["Enquiry"]
O4["4x4 Modification Page"] --> O_H["OffroadHero"]
O4 --> O_S["Offroad* Sections"]
O4 --> ENQ
SHOP["Shop System"] --> GRID["ShopGrid"]
GRID --> PRODUCT["Product Cards"]
PRODUCT --> CART["Cart Integration"]
```

**Diagram sources**
- [car-accessories page.tsx:2-16](file://frontend/app/services/car-accessories/page.tsx#L2-L16)
- [4x4-modification page.tsx:2-16](file://frontend/app/services/4x4-modification/page.tsx#L2-L16)
- [shop page.tsx:1-147](file://frontend/app/shop/page.tsx#L1-L147)

**Section sources**
- [car-accessories page.tsx:2-16](file://frontend/app/services/car-accessories/page.tsx#L2-L16)
- [4x4-modification page.tsx:2-16](file://frontend/app/services/4x4-modification/page.tsx#L2-L16)

## Performance Considerations
- Hero sections use CSS-only entrance animations and avoid runtime observers for above-the-fold rendering.
- Images use Next.js optimized image loading with priority hints where appropriate.
- Each page composes static section components, keeping client-side logic minimal.
- JSON-LD is injected as a script block; keep it concise and accurate to avoid unnecessary payload growth.
- The unified shop system uses Suspense boundaries for better loading performance.
- Avoid adding heavy interactive libraries to hero sections to preserve initial render performance.

## Troubleshooting Guide
Common issues when maintaining service pages:

- Missing section import: Ensure every rendered section has a corresponding import statement.
- Incorrect section order: Keep the documented sequence unless intentionally replacing sections for a specific service variant.
- Wrong enquiry default: Verify the `defaultService` prop matches the service name used in metadata and JSON-LD.
- Inconsistent metadata: Update title, description, keywords, and Open Graph together for each service.
- Broken JSON-LD: Validate that `name`, `serviceType`, `description`, `areaServed`, and `provider` are present and consistent.
- Hero image path mismatch: Confirm the hero image asset exists under `/services/` and matches the service slug.
- Shop system integration: Ensure product catalog API endpoints are accessible and returning valid data.

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)

## Conclusion
The service landing pages system has evolved from individual service-specific pages to a hybrid approach where selected service pages demonstrate established patterns while the unified product catalog system handles most product discovery and purchasing workflows. The remaining service pages maintain consistent composition models, SEO implementation, and user experience patterns. Adding new services should follow the established patterns while considering whether a dedicated service page or integration into the unified shop system better serves the use case.

## Appendices

### Guidelines for Maintaining Service Pages
1. Use existing service pages as templates for any new service pages.
2. Maintain consistent metadata structure with title, description, keywords, and Open Graph values.
3. Include complete JSON-LD structured data with service schema.
4. Follow the established section composition pattern.
5. Ensure enquiry forms have correct default service values.
6. Test both service pages and shop system integration.
7. Validate SEO elements across all pages.

**Section sources**
- [car-accessories page.tsx:18-91](file://frontend/app/services/car-accessories/page.tsx#L18-L91)
- [4x4-modification page.tsx:18-91](file://frontend/app/services/4x4-modification/page.tsx#L18-L91)

### Migration Notes
The following service pages were removed during the migration to the unified product catalog system:
- Alloy Wheels & Tyres
- Ceramic Coating  
- Interior Upgrades
- Paint Protection Film
- Sound Proofing
- Thar Mods

These services are now accessible through the unified shop system at `/shop` with individual product detail pages. The remaining service pages (Car Accessories and 4x4 Modification) serve as reference implementations for the established patterns.

**Section sources**
- [shop page.tsx:1-147](file://frontend/app/shop/page.tsx#L1-L147)
- [shop product page.tsx:1-201](file://frontend/app/shop/[slug]/page.tsx#L1-L201)