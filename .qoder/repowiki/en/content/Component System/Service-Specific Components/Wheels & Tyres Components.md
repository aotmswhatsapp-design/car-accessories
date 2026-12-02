# Wheels & Tyres Components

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
- [WheelsCompare.tsx](file://frontend/components/wheels/WheelsCompare.tsx)
- [WheelsFit.tsx](file://frontend/components/wheels/WheelsFit.tsx)
- [WheelsCare.tsx](file://frontend/components/wheels/WheelsCare.tsx)
- [WheelsFaq.tsx](file://frontend/components/wheels/WheelsFaq.tsx)
- [WheelsLocal.tsx](file://frontend/components/wheels/WheelsLocal.tsx)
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
This document explains the Wheels & Tyres component group for Hunterz Car Accessories. It covers all 12 components that build the Alloy Wheels & Tyres service page: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, and Local. The documentation focuses on wheel-specific features such as fitment specifications, balancing procedures, and tyre compatibility, while explaining how technical information is presented to users through consistent structure, styling patterns, and clear calls to action.

## Project Structure
The Wheels & Tyres page is assembled by a Next.js route that imports each section component and renders them in order. Each component is self-contained, uses a shared visual language (dark theme, flame accents, reveal animations), and exposes an anchor id so navigation can jump directly to sections.

```mermaid
graph TB
A["Alloy Wheels & Tyres Page<br/>frontend/app/services/alloy-wheels-tyres/page.tsx"] --> B["WheelsHero"]
A --> C["WheelsIntro"]
A --> D["WheelsWhat"]
A --> E["WheelsBenefits"]
A --> F["WheelsServices"]
A --> G["WheelsStandards"]
A --> H["WheelsProcess"]
A --> I["WheelsCompare"]
A --> J["WheelsFit"]
A --> K["WheelsCare"]
A --> L["WheelsFaq"]
A --> M["WheelsLocal"]
```

**Diagram sources**
- [page.tsx:67-86](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L86)

**Section sources**
- [page.tsx:1-97](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L1-L97)

## Core Components
Each component follows a consistent pattern:
- Section wrapper with dark background, ambient glow, and top border
- Reveal animation via a shared hook
- Headline with shimmer and flame accent
- Content grid or list
- Optional call-to-action linking to the enquiry form or WhatsApp

Key responsibilities per component:
- Hero: Above-the-fold introduction, quick specs, and primary CTAs
- Intro: Context about why fitment matters before styling
- What: Effects of changing wheels and tyres
- Benefits: Why upgrade
- Services: Offerings including upgrades, replacement, alignment, and aftercare
- Standards: Fitment measurement, mounting, balancing, and checks
- Process: Six-stage workflow from vehicle check to road test
- Compare: Side-by-side explanation of wheels vs tyres
- Fit: Ownership profiles and use cases
- Care: Maintenance routine
- FAQ: Accordion with technical guidance
- Local: SEO copy, related services, and closing CTA

**Section sources**
- [WheelsHero.tsx:26-30](file://frontend/components/wheels/WheelsHero.tsx#L26-L30)
- [WheelsIntro.tsx:11-14](file://frontend/components/wheels/WheelsIntro.tsx#L11-L14)
- [WheelsWhat.tsx:72-75](file://frontend/components/wheels/WheelsWhat.tsx#L72-L75)
- [WheelsBenefits.tsx:38-42](file://frontend/components/wheels/WheelsBenefits.tsx#L38-L42)
- [WheelsServices.tsx:32-35](file://frontend/components/wheels/WheelsServices.tsx#L32-L35)
- [WheelsStandards.tsx:33-36](file://frontend/components/wheels/WheelsStandards.tsx#L33-L36)
- [WheelsProcess.tsx:38-41](file://frontend/components/wheels/WheelsProcess.tsx#L38-L41)
- [WheelsCompare.tsx:59-63](file://frontend/components/wheels/WheelsCompare.tsx#L59-L63)
- [WheelsFit.tsx:33-36](file://frontend/components/wheels/WheelsFit.tsx#L33-L36)
- [WheelsCare.tsx:33-36](file://frontend/components/wheels/WheelsCare.tsx#L33-L36)
- [WheelsFaq.tsx:49-52](file://frontend/components/wheels/WheelsFaq.tsx#L49-L52)
- [WheelsLocal.tsx:22-25](file://frontend/components/wheels/WheelsLocal.tsx#L22-L25)

## Architecture Overview
The page composes sections into a single scrollable experience. Technical content is structured to guide users from awareness (Hero/Intro) to understanding (What/Benefits/Compare), then to specifics (Services/Standards/Process/Fit/Care), and finally to decision support (FAQ/Local).

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Page as "Alloy Wheels & Tyres Page"
participant Sections as "Wheels Sections"
participant Enquiry as "Enquiry Form"
User->>Page : Load /services/alloy-wheels-tyres
Page->>Sections : Render Hero → Intro → What → Benefits → Services → Standards → Process → Compare → Fit → Care → FAQ → Local
Note over Sections : Each section reveals on scroll and anchors by id
User->>Sections : Scroll to "fitment", "process", "compare"
User->>Enquiry : Click "Get a Wheel & Tyre Quote" or "Book Wheels & Tyres"
Enquiry-->>User : Preselected service "Alloy Wheels & Tyres"
```

**Diagram sources**
- [page.tsx:67-86](file://frontend/app/services/alloy-wheels-tyres/page.tsx#L67-L86)
- [WheelsHero.tsx:131-159](file://frontend/components/wheels/WheelsHero.tsx#L131-L159)
- [WheelsLocal.tsx:179-211](file://frontend/components/wheels/WheelsLocal.tsx#L179-L211)

## Detailed Component Analysis

### Hero
Purpose: Introduce the service above the fold with headline, short description, CTAs, quick specs, and a specification rail listing key fitment checks.

Wheel-specific highlights:
- Quick specs: Measured, Balanced, Genuine
- Specification rail lists PCD, Offset, Centre bore, Brake clearance, Load rating, Speed rating
- Primary CTAs link to the enquiry form

```mermaid
flowchart TD
Start(["Hero Entry"]) --> Copy["Headline + Description"]
Copy --> Specs["Quick Specs: Measured, Balanced, Genuine"]
Specs --> Rail["Spec Rail: PCD, Offset, Centre Bore, Brake Clearance, Load Rating, Speed Rating"]
Rail --> CTAs["CTAs: Get Quote, Book Appointment"]
CTAs --> End(["Scroll Down"])
```

**Diagram sources**
- [WheelsHero.tsx:4-17](file://frontend/components/wheels/WheelsHero.tsx#L4-L17)
- [WheelsHero.tsx:131-159](file://frontend/components/wheels/WheelsHero.tsx#L131-L159)
- [WheelsHero.tsx:251-269](file://frontend/components/wheels/WheelsHero.tsx#L251-L269)

**Section sources**
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)

### Intro
Purpose: Explain why fitment comes before styling and set expectations about legal and safety considerations.

Wheel-specific highlights:
- Emphasizes bolt pattern, offset, centre bore, brake clearance, load requirement
- Honesty note warns about speedometer accuracy, insurance, warranty, and legal limits

```mermaid
flowchart TD
Start(["Intro Entry"]) --> Context["Why Fitment Matters"]
Context --> Checks["Checks Before Ordering"]
Checks --> Warning["Legal & Safety Limits"]
Warning --> CrossSell["Ceramic Coating Link"]
CrossSell --> End(["Continue Reading"])
```

**Diagram sources**
- [WheelsIntro.tsx:6-9](file://frontend/components/wheels/WheelsIntro.tsx#L6-L9)
- [WheelsIntro.tsx:74-77](file://frontend/components/wheels/WheelsIntro.tsx#L74-L77)
- [WheelsIntro.tsx:125-130](file://frontend/components/wheels/WheelsIntro.tsx#L125-L130)

**Section sources**
- [WheelsIntro.tsx:1-158](file://frontend/components/wheels/WheelsIntro.tsx#L1-L158)

### What
Purpose: Describe what changes when upgrading wheels and tyres across stance, grip, comfort, and safety.

Wheel-specific highlights:
- Stance & Appearance
- Grip & Steering Feel
- Ride Comfort & Noise
- Safety & Even Wear

```mermaid
flowchart TD
Start(["What Entry"]) --> Effects["Four Effects: Stance, Grip, Comfort, Safety"]
Effects --> Detail["How Changes Impact Daily Driving"]
Detail --> End(["Next: Benefits"])
```

**Diagram sources**
- [WheelsWhat.tsx:5-70](file://frontend/components/wheels/WheelsWhat.tsx#L5-L70)

**Section sources**
- [WheelsWhat.tsx:1-200](file://frontend/components/wheels/WheelsWhat.tsx#L1-L200)

### Benefits
Purpose: Present six reasons to upgrade, emphasizing correct fitment and genuine brands.

Wheel-specific highlights:
- Sharper Visual Stance
- Confident Grip & Braking
- Lighter Unsprung Weight
- Quieter, Comfortable Miles
- Correct Fitment, No Guesswork
- Genuine Brands & Aftercare

```mermaid
flowchart TD
Start(["Benefits Entry"]) --> Cards["Six Benefit Cards"]
Cards --> Emphasis["Correct Fitment First"]
Emphasis --> End(["Next: Services"])
```

**Diagram sources**
- [WheelsBenefits.tsx:5-36](file://frontend/components/wheels/WheelsBenefits.tsx#L5-L36)

**Section sources**
- [WheelsBenefits.tsx:1-162](file://frontend/components/wheels/WheelsBenefits.tsx#L1-L162)

### Services
Purpose: Outline the four core offerings: alloy wheel upgrades, tyre replacement/upgrade, wheel alignment, and balancing/rotation/care.

Wheel-specific highlights:
- Service tags: Wheels, Tyres, Geometry, Aftercare
- Emphasizes measurement, mounting, balancing, alignment

```mermaid
flowchart TD
Start(["Services Entry"]) --> Plates["Four Service Plates"]
Plates --> Tags["Tags: Wheels, Tyres, Geometry, Aftercare"]
Tags --> Footer["Footer Rail: Ask what fits your car"]
Footer --> End(["Next: Standards"])
```

**Diagram sources**
- [WheelsServices.tsx:5-30](file://frontend/components/wheels/WheelsServices.tsx#L5-L30)
- [WheelsServices.tsx:146-166](file://frontend/components/wheels/WheelsServices.tsx#L146-L166)

**Section sources**
- [WheelsServices.tsx:1-171](file://frontend/components/wheels/WheelsServices.tsx#L1-L171)

### Standards
Purpose: Define the five standards that ensure safe and correct fitment.

Wheel-specific highlights:
- Fitment Measurement
- Tyre Recommendation
- Precision Mounting
- Balancing & Alignment
- Final Road Check

```mermaid
flowchart TD
Start(["Standards Entry"]) --> Wall["Five Standards"]
Wall --> Flow["Measure → Recommend → Mount → Balance/Align → Road Check"]
Flow --> End(["Next: Process"])
```

**Diagram sources**
- [WheelsStandards.tsx:5-31](file://frontend/components/wheels/WheelsStandards.tsx#L5-L31)

**Section sources**
- [WheelsStandards.tsx:1-142](file://frontend/components/wheels/WheelsStandards.tsx#L1-L142)

### Process
Purpose: Show the six-stage process from vehicle inspection to final road test.

Wheel-specific highlights:
- Vehicle & Fitment Check
- Requirement & Selection
- Mounting
- Balancing
- Alignment & Torque
- Final Road Test

```mermaid
flowchart TD
Start(["Process Entry"]) --> Timeline["Six-Stage Timeline"]
Timeline --> Steps["Check → Select → Mount → Balance → Align/Torque → Road Test"]
Steps --> Footer["Footer: 06 stages · Fitted in-house"]
Footer --> End(["Next: Compare"])
```

**Diagram sources**
- [WheelsProcess.tsx:5-36](file://frontend/components/wheels/WheelsProcess.tsx#L5-L36)
- [WheelsProcess.tsx:133-145](file://frontend/components/wheels/WheelsProcess.tsx#L133-L145)

**Section sources**
- [WheelsProcess.tsx:1-150](file://frontend/components/wheels/WheelsProcess.tsx#L1-L150)

### Compare
Purpose: Clarify the difference between wheels and tyres and explain when both are needed.

Wheel-specific highlights:
- Wheels: appearance, weight, fitment constraints, brake clearance
- Tyres: contact patch, grip, noise, load/speed ratings, wear influenced by alignment and pressures

```mermaid
flowchart TD
Start(["Compare Entry"]) --> Panels["Two Panels: Wheels vs Tyres"]
Panels --> Points["Key Points per Panel"]
Points --> Decision["Decision Note: Not sure? Speak with team"]
Decision --> End(["Next: Fit"])
```

**Diagram sources**
- [WheelsCompare.tsx:6-33](file://frontend/components/wheels/WheelsCompare.tsx#L6-L33)
- [WheelsCompare.tsx:229-250](file://frontend/components/wheels/WheelsCompare.tsx#L229-L250)

**Section sources**
- [WheelsCompare.tsx:1-255](file://frontend/components/wheels/WheelsCompare.tsx#L1-L255)

### Fit
Purpose: Match packages to ownership profiles and driving needs.

Wheel-specific highlights:
- Daily Drivers
- Highway Tourers
- Enthusiast Cars
- SUVs & 4x4s
- Custom Builds

```mermaid
flowchart TD
Start(["Fit Entry"]) --> Profiles["Ownership Profiles"]
Profiles --> Advice["Right Package Depends on Use, Load, Comfort Trade-off"]
Advice --> End(["Next: Care"])
```

**Diagram sources**
- [WheelsFit.tsx:5-31](file://frontend/components/wheels/WheelsFit.tsx#L5-L31)

**Section sources**
- [WheelsFit.tsx:1-141](file://frontend/components/wheels/WheelsFit.tsx#L1-L141)

### Care
Purpose: Provide a maintenance routine to keep wheels and tyres performing safely.

Wheel-specific highlights:
- Check Pressures Regularly
- Rotate on Schedule
- Check Alignment
- Clean and Inspect Alloys
- Inspect Tread and Sidewalls

```mermaid
flowchart TD
Start(["Care Entry"]) --> Routine["Five Care Habits"]
Routine --> Outcome["Safe, Even Wear & Protected Finish"]
Outcome --> End(["Next: FAQ"])
```

**Diagram sources**
- [WheelsCare.tsx:5-31](file://frontend/components/wheels/WheelsCare.tsx#L5-L31)

**Section sources**
- [WheelsCare.tsx:1-147](file://frontend/components/wheels/WheelsCare.tsx#L1-L147)

### FAQ
Purpose: Answer common questions about fitment, sizing, speedometer effects, tyre replacement, sensors, and replacement timing.

Wheel-specific highlights:
- Fitment depends on PCD, offset, centre bore, width, brake clearance
- Larger wheels may require lower-profile tyres to maintain rolling diameter
- New tyres need balancing; alignment is separate
- TPMS sensors transferred or replaced and reset

```mermaid
flowchart TD
Start(["FAQ Entry"]) --> Accordion["Accordion: 8 Questions"]
Accordion --> Topics["Fitment, Sizing, Speedometer, Replacement, Sensors, Timing"]
Topics --> Contact["Call or WhatsApp if still deciding"]
Contact --> End(["Next: Local"])
```

**Diagram sources**
- [WheelsFaq.tsx:6-47](file://frontend/components/wheels/WheelsFaq.tsx#L6-L47)
- [WheelsFaq.tsx:106-133](file://frontend/components/wheels/WheelsFaq.tsx#L106-L133)

**Section sources**
- [WheelsFaq.tsx:1-205](file://frontend/components/wheels/WheelsFaq.tsx#L1-L205)

### Local
Purpose: Reinforce local presence in Vijayawada, list related services, and provide closing CTAs.

Wheel-specific highlights:
- Mentions wheel upgrades, tyre replacement, alignment, balancing, aftercare
- Links to Paint Protection Film, Ceramic Coating, Interior Upgrades, 4x4 Modification
- Closing CTA band with Book Wheels & Tyres, WhatsApp, and phone

```mermaid
flowchart TD
Start(["Local Entry"]) --> Copy["Local SEO Copy"]
Copy --> Related["Related Services Chips"]
Related --> CTA["Closing CTA Band"]
CTA --> End(["End of Page"])
```

**Diagram sources**
- [WheelsLocal.tsx:6-17](file://frontend/components/wheels/WheelsLocal.tsx#L6-L17)
- [WheelsLocal.tsx:139-213](file://frontend/components/wheels/WheelsLocal.tsx#L139-L213)

**Section sources**
- [WheelsLocal.tsx:1-218](file://frontend/components/wheels/WheelsLocal.tsx#L1-L218)

## Dependency Analysis
Components share common dependencies:
- Next.js Image and Link for media and routing
- Shared reveal hook for scroll-triggered animations
- Consistent CSS classes for backgrounds, glows, and typography

```mermaid
graph LR
Hook["useReveal"] --> Sections["All Wheels Sections"]
Image["next/image"] --> Hero["WheelsHero"]
Link["next/link"] --> Intro["WheelsIntro"]
Link --> Compare["WheelsCompare"]
Link --> Local["WheelsLocal"]
```

**Diagram sources**
- [WheelsHero.tsx:1-2](file://frontend/components/wheels/WheelsHero.tsx#L1-L2)
- [WheelsIntro.tsx:1-4](file://frontend/components/wheels/WheelsIntro.tsx#L1-L4)
- [WheelsCompare.tsx:1-4](file://frontend/components/wheels/WheelsCompare.tsx#L1-L4)
- [WheelsLocal.tsx:1-4](file://frontend/components/wheels/WheelsLocal.tsx#L1-L4)

**Section sources**
- [WheelsHero.tsx:1-2](file://frontend/components/wheels/WheelsHero.tsx#L1-L2)
- [WheelsIntro.tsx:1-4](file://frontend/components/wheels/WheelsIntro.tsx#L1-L4)
- [WheelsCompare.tsx:1-4](file://frontend/components/wheels/WheelsCompare.tsx#L1-L4)
- [WheelsLocal.tsx:1-4](file://frontend/components/wheels/WheelsLocal.tsx#L1-L4)

## Performance Considerations
- Hero avoids observer-based entrance motion to keep first paint fast
- Reveal animations are delegated to a shared hook for consistent performance
- Images use priority and responsive sizes where applicable
- Hover effects rely on CSS transitions to minimize JS overhead

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing images: Ensure the hero image path exists under public assets
- Broken links: Verify internal routes for ceramic coating and other services
- Accessibility: Confirm aria attributes and focus styles on interactive elements like FAQ buttons
- Mobile layout: Validate grid breakpoints and text scaling for readability

**Section sources**
- [WheelsHero.tsx:192-201](file://frontend/components/wheels/WheelsHero.tsx#L192-L201)
- [WheelsFaq.tsx:147-178](file://frontend/components/wheels/WheelsFaq.tsx#L147-L178)

## Conclusion
The Wheels & Tyres component group delivers a cohesive, technically accurate narrative that guides users from awareness to informed decisions. Fitment specifications, balancing procedures, and tyre compatibility are consistently emphasized across sections, supported by clear visuals, structured content, and strong calls to action. The result is a user-friendly experience that communicates expertise and trustworthiness for alloy wheel and tyre services in Vijayawada.

[No sources needed since this section summarizes without analyzing specific files]