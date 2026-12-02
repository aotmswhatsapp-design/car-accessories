# Thar Mods Page

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/services/thar-mods/page.tsx)
- [TharHero.tsx](file://frontend/components/thar/TharHero.tsx)
- [TharIntro.tsx](file://frontend/components/thar/TharIntro.tsx)
- [TharWhat.tsx](file://frontend/components/thar/TharWhat.tsx)
- [TharBenefits.tsx](file://frontend/components/thar/TharBenefits.tsx)
- [TharStages.tsx](file://frontend/components/thar/TharStages.tsx)
- [TharStandards.tsx](file://frontend/components/thar/TharStandards.tsx)
- [TharProcess.tsx](file://frontend/components/thar/TharProcess.tsx)
- [TharCompare.tsx](file://frontend/components/thar/TharCompare.tsx)
- [TharFit.tsx](file://frontend/components/thar/TharFit.tsx)
- [TharCare.tsx](file://frontend/components/thar/TharCare.tsx)
- [TharFaq.tsx](file://frontend/components/thar/TharFaq.tsx)
- [TharLocal.tsx](file://frontend/components/thar/TharLocal.tsx)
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
This document explains the Thar Mods service page built for Hunterz Car Accessories in Vijayawada. It covers the Mahindra Thar-specific implementation, including the hero section with Thar imagery, introduction to Thar modifications, available mods, performance and aesthetic benefits, staged modification packages, quality standards, installation process, maintenance care, and the FAQ section. It also documents SEO optimization for Thar-specific keywords, structured data for Thar modification services, and integration with the Thar-specific enquiry system. Finally, it provides guidelines for updating Thar modification packages and compatibility information.

## Project Structure
The Thar Mods page is a Next.js App Router route that composes multiple Thar-specific UI components and injects metadata and structured data. The page imports shared layout components such as Navbar and Footer, then renders each Thar section in a fixed order before rendering the shared Enquiry form with the service preselected.

```mermaid
graph TB
Route["Thar Mods Route<br/>app/services/thar-mods/page.tsx"] --> Hero["TharHero.tsx"]
Route --> Intro["TharIntro.tsx"]
Route --> What["TharWhat.tsx"]
Route --> Benefits["TharBenefits.tsx"]
Route --> Stages["TharStages.tsx"]
Route --> Standards["TharStandards.tsx"]
Route --> Process["TharProcess.tsx"]
Route --> Compare["TharCompare.tsx"]
Route --> Fit["TharFit.tsx"]
Route --> Care["TharCare.tsx"]
Route --> Faq["TharFaq.tsx"]
Route --> Local["TharLocal.tsx"]
Route --> Enquiry["Enquiry.tsx"]
```

**Diagram sources**
- [page.tsx:18-98](file://frontend/app/services/thar-mods/page.tsx#L18-L98)

**Section sources**
- [page.tsx:1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)

## Core Components
The Thar Mods page is composed of self-contained sections. Each section uses consistent visual language: dark ink background, flame accents, hairline borders, reveal animations, and responsive grids.

| Section | Purpose | Key Content |
|---|---|---|
| Hero | Above-the-fold Thar branding and imagery | Headline “Thar Mods in Vijayawada”, CTAs, spec highlights, Thar image, detail rail |
| Intro | Build philosophy and honesty note | Stock vehicle as starting point, legality and weight limits, link to 4x4 modification |
| What | What a build changes | Clearance, armour, light, load; four functional pillars |
| Benefits | Why build properly | Geometry, wiring, reversibility, road legality, weight accounting |
| Stages | Available modification stages | Armour, suspension/lift, wheels/tyres, snorkel/underbody, lighting/electrical, racks/storage |
| Standards | Quality and setup standards | Model-specific fitment, geometry checks, fusing, weight limits, road test |
| Process | Installation workflow | Brief, inspect, stage plan, build, test drive, handover |
| Compare | Bolt-on kit vs planned build | Honest comparison between buying parts and building at Hunterz |
| Fit | Who the build suits | Daily-driven, weekend trail, touring/expedition, show/stance, first-time owners |
| Care | Maintenance habits | Re-torque, underbody wash, tyre pressures, lift inspection, snorkel seal |
| FAQ | Common owner questions | Warranty, lift safety, gearing, insurance, timing, staging, road behaviour, reversibility |
| Local | Local SEO and related services | Vijayawada focus, related service links, closing CTA band |
| Enquiry | Thar-specific lead capture | Preselected “Thar Mods” service, WhatsApp-based submission |

**Section sources**
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [TharIntro.tsx:1-158](file://frontend/components/thar/TharIntro.tsx#L1-L158)
- [TharWhat.tsx:1-230](file://frontend/components/thar/TharWhat.tsx#L1-L230)
- [TharBenefits.tsx:1-161](file://frontend/components/thar/TharBenefits.tsx#L1-L161)
- [TharStages.tsx:1-183](file://frontend/components/thar/TharStages.tsx#L1-L183)
- [TharStandards.tsx:1-141](file://frontend/components/thar/TharStandards.tsx#L1-L141)
- [TharProcess.tsx:1-160](file://frontend/components/thar/TharProcess.tsx#L1-L160)
- [TharCompare.tsx:1-267](file://frontend/components/thar/TharCompare.tsx#L1-L267)
- [TharFit.tsx:1-135](file://frontend/components/thar/TharFit.tsx#L1-L135)
- [TharCare.tsx:1-164](file://frontend/components/thar/TharCare.tsx#L1-L164)
- [TharFaq.tsx:1-204](file://frontend/components/thar/TharFaq.tsx#L1-L204)
- [TharLocal.tsx:1-218](file://frontend/components/thar/TharLocal.tsx#L1-L218)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Architecture Overview
The page follows a component-driven architecture:

- The route file defines metadata, structured data, and the render tree.
- Each Thar section is a client component using `useReveal` for scroll-triggered entrance animations.
- CTAs anchor to the shared `#enquiry` section.
- The Enquiry component composes a prefilled WhatsApp message and opens it in a new tab.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Route as "TharModsPage"
participant Sections as "Thar Sections"
participant Enquiry as "Enquiry Form"
participant WhatsApp as "WhatsApp"
User->>Route : Open /services/thar-mods
Route->>Sections : Render hero, intro, what, benefits, stages, standards, process, compare, fit, care, faq, local
User->>Sections : Click “Plan Your Build” or “Book an Appointment”
Sections-->>User : Scroll to #enquiry
User->>Enquiry : Fill name, phone, vehicle, service, requirement
Enquiry->>WhatsApp : Open https : //wa.me/919959895500 with prefilled text
WhatsApp-->>User : Chat window with Thar Mods enquiry
```

**Diagram sources**
- [page.tsx:70-98](file://frontend/app/services/thar-mods/page.tsx#L70-L98)
- [TharHero.tsx:130-158](file://frontend/components/thar/TharHero.tsx#L130-L158)
- [TharLocal.tsx:179-211](file://frontend/components/thar/TharLocal.tsx#L179-L211)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

**Section sources**
- [page.tsx:18-98](file://frontend/app/services/thar-mods/page.tsx#L18-L98)
- [Enquiry.tsx:82-119](file://frontend/components/Enquiry.tsx#L82-L119)

## Detailed Component Analysis

### Hero Section
The hero establishes the Thar-specific brand presence. It includes:
- A breadcrumb linking Home → Services → Thar Mods.
- An eyebrow label “Thar Mods in Vijayawada”.
- A headline emphasizing location and capability.
- Two primary CTAs: “Plan Your Build” and “Book an Appointment”, both scrolling to the enquiry section.
- Three spec highlights: Suspension, Armour, Night.
- A Thar image served via Next.js Image with priority loading and overlay effects.
- A detail rail listing bumpers, snorkels, rock sliders, lift kits, aux lights, and roof racks.

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Breadcrumb["Render breadcrumb"]
Breadcrumb --> Eyebrow["Show ‘Thar Mods in Vijayawada’"]
Eyebrow --> Headline["Render headline and subcopy"]
Headline --> CTAs["Render Plan Your Build and Book an Appointment"]
CTAs --> Specs["Render Suspension, Armour, Night specs"]
Specs --> Image["Load Thar image with overlays"]
Image --> DetailRail["Render detail rail"]
DetailRail --> End(["Hero Ready"])
```

**Diagram sources**
- [TharHero.tsx:60-178](file://frontend/components/thar/TharHero.tsx#L60-L178)
- [TharHero.tsx:181-268](file://frontend/components/thar/TharHero.tsx#L181-L268)

**Section sources**
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)

### Introduction to Thar Modifications
The introduction frames the Thar as a platform designed for modification. It emphasizes:
- Starting from usage rather than a parts list.
- Inspecting and measuring the vehicle before quoting.
- Justifying every part by weight, wiring, and legality.
- A “Read This First” honesty note about lift height, tyre size, bumper overhang, and lighting limits.

```mermaid
flowchart TD
Start(["Build Brief"]) --> Philosophy["Stock is a starting point"]
Philosophy --> Questions["Where does the Thar go? Who travels? What weight?"]
Questions --> Inspection["Inspect and measure before ordering"]
Inspection --> Limits["State legal and mechanical limits"]
Limits --> Link["Link to 4x4 modification when appropriate"]
```

**Diagram sources**
- [TharIntro.tsx:6-78](file://frontend/components/thar/TharIntro.tsx#L6-L78)
- [TharIntro.tsx:81-151](file://frontend/components/thar/TharIntro.tsx#L81-L151)

**Section sources**
- [TharIntro.tsx:1-158](file://frontend/components/thar/TharIntro.tsx#L1-L158)

### What Mods Are Available
The “What a build changes” section identifies four functional pillars:
- Clearance That Works
- Armour Where It Hits
- Light for the Trail
- Load & Recovery

These are not just aesthetics; they change what the vehicle can do.

```mermaid
classDiagram
class Pillars {
+Clearance
+Armour
+Light
+Load
}
class TharWhat {
+Four functional pillars
+Functional over cosmetic emphasis
}
TharWhat --> Pillars : "describes"
```

**Diagram sources**
- [TharWhat.tsx:5-100](file://frontend/components/thar/TharWhat.tsx#L5-L100)
- [TharWhat.tsx:150-169](file://frontend/components/thar/TharWhat.tsx#L150-L169)

**Section sources**
- [TharWhat.tsx:1-230](file://frontend/components/thar/TharWhat.tsx#L1-L230)

### Performance and Aesthetic Benefits
The benefits section explains why a proper build matters:
- Built around your use
- Geometry kept honest
- Weight accounted for
- Wiring that survives
- Road-legal where it matters
- Reversible by design

Aesthetic choices remain optional; performance and safety are prioritized.

```mermaid
flowchart TD
Start(["Why Build Properly"]) --> Use["Daily vs trail needs differ"]
Use --> Geometry["Match lift, caster, track"]
Geometry --> Weight["Account for added mass"]
Weight --> Wiring["Use relays, fuses, sealed joints"]
Wiring --> Legality["Stay within legal limits"]
Legality --> Reversibility["Keep original fittings and plan holes"]
```

**Diagram sources**
- [TharBenefits.tsx:5-36](file://frontend/components/thar/TharBenefits.tsx#L5-L36)
- [TharBenefits.tsx:76-96](file://frontend/components/thar/TharBenefits.tsx#L76-L96)

**Section sources**
- [TharBenefits.tsx:1-161](file://frontend/components/thar/TharBenefits.tsx#L1-L161)

### Staged Modification Packages
The six-stage build model allows owners to start small and expand later:
1. Front & Rear Armour
2. Suspension & Lift
3. Wheels & Tyres
4. Snorkel & Underbody
5. Lighting & Electrical
6. Racks, Drawers & Storage

Each stage has a tag and a short description explaining its purpose.

```mermaid
flowchart TD
Stage01["Stage 01: Armour"] --> Stage02["Stage 02: Suspension & Lift"]
Stage02 --> Stage03["Stage 03: Wheels & Tyres"]
Stage03 --> Stage04["Stage 04: Snorkel & Underbody"]
Stage04 --> Stage05["Stage 05: Lighting & Electrical"]
Stage05 --> Stage06["Stage 06: Racks, Drawers & Storage"]
Stage06 --> Review["Measured, fitted, tested in-house"]
```

**Diagram sources**
- [TharStages.tsx:5-42](file://frontend/components/thar/TharStages.tsx#L5-L42)
- [TharStages.tsx:91-99](file://frontend/components/thar/TharStages.tsx#L91-L99)
- [TharStages.tsx:158-178](file://frontend/components/thar/TharStages.tsx#L158-L178)

**Section sources**
- [TharStages.tsx:1-183](file://frontend/components/thar/TharStages.tsx#L1-L183)

### Quality Standards
Quality is defined through five standards:
- Model-Specific Fitment
- Suspension Geometry
- Wiring & Fusing
- Weight & Ratings
- Road Test Before Handover

These ensure that a build is not only installed but validated.

```mermaid
flowchart TD
Start(["Quality Gate"]) --> Fit["Confirm variant, year, body style"]
Fit --> Geometry["Check caster, pinion angle, bump-stops"]
Geometry --> Wiring["Add relay, fuse, sealed routing"]
Wiring --> Ratings["Respect roof and payload limits"]
Ratings --> RoadTest["Drive and demonstrate steering, braking, lights, noise"]
```

**Diagram sources**
- [TharStandards.tsx:5-31](file://frontend/components/thar/TharStandards.tsx#L5-L31)
- [TharStandards.tsx:87-90](file://frontend/components/thar/TharStandards.tsx#L87-L90)

**Section sources**
- [TharStandards.tsx:1-141](file://frontend/components/thar/TharStandards.tsx#L1-L141)

### Installation Process
The installation process is presented as a six-step sequence:
1. Brief
2. Inspect
3. Stage Plan
4. Build
5. Test Drive
6. Handover

```mermaid
flowchart TD
Brief["Brief: Use, passengers, weight, goals"] --> Inspect["Inspect: suspension, mounts, wiring, existing parts"]
Inspect --> Plan["Stage Plan: sequence, weights, limits, costs"]
Plan --> Build["Build: fitted to spec, fused wiring, torques, keep originals"]
Build --> Test["Test Drive: steering, braking, clearances, lights, noise"]
Test --> Handover["Handover: operation, post-trail checks, paperwork"]
```

**Diagram sources**
- [TharProcess.tsx:5-36](file://frontend/components/thar/TharProcess.tsx#L5-L36)
- [TharProcess.tsx:92-95](file://frontend/components/thar/TharProcess.tsx#L92-L95)

**Section sources**
- [TharProcess.tsx:1-160](file://frontend/components/thar/TharProcess.tsx#L1-L160)

### Comparison: Kit vs Planned Build
The comparison clarifies when bolt-on kits work and when a planned build is safer:
- Kits are fine for simple, cosmetic, reversible parts.
- Planned builds are answerable on the road and better for suspension, armour, and wiring.
- Wheel and tyre changes belong with suspension planning.

```mermaid
flowchart TD
Choice["Bolt-On Kit or Planned Build?"] --> Kit["Kit: choice, listing-based, seller-dependent brackets, user geometry"]
Choice --> Build["Planned: staged per vehicle, measured, matched geometry, aligned after fitting"]
Kit --> Decision["Cosmetics OK"]
Build --> Decision["Safety-critical systems recommended"]
```

**Diagram sources**
- [TharCompare.tsx:6-20](file://frontend/components/thar/TharCompare.tsx#L6-L20)
- [TharCompare.tsx:241-261](file://frontend/components/thar/TharCompare.tsx#L241-L261)

**Section sources**
- [TharCompare.tsx:1-267](file://frontend/components/thar/TharCompare.tsx#L1-L267)

### Compatibility and Use Cases
The fit section maps Thar builds to owner profiles:
- Daily-driven Thar
- Weekend trail builds
- Touring & expedition
- Show & stance builds
- First-time owners

This helps visitors identify which package fits their real-world usage.

```mermaid
flowchart TD
Owner["Owner Profile"] --> Daily["Daily-driven"]
Owner --> Trail["Weekend trail"]
Owner --> Expedition["Touring & expedition"]
Owner --> Show["Show & stance"]
Owner --> First["First-time owner"]
```

**Diagram sources**
- [TharFit.tsx:5-31](file://frontend/components/thar/TharFit.tsx#L5-L31)
- [TharFit.tsx:84-87](file://frontend/components/thar/TharFit.tsx#L84-L87)

**Section sources**
- [TharFit.tsx:1-135](file://frontend/components/thar/TharFit.tsx#L1-L135)

### Maintenance Care
Maintenance guidance focuses on five ownership habits:
- Re-torque after a trail day
- Wash the underbody
- Watch tyre pressures
- Inspect lift components
- Keep the snorkel sealed

```mermaid
flowchart TD
Start(["Ownership Habits"]) --> Torque["Re-torque armour, sliders, rack bolts"]
Torque --> Wash["Rinse underbody after mud"]
Wash --> Pressure["Adjust pressures for larger tyres and load"]
Pressure --> Inspect["Check bushes, bump-stops, dampers"]
Inspect --> Seal["Verify snorkel joints and seals"]
```

**Diagram sources**
- [TharCare.tsx:5-31](file://frontend/components/thar/TharCare.tsx#L5-L31)
- [TharCare.tsx:84-87](file://frontend/components/thar/TharCare.tsx#L84-L87)

**Section sources**
- [TharCare.tsx:1-164](file://frontend/components/thar/TharCare.tsx#L1-L164)

### FAQ Section
The FAQ addresses common concerns:
- Warranty impact
- Safe lift height
- Gearing and tyre size
- Insurance disclosure
- Build duration
- Staged builds
- Road behaviour
- Returning to stock

It uses a single-open accordion pattern with accessible buttons and panels.

```mermaid
flowchart TD
Question["Owner Question"] --> Answer["Answer with context and limits"]
Answer --> Action["Call or WhatsApp for a stage plan"]
```

**Diagram sources**
- [TharFaq.tsx:6-47](file://frontend/components/thar/TharFaq.tsx#L6-L47)
- [TharFaq.tsx:105-132](file://frontend/components/thar/TharFaq.tsx#L105-L132)
- [TharFaq.tsx:146-196](file://frontend/components/thar/TharFaq.tsx#L146-L196)

**Section sources**
- [TharFaq.tsx:1-204](file://frontend/components/thar/TharFaq.tsx#L1-L204)

### Local SEO and Related Services
The local section reinforces Vijayawada positioning and links to related services:
- 4x4 Modification
- Alloy Wheels & Tyres
- Paint Protection Film
- Ceramic Coating
- Interior Upgrades
- Car Accessories
- Sound Proofing
- Car Audio
- Lighting Upgrades
- Car Detailing

It closes with a strong CTA band encouraging users to start their build.

```mermaid
flowchart TD
Local["Thar Mods in Vijayawada"] --> Copy["Custom builds inspected, installed, road tested in-house"]
Copy --> Related["Related services grid"]
Related --> CTA["Start Your Build, WhatsApp, Call"]
```

**Diagram sources**
- [TharLocal.tsx:6-17](file://frontend/components/thar/TharLocal.tsx#L6-L17)
- [TharLocal.tsx:74-91](file://frontend/components/thar/TharLocal.tsx#L74-L91)
- [TharLocal.tsx:179-211](file://frontend/components/thar/TharLocal.tsx#L179-L211)

**Section sources**
- [TharLocal.tsx:1-218](file://frontend/components/thar/TharLocal.tsx#L1-L218)

### Enquiry Integration
The Enquiry component:
- Renders contact details for call, WhatsApp, email, and visit.
- Provides a form with fields for name, phone, vehicle, service, and requirement.
- Preselects “Thar Mods” when used on the Thar Mods page.
- On submit, constructs a formatted message and opens WhatsApp with the number `919959895500`.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Form as "Enquiry Form"
participant Message as "Prefilled Message"
participant WA as "WhatsApp"
User->>Form : Select “Thar Mods” service
User->>Form : Enter name, phone, vehicle, requirement
Form->>Message : Compose message with fields
Form->>WA : Open wa.me/919959895500 with encoded text
WA-->>User : Chat opened with Thar Mods enquiry
```

**Diagram sources**
- [Enquiry.tsx:8-17](file://frontend/components/Enquiry.tsx#L8-L17)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [Enquiry.tsx:285-314](file://frontend/components/Enquiry.tsx#L285-L314)
- [Enquiry.tsx:332-359](file://frontend/components/Enquiry.tsx#L332-L359)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

## Dependency Analysis
The Thar Mods page depends on:
- Shared layout components: Navbar and Footer.
- Thar-specific components for each content block.
- The shared Enquiry component for lead capture.
- Next.js Metadata API for SEO title, description, keywords, and Open Graph.
- Inline JSON-LD structured data for search engines.

```mermaid
graph LR
Page["thar-mods/page.tsx"] --> Meta["Next.js Metadata"]
Page --> Schema["JSON-LD Service Structured Data"]
Page --> TharComponents["Thar UI Components"]
TharComponents --> Enquiry["Shared Enquiry Form"]
Enquiry --> WhatsApp["WhatsApp API URL"]
```

**Diagram sources**
- [page.tsx:18-63](file://frontend/app/services/thar-mods/page.tsx#L18-L63)
- [page.tsx:70-98](file://frontend/app/services/thar-mods/page.tsx#L70-L98)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

**Section sources**
- [page.tsx:18-98](file://frontend/app/services/thar-mods/page.tsx#L18-L98)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Performance Considerations
- The hero image uses Next.js Image with `priority`, `fill`, and `sizes` attributes to optimize loading and avoid layout shift.
- Animations rely on CSS classes and delays rather than heavy JavaScript observers for above-the-fold elements.
- Client components use `useReveal` for scroll-triggered reveals, keeping motion lightweight.
- Avoid adding large third-party libraries to the Thar Mods page unless necessary; keep the bundle focused on content and conversion.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

| Issue | Symptom | Resolution |
|---|---|---|
| Enquiry does not preselect “Thar Mods” | Service dropdown shows default placeholder | Ensure the page passes `defaultService="Thar Mods"` to the Enquiry component |
| WhatsApp link fails | No chat opens on submit | Verify the WhatsApp number is correct and the device supports `https://wa.me/...` |
| Hero image missing | Blank or broken image area | Confirm `/services/thar-mods.png` exists in the public assets directory |
| Structured data not detected | Google Rich Results shows no service info | Validate the inline JSON-LD and ensure it is rendered in the final HTML |
| FAQ panel does not open | Accordion remains collapsed | Check that button IDs and panel IDs match and accessibility attributes are present |
| CTA anchors do not scroll | Links to “#enquiry” do nothing | Ensure the Enquiry section has `id="enquiry"` and is rendered |

**Section sources**
- [page.tsx:88-88](file://frontend/app/services/thar-mods/page.tsx#L88-L88)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [TharHero.tsx:192-200](file://frontend/components/thar/TharHero.tsx#L192-L200)
- [page.tsx:93-96](file://frontend/app/services/thar-mods/page.tsx#L93-L96)
- [TharFaq.tsx:146-196](file://frontend/components/thar/TharFaq.tsx#L146-L196)
- [Enquiry.tsx:127-131](file://frontend/components/Enquiry.tsx#L127-L131)

## Conclusion
The Thar Mods page presents a complete, Thar-specific experience: a compelling hero, clear explanation of what modifications change, staged packages, quality standards, a transparent installation process, practical maintenance advice, and an accessible FAQ. SEO is handled through targeted metadata and structured data, while the enquiry flow integrates directly with WhatsApp for fast, human-led follow-up. Maintaining consistency across sections and keeping the build philosophy centered on safety, geometry, weight, and reversibility ensures the page converts Thar owners into informed leads.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### SEO Optimization Summary
- Title: Thar-focused and location-aware.
- Description: Summarizes Thar mods and custom builds in Vijayawada.
- Keywords: Include Thar mods, custom Thar build, lift kit, bumper and rock sliders, snorkel fitting, and 4x4 custom builds in Vijayawada.
- Open Graph: Includes title and description optimized for sharing.
- Structured Data: JSON-LD Service object with provider details, area served, and service type.

**Section sources**
- [page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)
- [page.tsx:40-63](file://frontend/app/services/thar-mods/page.tsx#L40-L63)

### Guidelines for Updating Thar Modification Packages
When updating packages:
- Edit the stages array in `TharStages.tsx` to add, remove, or reorder stages.
- Keep each stage’s title, copy, and tag concise and accurate.
- Update the “What We Build” header if the number or nature of stages changes.
- Ensure any new stage aligns with the process, standards, and care sections.
- If a stage introduces electrical or structural changes, reinforce warnings in the FAQ and comparison sections.
- After updates, verify that CTAs still link to `#enquiry` and that the Enquiry component still accepts “Thar Mods” as a service option.

**Section sources**
- [TharStages.tsx:5-42](file://frontend/components/thar/TharStages.tsx#L5-L42)
- [TharProcess.tsx:5-36](file://frontend/components/thar/TharProcess.tsx#L5-L36)
- [TharStandards.tsx:5-31](file://frontend/components/thar/TharStandards.tsx#L5-L31)
- [TharCare.tsx:5-31](file://frontend/components/thar/TharCare.tsx#L5-L31)
- [TharFaq.tsx:6-47](file://frontend/components/thar/TharFaq.tsx#L6-L47)
- [Enquiry.tsx:8-17](file://frontend/components/Enquiry.tsx#L8-L17)

### Compatibility Information Guidelines
When documenting compatibility:
- Always confirm model, year, and body style before quoting parts.
- Check suspension geometry after lift changes.
- Respect roof and payload limits for racks and storage.
- Route wiring through relays and fuses, away from heat and moving parts.
- Test-drive the build before handover and explain limitations to the owner.
- Keep original fittings and plan holes so reversibility remains possible.

**Section sources**
- [TharStandards.tsx:5-31](file://frontend/components/thar/TharStandards.tsx#L5-L31)
- [TharProcess.tsx:18-35](file://frontend/components/thar/TharProcess.tsx#L18-L35)
- [TharFaq.tsx:13-46](file://frontend/components/thar/TharFaq.tsx#L13-L46)