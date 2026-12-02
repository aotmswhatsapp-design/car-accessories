# Thar Modifications Components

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
This document explains the Thar Modifications component group used for the Thar custom-build service page. It covers all 12 components: Hero, Intro, What, Benefits, Stages, Standards, Process, Compare, Fit, Care, FAQ, and Local.

The Thar page is a brand-targeted modification experience focused on the Mahindra Thar. Its unique emphasis is staged modification workflows, vehicle-specific fitment, geometry-aware suspension planning, road legality, and local Vijayawada build context. The Stages component is central to this approach: it presents progressive modification packages that can be taken as a full build or adopted incrementally across multiple visits.

## Project Structure
The Thar service page composes the 12 Thar components in a fixed order. Each component is a self-contained React section with consistent visual language, scroll-triggered reveal animations, and clear calls to action.

```mermaid
graph TB
Page["Thar Mods Page<br/>frontend/app/services/thar-mods/page.tsx"] --> Hero["TharHero"]
Page --> Intro["TharIntro"]
Page --> What["TharWhat"]
Page --> Benefits["TharBenefits"]
Page --> Stages["TharStages"]
Page --> Standards["TharStandards"]
Page --> Process["TharProcess"]
Page --> Compare["TharCompare"]
Page --> Fit["TharFit"]
Page --> Care["TharCare"]
Page --> FAQ["TharFaq"]
Page --> Local["TharLocal"]
Page --> Enquiry["Enquiry Form"]
```

**Diagram sources**
- [page.tsx:70-88](file://frontend/app/services/thar-mods/page.tsx#L70-L88)

**Section sources**
- [page.tsx:1-100](file://frontend/app/services/thar-mods/page.tsx#L1-L100)

## Core Components
The Thar page is built from 12 dedicated components. Each one has a specific role in guiding a Thar owner from awareness through planning, staging, installation, ownership care, and local engagement.

| Component | Purpose | Thar-Specific Focus |
|---|---|---|
| Hero | First impression, location branding, quick capability cues | “Thar Mods in Vijayawada”, build categories such as suspension, armour, night lighting |
| Intro | Build philosophy and honesty note | Stock is a starting point; weight, legality, and reversibility matter |
| What | Four core change areas | Clearance, protection, light, load |
| Benefits | Why Hunterz builds are better than random parts | Geometry, wiring, weight accounting, reversibility |
| Stages | Progressive modification packages | Six stages: armour, suspension, wheels/tyres, snorkel/underbody, lighting/electrical, storage |
| Standards | Quality and safety rules | Model-specific fitment, geometry checks, fusing, weight limits, road test |
| Process | End-to-end workflow | Brief, inspect, stage plan, build, test drive, handover |
| Compare | Kit vs planned build | Part-first shopping versus measured, staged, answerable builds |
| Fit | Use-case targeting | Daily-driven, weekend trail, touring/expedition, show/stance, first-time owners |
| Care | Ownership maintenance | Re-torque, underbody wash, tyre pressure, lift inspection, snorkel seals |
| FAQ | Common concerns | Warranty, lift limits, gearing, insurance, timeline, reversibility |
| Local | SEO and closing CTA | Vijayawada focus, related services, contact options |

**Section sources**
- [TharHero.tsx:30-272](file://frontend/components/thar/TharHero.tsx#L30-L272)
- [TharIntro.tsx:15-157](file://frontend/components/thar/TharIntro.tsx#L15-L157)
- [TharWhat.tsx:106-229](file://frontend/components/thar/TharWhat.tsx#L106-L229)
- [TharBenefits.tsx:42-160](file://frontend/components/thar/TharBenefits.tsx#L42-L160)
- [TharStages.tsx:48-182](file://frontend/components/thar/TharStages.tsx#L48-L182)
- [TharStandards.tsx:37-140](file://frontend/components/thar/TharStandards.tsx#L37-L140)
- [TharProcess.tsx:42-159](file://frontend/components/thar/TharProcess.tsx#L42-L159)
- [TharCompare.tsx:51-266](file://frontend/components/thar/TharCompare.tsx#L51-L266)
- [TharFit.tsx:38-134](file://frontend/components/thar/TharFit.tsx#L38-L134)
- [TharCare.tsx:37-163](file://frontend/components/thar/TharCare.tsx#L37-L163)
- [TharFaq.tsx:53-203](file://frontend/components/thar/TharFaq.tsx#L53-L203)
- [TharLocal.tsx:26-217](file://frontend/components/thar/TharLocal.tsx#L26-L217)

## Architecture Overview
The Thar service page follows a linear content architecture. The page component imports and renders each section in sequence. There is no shared state between sections; communication happens through navigation anchors, links to other services, and the final enquiry form.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Page as "TharModsPage"
participant Sections as "Thar Sections"
participant Enquiry as "Enquiry Form"
User->>Page : Load /services/thar-mods
Page->>Sections : Render Hero → Intro → What → Benefits → Stages → Standards → Process → Compare → Fit → Care → FAQ → Local
User->>Sections : Scroll through staged build explanation
User->>Enquiry : Submit Thar build brief
Enquiry-->>User : Confirmation / next steps
```

**Diagram sources**
- [page.tsx:70-88](file://frontend/app/services/thar-mods/page.tsx#L70-L88)

**Section sources**
- [page.tsx:18-38](file://frontend/app/services/thar-mods/page.tsx#L18-L38)
- [page.tsx:40-63](file://frontend/app/services/thar-mods/page.tsx#L40-L63)
- [page.tsx:70-88](file://frontend/app/services/thar-mods/page.tsx#L70-L88)

## Detailed Component Analysis

### TharHero
The Hero establishes the brand, location, and capability categories. It highlights suspension, armour, and night lighting as primary Thar modification themes, then lists common hardware such as bumpers, snorkels, rock sliders, lift kits, auxiliary lights, and roof racks.

Key responsibilities:
- Brand positioning: Thar mods in Vijayawada
- Capability framing: clearance, protection, lighting, load
- Primary CTAs: Plan Your Build and Book an Appointment
- Visual anchor: workshop image with overlay effects

```mermaid
flowchart TD
Start(["TharHero Entry"]) --> Breadcrumb["Breadcrumb: Home → Services → Thar Mods"]
Breadcrumb --> Headline["Headline: Thar Mods in Vijayawada"]
Headline --> CTAs["CTAs: Plan Your Build, Book an Appointment"]
CTAs --> Specs["Spec Categories: Suspension, Armour, Night"]
Specs --> Details["Detail Rail: Bumpers, Snorkels, Rock Sliders, Lift Kits, Aux Lights, Roof Racks"]
Details --> Image["Workshop Image with Overlay Effects"]
Image --> End(["Hero Complete"])
```

**Diagram sources**
- [TharHero.tsx:4-17](file://frontend/components/thar/TharHero.tsx#L4-L17)
- [TharHero.tsx:61-178](file://frontend/components/thar/TharHero.tsx#L61-L178)
- [TharHero.tsx:181-268](file://frontend/components/thar/TharHero.tsx#L181-L268)

**Section sources**
- [TharHero.tsx:30-272](file://frontend/components/thar/TharHero.tsx#L30-L272)

### TharIntro
The Intro sets the build philosophy. It explains that Thar modifications should start from real usage, not a catalogue. It includes an honesty note about lift height, tyre size, bumper overhang, lighting, vehicle limits, and road rules.

Key responsibilities:
- Explain why builds begin with questions
- Emphasize inspection and measurement before ordering
- Warn against unsafe or non-reversible changes
- Link to broader 4x4 modification services

```mermaid
flowchart TD
Start(["TharIntro Entry"]) --> Philosophy["Philosophy: Stock Is a Starting Point"]
Philosophy --> Usage["Usage Questions: City, Highway, Trails, Mud, Sand"]
Usage --> Inspection["Inspection Before Ordering"]
Inspection --> Limits["Limits: Weight, Wiring, Legality"]
Limits --> CTA["Link to 4x4 Modification"]
CTA --> End(["Intro Complete"])
```

**Diagram sources**
- [TharIntro.tsx:6-9](file://frontend/components/thar/TharIntro.tsx#L6-L9)
- [TharIntro.tsx:74-77](file://frontend/components/thar/TharIntro.tsx#L74-L77)
- [TharIntro.tsx:125-130](file://frontend/components/thar/TharIntro.tsx#L125-L130)
- [TharIntro.tsx:141-149](file://frontend/components/thar/TharIntro.tsx#L141-L149)

**Section sources**
- [TharIntro.tsx:15-157](file://frontend/components/thar/TharIntro.tsx#L15-L157)

### TharWhat
The What component defines the four meaningful change areas for a Thar build: clearance that works, armour where it hits, light for the trail, and load/recovery chosen for actual weight.

Key responsibilities:
- Separate functional upgrades from cosmetic choices
- Present icons and short explanations for each area
- Keep messaging grounded in vehicle capability

```mermaid
classDiagram
class TharWhat {
+effects : array
+render() JSX
}
class Effect {
+index : string
+title : string
+copy : string
+icon : SVG
}
TharWhat --> Effect : "renders four cards"
```

**Diagram sources**
- [TharWhat.tsx:5-100](file://frontend/components/thar/TharWhat.tsx#L5-L100)
- [TharWhat.tsx:174-224](file://frontend/components/thar/TharWhat.tsx#L174-L224)

**Section sources**
- [TharWhat.tsx:106-229](file://frontend/components/thar/TharWhat.tsx#L106-L229)

### TharBenefits
The Benefits section explains why Hunterz builds outperform random part purchases. It emphasizes use-based selection, geometry integrity, weight accounting, durable wiring, road legality, and reversible design.

Key responsibilities:
- Position builds as systems, not isolated parts
- Highlight long-term drivability and resale considerations
- Support staged builds and future changes

```mermaid
flowchart TD
Start(["TharBenefits Entry"]) --> Benefit1["Built Around Your Use"]
Benefit1 --> Benefit2["Geometry Kept Honest"]
Benefit2 --> Benefit3["Weight Accounted For"]
Benefit3 --> Benefit4["Wiring That Survives"]
Benefit4 --> Benefit5["Road-Legal Where It Matters"]
Benefit5 --> Benefit6["Reversible by Design"]
Benefit6 --> End(["Benefits Complete"])
```

**Diagram sources**
- [TharBenefits.tsx:5-36](file://frontend/components/thar/TharBenefits.tsx#L5-L36)
- [TharBenefits.tsx:101-155](file://frontend/components/thar/TharBenefits.tsx#L101-L155)

**Section sources**
- [TharBenefits.tsx:42-160](file://frontend/components/thar/TharBenefits.tsx#L42-L160)

### TharStages
The Stages component is the most distinctive Thar-specific feature. It presents six progressive modification stages that can be taken individually or combined into a full build.

Staged modification packages include:
1. Front & Rear Armour
2. Suspension & Lift
3. Wheels & Tyres
4. Snorkel & Underbody
5. Lighting & Electrical
6. Racks, Drawers & Storage

```mermaid
flowchart TD
Stage01["Stage 01<br/>Front & Rear Armour"] --> Stage02["Stage 02<br/>Suspension & Lift"]
Stage02 --> Stage03["Stage 03<br/>Wheels & Tyres"]
Stage03 --> Stage04["Stage 04<br/>Snorkel & Underbody"]
Stage04 --> Stage05["Stage 05<br/>Lighting & Electrical"]
Stage05 --> Stage06["Stage 06<br/>Racks, Drawers & Storage"]
Stage06 --> Handover["Handover & Next Visit Planning"]
```

**Diagram sources**
- [TharStages.tsx:5-42](file://frontend/components/thar/TharStages.tsx#L5-L42)
- [TharStages.tsx:97-99](file://frontend/components/thar/TharStages.tsx#L97-L99)
- [TharStages.tsx:103-155](file://frontend/components/thar/TharStages.tsx#L103-L155)

**Section sources**
- [TharStages.tsx:48-182](file://frontend/components/thar/TharStages.tsx#L48-L182)

### TharStandards
The Standards section documents the quality and safety rules applied to every Thar build. It focuses on model-specific fitment, suspension geometry verification, proper wiring and fusing, payload and roof limits, and a road test before handover.

Key responsibilities:
- Communicate professional standards beyond part installation
- Reinforce geometry and safety over aesthetics
- Prepare owners for a tested handover process

```mermaid
flowchart TD
Start(["TharStandards Entry"]) --> Fitment["Model-Specific Fitment"]
Fitment --> Geometry["Suspension Geometry Checks"]
Geometry --> Wiring["Wiring & Fusing"]
Wiring --> Ratings["Weight & Ratings"]
Ratings --> RoadTest["Road Test Before Handover"]
RoadTest --> End(["Standards Complete"])
```

**Diagram sources**
- [TharStandards.tsx:5-31](file://frontend/components/thar/TharStandards.tsx#L5-L31)
- [TharStandards.tsx:94-135](file://frontend/components/thar/TharStandards.tsx#L94-L135)

**Section sources**
- [TharStandards.tsx:37-140](file://frontend/components/thar/TharStandards.tsx#L37-L140)

### TharProcess
The Process component maps the end-to-end build workflow. It shows how a Thar build runs from brief through inspection, stage planning, fitting, testing, and handover.

Key responsibilities:
- Make the build feel planned rather than ad hoc
- Show that staging is part of the official workflow
- Connect planning to physical installation and validation

```mermaid
flowchart TD
Brief["Brief<br/>Where you drive, carry, and avoid"] --> Inspect["Inspect<br/>Measure suspension, mounts, wiring, existing parts"]
Inspect --> Plan["Stage Plan<br/>Sequence, weights, limits, costs"]
Plan --> Build["Build<br/>Spec-fitted, fused, torqued, original fittings kept"]
Build --> Test["Test Drive<br/>Steering, braking, clearances, lights, noise"]
Test --> Handover["Handover<br/>Operation, trail-day checks, paperwork"]
```

**Diagram sources**
- [TharProcess.tsx:5-36](file://frontend/components/thar/TharProcess.tsx#L5-L36)
- [TharProcess.tsx:99-133](file://frontend/components/thar/TharProcess.tsx#L99-L133)

**Section sources**
- [TharProcess.tsx:42-159](file://frontend/components/thar/TharProcess.tsx#L42-L159)

### TharCompare
The Compare component contrasts buying bolt-on kits with a planned Hunterz build. It acknowledges that kits have value but positions staged builds as safer and more responsible for suspension, armour, wiring, and wheel/tyre changes.

Key responsibilities:
- Avoid dismissing DIY entirely while highlighting risks
- Emphasize measurement, geometry correction, and accountability
- Link to alloy wheels and tyres as a related service

```mermaid
flowchart TD
Start(["TharCompare Entry"]) --> Kit["Buying a Kit<br/>Part-first, choice-heavy, user-responsible"]
Kit --> Build["Built at Hunterz<br/>Staged, measured, geometry-corrected"]
Build --> Decision["Decision Note<br/>Cosmetics OK yourself; safety-critical work planned"]
Decision --> Related["Related Service: Alloy Wheels & Tyres"]
Related --> End(["Compare Complete"])
```

**Diagram sources**
- [TharCompare.tsx:6-20](file://frontend/components/thar/TharCompare.tsx#L6-L20)
- [TharCompare.tsx:108-239](file://frontend/components/thar/TharCompare.tsx#L108-L239)
- [TharCompare.tsx:241-262](file://frontend/components/thar/TharCompare.tsx#L241-L262)

**Section sources**
- [TharCompare.tsx:51-266](file://frontend/components/thar/TharCompare.tsx#L51-L266)

### TharFit
The Fit component targets different Thar owners and use cases. It shows that identical vehicles can receive very different builds based on real-world usage.

Use-case examples:
- Daily-driven Thar
- Weekend trail builds
- Touring and expedition builds
- Show and stance builds
- First-time owners

```mermaid
flowchart TD
Start(["TharFit Entry"]) --> Daily["Daily-Driven Thar"]
Start --> Trail["Weekend Trail Builds"]
Start --> Tour["Touring & Expedition"]
Start --> Show["Show & Stance Builds"]
Start --> First["First-Time Owners"]
Daily --> End(["Fit Complete"])
Trail --> End
Tour --> End
Show --> End
First --> End
```

**Diagram sources**
- [TharFit.tsx:5-31](file://frontend/components/thar/TharFit.tsx#L5-L31)
- [TharFit.tsx:90-129](file://frontend/components/thar/TharFit.tsx#L90-L129)

**Section sources**
- [TharFit.tsx:38-134](file://frontend/components/thar/TharFit.tsx#L38-L134)

### TharCare
The Care component provides ownership guidance after a build. It focuses on practical maintenance habits that prevent common post-installation failures.

Ownership habits include:
- Re-torquing after trail days
- Washing the underbody
- Adjusting tyre pressures for load and terrain
- Inspecting lift components during service
- Keeping snorkel seals intact

```mermaid
flowchart TD
Start(["TharCare Entry"]) --> Torque["Re-Torque After Trail Day"]
Torque --> Wash["Wash the Underbody"]
Wash --> Pressure["Watch Tyre Pressures"]
Pressure --> Inspect["Inspect Lift Components"]
Inspect --> Seal["Keep the Snorkel Sealed"]
Seal --> End(["Care Complete"])
```

**Diagram sources**
- [TharCare.tsx:5-31](file://frontend/components/thar/TharCare.tsx#L5-L31)
- [TharCare.tsx:111-157](file://frontend/components/thar/TharCare.tsx#L111-L157)

**Section sources**
- [TharCare.tsx:37-163](file://frontend/components/thar/TharCare.tsx#L37-L163)

### TharFaq
The FAQ component answers common pre-purchase and ownership questions. It covers warranty impact, safe lift limits, gearing implications, insurance disclosure, build timelines, staged builds, road behavior, and reversibility.

Key responsibilities:
- Reduce uncertainty before modification
- Encourage proper declaration and documentation
- Reinforce staged planning and professional setup

```mermaid
flowchart TD
Start(["TharFaq Entry"]) --> Warranty["Warranty Impact"]
Warranty --> Lift["Safe Lift Limits"]
Lift --> Gearing["Bigger Tyres and Gearing"]
Gearing --> Insurance["Insurance Disclosure"]
Insurance --> Timeline["Build Timeline"]
Timeline --> Staging["Staged Builds"]
Staging --> Road["Road Behavior"]
Road --> Reversibility["Return to Stock Later"]
Reversibility --> End(["FAQ Complete"])
```

**Diagram sources**
- [TharFaq.tsx:6-47](file://frontend/components/thar/TharFaq.tsx#L6-L47)
- [TharFaq.tsx:135-197](file://frontend/components/thar/TharFaq.tsx#L135-L197)

**Section sources**
- [TharFaq.tsx:53-203](file://frontend/components/thar/TharFaq.tsx#L53-L203)

### TharLocal
The Local component closes the page with local SEO copy, related services, and strong calls to action. It reinforces Vijayawada as the build location and connects Thar mods to the wider Hunterz service ecosystem.

Key responsibilities:
- Local search relevance for Thar mods in Vijayawada
- Cross-linking to related services
- Final conversion through enquiry, WhatsApp, and phone

```mermaid
flowchart TD
Start(["TharLocal Entry"]) --> Copy["Local Copy: Custom Builds in Vijayawada"]
Copy --> Services["Related Services Grid"]
Services --> CTA["Closing Call to Action"]
CTA --> Contact["WhatsApp and Phone Contact"]
Contact --> End(["Local Complete"])
```

**Diagram sources**
- [TharLocal.tsx:6-17](file://frontend/components/thar/TharLocal.tsx#L6-L17)
- [TharLocal.tsx:49-92](file://frontend/components/thar/TharLocal.tsx#L49-L92)
- [TharLocal.tsx:94-136](file://frontend/components/thar/TharLocal.tsx#L94-L136)
- [TharLocal.tsx:139-212](file://frontend/components/thar/TharLocal.tsx#L139-L212)

**Section sources**
- [TharLocal.tsx:26-217](file://frontend/components/thar/TharLocal.tsx#L26-L217)

## Dependency Analysis
The Thar components share common patterns but do not import each other. Their dependencies are:

- Shared UI utilities: `useReveal` for scroll-triggered animations
- Navigation: Next.js `Link` for internal routing
- External links: WhatsApp and phone links for direct contact
- Page composition: `page.tsx` imports and orders all 12 components
- Enquiry integration: The page passes `defaultService="Thar Mods"` to the shared Enquiry component

```mermaid
graph LR
Page["page.tsx"] --> H["TharHero.tsx"]
Page --> I["TharIntro.tsx"]
Page --> W["TharWhat.tsx"]
Page --> B["TharBenefits.tsx"]
Page --> S["TharStages.tsx"]
Page --> SD["TharStandards.tsx"]
Page --> P["TharProcess.tsx"]
Page --> C["TharCompare.tsx"]
Page --> F["TharFit.tsx"]
Page --> K["TharCare.tsx"]
Page --> Q["TharFaq.tsx"]
Page --> L["TharLocal.tsx"]
H --> UR["useReveal"]
I --> UR
W --> UR
B --> UR
S --> UR
SD --> UR
P --> UR
C --> UR
F --> UR
K --> UR
Q --> UR
L --> UR
```

**Diagram sources**
- [page.tsx:5-16](file://frontend/app/services/thar-mods/page.tsx#L5-L16)
- [TharIntro.tsx:4](file://frontend/components/thar/TharIntro.tsx#L4)
- [TharWhat.tsx:3](file://frontend/components/thar/TharWhat.tsx#L3)
- [TharBenefits.tsx:3](file://frontend/components/thar/TharBenefits.tsx#L3)
- [TharStages.tsx:3](file://frontend/components/thar/TharStages.tsx#L3)
- [TharStandards.tsx:3](file://frontend/components/thar/TharStandards.tsx#L3)
- [TharProcess.tsx:3](file://frontend/components/thar/TharProcess.tsx#L3)
- [TharCompare.tsx:4](file://frontend/components/thar/TharCompare.tsx#L4)
- [TharFit.tsx:3](file://frontend/components/thar/TharFit.tsx#L3)
- [TharCare.tsx:3](file://frontend/components/thar/TharCare.tsx#L3)
- [TharFaq.tsx:4](file://frontend/components/thar/TharFaq.tsx#L4)
- [TharLocal.tsx:4](file://frontend/components/thar/TharLocal.tsx#L4)

**Section sources**
- [page.tsx:5-16](file://frontend/app/services/thar-mods/page.tsx#L5-L16)
- [page.tsx:70-88](file://frontend/app/services/thar-mods/page.tsx#L70-L88)

## Performance Considerations
- All Thar sections use CSS-only hover and ambient animations, reducing runtime JavaScript overhead.
- Scroll-triggered entrance animations are delegated to `useReveal`, which toggles classes rather than running heavy layout calculations.
- The Hero avoids observer-based animation waits for above-the-fold elements, improving perceived performance.
- Images use Next.js `Image` with priority and responsive sizing to balance loading cost and visual quality.
- Content is structured as static data arrays inside components, keeping logic simple and rendering predictable.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions when working with the Thar Modifications components:

| Issue | Likely Cause | Resolution |
|---|---|---|
| Sections do not animate on scroll | `useReveal` hook not mounted or viewport intersection failing | Ensure the component is rendered inside the page tree and the viewport allows intersection detection |
| Links do not navigate internally | Using `<a>` instead of Next.js `Link` for internal routes | Use `next/link` for internal service pages; reserve `<a>` for external destinations |
| Enquiry form does not preselect Thar Mods | Missing or incorrect default service prop | Pass `defaultService="Thar Mods"` to the Enquiry component |
| Stages appear unordered | Array order changed without updating index labels | Keep stage indices sequential and match them to titles and descriptions |
| FAQ accordion does not close properly | State index mismatch or duplicate keys | Ensure each FAQ item uses a stable key and only one panel is open at a time |
| Local SEO copy is missing Vijayawada context | Content edited away from local references | Restore Vijayawada-focused headings and description text |

**Section sources**
- [TharFaq.tsx:53-60](file://frontend/components/thar/TharFaq.tsx#L53-L60)
- [TharFaq.tsx:138-197](file://frontend/components/thar/TharFaq.tsx#L138-L197)
- [page.tsx:88](file://frontend/app/services/thar-mods/page.tsx#L88)
- [TharLocal.tsx:55-66](file://frontend/components/thar/TharLocal.tsx#L55-L66)

## Conclusion
The Thar Modifications component group delivers a complete, brand-targeted modification experience. Unlike generic vehicle services, it centers on progressive staging, vehicle-specific fitment, geometry-aware planning, legal and safety boundaries, and local Vijayawada execution. The Stages component is the architectural heart of this approach: it turns a potentially overwhelming parts list into a manageable, testable, and reversible build path. Together, the 12 components guide a Thar owner from initial interest through a planned build, ownership care, and local engagement.

[No sources needed since this section summarizes without analyzing specific files]