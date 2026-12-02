# Sound Proofing Components

<cite>
**Referenced Files in This Document**
- [page.tsx](file://frontend/app/services/sound-proofing/page.tsx)
- [SoundHero.tsx](file://frontend/components/sound/SoundHero.tsx)
- [SoundIntro.tsx](file://frontend/components/sound/SoundIntro.tsx)
- [SoundWhat.tsx](file://frontend/components/sound/SoundWhat.tsx)
- [SoundBenefits.tsx](file://frontend/components/sound/SoundBenefits.tsx)
- [SoundZones.tsx](file://frontend/components/sound/SoundZones.tsx)
- [SoundStandards.tsx](file://frontend/components/sound/SoundStandards.tsx)
- [SoundProcess.tsx](file://frontend/components/sound/SoundProcess.tsx)
- [SoundCompare.tsx](file://frontend/components/sound/SoundCompare.tsx)
- [SoundFit.tsx](file://frontend/components/sound/SoundFit.tsx)
- [SoundCare.tsx](file://frontend/components/sound/SoundCare.tsx)
- [SoundFaq.tsx](file://frontend/components/sound/SoundFaq.tsx)
- [SoundLocal.tsx](file://frontend/components/sound/SoundLocal.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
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
This document explains the Sound Proofing component group used for the car sound deadening service page. The page is composed of 12 focused sections: Hero, Intro, What, Benefits, Zones, Standards, Process, Compare, Fit, Care, FAQ, and Local. Together they present a complete acoustic treatment workflow: identifying noise sources, planning zone-based coverage, applying damping/absorption/sealing layers, validating standards, walking through the installation process, comparing approaches, matching use cases, providing aftercare guidance, answering questions, and closing with local contact information.

The documentation emphasizes:
- Zone-based treatment areas such as doors, floor pans, wheel arches, roof/pillars, boot/tailgate, and firewall/bonnet.
- Acoustic standards including weight budgeting, correct layer order, safety around airbags and sensors, keeping drains clear, and road testing.
- Noise reduction techniques covering damping panel mass, absorption with foam/felt, decoupling, sealing gaps, and water testing.
- The visual and interactive architecture behind the components, especially the Zones component that maps acoustic treatment areas to specific vehicle panels.

## Project Structure
The Sound Proofing page is assembled by a Next.js route that imports and renders each section in sequence. Each section is a self-contained React component under `components/sound`. A shared scroll-reveal hook powers entrance animations across most components.

```mermaid
graph TB
Page["sound-proofing/page.tsx"] --> Hero["SoundHero.tsx"]
Page --> Intro["SoundIntro.tsx"]
Page --> What["SoundWhat.tsx"]
Page --> Benefits["SoundBenefits.tsx"]
Page --> Zones["SoundZones.tsx"]
Page --> Standards["SoundStandards.tsx"]
Page --> Process["SoundProcess.tsx"]
Page --> Compare["SoundCompare.tsx"]
Page --> Fit["SoundFit.tsx"]
Page --> Care["SoundCare.tsx"]
Page --> Faq["SoundFaq.tsx"]
Page --> Local["SoundLocal.tsx"]
Zones --> Reveal["useReveal.ts"]
Standards --> Reveal
Process --> Reveal
Compare --> Reveal
Fit --> Reveal
Care --> Reveal
Faq --> Reveal
Intro --> Reveal
What --> Reveal
Benefits --> Reveal
Local --> Reveal
```

**Diagram sources**
- [page.tsx:5-16](file://frontend/app/services/sound-proofing/page.tsx#L5-L16)
- [SoundZones.tsx:3](file://frontend/components/sound/SoundZones.tsx#L3)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

**Section sources**
- [page.tsx:65-99](file://frontend/app/services/sound-proofing/page.tsx#L65-L99)

## Core Components
The 12 components form a progressive narrative:

| Section | Purpose | Key Sound-Acoustic Focus |
|---|---|---|
| Hero | Above-the-fold introduction and primary calls to action | Introduces damping, absorption, sealing; lists treated panels |
| Intro | Explains why cabins are loud and why targeted treatment matters | Identifies multiple noise paths and warns against one-product fixes |
| What | Breaks down four major noise effects | Road/tyre roar, engine/exhaust, panel resonance, wind/rattles |
| Benefits | Shows practical outcomes of proper treatment | Calmer cabin, clearer audio, heat control, fewer rattles, solid door feel |
| Zones | Visualizes six acoustic treatment zones | Door skins, floor pans, wheel arches, roof/pillars, boot/tailgate, firewall/bonnet |
| Standards | Defines quality rules for every build | Weight budget, layer order, safety, drain clearance, road test |
| Process | Six-step installation workflow | Noise drive, strip/inspect, clean/degrease, layer, reseal/refit, road test |
| Compare | Contrasts common mat-only work with layered Hunterz treatment | Highlights planning, materials, drainage checks, and post-install validation |
| Fit | Matches treatment to driving profiles | Daily commuters, highway tourers, audio upgrades, older cars, family SUVs |
| Care | Aftercare habits to keep the cabin quiet | Curing time, drain maintenance, avoiding pressure wash on seams, clip checks |
| FAQ | Answers common concerns | Effectiveness, weight, water/rust risk, smell, timeline, removability |
| Local | Local SEO, related services, and final call to action | Vijayawada location, WhatsApp/contact links, cross-service navigation |

**Section sources**
- [SoundHero.tsx:4-17](file://frontend/components/sound/SoundHero.tsx#L4-L17)
- [SoundIntro.tsx:6-9](file://frontend/components/sound/SoundIntro.tsx#L6-L9)
- [SoundWhat.tsx:5-122](file://frontend/components/sound/SoundWhat.tsx#L5-L122)
- [SoundBenefits.tsx:5-36](file://frontend/components/sound/SoundBenefits.tsx#L5-L36)
- [SoundZones.tsx:5-42](file://frontend/components/sound/SoundZones.tsx#L5-L42)
- [SoundStandards.tsx:5-31](file://frontend/components/sound/SoundStandards.tsx#L5-L31)
- [SoundProcess.tsx:6-37](file://frontend/components/sound/SoundProcess.tsx#L6-L37)
- [SoundCompare.tsx:6-22](file://frontend/components/sound/SoundCompare.tsx#L6-L22)
- [SoundFit.tsx:5-31](file://frontend/components/sound/SoundFit.tsx#L5-L31)
- [SoundCare.tsx:5-31](file://frontend/components/sound/SoundCare.tsx#L5-L31)
- [SoundFaq.tsx:6-47](file://frontend/components/sound/SoundFaq.tsx#L6-L47)
- [SoundLocal.tsx:6-17](file://frontend/components/sound/SoundLocal.tsx#L6-L17)

## Architecture Overview
The page follows a composition pattern: a single route file composes all sections, while each section owns its content, layout, and motion behavior. Most sections share:
- A dark ink background with subtle grid and flame-colored ambient glows.
- Scroll-triggered reveal via `useReveal`, which toggles an `animate-rise` class once the section enters the viewport.
- Consistent typography, spacing, and hover interactions using utility classes.
- Internal or external links to related services and contact actions.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Page as "sound-proofing/page.tsx"
participant Sections as "12 Sound Sections"
participant Reveal as "useReveal.ts"
User->>Page : Load /services/sound-proofing
Page->>Sections : Render Hero → Intro → What → Benefits → Zones → Standards → Process → Compare → Fit → Care → FAQ → Local
Note over Sections : Each section uses consistent layout and motion
Sections->>Reveal : Observe intersection and apply reveal animation
Reveal-->>Sections : Toggle animate-rise when visible
User->>Sections : Interact with cards, accordions, and CTAs
```

**Diagram sources**
- [page.tsx:70-99](file://frontend/app/services/sound-proofing/page.tsx#L70-L99)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

## Detailed Component Analysis

### Hero
The Hero introduces the three-layer approach: damping panel mass, absorbing high-frequency noise, and sealing gaps. It lists key treated surfaces and provides primary calls to action for booking a noise check or appointment.

Key responsibilities:
- Establish brand tone and service identity.
- Communicate core acoustic strategy without requiring JavaScript-heavy visuals.
- Provide immediate conversion paths.

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Layers["Present Damping, Absorption, Sealing"]
Layers --> Panels["List Treated Panels"]
Panels --> CTAs["Book Noise Check / Book Appointment"]
CTAs --> End(["User Decision"])
```

**Diagram sources**
- [SoundHero.tsx:4-17](file://frontend/components/sound/SoundHero.tsx#L4-L17)
- [SoundHero.tsx:130-158](file://frontend/components/sound/SoundHero.tsx#L130-L158)

**Section sources**
- [SoundHero.tsx:26-272](file://frontend/components/sound/SoundHero.tsx#L26-L272)

### Intro
The Intro explains that noise travels through multiple paths and that treating only one area is insufficient. It also includes an honesty note about weight, trim clearance, and drainage.

Acoustic insight:
- Emphasizes targeted diagnosis before material selection.
- Warns against blanket applications that add weight without meaningful quiet.

**Section sources**
- [SoundIntro.tsx:6-9](file://frontend/components/sound/SoundIntro.tsx#L6-L9)
- [SoundIntro.tsx:125-130](file://frontend/components/sound/SoundIntro.tsx#L125-L130)

### What
The What section breaks down four dominant noise sources:
- Road and tyre roar through arches and floor pans.
- Engine and exhaust drone through firewall and floor.
- Panel resonance from ringing sheet metal.
- Wind and rattles from worn seals, loose clips, and unsealed service holes.

This section frames the need for layered, path-specific treatment rather than a single product.

**Section sources**
- [SoundWhat.tsx:5-122](file://frontend/components/sound/SoundWhat.tsx#L5-L122)
- [SoundWhat.tsx:178-191](file://frontend/components/sound/SoundWhat.tsx#L178-L191)

### Benefits
The Benefits section translates acoustic improvements into owner-perceived value:
- Calmer cabin conversation at highway speed.
- Clearer audio at lower volume.
- Heat control through closed-cell materials.
- Fewer rattles and more solid door closure.
- Trim integrity maintained with proper clips.

**Section sources**
- [SoundBenefits.tsx:5-36](file://frontend/components/sound/SoundBenefits.tsx#L5-L36)

### Zones
The Zones component is central to the sound proofing workflow. It visualizes six acoustic treatment areas and assigns a layer type to each:

| Zone | Layer Type | Treatment Summary |
|---|---|---|
| Doors | Mass + absorb | Outer skin damped, service holes sealed, absorber behind trim |
| Floor Pans | Mass | Damping across footwells and under seats |
| Wheel Arches | Barrier | Inner arch and liner treated for tread roar |
| Roof & Pillars | Mass | Damped to reduce drumming and heat transfer |
| Boot & Tailgate | Absorb | Absorber in spare wheel well and tailgate skin |
| Firewall & Bonnet | Barrier | Engine-side treatment for diesel clatter and drone |

```mermaid
flowchart TD
Vehicle["Vehicle Body"] --> Doors["Doors<br/>Mass + Absorb"]
Vehicle --> Floor["Floor Pans<br/>Mass"]
Vehicle --> Arches["Wheel Arches<br/>Barrier"]
Vehicle --> Roof["Roof & Pillars<br/>Mass"]
Vehicle --> Boot["Boot & Tailgate<br/>Absorb"]
Vehicle --> Firewall["Firewall & Bonnet<br/>Barrier"]
```

**Diagram sources**
- [SoundZones.tsx:5-42](file://frontend/components/sound/SoundZones.tsx#L5-L42)

Implementation notes:
- Uses `useReveal` for scroll-triggered entrance animation.
- Each zone card shows a ghost index, layer tag, title, and copy.
- Hover states emphasize the selected zone with border and background transitions.

**Section sources**
- [SoundZones.tsx:44-157](file://frontend/components/sound/SoundZones.tsx#L44-L157)

### Standards
The Standards section defines five non-negotiable quality rules:
1. Weight budgeted per panel.
2. Correct layer order: damp, decouple, then absorb.
3. Safety around curtain airbags, sensors, and seat rails.
4. Drains left clear; sealed for sound, never sealed for water.
5. Road tested with trim fully refitted.

These standards ensure acoustic effectiveness without compromising vehicle function or safety.

```mermaid
flowchart TD
Start(["Build Review"]) --> Weight["Weight Budgeted"]
Weight --> Order["Layer Order Right"]
Order --> Safety["Trim & Airbags Safe"]
Safety --> Drains["Drains Left Clear"]
Drains --> Test["Road Tested"]
Test --> Handover["Handover Checklist"]
```

**Diagram sources**
- [SoundStandards.tsx:5-31](file://frontend/components/sound/SoundStandards.tsx#L5-L31)

**Section sources**
- [SoundStandards.tsx:33-138](file://frontend/components/sound/SoundStandards.tsx#L33-L138)

### Process
The Process section outlines a six-step workflow:
1. Noise Drive: listen on the customer’s typical road and speeds.
2. Strip & Inspect: remove trim, tap panels, record issues.
3. Clean & Degrease: prepare surfaces for adhesion.
4. Layer: apply damping, decoupler, and absorber per zone.
5. Reseal & Refit: restore seals, gaskets, clips, and drains.
6. Road Test: validate improvement with trim fully fitted.

```mermaid
flowchart TD
Step1["Noise Drive"] --> Step2["Strip & Inspect"]
Step2 --> Step3["Clean & Degrease"]
Step3 --> Step4["Layer"]
Step4 --> Step5["Reseal & Refit"]
Step5 --> Step6["Road Test"]
Step6 --> Report["Handover List of Treated Zones"]
```

**Diagram sources**
- [SoundProcess.tsx:6-37](file://frontend/components/sound/SoundProcess.tsx#L6-L37)

**Section sources**
- [SoundProcess.tsx:39-169](file://frontend/components/sound/SoundProcess.tsx#L39-L169)

### Compare
The Compare section contrasts a common thin-mat approach with Hunterz’s layered treatment. It highlights differences in planning, materials, weight management, drainage checks, and post-install validation.

Key comparison points:
- Common: foam over carpet, undamped panels, one material everywhere, no weight plan, covered drains, noise returns.
- Hunterz: damping/decoupling/absorption, zone mapping, per-panel layer choice, weight checked, drains water-tested, same-road test.

```mermaid
flowchart TD
Common["Common Mat Approach"] --> Weaknesses["Panels Undamped<br/>No Weight Plan<br/>Drains Covered"]
Hunterz["Hunterz Layered Treatment"] --> Strengths["Zone Mapping<br/>Per-Panel Materials<br/>Water-Tested Drains<br/>Road Tested"]
```

**Diagram sources**
- [SoundCompare.tsx:6-22](file://frontend/components/sound/SoundCompare.tsx#L6-L22)

**Section sources**
- [SoundCompare.tsx:52-228](file://frontend/components/sound/SoundCompare.tsx#L52-L228)

### Fit
The Fit section matches acoustic treatment to driving profiles:
- Daily commuters: doors and floor deliver daily gains.
- Highway tourers: arch and door treatment matter more than firewall.
- Audio upgrades: quieter floor and fewer rattles improve perceived sound quality.
- Older cars: seal and clip repair often precedes adding mass.
- Family SUVs: boot, arches, and rear floor carry significant work.

**Section sources**
- [SoundFit.tsx:5-31](file://frontend/components/sound/SoundFit.tsx#L5-L31)

### Care
The Care section provides aftercare habits to preserve quietness:
- Let adhesive and foam cure.
- Keep door drains clear during washing.
- Avoid pressure washing seams.
- Watch trim clips and fix loose panels promptly.
- Re-check after monsoon season.

It also advises early inspection if water appears inside doors.

**Section sources**
- [SoundCare.tsx:5-31](file://frontend/components/sound/SoundCare.tsx#L5-L31)
- [SoundCare.tsx:131-135](file://frontend/components/sound/SoundCare.tsx#L131-L135)

### FAQ
The FAQ addresses common concerns:
- Effectiveness depends on targeted treatment.
- Quietness is subjective and varies by road, tyres, speed, and weather.
- Weight added depends on coverage scope.
- Water and rust risks are mitigated by proper materials, drain checks, and surface prep.
- Slight adhesive smell can be normal initially.
- Timeline depends on job size and inspection.
- Door fitment is planned per panel thickness.
- Removal is possible but invasive; discuss resale plans upfront.

Interaction model:
- Single-open accordion with keyboard-friendly buttons and aria attributes.

**Section sources**
- [SoundFaq.tsx:6-47](file://frontend/components/sound/SoundFaq.tsx#L6-L47)
- [SoundFaq.tsx:49-196](file://frontend/components/sound/SoundFaq.tsx#L49-L196)

### Local
The Local section reinforces Vijayawada presence, summarizes service scope, links to related services, and closes with strong calls to action:
- Book a noise check.
- WhatsApp Hunterz.
- Call directly.

It also cross-links interior upgrades, Thar mods, 4x4 modification, paint protection film, ceramic coating, alloy wheels and tyres, car audio, detailing, and lighting upgrades.

**Section sources**
- [SoundLocal.tsx:6-17](file://frontend/components/sound/SoundLocal.tsx#L6-L17)
- [SoundLocal.tsx:74-90](file://frontend/components/sound/SoundLocal.tsx#L74-L90)
- [SoundLocal.tsx:172-209](file://frontend/components/sound/SoundLocal.tsx#L172-L209)

## Dependency Analysis
Components are loosely coupled and mostly stateless except where interaction requires local state (FAQ accordion). Shared dependencies include:
- `useReveal`: scroll-triggered reveal hook used by most sections.
- Next.js primitives: `Image`, `Link`, metadata, and client/server component patterns.
- CSS utilities for layout, typography, and motion.

```mermaid
graph LR
Page["page.tsx"] --> All["All Sound Components"]
All --> Reveal["useReveal.ts"]
Hero["SoundHero.tsx"] --> Next["Next.js Image/Link"]
Compare["SoundCompare.tsx"] --> Next
Process["SoundProcess.tsx"] --> Next
Local["SoundLocal.tsx"] --> Next
Faq["SoundFaq.tsx"] --> State["useState for Accordion"]
```

**Diagram sources**
- [page.tsx:5-16](file://frontend/app/services/sound-proofing/page.tsx#L5-L16)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [SoundFaq.tsx:3](file://frontend/components/sound/SoundFaq.tsx#L3)

**Section sources**
- [page.tsx:5-16](file://frontend/app/services/sound-proofing/page.tsx#L5-L16)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

## Performance Considerations
- **Scroll reveal**: `useReveal` uses `IntersectionObserver` and respects reduced-motion preferences. It sets both `ready` and `shown` flags to avoid blank sections during hydration failures.
- **Animation strategy**: Motion is primarily CSS-driven (`animate-rise`, delays, hover transforms), minimizing JavaScript overhead.
- **Image loading**: Hero uses Next.js `Image` with priority and responsive sizes to optimize first paint.
- **Accessibility**: Reduced-motion support prevents jarring animations for sensitive users.

Recommendations:
- Keep reveal thresholds reasonable to avoid excessive observer churn.
- Prefer CSS animations over JS-driven transitions where possible.
- Ensure images have appropriate alt text and lazy loading where not critical above the fold.

**Section sources**
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [SoundHero.tsx:192-200](file://frontend/components/sound/SoundHero.tsx#L192-L200)

## Troubleshooting Guide
Common issues and resolutions:

| Issue | Symptom | Resolution |
|---|---|---|
| Sections do not animate | No reveal effect on scroll | Verify `useReveal` is mounted, IntersectionObserver exists, and reduced-motion settings are not blocking animations |
| Water inside doors after wash | Moisture near sound sheets | Check door drains and seals; consult Care section guidance |
| Noise returns after treatment | Incomplete zone coverage or poor adhesion | Revisit Process steps: inspect, clean, degrease, reapply layers, water-test drains |
| Trim rattles after service | Loose clips or misfit panels | Replace clips, verify trim clearance, and avoid forcing panels |
| Persistent adhesive smell | Off-gassing from new materials | Ventilate; if persistent, return for inspection |
| Weight concerns | Excessive mass added | Review Standards and compare coverage; plan per-panel weight budget |

**Section sources**
- [SoundCare.tsx:5-31](file://frontend/components/sound/SoundCare.tsx#L5-L31)
- [SoundProcess.tsx:6-37](file://frontend/components/sound/SoundProcess.tsx#L6-L37)
- [SoundStandards.tsx:5-31](file://frontend/components/sound/SoundStandards.tsx#L5-L31)
- [SoundFaq.tsx:6-47](file://frontend/components/sound/SoundFaq.tsx#L6-L47)

## Conclusion
The Sound Proofing component group presents a comprehensive, zone-aware acoustic treatment workflow. It moves visitors from understanding noise sources to evaluating Hunterz’s layered approach, reviewing quality standards, following a transparent process, comparing alternatives, matching their driving profile, maintaining results, asking questions, and finally contacting the Vijayawada workshop. The Zones component is the architectural centerpiece for visualizing where damping, absorption, and sealing should be applied, while Standards and Process codify the technical rigor behind every build.