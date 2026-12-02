# Alloy Wheels & Tyres Page

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/services/alloy-wheels-tyres/page.tsx)
- [WheelsHero.tsx](file://frontend/components/wheels/WheelsHero.tsx)
- [WheelsIntro.tsx](file://frontend/components/wheels/WheelsIntro.tsx)
- [WheelsWhat.tsx](file://frontend/components/wheels/WheelsWhat.tsx)
- [WheelsBenefits.tsx](file://frontend/components/wheels/WheelsBenefits.tsx)
- [WheelsServices.tsx](file://frontend/components/wheels/WheelsServices.tsx)
- [WheelsStandards.tsx](file://frontend/components/wheels/WheelsStandards.tsx)
- [WheelsProcess.tsx](file://frontend/components/wheels/WheelsProcess.tsx)
- [WheelsFit.tsx](file://frontend/components/wheels/WheelsFit.tsx)
- [WheelsCare.tsx](file://frontend/components/wheels/WheelsCare.tsx)
- [WheelsFaq.tsx](file://frontend/components/wheels/WheelsFaq.tsx)
- [WheelsLocal.tsx](file://frontend/components/wheels/WheelsLocal.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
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
This document explains the Alloy Wheels & Tyres service page implementation. It covers the hero section showcasing wheel designs, introduction to alloy wheels, benefits of upgrading, available services (fitment, balancing, alignment), quality standards, installation process, maintenance care, and FAQ. It also documents SEO metadata, structured data, how the enquiry form handles wheel-specific queries, and guidelines for adding new wheel brands and tyre specifications.

## Project Structure
The page is a Next.js App Router route that composes multiple self-contained sections. Each section is a React component under `components/wheels`. The route defines page-level metadata and injects JSON-LD structured data.

```mermaid
graph TB
A["app/services/alloy-wheels-tyres/page.tsx"] --> B["components/wheels/WheelsHero.tsx"]
A --> C["components/wheels/WheelsIntro.tsx"]
A --> D["components/wheels/WheelsWhat.tsx"]
A --> E["components/wheels/WheelsBenefits.tsx"]
A --> F["components/wheels/WheelsServices.tsx"]
A --> G["components/wheels/WheelsStandards.tsx"]
A --> H["components/wheels/WheelsProcess.tsx"]
A --> I["components/wheels/WheelsCompare.tsx"]
A --> J["components/wheels/WheelsFit.tsx"]
A --> K["components/wheels/WheelsCare.tsx"]
A --> L["components/wheels/WheelsFaq.tsx"]
A --> M["components/wheels/WheelsLocal.tsx"]
A --> N["components/Enquiry.tsx"]
```

**Diagram sources**
- [page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)

**Section sources**
- [page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)

## Core Components
- Hero: Showcases wheel designs with a static showroom image, headline, CTAs, and a specification rail listing fitment checks.
- Intro: Explains what a wheel and tyre upgrade changes and includes an important note about legal and manufacturer limits.
- What: Describes effects on stance, grip, comfort, and safety.
- Benefits: Six benefit cards covering stance, grip, weight, noise, fitment, and genuine brands.
- Services: Four service plates for upgrades, replacement, alignment, and balancing/care.
- Standards: Fitment measurement, recommendation, mounting, balancing/alignment, and final road check.
- Process: Six-stage timeline from vehicle check to road test.
- Fit: Ownership profiles (daily drivers, highway tourers, enthusiasts, SUVs/4x4s, custom builds).
- Care: Maintenance habits including pressure checks, rotation, alignment, cleaning, and inspection.
- FAQ: Accordion with eight common questions.
- Local: Local SEO block, related services, and closing CTA band.
- Enquiry: Contact details and a WhatsApp-based form preselected with “Alloy Wheels & Tyres”.

**Section sources**
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [WheelsIntro.tsx:1-158](file://frontend/components/wheels/WheelsIntro.tsx#L1-L158)
- [WheelsWhat.tsx:1-200](file://frontend/components/wheels/WheelsWhat.tsx#L1-L200)
- [WheelsBenefits.tsx:1-162](file://frontend/components/wheels/WheelsBenefits.tsx#L1-L162)
- [WheelsServices.tsx:1-171](file://frontend/components/wheels/WheelsServices.tsx#L1-L171)
- [WheelsStandards.tsx:1-142](file://frontend/components/wheels/WheelsStandards.tsx#L1-L142)
- [WheelsProcess.tsx:1-150](file://frontend/components/wheels/WheelsProcess.tsx#L1-L150)
- [WheelsFit.tsx:1-141](file://frontend/components/wheels/WheelsFit.tsx#L1-L141)
- [WheelsCare.tsx:1-147](file://frontend/components/wheels/WheelsCare.tsx#L1-L147)
- [WheelsFaq.tsx:1-205](file://frontend/components/wheels/WheelsFaq.tsx#L1-L205)
- [WheelsLocal.tsx:1-218](file://frontend/components/wheels/WheelsLocal.tsx#L1-L218)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Architecture Overview
The page composes sections in a fixed order, each using consistent visual language and reveal animations. The route sets SEO metadata and injects schema.org Service markup. The enquiry form is shared across pages and receives a default service value.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Route as "alloy-wheels-tyres/page.tsx"
participant Sections as "wheels/* components"
participant Enq as "Enquiry.tsx"
Browser->>Route : Load page
Route->>Sections : Render hero, intro, what, benefits, services, standards, process, compare, fit, care, faq, local
Route->>Enq : Render with defaultService="Alloy Wheels & Tyres"
Enq-->>Browser : Form fields preselected; submit opens WhatsApp with prefilled message
```

**Diagram sources**
- [page.tsx:18-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L97)
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)

## Detailed Component Analysis

### Hero Section
- Purpose: Introduce “Alloy Wheels & Tyres in Vijayawada” with a showroom image, headline, short copy, CTAs, and a spec rail.
- Key elements:
  - Static image with overlay gradients and light sweep.
  - Breadcrumb navigation.
  - Two CTAs linking to the enquiry anchor.
  - Three quick specs: Measured, Balanced, Genuine.
  - Specification rail listing PCD, Offset, Centre bore, Brake clearance, Load rating, Speed rating.

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Image["Showroom Image + Overlays"]
Image --> Copy["Headline + Subcopy"]
Copy --> CTAs["CTAs → #enquiry"]
CTAs --> Specs["Spec Rail: PCD, Offset, Centre Bore, Brake Clearance, Load Rating, Speed Rating"]
Specs --> End(["End"])
```

**Diagram sources**
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)

**Section sources**
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)

### Introduction to Alloy Wheels
- Purpose: Explain the impact of changing wheel size, tyre width, or sidewall height on appearance, grip, ride comfort, cabin noise, and speedometer accuracy.
- Important note: Legal and manufacturer limits must be respected; load and speed ratings must meet or exceed original specs.
- Cross-link: Ceramic coating option for protecting wheels.

**Section sources**
- [WheelsIntro.tsx:1-158](file://frontend/components/wheels/WheelsIntro.tsx#L1-L158)

### Benefits of Upgrading
- Benefits include sharper stance, confident grip, lighter unsprung weight, quieter ride, correct fitment, and genuine brands with aftercare.
- Visual: Six benefit cards with hover interactions.

**Section sources**
- [WheelsBenefits.tsx:1-162](file://frontend/components/wheels/WheelsBenefits.tsx#L1-L162)

### Available Services
- Alloy Wheel Upgrades: Designs and sizes selected around fitment, brake clearance, and intended use.
- Tyre Replacement & Upgrade: Tyres chosen for grip, comfort, noise, load requirement, and driving style.
- Wheel Alignment: Geometry checked and corrected for straight tracking and even wear.
- Balancing, Rotation & Care: Precision balancing, scheduled rotation, pressure checks, and finish protection.

**Section sources**
- [WheelsServices.tsx:1-171](file://frontend/components/wheels/WheelsServices.tsx#L1-L171)

### Quality Standards
- Fitment Measurement: Bolt pattern, offset, centre bore, brake clearance measured per vehicle.
- Tyre Recommendation: Load index, speed rating, and intended use considered.
- Precision Mounting: Correct mounting and torque handling, including pressure sensors where fitted.
- Balancing & Alignment: Every assembly balanced and geometry checked before handover.
- Final Road Check: Pressures set, vibration checked, and vehicle driven before handover.

**Section sources**
- [WheelsStandards.tsx:1-142](file://frontend/components/wheels/WheelsStandards.tsx#L1-L142)

### Installation Process
- Six-stage timeline: Vehicle & fitment check, requirement & selection, mounting, balancing, alignment & torque, final road test.

```mermaid
flowchart LR
S1["Vehicle & Fitment Check"] --> S2["Requirement & Selection"]
S2 --> S3["Mounting"]
S3 --> S4["Balancing"]
S4 --> S5["Alignment & Torque"]
S5 --> S6["Final Road Test"]
```

**Diagram sources**
- [WheelsProcess.tsx:1-150](file://frontend/components/wheels/WheelsProcess.tsx#L1-L150)

**Section sources**
- [WheelsProcess.tsx:1-150](file://frontend/components/wheels/WheelsProcess.tsx#L1-L150)

### Maintenance Care
- Regular pressure checks, scheduled rotation, alignment checks after impacts, cleaning and inspecting alloys, and inspecting tread and sidewalls.

**Section sources**
- [WheelsCare.tsx:1-147](file://frontend/components/wheels/WheelsCare.tsx#L1-L147)

### FAQ Section
- Covers fitment determination, larger wheels, speedometer impact, replacing tyres, best tyres for Indian roads, alignment vs balancing, TPMS handling, and replacement timing.

**Section sources**
- [WheelsFaq.tsx:1-205](file://frontend/components/wheels/WheelsFaq.tsx#L1-L205)

### Local SEO and Closing CTA
- Local copy emphasizes Vijayawada location and in-house fitting.
- Related services grid links to other Hunterz services.
- Closing CTA band with Book Wheels & Tyres, WhatsApp, and call options.

**Section sources**
- [WheelsLocal.tsx:1-218](file://frontend/components/wheels/WheelsLocal.tsx#L1-L218)

### Enquiry Form Handling Wheel-Specific Queries
- Preselection: The route passes `defaultService="Alloy Wheels & Tyres"` so the dropdown defaults to this service.
- Submission: On submit, the form composes a message including name, phone, vehicle, service, and requirement, then opens WhatsApp with the encoded message.
- Fields: Name, Phone Number, Your Vehicle, Service (dropdown), Requirement (textarea).

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Enquiry.tsx"
participant WA as "WhatsApp"
User->>Form : Fill fields (service preselected)
User->>Form : Submit
Form->>Form : Compose message string
Form->>WA : Open wa.me link with text=encoded(message)
WA-->>User : Chat window opened
```

**Diagram sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [page.tsx:85-86](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L85-L86)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [page.tsx:18-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L97)

## Dependency Analysis
- The route imports all wheel-related components and the shared Enquiry component.
- Components rely on a shared reveal hook for scroll-triggered animations.
- The Enquiry component manages its own state and composes a WhatsApp URL on submit.

```mermaid
graph LR
Route["alloy-wheels-tyres/page.tsx"] --> W1["WheelsHero.tsx"]
Route --> W2["WheelsIntro.tsx"]
Route --> W3["WheelsWhat.tsx"]
Route --> W4["WheelsBenefits.tsx"]
Route --> W5["WheelsServices.tsx"]
Route --> W6["WheelsStandards.tsx"]
Route --> W7["WheelsProcess.tsx"]
Route --> W8["WheelsCompare.tsx"]
Route --> W9["WheelsFit.tsx"]
Route --> W10["WheelsCare.tsx"]
Route --> W11["WheelsFaq.tsx"]
Route --> W12["WheelsLocal.tsx"]
Route --> E["Enquiry.tsx"]
E --> WA["WhatsApp API"]
```

**Diagram sources**
- [page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

**Section sources**
- [page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Performance Considerations
- Hero uses a static image with priority loading and CSS-only animations to avoid observer overhead above the fold.
- Reveal animations are delegated to a shared hook; ensure images are optimized and served via Next.js Image optimization.
- Avoid heavy JS in hero; keep entrance motion pure CSS where possible.
- Keep content concise and avoid excessive DOM nodes in grids to maintain smooth scrolling performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Enquiry not preselecting service: Ensure the route passes `defaultService="Alloy Wheels & Tyres"` to the Enquiry component.
- WhatsApp link not opening: Verify the number and that the browser allows popups for external links.
- Images not loading: Confirm the public path `/services/alloy-wheels-tyres.png` exists and is accessible.
- Animations not triggering: Ensure the reveal hook is used consistently and CSS animations are included in the project’s stylesheet.

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [WheelsHero.tsx:193-201](file://frontend/components/wheels/WheelsHero.tsx#L193-L201)

## Conclusion
The Alloy Wheels & Tyres page is a modular, well-structured Next.js route that composes dedicated sections for hero, education, benefits, services, standards, process, fitment profiles, care, FAQ, and local SEO. SEO metadata and structured data are defined at the route level, and the shared enquiry form is preselected for this service to streamline lead capture.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### SEO Metadata and Structured Data
- Title and description target “Alloy Wheels & Tyres in Vijayawada” with relevant keywords.
- Open Graph title and description reinforce the offering.
- JSON-LD Service schema includes provider details, area served, and service type.

**Section sources**
- [page.tsx:18-60](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L18-L60)

### Guidelines for Adding New Wheel Brands and Tyre Specifications
- Where to update:
  - Add brand mentions and model examples in the hero caption or intro paragraph if they support marketing messaging.
  - Update the FAQ answers to reflect new tyre models, load/speed ratings, or compatibility notes.
  - If introducing new service tiers or packages, extend the Services section by adding new service plates following the existing card pattern.
- Best practices:
  - Keep fitment-first messaging: always reference bolt pattern, offset, centre bore, brake clearance, load rating, and speed rating when describing new wheels or tyres.
  - Maintain legal and manufacturer compliance notes in the Intro “Important” block.
  - Use consistent copy tone and structure as existing cards and lists.
  - Ensure any new imagery follows the same accessibility and optimization standards.

**Section sources**
- [WheelsHero.tsx:193-201](file://frontend/components/wheels/WheelsHero.tsx#L193-L201)
- [WheelsIntro.tsx:125-130](file://frontend/components/wheels/WheelsIntro.tsx#L125-L130)
- [WheelsServices.tsx:5-30](file://frontend/components/wheels/WheelsServices.tsx#L5-L30)
- [WheelsFaq.tsx:6-47](file://frontend/components/wheels/WheelsFaq.tsx#L6-L47)