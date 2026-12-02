# SEO and Performance

<cite>
**Referenced Files in This Document**
- [next.config.ts](file://frontend/next.config.ts)
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [package.json](file://frontend/package.json)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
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
This document explains the SEO implementation and performance optimization strategies used in the project. It covers:
- JSON-LD structured data for search engine visibility
- Meta tag management and Open Graph protocol support
- Image optimization using Next.js Image component and loading strategies
- Bundle size considerations and code-splitting patterns
- Turbopack configuration for development performance and production build optimizations
- Monitoring approaches, performance metrics, and best practices to maintain optimal site performance

## Project Structure
The frontend is a Next.js application with App Router pages under `app/services/*` for each service category. Global metadata is defined at the root layout, while per-page metadata and structured data are declared within individual service pages. Images are rendered through the Next.js Image component across hero sections and other components.

```mermaid
graph TB
subgraph "App Router"
RootLayout["Root Layout<br/>Global metadata"]
HomePage["Home Page"]
ServicePages["Service Pages<br/>Car Accessories / Ceramic Coating / ..."]
end
subgraph "Components"
HeroComp["Hero (home)"]
AccessoriesHero["Accessories Hero"]
OtherComponents["Other UI Components"]
end
RootLayout --> HomePage
RootLayout --> ServicePages
HomePage --> HeroComp
ServicePages --> AccessoriesHero
HeroComp --> |uses| NextImage["Next.js Image"]
AccessoriesHero --> |uses| NextImage
```

**Diagram sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [page.tsx:13-30](file://frontend/app/page.tsx#L13-L30)
- [Hero.tsx:165-172](file://frontend/components/Hero.tsx#L165-L172)
- [AccessoriesHero.tsx:192-199](file://frontend/components/accessories/AccessoriesHero.tsx#L192-L199)

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

## Core Components
- Root layout defines global metadata including title, description, and keywords.
- Each service page exports its own metadata object with localized titles, descriptions, keywords, and Open Graph fields.
- Structured data (JSON-LD) is injected into service pages via script tags containing schema.org Service definitions.
- Images are loaded via Next.js Image with priority and responsive sizes for critical visuals.

Key responsibilities:
- Metadata and Open Graph: centralized in root layout; extended per page.
- Structured data: per-service JSON-LD blocks.
- Image optimization: consistent use of Next.js Image with priority and sizes attributes.

**Section sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [car-accessories page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [ceramic-coating page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)
- [Hero.tsx:165-172](file://frontend/components/Hero.tsx#L165-L172)
- [AccessoriesHero.tsx:192-199](file://frontend/components/accessories/AccessoriesHero.tsx#L192-L199)

## Architecture Overview
The SEO and performance architecture combines server-rendered metadata, structured data injection, optimized image delivery, and build-time optimizations.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant NextServer as "Next.js Server"
participant Layout as "Root Layout"
participant Page as "Service Page"
participant Schema as "JSON-LD Script"
participant CDN as "Image Cache"
Browser->>NextServer : Request URL
NextServer->>Layout : Render root metadata
Layout-->>Browser : HTML with global meta
NextServer->>Page : Render service page
Page-->>Browser : HTML with page-specific meta + OG
Page->>Schema : Inject JSON-LD
Schema-->>Browser : Structured data block
Browser->>CDN : Load hero images (priority)
CDN-->>Browser : Optimized images (sizes, formats)
```

**Diagram sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)
- [car-accessories page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [car-accessories page.tsx:88-91](file://frontend/app/services/car-accessories/page.tsx#L88-L91)
- [Hero.tsx:165-172](file://frontend/components/Hero.tsx#L165-L172)

## Detailed Component Analysis

### SEO Implementation

#### Global Metadata (Root Layout)
- Defines site-wide title, description, and keywords.
- Ensures consistent language and accessibility attributes on html/body.

Best practices observed:
- Centralized metadata reduces duplication.
- Keywords align with local SEO focus (city and services).

**Section sources**
- [layout.tsx:21-33](file://frontend/app/layout.tsx#L21-L33)

#### Per-Page Metadata and Open Graph
- Each service page exports a Metadata object with:
  - title
  - description
  - keywords
  - openGraph.title, openGraph.description, openGraph.type
- This ensures accurate search snippets and rich social previews.

Examples:
- Car Accessories page metadata and Open Graph fields.
- Ceramic Coating page metadata and Open Graph fields.

**Section sources**
- [car-accessories page.tsx:18-36](file://frontend/app/services/car-accessories/page.tsx#L18-L36)
- [ceramic-coating page.tsx:18-36](file://frontend/app/services/ceramic-coating/page.tsx#L18-L36)

#### JSON-LD Structured Data
- Service pages inject a JSON-LD script block defining a schema.org Service entity.
- Includes provider details (AutoRepair), address, telephone, email, area served, and service type/description.
- Enhances search engine understanding of business offerings and locality.

Implementation pattern:
- Define serviceSchema object.
- Render via script[type="application/ld+json"] with dangerouslySetInnerHTML.

**Section sources**
- [car-accessories page.tsx:38-61](file://frontend/app/services/car-accessories/page.tsx#L38-L61)
- [car-accessories page.tsx:88-91](file://frontend/app/services/car-accessories/page.tsx#L88-L91)
- [ceramic-coating page.tsx:38-60](file://frontend/app/services/ceramic-coating/page.tsx#L38-L60)
- [ceramic-coating page.tsx:90-93](file://frontend/app/services/ceramic-coating/page.tsx#L90-L93)
- [alloy-wheels-tyres page.tsx:90-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L90-L93)

#### Breadcrumbs and Accessibility
- Service hero components include breadcrumb navigation with aria-label and aria-current for current page.
- Improves crawlability and accessibility.

**Section sources**
- [AccessoriesHero.tsx:61-82](file://frontend/components/accessories/AccessoriesHero.tsx#L61-L82)

### Image Optimization and Loading Strategies

#### Next.js Image Usage
- Critical hero images use priority to preload above-the-fold content.
- Responsive sizing via sizes attribute ensures appropriate image resolution per viewport.
- Alt text provides meaningful descriptions for accessibility and SEO.

Patterns observed:
- Desktop hero uses fill + priority + sizes for large background imagery.
- Mobile/tablet hero uses explicit width/height + priority + sizes for responsive rendering.

**Section sources**
- [Hero.tsx:165-172](file://frontend/components/Hero.tsx#L165-L172)
- [Hero.tsx:336-344](file://frontend/components/Hero.tsx#L336-L344)
- [AccessoriesHero.tsx:192-199](file://frontend/components/accessories/AccessoriesHero.tsx#L192-L199)

#### Image Formats and Delivery
- The presence of sharp dependencies indicates potential for advanced image processing during builds or runtime.
- Next.js Image automatically optimizes images when configured appropriately.

Note: No explicit next/image configuration overrides were found in the provided files.

**Section sources**
- [package-lock.json:6383-6432](file://frontend/package-lock.json#L6383-L6432)

### Bundle Size and Code-Splitting

#### Component-Level Splitting
- Service pages import only the components they need, enabling tree-shaking and code splitting by route.
- Home page composes multiple components but remains focused on core sections.

Observed patterns:
- Service pages import specific section components (e.g., AccessoriesBenefits, AccessoriesCare, etc.).
- Home page imports top-level sections (Hero, Services, WhyHunterz, etc.).

**Section sources**
- [car-accessories page.tsx:1-16](file://frontend/app/services/car-accessories/page.tsx#L1-L16)
- [page.tsx:1-11](file://frontend/app/page.tsx#L1-L11)

#### Build-Time Optimizations
- Next.js default bundling and minification apply.
- No custom webpack/bundler overrides detected in the provided config.

**Section sources**
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)

### Development Performance with Turbopack

#### Configuration
- Turbopack rules enable Tailwind CSS processing via @tailwindcss/turbopack loader.
- Enables faster dev builds and HMR for CSS.

Additional flags:
- cacheComponents: true
- partialPrefetching: true

These improve component caching and prefetch behavior during development.

**Section sources**
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)

### Production Build Optimizations

#### Observations
- No explicit production-only optimizations (e.g., compression, asset hashing) are visible in the provided config.
- Rely on Next.js defaults for production builds.

Recommendations:
- Enable compression and caching headers at the hosting layer.
- Monitor bundle sizes and analyze with Next.js built-in tools.

**Section sources**
- [next.config.ts:3-15](file://frontend/next.config.ts#L3-L15)

## Dependency Analysis

```mermaid
graph LR
NextJS["Next.js 16.4.6"]
React["React 19.3.0"]
ReactDOM["React-DOM 19.3.0"]
Tailwind["@tailwindcss/postcss ^4.3.5"]
TurbopackLoader["@tailwindcss/turbopack 4.3.3"]
Sharp["sharp 0.35.5 (optional)"]
NextJS --> React
NextJS --> ReactDOM
NextJS --> Tailwind
NextJS --> TurbopackLoader
NextJS --> Sharp
```

**Diagram sources**
- [package.json:11-27](file://frontend/package.json#L11-L27)
- [package-lock.json:6383-6432](file://frontend/package-lock.json#L6383-L6432)

**Section sources**
- [package.json:1-29](file://frontend/package.json#L1-L29)

## Performance Considerations

### Key Metrics to Track
- Largest Contentful Paint (LCP): Ensure hero images load quickly using priority and proper sizing.
- Cumulative Layout Shift (CLS): Avoid layout shifts by specifying dimensions or aspect ratios for images.
- First Input Delay (FID) / Interaction to Next Paint (INP): Minimize heavy client-side work in critical paths.
- Time to Interactive (TTI) and Total Blocking Time (TBT): Keep JavaScript bundles lean and defer non-critical scripts.

### Recommendations
- Use priority for above-the-fold images and lazy loading for below-the-fold images.
- Provide descriptive alt text for all images to improve accessibility and SEO.
- Leverage browser caching and CDN for static assets.
- Monitor structured data validity using Google Rich Results Test.
- Validate Open Graph tags with social sharing debuggers.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

### Common SEO Issues
- Missing or incorrect JSON-LD:
  - Verify script[type="application/ld+json"] exists and contains valid JSON.
  - Use validation tools to ensure schema correctness.
- Inconsistent Open Graph tags:
  - Confirm og:title, og:description, and og:type are set per page.
  - Test with platform-specific previewers (Facebook, Twitter/X).
- Duplicate or missing meta descriptions:
  - Ensure each page has a unique and concise description.

**Section sources**
- [car-accessories page.tsx:88-91](file://frontend/app/services/car-accessories/page.tsx#L88-L91)
- [ceramic-coating page.tsx:90-93](file://frontend/app/services/ceramic-coating/page.tsx#L90-L93)
- [alloy-wheels-tyres page.tsx:90-93](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L90-L93)

### Image Performance Issues
- Slow LCP due to unoptimized hero images:
  - Confirm priority usage and correct sizes attribute.
  - Check that images are served from a CDN and compressed.
- Layout shifts caused by missing dimensions:
  - Ensure width/height or aspect-ratio constraints are applied.

**Section sources**
- [Hero.tsx:165-172](file://frontend/components/Hero.tsx#L165-L172)
- [Hero.tsx:336-344](file://frontend/components/Hero.tsx#L336-L344)
- [AccessoriesHero.tsx:192-199](file://frontend/components/accessories/AccessoriesHero.tsx#L192-L199)

### Development Build Slowness
- Turbopack not configured for CSS:
  - Ensure @tailwindcss/turbopack is included in turbopack.rules for *.css.
- Excessive re-renders:
  - Review component boundaries and avoid unnecessary state updates in critical paths.

**Section sources**
- [next.config.ts:7-14](file://frontend/next.config.ts#L7-L14)

## Conclusion
The project implements robust SEO practices through centralized metadata, per-page Open Graph tags, and comprehensive JSON-LD structured data. Image optimization leverages Next.js Image with priority and responsive sizing to improve LCP and reduce CLS. Turbopack is configured for efficient development builds, and component-level imports promote effective code splitting. To sustain performance, continue monitoring core web vitals, validate structured data, and refine image delivery strategies.

[No sources needed since this section summarizes without analyzing specific files]