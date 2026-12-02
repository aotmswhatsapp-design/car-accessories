# Interior Upgrades Components

<cite>
**Referenced Files in This Document**   
- [page.tsx](file://frontend/app/services/interior-upgrades/page.tsx)
- [InteriorHero.tsx](file://frontend/components/interior/InteriorHero.tsx)
- [InteriorIntro.tsx](file://frontend/components/interior/InteriorIntro.tsx)
- [InteriorWhat.tsx](file://frontend/components/interior/InteriorWhat.tsx)
- [InteriorBenefits.tsx](file://frontend/components/interior/InteriorBenefits.tsx)
- [InteriorServices.tsx](file://frontend/components/interior/InteriorServices.tsx)
- [InteriorStandards.tsx](file://frontend/components/interior/InteriorStandards.tsx)
- [InteriorProcess.tsx](file://frontend/components/interior/InteriorProcess.tsx)
- [InteriorCompare.tsx](file://frontend/components/interior/InteriorCompare.tsx)
- [InteriorFit.tsx](file://frontend/components/interior/InteriorFit.tsx)
- [InteriorCare.tsx](file://frontend/components/interior/InteriorCare.tsx)
- [InteriorFaq.tsx](file://frontend/components/interior/InteriorFaq.tsx)
- [InteriorLocal.tsx](file://frontend/components/interior/InteriorLocal.tsx)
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
This document explains the Interior Upgrades component group for Hunterz Car Accessories. It covers all 12 interior-specific sections: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, and Local. The components communicate interior transformation through material upgrades, comfort enhancements, safety checks, and aesthetic improvements such as ambient lighting and trim repair.

The page is a Next.js service page that composes these components into a single scrollable experience. Each section uses consistent styling language: dark ink backgrounds, flame accent colors, hairline borders, reveal-on-scroll animations, and clear calls to action leading to an enquiry form.

## Project Structure
The Interior Upgrades page is assembled by importing and rendering each component in order. The page also sets metadata, structured data, and navigation wrappers.

```mermaid
graph TB
Page["Interior Upgrades Page<br/>frontend/app/services/interior-upgrades/page.tsx"] --> Navbar["Navbar"]
Page --> Footer["Footer"]
Page --> Enquiry["Enquiry Form"]
Page --> Hero["InteriorHero"]
Page --> Intro["InteriorIntro"]
Page --> What["InteriorWhat"]
Page --> Benefits["InteriorBenefits"]
Page --> Services["InteriorServices"]
Page --> Standards["InteriorStandards"]
Page --> Process["InteriorProcess"]
Page --> Compare["InteriorCompare"]
Page --> Fit["InteriorFit"]
Page --> Care["InteriorCare"]
Page --> Faq["InteriorFaq"]
Page --> Local["InteriorLocal"]
```

**Diagram sources**
- [page.tsx:1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)

**Section sources**
- [page.tsx:1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)

## Core Components
The 12 components follow a shared structure:
- A client-side component using `useReveal` for scroll-triggered entrance animations.
- A dark background with subtle grid patterns and glowing flame accents.
- A header area with eyebrow label, headline, and supporting copy.
- A content area presenting cards, lists, or steps.
- A footer rail with a call to action pointing to the enquiry form.

Key responsibilities:
- **Hero**: Above-the-fold introduction, breadcrumb, cabin image, and primary CTAs.
- **Intro**: Comfort philosophy and safety note about airbags, wiring, and reversible work.
- **What**: Four upgrade effects: seating comfort, surfaces and wear, noise and heat, ambience and convenience.
- **Benefits**: Six reasons to upgrade the interior.
- **Services**: Six service categories including seat covers, foam shaping, ambient lighting, mats, roof lining, and detail wraps.
- **Standards**: Five quality standards covering airbag compatibility, materials, pattern cutting, electrical safety, and final fit.
- **Process**: Six-stage workflow from consultation to handover.
- **Compare**: Side-by-side explanation of seat covers versus re-upholstery.
- **Fit**: Use-case tiles for different driving lifestyles.
- **Care**: Five maintenance habits for long-lasting interiors.
- **FAQ**: Accordion-style answers to common questions.
- **Local**: Vijayawada-focused SEO copy, related services, and closing CTA band.

**Section sources**
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [InteriorIntro.tsx:1-158](file://frontend/components/interior/InteriorIntro.tsx#L1-L158)
- [InteriorWhat.tsx:1-239](file://frontend/components/interior/InteriorWhat.tsx#L1-L239)
- [InteriorBenefits.tsx:1-159](file://frontend/components/interior/InteriorBenefits.tsx#L1-L159)
- [InteriorServices.tsx:1-183](file://frontend/components/interior/InteriorServices.tsx#L1-L183)
- [InteriorStandards.tsx:1-141](file://frontend/components/interior/InteriorStandards.tsx#L1-L141)
- [InteriorProcess.tsx:1-160](file://frontend/components/interior/InteriorProcess.tsx#L1-L160)
- [InteriorCompare.tsx:1-268](file://frontend/components/interior/InteriorCompare.tsx#L1-L268)
- [InteriorFit.tsx:1-135](file://frontend/components/interior/InteriorFit.tsx#L1-L135)
- [InteriorCare.tsx:1-164](file://frontend/components/interior/InteriorCare.tsx#L1-L164)
- [InteriorFaq.tsx:1-204](file://frontend/components/interior/InteriorFaq.tsx#L1-L204)
- [InteriorLocal.tsx:1-218](file://frontend/components/interior/InteriorLocal.tsx#L1-L218)

## Architecture Overview
The page composes a linear narrative:
1. Hero introduces the service and location.
2. Intro frames comfort and safety.
3. What explains the impact of interior changes.
4. Benefits justifies the investment.
5. Services lists concrete offerings.
6. Standards communicates quality expectations.
7. Process shows how work is done.
8. Compare helps choose between covers and re-upholstery.
9. Fit maps solutions to user types.
10. Care extends value after installation.
11. FAQ resolves doubts.
12. Local reinforces Vijayawada presence and related services.

```mermaid
flowchart TD
Start["Page Load"] --> Hero["Hero"]
Hero --> Intro["Intro"]
Intro --> What["What Changes"]
What --> Benefits["Why Upgrade"]
Benefits --> Services["Service Offerings"]
Services --> Standards["Quality Standards"]
Standards --> Process["Work Process"]
Process --> Compare["Covers vs Re-Upholstery"]
Compare --> Fit["Who It Suits"]
Fit --> Care["Aftercare"]
Care --> Faq["FAQ"]
Faq --> Local["Local SEO & CTA"]
Local --> End["Enquiry Form"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### InteriorHero
The hero establishes brand tone, location, and primary actions. It includes:
- Breadcrumb navigation.
- Eyebrow label emphasizing “Interior Upgrades in Vijayawada.”
- Headline and short tagline.
- Two CTAs: plan your interior and book an appointment.
- Spec row for seats, trim, and ambient light.
- Cabin image with overlay effects and framing brackets.
- Detail rail listing materials and “fitted in-house” messaging.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Hero as "InteriorHero"
participant Enquiry as "Enquiry Form"
participant WhatsApp as "WhatsApp Link"
User->>Hero : Scroll to top
Hero->>User : Show headline, image, specs
User->>Hero : Click "Plan Your Interior"
Hero->>Enquiry : Anchor to #enquiry
User->>Hero : Click "Book an Appointment"
Hero->>Enquiry : Anchor to #enquiry
User->>Hero : Click WhatsApp link
Hero->>WhatsApp : Open chat
```

**Diagram sources**
- [InteriorHero.tsx:60-158](file://frontend/components/interior/InteriorHero.tsx#L60-L158)
- [InteriorHero.tsx:191-245](file://frontend/components/interior/InteriorHero.tsx#L191-L245)

**Section sources**
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)

### InteriorIntro
The intro section explains why interior comfort matters and highlights safety constraints:
- Emphasizes seat fit, surface cleanliness, and non-glaring lighting.
- Notes that interior parts wear first and replacement improves daily comfort.
- Includes an important safety note about side airbags, seat-mounted controls, fused electrical additions, reversibility, and documentation.
- Cross-links to paint protection film.

```mermaid
flowchart TD
Start["Read Intro Copy"] --> SafetyNote["Safety Note"]
SafetyNote --> Airbags["Airbags & Sensors Must Work"]
SafetyNote --> Wiring["Electrical Additions Must Be Fused"]
SafetyNote --> Reversible["Good Interiors Are Reversible"]
SafetyNote --> Documentation["Work Should Be Documented"]
SafetyNote --> PaintProtection["Cross-link to Paint Protection Film"]
```

**Diagram sources**
- [InteriorIntro.tsx:125-150](file://frontend/components/interior/InteriorIntro.tsx#L125-L150)

**Section sources**
- [InteriorIntro.tsx:1-158](file://frontend/components/interior/InteriorIntro.tsx#L1-L158)

### InteriorWhat
The what section presents four upgrade effects:
- Seating comfort: covers, foam, and shaping.
- Surfaces and wear: material choice under sun and load.
- Noise and heat: lining, mats, and damping.
- Ambience and convenience: lighting, mats, and trim details.

```mermaid
classDiagram
class Effect {
+string index
+string title
+string copy
+icon
}
class SeatingComfort {
+title "Seating Comfort"
+copy "Covers, foam and shaping decide support."
}
class SurfacesWear {
+title "Surfaces & Wear"
+copy "Material choice decides long-term look."
}
class NoiseHeat {
+title "Noise & Heat"
+copy "Lining, mats and damping reduce drone and soak."
}
class AmbienceConvenience {
+title "Ambience & Convenience"
+copy "Lighting, mats and trim details improve cabin feel."
}
Effect <|-- SeatingComfort
Effect <|-- SurfacesWear
Effect <|-- NoiseHeat
Effect <|-- AmbienceConvenience
```

**Diagram sources**
- [InteriorWhat.tsx:5-109](file://frontend/components/interior/InteriorWhat.tsx#L5-L109)

**Section sources**
- [InteriorWhat.tsx:1-239](file://frontend/components/interior/InteriorWhat.tsx#L1-L239)

### InteriorBenefits
The benefits section lists six outcomes:
- Comfort on long drives.
- Surfaces that stay clean.
- Less noise and heat.
- A cabin that feels newer.
- Better resale appeal.
- Work you can reverse.

```mermaid
flowchart TD
BenefitStart["Upgrade Decision"] --> LongDrive["Long Drive Comfort"]
BenefitStart --> CleanSurfaces["Clean Surfaces"]
BenefitStart --> LessNoise["Less Noise & Heat"]
BenefitStart --> NewerFeel["Newer Cabin Feel"]
BenefitStart --> Resale["Better Resale Appeal"]
BenefitStart --> Reversible["Reversible Work"]
```

**Diagram sources**
- [InteriorBenefits.tsx:5-36](file://frontend/components/interior/InteriorBenefits.tsx#L5-L36)

**Section sources**
- [InteriorBenefits.tsx:1-159](file://frontend/components/interior/InteriorBenefits.tsx#L1-L159)

### InteriorServices
The services section defines six interior modification categories:
- Seat covers and upholstery.
- Foam padding and shaping.
- Ambient and cabin lighting.
- Floor mats and boot lining.
- Roof lining and trim repair.
- Steering and detail wraps.

```mermaid
flowchart TD
ServiceStart["Interior Services"] --> Covers["Seat Covers & Upholstery"]
ServiceStart --> Foam["Foam Padding & Shaping"]
ServiceStart --> Lighting["Ambient & Cabin Lighting"]
ServiceStart --> Mats["Floor Mats & Boot Lining"]
ServiceStart --> Trim["Roof Lining & Trim Repair"]
ServiceStart --> Details["Steering & Detail Wraps"]
```

**Diagram sources**
- [InteriorServices.tsx:5-42](file://frontend/components/interior/InteriorServices.tsx#L5-L42)

**Section sources**
- [InteriorServices.tsx:1-183](file://frontend/components/interior/InteriorServices.tsx#L1-L183)

### InteriorStandards
The standards section communicates five quality expectations:
- Airbag and sensor compatibility.
- Material selection based on use and environment.
- Pattern cutting and precise fit.
- Electrical safety for lighting and accessories.
- Final fit and finish before handover.

```mermaid
flowchart TD
StandardStart["Quality Standards"] --> Airbag["Airbag & Sensor Compatibility"]
StandardStart --> Material["Material Selection"]
StandardStart --> Cut["Pattern Cutting & Fit"]
StandardStart --> Electrical["Electrical Safety"]
StandardStart --> Finish["Final Fit & Finish"]
```

**Diagram sources**
- [InteriorStandards.tsx:5-31](file://frontend/components/interior/InteriorStandards.tsx#L5-L31)

**Section sources**
- [InteriorStandards.tsx:1-141](file://frontend/components/interior/InteriorStandards.tsx#L1-L141)

### InteriorProcess
The process section outlines six stages:
- Consultation.
- Material choice.
- Preparation.
- Cutting and fitting.
- Fit checks.
- Handover.

```mermaid
flowchart TD
Step01["01 Consultation"] --> Step02["02 Material Choice"]
Step02 --> Step03["03 Preparation"]
Step03 --> Step04["04 Cutting & Fitting"]
Step04 --> Step05["05 Fit Checks"]
Step05 --> Step06["06 Handover"]
```

**Diagram sources**
- [InteriorProcess.tsx:5-36](file://frontend/components/interior/InteriorProcess.tsx#L5-L36)

**Section sources**
- [InteriorProcess.tsx:1-160](file://frontend/components/interior/InteriorProcess.tsx#L1-L160)

### InteriorCompare
The compare section explains when to choose seat covers versus re-upholstery:
- Covers are reversible, quick, protective, limited in shaping, and suitable when seats are still sound.
- Re-upholstery replaces original covers, reshapes foam, allows custom seams and stitching, takes longer and costs more, and suits worn or sagging seats.

```mermaid
flowchart TD
Decision["Seat Condition"] --> Good["Seats Firm & Clean"]
Decision --> Worn["Seats Flattened or Torn"]
Good --> Covers["Choose Seat Covers"]
Worn --> Reup["Choose Re-Upholstery"]
```

**Diagram sources**
- [InteriorCompare.tsx:6-20](file://frontend/components/interior/InteriorCompare.tsx#L6-L20)
- [InteriorCompare.tsx:248-252](file://frontend/components/interior/InteriorCompare.tsx#L248-L252)

**Section sources**
- [InteriorCompare.tsx:1-268](file://frontend/components/interior/InteriorCompare.tsx#L1-L268)

### InteriorFit
The fit section maps interior upgrades to five user profiles:
- Daily commuters.
- Family cars and SUVs.
- Touring and highway cars.
- Executive and chauffeur use.
- Older cars needing a refresh.

```mermaid
flowchart TD
ProfileStart["Use Case"] --> Commuter["Daily Commuters"]
ProfileStart --> Family["Family Cars & SUVs"]
ProfileStart --> Touring["Touring & Highway Cars"]
ProfileStart --> Executive["Executive & Chauffeur Use"]
ProfileStart --> Older["Older Cars Needing Refresh"]
```

**Diagram sources**
- [InteriorFit.tsx:5-31](file://frontend/components/interior/InteriorFit.tsx#L5-L31)

**Section sources**
- [InteriorFit.tsx:1-135](file://frontend/components/interior/InteriorFit.tsx#L1-L135)

### InteriorCare
The care section provides five maintenance habits:
- Wipe surfaces gently.
- Park in the shade.
- Vacuum mats and under seats.
- Blot spills immediately.
- Report rattles early.

```mermaid
flowchart TD
HabitStart["Maintenance Habits"] --> Wipe["Wipe Surfaces Gently"]
HabitStart --> Shade["Park in the Shade"]
HabitStart --> Vacuum["Vacuum Mats & Under Seats"]
HabitStart --> Spills["Blot Spills Immediately"]
HabitStart --> Rattles["Report Rattles Early"]
```

**Diagram sources**
- [InteriorCare.tsx:5-31](file://frontend/components/interior/InteriorCare.tsx#L5-L31)

**Section sources**
- [InteriorCare.tsx:1-164](file://frontend/components/interior/InteriorCare.tsx#L1-L164)

### InteriorFaq
The FAQ section answers eight common questions:
- Duration of interior upgrades.
- Airbag compatibility with seat covers.
- Keeping original seats while customizing.
- Best material for Indian conditions.
- Battery drain from ambient lighting.
- Matching interior to exterior color.
- Repairing worn trim and roof lining.
- Preventing rattles after work.

```mermaid
flowchart TD
Question["Common Questions"] --> Time["How long does it take?"]
Question --> Airbag["Will seat covers affect airbags?"]
Question --> Original["Can I keep original seats?"]
Question --> Material["Which material is best for India?"]
Question --> Battery["Will ambient lighting drain battery?"]
Question --> Color["Can I match interior to exterior?"]
Question --> Repair["Do you repair trim and roof lining?"]
Question --> Rattle["Will the interior rattle after work?"]
```

**Diagram sources**
- [InteriorFaq.tsx:6-47](file://frontend/components/interior/InteriorFaq.tsx#L6-L47)

**Section sources**
- [InteriorFaq.tsx:1-204](file://frontend/components/interior/InteriorFaq.tsx#L1-L204)

### InteriorLocal
The local section reinforces Vijayawada presence, summarizes service scope, links related services, and closes with strong CTAs:
- Plan your interior.
- WhatsApp Hunterz.
- Call the shop.

```mermaid
flowchart TD
LocalStart["Local Section"] --> Copy["Vijayawada Interior Upgrades Copy"]
Copy --> Related["Related Services Grid"]
Related --> CTA["Closing CTA Band"]
CTA --> Plan["Plan Your Interior"]
CTA --> WhatsApp["WhatsApp Hunterz"]
CTA --> Call["+91 99598 95500"]
```

**Diagram sources**
- [InteriorLocal.tsx:6-18](file://frontend/components/interior/InteriorLocal.tsx#L6-L18)
- [InteriorLocal.tsx:159-211](file://frontend/components/interior/InteriorLocal.tsx#L159-L211)

**Section sources**
- [InteriorLocal.tsx:1-218](file://frontend/components/interior/InteriorLocal.tsx#L1-L218)

## Dependency Analysis
All interior components except the hero rely on a shared reveal hook for scroll-triggered animations. The page composes them in a fixed order and injects structured data for search engines.

```mermaid
graph LR
Page["page.tsx"] --> H["InteriorHero.tsx"]
Page --> I["InteriorIntro.tsx"]
Page --> W["InteriorWhat.tsx"]
Page --> B["InteriorBenefits.tsx"]
Page --> S["InteriorServices.tsx"]
Page --> SD["InteriorStandards.tsx"]
Page --> P["InteriorProcess.tsx"]
Page --> C["InteriorCompare.tsx"]
Page --> F["InteriorFit.tsx"]
Page --> CA["InteriorCare.tsx"]
Page --> Q["InteriorFaq.tsx"]
Page --> L["InteriorLocal.tsx"]
I --> Hook["useReveal"]
W --> Hook
B --> Hook
S --> Hook
SD --> Hook
P --> Hook
C --> Hook
F --> Hook
CA --> Hook
Q --> Hook
L --> Hook
```

**Diagram sources**
- [page.tsx:1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)
- [InteriorIntro.tsx:1-158](file://frontend/components/interior/InteriorIntro.tsx#L1-L158)
- [InteriorWhat.tsx:1-239](file://frontend/components/interior/InteriorWhat.tsx#L1-L239)
- [InteriorBenefits.tsx:1-159](file://frontend/components/interior/InteriorBenefits.tsx#L1-L159)
- [InteriorServices.tsx:1-183](file://frontend/components/interior/InteriorServices.tsx#L1-L183)
- [InteriorStandards.tsx:1-141](file://frontend/components/interior/InteriorStandards.tsx#L1-L141)
- [InteriorProcess.tsx:1-160](file://frontend/components/interior/InteriorProcess.tsx#L1-L160)
- [InteriorCompare.tsx:1-268](file://frontend/components/interior/InteriorCompare.tsx#L1-L268)
- [InteriorFit.tsx:1-135](file://frontend/components/interior/InteriorFit.tsx#L1-L135)
- [InteriorCare.tsx:1-164](file://frontend/components/interior/InteriorCare.tsx#L1-L164)
- [InteriorFaq.tsx:1-204](file://frontend/components/interior/InteriorFaq.tsx#L1-L204)
- [InteriorLocal.tsx:1-218](file://frontend/components/interior/InteriorLocal.tsx#L1-L218)

**Section sources**
- [page.tsx:1-96](file://frontend/app/services/interior-upgrades/page.tsx#L1-L96)

## Performance Considerations
- Hero avoids observer-based animation so the above-the-fold content renders quickly.
- Other sections use a reveal hook for scroll-triggered motion, keeping initial layout lightweight.
- Images use Next.js optimized image loading with priority where appropriate.
- CSS-only hover effects reduce JavaScript overhead.
- Structured data is injected once at the page level.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- **Airbag concerns**: Ensure seat covers do not block side airbags or seat-mounted controls. Verify compatible seams and openings before installation.
- **Electrical safety**: Ambient lighting must be fused, routed away from moving parts, and switched properly. Test circuits before handover.
- **Rattles after work**: Panels should be refitted with correct clips; foam tape may be used at contact points. Perform a fit-and-finish check with a short drive.
- **Moisture and odor**: Blot spills immediately and allow foam to dry fully to prevent mildew.
- **Material mismatch**: Choose automotive-grade materials suited to climate and usage rather than furnishing cloth.
- **Timeline clarity**: Confirm duration after material and pattern are finalized; shorter jobs like seat covers differ from multi-day re-upholstery or lighting work.

**Section sources**
- [InteriorIntro.tsx:125-130](file://frontend/components/interior/InteriorIntro.tsx#L125-L130)
- [InteriorStandards.tsx:5-31](file://frontend/components/interior/InteriorStandards.tsx#L5-L31)
- [InteriorFaq.tsx:6-47](file://frontend/components/interior/InteriorFaq.tsx#L6-L47)

## Conclusion
The Interior Upgrades component group delivers a complete, safety-first narrative for interior modification services. It balances material upgrades, comfort enhancements, and aesthetic improvements with clear standards, process transparency, and practical care guidance. The consistent design system and structured content make it easy for customers to understand options, choose the right approach, and proceed to an enquiry.

[No sources needed since this section summarizes without analyzing specific files]