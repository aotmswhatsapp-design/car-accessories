# SEO Implementation

<cite>
**Referenced Files in This Document**
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [4x4-modification/page.tsx](file://frontend/app/services/4x4-modification/page.tsx)
- [alloy-wheels-tyres/page.tsx](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [car-accessories/page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [ceramic-coating/page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
- [interior-upgrades/page.tsx](file://frontend/app/services/interior-upgrades/page.tsx)
- [paint-protection-film/page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [sound-proofing/page.tsx](file://frontend/app/services/sound-proofing/page.tsx)
- [thar-mods/page.tsx](file://frontend/app/services/thar-mods/page.tsx)
- [next.config.ts](file://frontend/next.config.ts)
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
This document explains the SEO implementation for the Hunterz Car Accessories website, focusing on metadata configuration, JSON-LD structured data, Open Graph protocol usage, and local SEO for Vijayawada. It also provides best practices for automotive services and guidance for canonical URLs and robots.txt configuration.

## Project Structure
The site uses Next.js App Router with a root layout that sets global metadata and fonts. Each service page defines its own metadata and includes JSON-LD schema markup for search engines. The home page composes reusable sections and links to service pages.

```mermaid
graph TB
Root["Root Layout<br/>Global Metadata"] --> Home["Home Page"]
Root --> S4x4["4x4 Modification Page"]
Root --> SWheels["Alloy Wheels & Tyres Page"]
Root --> SAcc["Car Accessories Page"]
Root --> SCeramic["Ceramic Coating Page"]
Root --> SInterior["Interior Upgrades Page"]
Root --> SPPF["Paint Protection Film Page"]
Root --> SSound["Sound Proofing Page"]
Root --> SThar["Thar Mods Page"]
```

**Diagram sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [page.tsx:13-31](file://frontend/app/page.tsx#L13-L31)
- [4x4-modification/page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [alloy-wheels-tyres/page.tsx:18-36](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L36)
- [car-accessories/page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [ceramic-coating/page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)
- [interior-upgrades/page.tsx:18-36](file://frontend/app/services/interior-upgrades/page.tsx#L18-L36)
- [paint-protection-film/page.tsx:15-33](file://frontend/app/services/paint-protection-film/page.tsx#L15-L33)
- [sound-proofing/page.tsx:18-38](file://frontend/app/services/sound-proofing/page.tsx#L18-L38)
- [thar-mods/page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

## Core Components
- Global metadata is defined in the root layout, including title, description, and keywords.
- Each service page exports its own metadata object with title, description, keywords, and Open Graph fields.
- Service pages include JSON-LD structured data describing the service, area served, and provider details.

Key responsibilities:
- Root layout: global title, description, keywords, language, and font variables.
- Service pages: per-page SEO metadata and JSON-LD schema.
- Home page: composition of sections; no explicit metadata override.

**Section sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [4x4-modification/page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [alloy-wheels-tyres/page.tsx:18-36](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L36)
- [car-accessories/page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [ceramic-coating/page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)
- [interior-upgrades/page.tsx:18-36](file://frontend/app/services/interior-upgrades/page.tsx#L18-L36)
- [paint-protection-film/page.tsx:15-33](file://frontend/app/services/paint-protection-film/page.tsx#L15-L33)
- [sound-proofing/page.tsx:18-38](file://frontend/app/services/sound-proofing/page.tsx#L18-L38)
- [thar-mods/page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)

## Architecture Overview
The SEO architecture follows a layered approach:
- Root layout sets global defaults.
- Service pages override or extend metadata for specific services.
- JSON-LD blocks are injected at the end of each service page to provide machine-readable service information.
- Open Graph metadata is included in each service page to optimize social sharing previews.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js Server"
participant Layout as "Root Layout"
participant Service as "Service Page"
participant Schema as "JSON-LD Script"
Browser->>Next : Request URL
Next->>Layout : Render root layout
Layout-->>Next : Global metadata (title, description, keywords)
Next->>Service : Render service page
Service-->>Next : Per-page metadata + Open Graph
Service->>Schema : Inject JSON-LD block
Next-->>Browser : HTML with metadata and schema
```

**Diagram sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [4x4-modification/page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [4x4-modification/page.tsx:88-91](file://frontend/app/services/4x4-modification/page.tsx#L88-L91)

## Detailed Component Analysis

### Root Layout Metadata
- Title: Brand-focused with location context.
- Description: Summarizes core offerings and location.
- Keywords: Broad set covering main services and location.
- Language: Set to English.

Best practices applied:
- Consistent brand naming across titles.
- Location-specific phrasing for local SEO.
- Centralized global metadata for consistency.

Recommendations:
- Add canonical URL to root layout if needed.
- Consider adding robots meta tag via Next.js metadata API if required.

**Section sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)

### Service Pages Metadata and Open Graph
Each service page defines:
- Title: Service name + location + brand.
- Description: Clear summary of service scope and value.
- Keywords: Targeted phrases aligned with user intent.
- Open Graph: Title and description optimized for social sharing.

Examples by service:
- 4x4 Modification: Focuses on off-road builds, suspension, wheels, protection, recovery gear, lighting.
- Alloy Wheels & Tyres: Emphasizes fitment, mounting, balancing, alignment.
- Car Accessories: Highlights accessories supply and in-house fitting.
- Ceramic Coating: Describes surface prep, paint correction, application.
- Interior Upgrades: Covers seat covers, re-upholstery, ambient lighting, trim repair.
- Paint Protection Film: Stresses stone chip protection and professional installation.
- Sound Proofing: Details damping, absorption, sealing, and road testing.
- Thar Mods: Lists bumpers, armour, lift, snorkels, lighting, storage.

Open Graph strategy:
- Unique OG title and description per service.
- Type set to website.
- Ensures rich previews on social platforms.

**Section sources**
- [4x4-modification/page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [alloy-wheels-tyres/page.tsx:18-36](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L36)
- [car-accessories/page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [ceramic-coating/page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)
- [interior-upgrades/page.tsx:18-36](file://frontend/app/services/interior-upgrades/page.tsx#L18-L36)
- [paint-protection-film/page.tsx:15-33](file://frontend/app/services/paint-protection-film/page.tsx#L15-L33)
- [sound-proofing/page.tsx:18-38](file://frontend/app/services/sound-proofing/page.tsx#L18-L38)
- [thar-mods/page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)

### JSON-LD Structured Data for Services
Each service page includes a JSON-LD block with:
- Context and type: Service.
- Name and serviceType: Specific to the service.
- Description: Concise explanation of what is offered.
- AreaServed: City-level targeting (Vijayawada).
- Provider: AutoRepair entity with contact and address details.

Benefits:
- Improves search engine understanding of services.
- Enables rich results and local visibility.
- Reinforces business identity and location.

Implementation pattern:
- Define serviceSchema object per page.
- Inject via script tag with type application/ld+json.

```mermaid
flowchart TD
Start(["Service Page Render"]) --> DefineSchema["Define serviceSchema object"]
DefineSchema --> InjectScript["Inject JSON-LD script block"]
InjectScript --> End(["Page Ready for Crawlers"])
```

**Diagram sources**
- [4x4-modification/page.tsx:38-61](file://frontend/app/services/4x4-modification/page.tsx#L38-L61)
- [4x4-modification/page.tsx:88-91](file://frontend/app/services/4x4-modification/page.tsx#L88-L91)

**Section sources**
- [4x4-modification/page.tsx:38-61](file://frontend/app/services/4x4-modification/page.tsx#L38-L61)
- [alloy-wheels-tyres/page.tsx:38-60](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L38-L60)
- [car-accessories/page.tsx:38-61](file://frontend/app/services/car-accessories/page.tsx#L38-L61)
- [ceramic-coating/page.tsx:38-60](file://frontend/app/services/ceramic-coating/page.tsx#L38-L60)
- [interior-upgrades/page.tsx:38-61](file://frontend/app/services/interior-upgrades/page.tsx#L38-L61)
- [paint-protection-film/page.tsx:35-57](file://frontend/app/services/paint-protection-film/page.tsx#L35-L57)
- [sound-proofing/page.tsx:40-63](file://frontend/app/services/sound-proofing/page.tsx#L40-L63)
- [thar-mods/page.tsx:40-63](file://frontend/app/services/thar-mods/page.tsx#L40-L63)

### Canonical URLs and Robots Configuration
Current state:
- No canonical URL tags are present in the analyzed files.
- No robots meta tags are present in the analyzed files.
- No robots.txt file was found in the repository structure.

Recommended actions:
- Add canonical URLs to each page using Next.js metadata API to prevent duplicate content issues.
- Add robots meta tag in root layout or per-page metadata to control indexing behavior.
- Create a robots.txt file at the public root to guide crawlers.

Guidance:
- Use absolute canonical URLs pointing to the final published URL.
- Allow indexing for all service pages; disallow admin or staging paths if added later.
- Include sitemap reference in robots.txt when available.

[No sources needed since this section provides general guidance]

### Local SEO for Vijayawada
Patterns observed:
- Titles and descriptions consistently include “in Vijayawada”.
- JSON-LD areaServed is set to the city.
- Provider address includes locality, region, postal code, and country.

Best practices applied:
- Location-specific keywords in titles and descriptions.
- Structured data explicitly names the service area.
- Business contact and address embedded in schema.

Enhancements:
- Add Google Business Profile integration and embed map where appropriate.
- Ensure NAP (Name, Address, Phone) consistency across schema and visible content.
- Consider adding FAQ schema for common local queries.

**Section sources**
- [4x4-modification/page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [4x4-modification/page.tsx:38-61](file://frontend/app/services/4x4-modification/page.tsx#L38-L61)
- [alloy-wheels-tyres/page.tsx:18-36](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L36)
- [alloy-wheels-tyres/page.tsx:38-60](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L38-L60)
- [car-accessories/page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [car-accessories/page.tsx:38-61](file://frontend/app/services/car-accessories/page.tsx#L38-L61)
- [ceramic-coating/page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)
- [ceramic-coating/page.tsx:38-60](file://frontend/app/services/ceramic-coating/page.tsx#L38-L60)
- [interior-upgrades/page.tsx:18-36](file://frontend/app/services/interior-upgrades/page.tsx#L18-L36)
- [interior-upgrades/page.tsx:38-61](file://frontend/app/services/interior-upgrades/page.tsx#L38-L61)
- [paint-protection-film/page.tsx:15-33](file://frontend/app/services/paint-protection-film/page.tsx#L15-L33)
- [paint-protection-film/page.tsx:35-57](file://frontend/app/services/paint-protection-film/page.tsx#L35-L57)
- [sound-proofing/page.tsx:18-38](file://frontend/app/services/sound-proofing/page.tsx#L18-L38)
- [sound-proofing/page.tsx:40-63](file://frontend/app/services/sound-proofing/page.tsx#L40-L63)
- [thar-mods/page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)
- [thar-mods/page.tsx:40-63](file://frontend/app/services/thar-mods/page.tsx#L40-L63)

### Keyword Optimization Strategies
Approach:
- Align keywords with user intent and service specifics.
- Include location modifiers (“in Vijayawada”) for local searches.
- Use descriptive phrases that match common queries (e.g., “PPF installation”, “sound deadening”).

Per-service focus:
- 4x4 Modification: off-road builds, lift kits, underbody protection, recovery gear.
- Alloy Wheels & Tyres: fitment, balancing, alignment, upgrades.
- Car Accessories: floor mats, seat covers, cameras, chargers, carriers.
- Ceramic Coating: gloss enhancement, hydrophobic protection, maintenance.
- Interior Upgrades: seat covers, re-upholstery, ambient lighting, trim repair.
- PPF: stone chip protection, self-healing films, front-end/full car coverage.
- Sound Proofing: damping, absorption, sealing, cabin noise reduction.
- Thar Mods: bumpers, armour, snorkels, auxiliary lighting, storage.

[No sources needed since this section provides general guidance]

### Meta Tag Management Strategy
Current strategy:
- Global defaults in root layout.
- Per-page overrides for titles, descriptions, keywords, and Open Graph.

Recommended enhancements:
- Add canonical URLs via metadata API.
- Add robots meta tag for indexing control.
- Consider adding alternate languages if multilingual support is planned.

[No sources needed since this section provides general guidance]

## Dependency Analysis
SEO dependencies:
- Root layout provides base metadata and language settings.
- Service pages depend on Next.js metadata export to render page-specific SEO.
- JSON-LD blocks depend on correct JSON serialization and placement within the page body.

```mermaid
graph LR
Layout["Root Layout"] --> Meta["Global Metadata"]
ServicePages["Service Pages"] --> PageMeta["Per-Page Metadata"]
ServicePages --> JsonLd["JSON-LD Blocks"]
Meta --> SearchEngines["Search Engines"]
PageMeta --> SearchEngines
JsonLd --> SearchEngines
```

**Diagram sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [4x4-modification/page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [4x4-modification/page.tsx:88-91](file://frontend/app/services/4x4-modification/page.tsx#L88-L91)

**Section sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [4x4-modification/page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [4x4-modification/page.tsx:88-91](file://frontend/app/services/4x4-modification/page.tsx#L88-L91)

## Performance Considerations
- Metadata and JSON-LD are lightweight and do not impact runtime performance significantly.
- Avoid excessive keyword stuffing; keep descriptions concise and readable.
- Ensure JSON-LD is valid to prevent parsing errors.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing canonical URLs: Add canonical tags to prevent duplicate content penalties.
- Invalid JSON-LD: Validate schema using structured data testing tools.
- Inconsistent NAP: Ensure phone, email, and address match across schema and visible content.
- Social previews incorrect: Verify Open Graph title and description per page.

Validation steps:
- Inspect rendered HTML for metadata and JSON-LD blocks.
- Use browser developer tools to confirm script injection.
- Test with search engine structured data tools.

[No sources needed since this section provides general guidance]

## Conclusion
The website implements a solid SEO foundation with consistent global metadata, per-page metadata, Open Graph optimization, and comprehensive JSON-LD structured data for each service. To further improve visibility:
- Add canonical URLs and robots meta tags.
- Create a robots.txt file.
- Maintain NAP consistency and enrich local signals.
- Continue aligning keywords with user intent and local search patterns.

[No sources needed since this section summarizes without analyzing specific files]