# Off-Road Modifications Components

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/services/4x4-modification/page.tsx)
- [OffroadHero.tsx](file://frontend/components/offroad/OffroadHero.tsx)
- [OffroadIntro.tsx](file://frontend/components/offroad/OffroadIntro.tsx)
- [OffroadWhat.tsx](file://frontend/components/offroad/OffroadWhat.tsx)
- [OffroadBenefits.tsx](file://frontend/components/offroad/OffroadBenefits.tsx)
- [OffroadServices.tsx](file://frontend/components/offroad/OffroadServices.tsx)
- [OffroadStandards.tsx](file://frontend/components/offroad/OffroadStandards.tsx)
- [OffroadProcess.tsx](file://frontend/components/offroad/OffroadProcess.tsx)
- [OffroadCompare.tsx](file://frontend/components/offroad/OffroadCompare.tsx)
- [OffroadFit.tsx](file://frontend/components/offroad/OffroadFit.tsx)
- [OffroadCare.tsx](file://frontend/components/offroad/OffroadCare.tsx)
- [OffroadFaq.tsx](file://frontend/components/offroad/OffroadFaq.tsx)
- [OffroadLocal.tsx](file://frontend/components/offroad/OffroadLocal.tsx)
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
This document explains the Off-Road Modifications component group used for the 4x4 modification service page. It covers all twelve components: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, and Local. The documentation focuses on how off-road features such as suspension upgrades, tire modifications, underbody protection, recovery equipment, and lighting are presented to users, while also describing the component architecture, styling patterns, and data flows.

The page is a Next.js route that composes these sections into a single scrollable experience. Each section uses a consistent dark theme, hairline borders, flame accent colors, and reveal animations to communicate technical capability without overwhelming non-technical readers.

## Project Structure
The off-road modification content lives under `frontend/app/services/4x4-modification/page.tsx`, which imports and renders the twelve off-road components from `frontend/components/offroad`. The page also defines metadata, Open Graph tags, and JSON-LD structured data for SEO.

```mermaid
graph TB
Page["4x4 Modification Page<br/>frontend/app/services/4x4-modification/page.tsx"]
Hero["OffroadHero.tsx"]
Intro["OffroadIntro.tsx"]
What["OffroadWhat.tsx"]
Benefits["OffroadBenefits.tsx"]
Services["OffroadServices.tsx"]
Standards["OffroadStandards.tsx"]
Process["OffroadProcess.tsx"]
Compare["OffroadCompare.tsx"]
Fit["OffroadFit.tsx"]
Care["OffroadCare.tsx"]
Faq["OffroadFaq.tsx"]
Local["OffroadLocal.tsx"]
Page --> Hero
Page --> Intro
Page --> What
Page --> Benefits
Page --> Services
Page --> Standards
Page --> Process
Page --> Compare
Page --> Fit
Page --> Care
Page --> Faq
Page --> Local
```

**Diagram sources**
- [page.tsx:5-16](file://frontend/app/services/4x4-modification/page.tsx#L5-L16)
- [page.tsx:68-87](file://frontend/app/services/4x4-modification/page.tsx#L68-L87)

**Section sources**
- [page.tsx:1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)

## Core Components
The twelve components form a progressive narrative:

- **Hero**: Above-the-fold entrance with headline, terrain rail, and CTAs.
- **Intro**: Explains why standard 4x4s are a starting point and warns about lift-related risks.
- **What**: Defines the four core changes a build makes: clearance, traction, protection, recovery.
- **Benefits**: Six practical benefits including ground clearance, traction, protection, recovery, night driving, and balanced on-road manners.
- **Services**: Six build categories: suspension/lift, wheels/tyres/clearance, protection/armour, recovery, lighting, accessories.
- **Standards**: Five quality standards: assessment, compatibility, installation, calibration, test drive.
- **Process**: Six-stage workflow from consultation through inspection, planning, installation, calibration, and handover.
- **Compare**: Side-by-side “appearance vs capability” comparison to guide decisions.
- **Fit**: Use-case tiles for weekend drivers, overlanders, Thar/lifestyle vehicles, serious builds, and daily-driven 4x4s.
- **Care**: Five maintenance habits after modification.
- **FAQ**: Accordion covering legality, insurance, speedometer changes, order of mods, snorkels, and timelines.
- **Local**: Location-focused copy, related services, and closing call-to-action.

These components share a common visual language: dark backgrounds, flame accents, numbered indices, hover glows, and reveal-on-scroll animations.

**Section sources**
- [OffroadHero.tsx:26-30](file://frontend/components/offroad/OffroadHero.tsx#L26-L30)
- [OffroadIntro.tsx:11-14](file://frontend/components/offroad/OffroadIntro.tsx#L11-L14)
- [OffroadWhat.tsx:88-91](file://frontend/components/offroad/OffroadWhat.tsx#L88-L91)
- [OffroadBenefits.tsx:38-41](file://frontend/components/offroad/OffroadBenefits.tsx#L38-L41)
- [OffroadServices.tsx:44-47](file://frontend/components/offroad/OffroadServices.tsx#L44-L47)
- [OffroadStandards.tsx:33-36](file://frontend/components/offroad/OffroadStandards.tsx#L33-L36)
- [OffroadProcess.tsx:38-41](file://frontend/components/offroad/OffroadProcess.tsx#L38-L41)
- [OffroadCompare.tsx:47-50](file://frontend/components/offroad/OffroadCompare.tsx#L47-L50)
- [OffroadFit.tsx:33-36](file://frontend/components/offroad/OffroadFit.tsx#L33-L36)
- [OffroadCare.tsx:33-36](file://frontend/components/offroad/OffroadCare.tsx#L33-L36)
- [OffroadFaq.tsx:49-52](file://frontend/components/offroad/OffroadFaq.tsx#L49-L52)
- [OffroadLocal.tsx:22-25](file://frontend/components/offroad/OffroadLocal.tsx#L22-L25)

## Architecture Overview
The page composes the off-road components in a fixed order. The hero is static and CSS-animated; other sections use a reveal hook for scroll-triggered motion. The page injects JSON-LD for search engines and preselects the service in the enquiry form.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Route as "4x4 Modification Page"
participant Sections as "Offroad Sections"
participant Enquiry as "Enquiry Form"
Browser->>Route : Load /services/4x4-modification
Route->>Sections : Render Hero → Intro → What → Benefits → Services → Standards → Process → Compare → Fit → Care → FAQ → Local
Route->>Enquiry : Pass defaultService="4x4 Modification"
Route-->>Browser : Return composed page with metadata and schema
```

**Diagram sources**
- [page.tsx:18-36](file://frontend/app/services/4x4-modification/page.tsx#L18-L36)
- [page.tsx:38-61](file://frontend/app/services/4x4-modification/page.tsx#L38-L61)
- [page.tsx:68-91](file://frontend/app/services/4x4-modification/page.tsx#L68-L91)

## Detailed Component Analysis

### OffroadHero
The hero introduces the service, sets the tone, and presents three focus areas: lift, armour, and trail setup. It includes breadcrumb navigation, primary CTAs, spec cards, and a terrain rail listing sand, mud, rock, water crossings, gravel, and night trails.

Key off-road presentation points:
- Emphasizes building around actual terrain rather than buying parts randomly.
- Uses a static trail image with legibility overlays and framing brackets.
- Provides two CTAs: plan your build and book an appointment.

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Breadcrumb["Breadcrumb Home → Services → 4x4 Modification"]
Breadcrumb --> Headline["Headline: 4x4 Modification in Vijayawada"]
Headline --> Copy["Capability-focused description"]
Copy --> CTAs["Plan Your Build / Book Appointment"]
CTAs --> Specs["Specs: Lift / Armour / Trail"]
Specs --> Image["Trail image with overlays"]
Image --> Terrain["Terrain rail: Sand, Mud, Rock, Water, Gravel, Night"]
Terrain --> End(["User ready to explore or convert"])
```

**Diagram sources**
- [OffroadHero.tsx:62-83](file://frontend/components/offroad/OffroadHero.tsx#L62-L83)
- [OffroadHero.tsx:102-128](file://frontend/components/offroad/OffroadHero.tsx#L102-L128)
- [OffroadHero.tsx:131-158](file://frontend/components/offroad/OffroadHero.tsx#L131-L158)
- [OffroadHero.tsx:161-178](file://frontend/components/offroad/OffroadHero.tsx#L161-L178)
- [OffroadHero.tsx:182-246](file://frontend/components/offroad/OffroadHero.tsx#L182-L246)
- [OffroadHero.tsx:250-268](file://frontend/components/offroad/OffroadHero.tsx#L250-L268)

**Section sources**
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)

### OffroadIntro
The intro explains that standard 4x4s are capable but compromised for mixed use. It outlines the recommended build order: tyres and suspension first, then protection, then recovery and lighting. It includes an honesty note about lift kits raising center of gravity, changing driveline angles, headlight aim, and potentially affecting legal status, insurance, warranty, and roadworthiness.

```mermaid
flowchart TD
Start(["Intro Entry"]) --> Problem["Standard 4x4s compromise tarmac comfort for off-road ability"]
Problem --> Order["Recommended order: tyres/suspension → protection → recovery/lighting"]
Order --> Warning["Lifts affect centre of gravity, driveline angles, headlight aim, legality"]
Warning --> Guidance["Build should be planned and declared, not assembled piece by piece"]
Guidance --> Link["Link to Wheels & Tyres if needed first"]
Link --> End(["Reader understands trade-offs"])
```

**Diagram sources**
- [OffroadIntro.tsx:6-9](file://frontend/components/offroad/OffroadIntro.tsx#L6-L9)
- [OffroadIntro.tsx:75-78](file://frontend/components/offroad/OffroadIntro.tsx#L75-L78)
- [OffroadIntro.tsx:126-131](file://frontend/components/offroad/OffroadIntro.tsx#L126-L131)
- [OffroadIntro.tsx:138-151](file://frontend/components/offroad/OffroadIntro.tsx#L138-L151)

**Section sources**
- [OffroadIntro.tsx:1-159](file://frontend/components/offroad/OffroadIntro.tsx#L1-L159)

### OffroadWhat
This section defines what a 4x4 build actually changes:
- Ground clearance via suspension and tyre size.
- Traction and flotation via tread, compound, and pressure.
- Underbody protection via skid plates, sliders, and bumpers.
- Recovery and self-reliance via rated points, winch, and gear.

It frames a build as trade-offs between off-road performance and on-road comfort.

```mermaid
classDiagram
class OffroadWhat {
+effects : array
+render()
}
class Effect {
+index : string
+title : string
+copy : string
+icon : SVG
}
OffroadWhat --> Effect : "renders four effects"
```

**Diagram sources**
- [OffroadWhat.tsx:5-86](file://frontend/components/offroad/OffroadWhat.tsx#L5-L86)
- [OffroadWhat.tsx:160-210](file://frontend/components/offroad/OffroadWhat.tsx#L160-L210)

**Section sources**
- [OffroadWhat.tsx:1-216](file://frontend/components/offroad/OffroadWhat.tsx#L1-L216)

### OffroadBenefits
Six benefit cards explain why modifying matters:
- More ground clearance.
- Traction on loose ground.
- Undercarriage protection.
- Recovery capability.
- Confident night driving.
- Balanced on-road manners.

Each card uses a consistent hover effect and numbered index.

**Section sources**
- [OffroadBenefits.tsx:5-36](file://frontend/components/offroad/OffroadBenefits.tsx#L5-L36)
- [OffroadBenefits.tsx:99-153](file://frontend/components/offroad/OffroadBenefits.tsx#L99-L153)

### OffroadServices
The services section groups modifications into six build categories:
- Suspension & lift.
- Wheels, tyres & clearance.
- Protection & armour.
- Recovery equipment.
- Lighting upgrades.
- Off-road accessories.

It emphasizes staged builds based on real use and budget.

**Section sources**
- [OffroadServices.tsx:5-42](file://frontend/components/offroad/OffroadServices.tsx#L5-L42)
- [OffroadServices.tsx:102-155](file://frontend/components/offroad/OffroadServices.tsx#L102-L155)
- [OffroadServices.tsx:158-178](file://frontend/components/offroad/OffroadServices.tsx#L158-L178)

### OffroadStandards
Five standards describe the quality approach:
- Vehicle & use assessment.
- Component compatibility.
- Professional installation.
- Alignment & calibration.
- Road & trail test.

This section communicates that installation and verification matter as much as parts selection.

**Section sources**
- [OffroadStandards.tsx:5-31](file://frontend/components/offroad/OffroadStandards.tsx#L5-L31)
- [OffroadStandards.tsx:95-136](file://frontend/components/offroad/OffroadStandards.tsx#L95-L136)

### OffroadProcess
The process shows the six-stage workflow:
1. Consultation
2. Inspection
3. Build plan
4. Installation
5. Calibration
6. Test & handover

A connecting line animates once when revealed, reinforcing the idea of a linear, planned build.

```mermaid
flowchart TD
A["Consultation"] --> B["Inspection"]
B --> C["Build Plan"]
C --> D["Installation"]
D --> E["Calibration"]
E --> F["Test & Handover"]
```

**Diagram sources**
- [OffroadProcess.tsx:5-36](file://frontend/components/offroad/OffroadProcess.tsx#L5-L36)
- [OffroadProcess.tsx:99-130](file://frontend/components/offroad/OffroadProcess.tsx#L99-L130)

**Section sources**
- [OffroadProcess.tsx:1-157](file://frontend/components/offroad/OffroadProcess.tsx#L1-L157)

### OffroadCompare
The compare section contrasts appearance-only changes with functional capability:
- Appearance: bigger tyres for stance, lift for height, minimal rest changes, no underbody protection, fine for light trails.
- Capability: clearance matched to terrain, suspension tuned for load and travel, skid plates/sliders/bumpers, rated recovery points and gear, lighting set up and aimed.

A VS medallion sits between columns on desktop.

```mermaid
flowchart TD
Start(["Compare Entry"]) --> Look["Appearance Column"]
Start --> Capability["Capability Column"]
Look --> Decision["Most builds sit between both"]
Capability --> Decision
Decision --> Link["Link to Wheels & Tyres"]
```

**Diagram sources**
- [OffroadCompare.tsx:6-20](file://frontend/components/offroad/OffroadCompare.tsx#L6-L20)
- [OffroadCompare.tsx:108-247](file://frontend/components/offroad/OffroadCompare.tsx#L108-L247)
- [OffroadCompare.tsx:249-271](file://frontend/components/offroad/OffroadCompare.tsx#L249-L271)

**Section sources**
- [OffroadCompare.tsx:1-276](file://frontend/components/offroad/OffroadCompare.tsx#L1-L276)

### OffroadFit
The fit section maps builds to user profiles:
- Weekend trail drivers.
- Overland travellers.
- Thar & lifestyle 4x4s.
- Serious off-road builds.
- Daily-driven 4x4s.

It reinforces that different owners need different setups.

**Section sources**
- [OffroadFit.tsx:5-31](file://frontend/components/offroad/OffroadFit.tsx#L5-L31)
- [OffroadFit.tsx:89-129](file://frontend/components/offroad/OffroadFit.tsx#L89-L129)

### OffroadCare
Care guidance lists five maintenance habits:
- Re-torque after rough outings.
- Inspect suspension & bushes.
- Watch pressures & tread.
- Clean the underbody.
- Re-check alignment & aim.

This section positions long-term ownership as part of the modification decision.

**Section sources**
- [OffroadCare.tsx:5-31](file://frontend/components/offroad/OffroadCare.tsx#L5-L31)
- [OffroadCare.tsx:112-158](file://frontend/components/offroad/OffroadCare.tsx#L112-L158)

### OffroadFaq
The FAQ answers common concerns:
- Whether a lift kit is always necessary.
- Legality in India.
- Insurance and warranty impact.
- Speedometer changes with larger tyres.
- Highway manners after modification.
- Recommended modification order.
- Snorkel necessity.
- Build timeline.

It uses a single-open accordion with accessible attributes.

```mermaid
flowchart TD
Click["Click FAQ item"] --> Toggle["Toggle open state"]
Toggle --> Panel["Animate panel height via grid rows"]
Panel --> Answer["Show answer text"]
Answer --> Close["Close other panels"]
```

**Diagram sources**
- [OffroadFaq.tsx:6-47](file://frontend/components/offroad/OffroadFaq.tsx#L6-L47)
- [OffroadFaq.tsx:136-197](file://frontend/components/offroad/OffroadFaq.tsx#L136-L197)

**Section sources**
- [OffroadFaq.tsx:1-205](file://frontend/components/offroad/OffroadFaq.tsx#L1-L205)

### OffroadLocal
The local section provides location-specific copy for Vijayawada, lists related services, and ends with a strong CTA band offering booking, WhatsApp, and phone contact.

Related services include paint protection film, ceramic coating, alloy wheels & tyres, Thar mods, car detailing, car accessories, car audio, lighting upgrades, interior upgrades, and performance upgrades.

**Section sources**
- [OffroadLocal.tsx:6-17](file://frontend/components/offroad/OffroadLocal.tsx#L6-L17)
- [OffroadLocal.tsx:49-92](file://frontend/components/offroad/OffroadLocal.tsx#L49-L92)
- [OffroadLocal.tsx:94-136](file://frontend/components/offroad/OffroadLocal.tsx#L94-L136)
- [OffroadLocal.tsx:139-213](file://frontend/components/offroad/OffroadLocal.tsx#L139-L213)

## Dependency Analysis
All off-road components are imported by the 4x4 modification page and rendered in sequence. Several components depend on shared UI utilities:

- `useReveal` is used by most sections to trigger scroll-based animations.
- `next/link` is used for internal navigation.
- `next/image` is used in the hero for the trail image.
- The page passes `defaultService="4x4 Modification"` to the shared enquiry form.

```mermaid
graph LR
Page["4x4 Modification Page"] --> OffroadComponents["Offroad Components"]
OffroadComponents --> UseReveal["useReveal hook"]
OffroadComponents --> NextLink["next/link"]
OffroadHero --> NextImage["next/image"]
Page --> Enquiry["Enquiry Form"]
```

**Diagram sources**
- [page.tsx:5-16](file://frontend/app/services/4x4-modification/page.tsx#L5-L16)
- [page.tsx:85-85](file://frontend/app/services/4x4-modification/page.tsx#L85-L85)
- [OffroadHero.tsx:1-2](file://frontend/components/offroad/OffroadHero.tsx#L1-L2)
- [OffroadIntro.tsx:3-4](file://frontend/components/offroad/OffroadIntro.tsx#L3-L4)
- [OffroadWhat.tsx:3-3](file://frontend/components/offroad/OffroadWhat.tsx#L3-L3)

**Section sources**
- [page.tsx:1-95](file://frontend/app/services/4x4-modification/page.tsx#L1-L95)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [OffroadIntro.tsx:1-159](file://frontend/components/offroad/OffroadIntro.tsx#L1-L159)
- [OffroadWhat.tsx:1-216](file://frontend/components/offroad/OffroadWhat.tsx#L1-L216)

## Performance Considerations
- The hero avoids JavaScript observers for its entrance animation, relying on CSS animations so the above-the-fold content loads quickly.
- Other sections use a reveal hook, which defers animation until the element enters the viewport.
- Images are loaded via Next.js image optimization with priority on the hero image.
- Hover effects are CSS-only, reducing runtime overhead.
- The FAQ uses CSS grid row transitions for smooth panel animation without heavy layout thrashing.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and where to look:

- Missing sections on the page: verify the import list and render order in the 4x4 modification page.
- Enquiry form not preselected: ensure `defaultService="4x4 Modification"` is passed.
- FAQ not expanding: check the button’s `aria-expanded`, `aria-controls`, and the panel’s `grid-template-rows` transition classes.
- Hero image not loading: confirm the image path and that the asset exists at the expected public URL.
- Animation not triggering: verify that `useReveal` is applied and that the section is visible in the viewport.

**Section sources**
- [page.tsx:68-91](file://frontend/app/services/4x4-modification/page.tsx#L68-L91)
- [OffroadFaq.tsx:147-197](file://frontend/components/offroad/OffroadFaq.tsx#L147-L197)
- [OffroadHero.tsx:192-200](file://frontend/components/offroad/OffroadHero.tsx#L192-L200)

## Conclusion
The Off-Road Modifications component group presents a clear, staged approach to 4x4 builds. It balances technical detail with accessible explanations, guiding users from understanding trade-offs through planning, fitting, and maintaining their vehicle. The consistent design system, structured data, and conversion-focused CTAs make the page suitable for both education and lead generation.

[No sources needed since this section summarizes without analyzing specific files]