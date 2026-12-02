# Project Overview

<cite>
**Referenced Files in This Document**
- [frontend/README.md](file://frontend\README.md)
- [docs/PRD.md](file://docs\PRD.md)
- [frontend/package.json](file://frontend\package.json)
- [frontend/next.config.ts](file://frontend\next.config.ts)
- [frontend/app/layout.tsx](file://frontend\app\layout.tsx)
- [frontend/app/page.tsx](file://frontend\app\page.tsx)
- [frontend/app/services/paint-protection-film/page.tsx](file://frontend\app\services\paint-protection-film\page.tsx)
- [frontend/app/services/ceramic-coating/page.tsx](file://frontend\app\services\ceramic-coating\page.tsx)
- [frontend/app/services/alloy-wheels-tyres/page.tsx](file://frontend\app\services\alloy-wheels-tyres\page.tsx)
- [frontend/app/services/4x4-modification/page.tsx](file://frontend\app\services\4x4-modification\page.tsx)
- [frontend/app/services/interior-upgrades/page.tsx](file://frontend\app\services\interior-upgrades\page.tsx)
- [frontend/app/services/car-accessories/page.tsx](file://frontend\app\services\car-accessories\page.tsx)
- [frontend/app/services/thar-mods/page.tsx](file://frontend\app\services\thar-mods\page.tsx)
- [frontend/app/services/sound-proofing/page.tsx](file://frontend\app\services\sound-proofing\page.tsx)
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
Hunterz Car Accessories is a premium car accessories and modification shop based in Vijayawada, Andhra Pradesh, India. The frontend repository is a Next.js marketing website that presents the brand, its eight service categories, installation standards, local expertise, and a WhatsApp-driven enquiry flow. The site is designed to attract vehicle owners, explain what Hunterz offers, build trust through process and standards sections, and convert interest into a direct conversation with the shop.

The project uses Next.js 16, React 19, TypeScript, Tailwind CSS, and Google fonts. It follows a component-based structure where each service page composes reusable sections such as hero, benefits, process, comparison, fitment, care, FAQ, and local presence. Every service page ends with an enquiry section so visitors can request pricing, availability, or a fitting slot without leaving the context of that service.

The product roadmap describes an evolution from a purely informational marketing site to a full e-commerce experience with a product catalogue, cart, Razorpay checkout, order tracking, and an admin panel. That future backend is documented separately; this overview focuses on the current marketing frontend and how it supports lead generation for the Vijayawada store.

**Section sources**
- [frontend/README.md:1-37](file://frontend\README.md#L1-L37)
- [docs/PRD.md:1-26](file://docs\PRD.md#L1-L26)
- [frontend/package.json:1-29](file://frontend\package.json#L1-L29)
- [frontend/app/layout.tsx:21-33](file://frontend\app\layout.tsx#L21-L33)

## Project Structure
The frontend is organized by Next.js App Router conventions:

- `app/layout.tsx` defines global metadata, fonts, and the shared layout shell.
- `app/page.tsx` renders the home page as a sequence of marketing sections.
- `app/services/*` contains one folder per service category, each exporting a page that composes service-specific components.
- `components/*` contains reusable UI blocks grouped by service domain, plus shared navigation, footer, enquiry, WhatsApp button, and other cross-cutting components.
- `next.config.ts` enables Next.js performance features and Tailwind CSS integration.
- `package.json` declares dependencies including Next.js 16, React 19, TypeScript, Tailwind CSS, and PostCSS.

```mermaid
graph TB
Root["Next.js App Root<br/>layout.tsx"] --> Home["Home Page<br/>app/page.tsx"]
Root --> Services["Service Pages<br/>app/services/*"]
Home --> Navbar["Navbar"]
Home --> Hero["Hero"]
Home --> ServicesBlock["Services Block"]
Home --> WhyHunterz["Why Hunterz"]
Home --> Enquiry["Enquiry"]
Home --> Footer["Footer"]
Services --> PPF["Paint Protection Film"]
Services --> Ceramic["Ceramic Coating"]
Services --> Wheels["Alloy Wheels & Tyres"]
Services --> Offroad["4x4 Modification"]
Services --> Interior["Interior Upgrades"]
Services --> Accessories["Car Accessories"]
Services --> Thar["Thar Mods"]
Services --> Sound["Sound Proofing"]
PPF --> PpfComponents["ppf/* components"]
Ceramic --> CeramicComponents["ceramic/* components"]
Wheels --> WheelsComponents["wheels/* components"]
Offroad --> OffroadComponents["offroad/* components"]
Interior --> InteriorComponents["interior/* components"]
Accessories --> AccessoriesComponents["accessories/* components"]
Thar --> TharComponents["thar/* components"]
Sound --> SoundComponents["sound/* components"]
```

**Diagram sources**
- [frontend/app/layout.tsx:1-48](file://frontend\app\layout.tsx#L1-L48)
- [frontend/app/page.tsx:1-32](file://frontend\app\page.tsx#L1-L32)
- [frontend/app/services/paint-protection-film/page.tsx:1-82](file://frontend\app\services\paint-protection-film\page.tsx#L1-L82)
- [frontend/app/services/ceramic-coating/page.tsx:1-97](file://frontend\app\services\ceramic-coating\page.tsx#L1-L97)
- [frontend/app/services/alloy-wheels-tyres/page.tsx:1-97](file://frontend\app\services\alloy-wheels-tyres\page.tsx#L1-L97)
- [frontend/app/services/4x4-modification/page.tsx:1-95](file://frontend\app\services\4x4-modification\page.tsx#L1-L95)
- [frontend/app/services/interior-upgrades/page.tsx:1-96](file://frontend\app\services\interior-upgrades\page.tsx#L1-L96)
- [frontend/app/services/car-accessories/page.tsx:1-95](file://frontend\app\services\car-accessories\page.tsx#L1-L95)
- [frontend/app/services/thar-mods/page.tsx:1-100](file://frontend\app\services\thar-mods\page.tsx#L1-L100)
- [frontend/app/services/sound-proofing/page.tsx:1-100](file://frontend\app\services\sound-proofing\page.tsx#L1-L100)

**Section sources**
- [frontend/app/layout.tsx:1-48](file://frontend\app\layout.tsx#L1-L48)
- [frontend/app/page.tsx:1-32](file://frontend\app\page.tsx#L1-L32)
- [frontend/next.config.ts:1-18](file://frontend\next.config.ts#L1-L18)
- [frontend/package.json:1-29](file://frontend\package.json#L1-L29)

## Core Components
The marketing site is built from layered components:

- **Root layout**: Provides language, font variables, global styles, metadata, and the floating WhatsApp button.
- **Home page**: Composes the top-to-bottom marketing narrative, including hero, trusted brands, experience, services, why Hunterz, commitment, reach, statement, and enquiry.
- **Service pages**: Each service route exports metadata, structured data, and a composed page body. They consistently include a hero, introduction, what the service covers, benefits, process, comparison, fitment guidance, care instructions, FAQ, local presence, and an enquiry form preselected for that service.
- **Reusable service blocks**: Under `components/ppf`, `components/ceramic`, `components/wheels`, `components/offroad`, `components/interior`, `components/accessories`, `components/thar`, and `components/sound`, each service has its own set of focused components for hero, intro, benefits, process, comparison, fitment, care, FAQ, and related sections.
- **Shared business components**: `Navbar`, `Footer`, `Enquiry`, `WhatsAppButton`, `TrustedBrands`, `Experience`, `WhyHunterz`, `Commitment`, `Reach`, and `Statement` support branding, navigation, and conversion across all pages.

This design keeps each service page predictable while allowing unique content per category. The consistent ending with an enquiry block ensures every visitor path can convert into a WhatsApp conversation.

**Section sources**
- [frontend/app/layout.tsx:1-48](file://frontend\app\layout.tsx#L1-L48)
- [frontend/app/page.tsx:1-32](file://frontend\app\page.tsx#L1-L32)
- [frontend/app/services/paint-protection-film/page.tsx:1-82](file://frontend\app\services\paint-protection-film\page.tsx#L1-L82)
- [frontend/app/services/ceramic-coating/page.tsx:1-97](file://frontend\app\services\ceramic-coating\page.tsx#L1-L97)
- [frontend/app/services/alloy-wheels-tyres/page.tsx:1-97](file://frontend\app\services\alloy-wheels-tyres\page.tsx#L1-L97)
- [frontend/app/services/4x4-modification/page.tsx:1-95](file://frontend\app\services\4x4-modification\page.tsx#L1-L95)
- [frontend/app/services/interior-upgrades/page.tsx:1-96](file://frontend\app\services\interior-upgrades\page.tsx#L1-L96)
- [frontend/app/services/car-accessories/page.tsx:1-95](file://frontend\app\services\car-accessories\page.tsx#L1-L95)
- [frontend/app/services/thar-mods/page.tsx:1-100](file://frontend\app\services\thar-mods\page.tsx#L1-L100)
- [frontend/app/services/sound-proofing/page.tsx:1-100](file://frontend\app\services\sound-proofing\page.tsx#L1-L100)

## Architecture Overview
The current architecture is a client-rendered and server-rendered Next.js marketing application. There is no backend database or payment system in the current frontend-only state. The primary user journey is:

1. A visitor lands on the home page.
2. They explore services or click into a specific service page.
3. They read benefits, process, standards, and local information.
4. They submit an enquiry or tap the floating WhatsApp button.
5. The shop receives a message with the selected service context.

```mermaid
flowchart TD
Visitor["Visitor"] --> Home["Home Page"]
Home --> ServicePage["Service Page"]
ServicePage --> Content["Service Sections<br/>Hero, Benefits, Process, Comparison, Care, FAQ"]
Content --> Enquiry["Enquiry Form"]
Enquiry --> WhatsApp["WhatsApp Conversation"]
Home --> WhatsApp
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

The planned architecture extends this marketing layer with a storefront and admin panel backed by an Express + Prisma + PostgreSQL backend and Razorpay payments. For now, the marketing site remains the public face and lead-generation engine for the Vijayawada store.

**Section sources**
- [docs/PRD.md:10-26](file://docs\PRD.md#L10-L26)
- [docs/PRD.md:66-99](file://docs\PRD.md#L66-L99)
- [docs/PRD.md:457-474](file://docs\PRD.md#L457-L474)

## Detailed Component Analysis

### Technology Stack
The frontend stack is modern and optimized for fast development and production rendering:

| Layer | Package or Tool | Purpose |
|---|---|---|
| Framework | Next.js 16.4.6 | App Router, server-side rendering, routing, metadata, and build pipeline |
| UI Runtime | React 19.3.0 and react-dom 19.3.0 | Component model and DOM rendering |
| Styling | Tailwind CSS 4.3.3 and @tailwindcss/postcss | Utility-first styling and PostCSS integration |
| Language | TypeScript ^5 | Type safety for components, routes, and configuration |
| Fonts | Geist and Oswald via next/font | Optimized Google font loading with CSS variables |
| Development scripts | `dev`, `build`, `start`, `lint` | Standard Next.js lifecycle commands |
| Performance flags | `cacheComponents`, `partialPrefetching`, Turbopack CSS rule | Faster builds and selective component caching |

**Section sources**
- [frontend/package.json:1-29](file://frontend\package.json#L1-L29)
- [frontend/next.config.ts:1-18](file://frontend\next.config.ts#L1-L18)
- [frontend/app/layout.tsx:1-20](file://frontend\app\layout.tsx#L1-L20)

### Installation and Development Setup
To run the marketing site locally:

1. Install dependencies using your preferred package manager.
2. Start the development server.
3. Open the local URL in a browser.
4. Edit `app/page.tsx` or any service page to see live updates.

The README documents `npm run dev`, `yarn dev`, `pnpm dev`, and `bun dev`. Production builds use `next build` and `next start`. Deployment guidance points to Vercel, but the site can also be served by any host that runs a Next.js build output.

**Section sources**
- [frontend/README.md:3-19](file://frontend\README.md#L3-L19)
- [frontend/README.md:32-37](file://frontend\README.md#L32-L37)

### Basic Usage Examples
A typical usage pattern is:

- Visit the home page to see the brand story, services, and enquiry call-to-action.
- Navigate to a service page such as Paint Protection Film, Ceramic Coating, Alloy Wheels & Tyres, 4x4 Modification, Interior Upgrades, Car Accessories, Thar Mods, or Sound Proofing.
- Read the service-specific sections.
- Submit the enquiry form at the bottom of the page.
- Use the floating WhatsApp button for quick contact.

Each service page includes SEO metadata and structured data describing the service, area served, and provider details. This improves search visibility for location-based queries like “PPF in Vijayawada” or “sound proofing near me Vijayawada.”

**Section sources**
- [frontend/app/page.tsx:1-32](file://frontend\app\page.tsx#L1-L32)
- [frontend/app/services/paint-protection-film/page.tsx:15-33](file://frontend\app\services\paint-protection-film\page.tsx#L15-L33)
- [frontend/app/services/sound-proofing/page.tsx:18-38](file://frontend\app\services\sound-proofing\page.tsx#L18-L38)

### Service Categories and Business Context
The website markets eight core services. Each service page follows the same conversion-oriented structure and ends with an enquiry form.

| Service Category | Business Focus | Typical Visitor Intent |
|---|---|---|
| Paint Protection Film | Protect original paint from chips, debris, scratches, and environmental damage | Long-term finish protection and professional installation |
| Ceramic Coating | Gloss enhancement, hydrophobic surface, easier maintenance | Shine, water repellency, and reduced cleaning effort |
| Alloy Wheels & Tyres | Fitment, mounting, balancing, alignment, upgrades | Safer grip, better stance, and correct wheel setup |
| 4x4 Modification | Suspension, lift kits, underbody protection, recovery gear, lighting | Off-road capability and rugged utility |
| Interior Upgrades | Seat covers, re-upholstery, roof lining, floor mats, ambient lighting | Comfort, personalization, and cabin quality |
| Car Accessories | Mats, seat covers, cameras, sensors, chargers, carriers, organisers | Practical add-ons fitted and tested before handover |
| Thar Mods | Bumpers, armour, suspension, wheels, snorkels, lighting, storage | Custom Thar builds planned around real usage |
| Sound Proofing | Damping, absorption, sealing across panels and zones | Reduced road noise and improved cabin acoustics |

All service pages declare `areaServed` as Vijayawada and include the Hunterz Car Accessories provider details. This reinforces local authority and makes each page useful for both search engines and visitors deciding whether to visit the store.

**Section sources**
- [frontend/app/services/paint-protection-film/page.tsx:35-57](file://frontend\app\services\paint-protection-film\page.tsx#L35-L57)
- [frontend/app/services/ceramic-coating/page.tsx:38-60](file://frontend\app\services\ceramic-coating\page.tsx#L38-L60)
- [frontend/app/services/alloy-wheels-tyres/page.tsx:38-60](file://frontend\app\services\alloy-wheels-tyres\page.tsx#L38-L60)
- [frontend/app/services/4x4-modification/page.tsx:38-61](file://frontend\app\services\4x4-modification\page.tsx#L38-L61)
- [frontend/app/services/interior-upgrades/page.tsx:38-61](file://frontend\app\services\interior-upgrades\page.tsx#L38-L61)
- [frontend/app/services/car-accessories/page.tsx:38-61](file://frontend\app\services\car-accessories\page.tsx#L38-L61)
- [frontend/app/services/thar-mods/page.tsx:40-63](file://frontend\app\services\thar-mods\page.tsx#L40-L63)
- [frontend/app/services/sound-proofing/page.tsx:40-63](file://frontend\app\services\sound-proofing\page.tsx#L40-L63)

### Marketing and Lead Generation Flow
The site is intentionally simple at the conversion point. Instead of complex forms or accounts, it funnels visitors into a WhatsApp conversation with the service already selected. This matches the current business model described in the product requirements document, where every sale currently requires human interaction over chat.

```mermaid
sequenceDiagram
participant Visitor as "Visitor"
participant ServicePage as "Service Page"
participant Enquiry as "Enquiry Component"
participant WhatsApp as "WhatsApp Channel"
Visitor->>ServicePage : "Open service page"
ServicePage->>ServicePage : "Render sections and metadata"
Visitor->>Enquiry : "Submit enquiry"
Enquiry-->>WhatsApp : "Send preselected service message"
Visitor->>WhatsApp : "Tap floating button"
WhatsApp-->>Visitor : "Shop conversation"
```

**Diagram sources**
- [frontend/app/services/paint-protection-film/page.tsx:59-82](file://frontend\app\services\paint-protection-film\page.tsx#L59-L82)
- [frontend/app/services/ceramic-coating/page.tsx:62-97](file://frontend\app\services\ceramic-coating\page.tsx#L62-L97)
- [frontend/app/services/alloy-wheels-tyres/page.tsx:62-97](file://frontend\app\services\alloy-wheels-tyres\page.tsx#L62-L97)
- [frontend/app/services/4x4-modification/page.tsx:63-95](file://frontend\app\services\4x4-modification\page.tsx#L63-L95)
- [frontend/app/services/interior-upgrades/page.tsx:63-96](file://frontend\app\services\interior-upgrades\page.tsx#L63-L96)
- [frontend/app/services/car-accessories/page.tsx:63-95](file://frontend\app\services\car-accessories\page.tsx#L63-L95)
- [frontend/app/services/thar-mods/page.tsx:65-100](file://frontend\app\services\thar-mods\page.tsx#L65-L100)
- [frontend/app/services/sound-proofing/page.tsx:65-100](file://frontend\app\services\sound-proofing\page.tsx#L65-L100)

**Section sources**
- [docs/PRD.md:10-26](file://docs\PRD.md#L10-L26)

### Component Relationships
Each service page imports its own domain components and shared layout components. The relationship is hierarchical:

- Layout provides global fonts, metadata, and WhatsApp button.
- Home page composes marketing sections.
- Service pages compose domain-specific sections.
- Domain components are reused within their service family.
- Shared components such as `Navbar`, `Footer`, and `Enquiry` appear across multiple pages.

```mermaid
classDiagram
class RootLayout {
+metadata
+fonts
+whatsappButton
}
class HomePage {
+navbar
+hero
+services
+whyHunterz
+enquiry
+footer
}
class ServicePage {
+metadata
+schema
+hero
+intro
+benefits
+process
+comparison
+fit
+care
+faq
+local
+enquiry
+footer
}
class Navbar
class Footer
class Enquiry
class WhatsAppButton
RootLayout --> Navbar : "renders"
RootLayout --> WhatsAppButton : "renders"
HomePage --> Navbar : "uses"
HomePage --> Enquiry : "uses"
HomePage --> Footer : "uses"
ServicePage --> Navbar : "uses"
ServicePage --> Enquiry : "uses"
ServicePage --> Footer : "uses"
```

**Diagram sources**
- [frontend/app/layout.tsx:1-48](file://frontend\app\layout.tsx#L1-L48)
- [frontend/app/page.tsx:1-32](file://frontend\app\page.tsx#L1-L32)
- [frontend/app/services/paint-protection-film/page.tsx:1-82](file://frontend\app\services\paint-protection-film\page.tsx#L1-L82)
- [frontend/app/services/ceramic-coating/page.tsx:1-97](file://frontend\app\services\ceramic-coating\page.tsx#L1-L97)
- [frontend/app/services/alloy-wheels-tyres/page.tsx:1-97](file://frontend\app\services\alloy-wheels-tyres\page.tsx#L1-L97)
- [frontend/app/services/4x4-modification/page.tsx:1-95](file://frontend\app\services\4x4-modification\page.tsx#L1-L95)
- [frontend/app/services/interior-upgrades/page.tsx:1-96](file://frontend\app\services\interior-upgrades\page.tsx#L1-L96)
- [frontend/app/services/car-accessories/page.tsx:1-95](file://frontend\app\services\car-accessories\page.tsx#L1-L95)
- [frontend/app/services/thar-mods/page.tsx:1-100](file://frontend\app\services\thar-mods\page.tsx#L1-L100)
- [frontend/app/services/sound-proofing/page.tsx:1-100](file://frontend\app\services\sound-proofing\page.tsx#L1-L100)

## Dependency Analysis
The frontend depends on:

- **Next.js 16** for routing, server rendering, metadata, and build optimization.
- **React 19** for component rendering.
- **TypeScript** for type-safe development.
- **Tailwind CSS** for styling.
- **PostCSS** for Tailwind processing.
- **Google fonts** loaded through `next/font`.

The configuration enables component caching and partial prefetching, which improve perceived performance. Turbopack is configured for CSS handling during development.

```mermaid
graph LR
Next["Next.js 16"] --> React["React 19"]
Next --> TypeScript["TypeScript"]
Next --> Tailwind["Tailwind CSS"]
Tailwind --> PostCSS["PostCSS"]
Next --> Fonts["Geist and Oswald"]
```

**Diagram sources**
- [frontend/package.json:1-29](file://frontend\package.json#L1-L29)
- [frontend/next.config.ts:1-18](file://frontend\next.config.ts#L1-L18)
- [frontend/app/layout.tsx:1-20](file://frontend\app\layout.tsx#L1-L20)

**Section sources**
- [frontend/package.json:1-29](file://frontend\package.json#L1-L29)
- [frontend/next.config.ts:1-18](file://frontend\next.config.ts#L1-L18)

## Performance Considerations
The current marketing site prioritizes fast initial load and clear conversion paths. Recommended considerations include:

- Keep service pages focused on content and a single conversion action.
- Avoid heavy client-side state where possible.
- Reuse shared components instead of duplicating markup.
- Use Next.js server rendering for static marketing content.
- Optimize images and avoid unnecessary third-party scripts.
- Keep metadata and structured data accurate for each service page.
- Test on mobile devices because most visitors will arrive from phones searching for local car services.

The planned product requirements document also targets responsive behavior, accessibility, and performance goals for the future storefront and admin panel. Those goals should guide any new feature added to the marketing site.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions for the marketing site:

| Issue | Likely Cause | Resolution |
|---|---|---|
| Development server does not start | Missing dependencies or wrong Node version | Run the package manager install command and verify the Node version required by Next.js 16 |
| Styles do not apply | Tailwind or PostCSS configuration missing | Ensure Tailwind and PostCSS packages are installed and the config is present |
| Fonts render incorrectly | Font variable or CSS import issue | Verify font variables in the root layout and ensure global CSS is imported |
| Service page metadata missing | Metadata export removed or incorrect | Restore the `metadata` export and structured data object in the service page |
| Enquiry form does not send | WhatsApp number or link changed | Update the WhatsApp contact value used by the shared enquiry component |
| Build fails after adding a component | Import path or TypeScript error | Check the import path and ensure the component exists in the expected folder |
| Local SEO weak | Missing keywords or structured data | Add service-specific title, description, keywords, and JSON-LD schema |

**Section sources**
- [frontend/README.md:3-19](file://frontend\README.md#L3-L19)
- [frontend/app/layout.tsx:1-48](file://frontend\app\layout.tsx#L1-L48)
- [frontend/app/services/paint-protection-film/page.tsx:15-33](file://frontend\app\services\paint-protection-film\page.tsx#L15-L33)
- [frontend/app/services/sound-proofing/page.tsx:18-38](file://frontend\app\services\sound-proofing\page.tsx#L18-L38)

## Conclusion
The Hunterz Car Accessories marketing website is a clean, component-driven Next.js site that explains eight premium car accessory and modification services and converts visitors into WhatsApp conversations. Its structure separates global layout, home narrative, and per-service pages while reusing consistent sections for benefits, process, comparison, fitment, care, FAQ, and local presence.

The technology stack is modern and developer-friendly. The current lead-generation model relies on WhatsApp rather than automated checkout. The product requirements document outlines a future e-commerce extension with a product catalogue, cart, Razorpay payments, order tracking, and an admin panel. Until that backend is integrated, the marketing frontend remains the authoritative source of truth for brand messaging, service education, and local discovery in Vijayawada.

[No sources needed since this section summarizes without analyzing specific files]