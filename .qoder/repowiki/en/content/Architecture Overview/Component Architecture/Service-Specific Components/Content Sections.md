# Content Sections

<cite>
**Referenced Files in This Document**   
- [page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [AccessoriesIntro.tsx](file://frontend/components/accessories/AccessoriesIntro.tsx)
- [AccessoriesWhat.tsx](file://frontend/components/accessories/AccessoriesWhat.tsx)
- [AccessoriesBenefits.tsx](file://frontend/components/accessories/AccessoriesBenefits.tsx)
- [AccessoriesServices.tsx](file://frontend/components/accessories/AccessoriesServices.tsx)
- [AccessoriesStandards.tsx](file://frontend/components/accessories/AccessoriesStandards.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [globals.css](file://frontend/app/globals.css)
- [services.ts](file://frontend/lib/services.ts)
- [package.json](file://frontend/package.json)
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
This document explains the standard content sections used across service pages: Intro, What, Benefits, Services, and Standards. These sections share a consistent visual language, data-driven structure, Tailwind CSS styling, and scroll-triggered animations. The goal is to help you add new content, customize existing sections, and keep every service page visually and behaviorally consistent.

The car accessories service page composes these sections as self-contained React components. Each component owns its own configuration array, layout, motion, and accessibility attributes. Shared animation behavior comes from a small hook, while global styles define colors, typography, animations, and reduced-motion support.

## Project Structure
Service pages live under `app/services/<service>/page.tsx`. Standard content sections live under `components/<category>/`, where `<category>` matches the service family. For car accessories, the relevant files are under `components/accessories/`.

```mermaid
graph TB
Page["Car Accessories Page<br/>app/services/car-accessories/page.tsx"] --> Hero["AccessoriesHero.tsx"]
Page --> Intro["AccessoriesIntro.tsx"]
Page --> What["AccessoriesWhat.tsx"]
Page --> Benefits["AccessoriesBenefits.tsx"]
Page --> Services["AccessoriesServices.tsx"]
Page --> Standards["AccessoriesStandards.tsx"]
Intro --> Reveal["useReveal.ts"]
What --> Reveal
Benefits --> Reveal
Services --> Reveal
Standards --> Reveal
AllSections["All Sections"] --> GlobalCSS["globals.css"]
```

**Diagram sources**
- [page.tsx:68-86](file://frontend/app/services/car-accessories/page.tsx#L68-L86)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)
- [AccessoriesWhat.tsx:1-237](file://frontend/components/accessories/AccessoriesWhat.tsx#L1-L237)
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-L159)
- [AccessoriesServices.tsx:1-183](file://frontend/components/accessories/AccessoriesServices.tsx#L1-L183)
- [AccessoriesStandards.tsx:1-141](file://frontend/components/accessories/AccessoriesStandards.tsx#L1-L141)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-394](file://frontend/app/globals.css#L1-L394)

**Section sources**
- [page.tsx:63-86](file://frontend/app/services/car-accessories/page.tsx#L63-L86)
- [package.json:11-23](file://frontend/package.json#L11-L23)

## Core Components
The five standard sections follow the same pattern:

| Section | Purpose | Data Shape | Typical Layout | Key Behaviors |
|---|---|---|---|---|
| Intro | Opens the service with context, positioning, and an honesty or safety note | Inline paragraph array | Two-column grid on large screens; stacked on small screens | Scroll reveal for copy blocks; sticky callout card on desktop |
| What | Explains what the category changes in practical terms | Array of effect cards with index, title, copy, and optional icon | Joined hairline wall; 2 columns on tablet, 4 on desktop | Staggered reveal; hover glow and ignition line |
| Benefits | Lists why this service matters | Array of benefit cards with index, title, copy | Responsive card grid | Hover lift, border highlight, rotating icon marker |
| Services | Shows the actual offerings or categories | Array of service plates with index, title, copy, tag | Centered header plus responsive grid | Ghost index number, tag badge, footer rail link |
| Standards | States quality, safety, and process rules | Array of standards with index, title, copy | Hairline grid wall | Minimal hover state; emphasis on clarity over decoration |

Each section:
- Uses a dark ink background with subtle grid and flame-colored ambient glows.
- Applies a shared entrance animation through `useReveal`.
- Uses Tailwind utility classes for spacing, typography, color, borders, and responsive breakpoints.
- Marks decorative elements with `aria-hidden` and uses semantic headings and articles.

**Section sources**
- [AccessoriesIntro.tsx:6-10](file://frontend/components/accessories/AccessoriesIntro.tsx#L6-L10)
- [AccessoriesWhat.tsx:5-107](file://frontend/components/accessories/AccessoriesWhat.tsx#L5-L107)
- [AccessoriesBenefits.tsx:5-36](file://frontend/components/accessories/AccessoriesBenefits.tsx#L5-L36)
- [AccessoriesServices.tsx:5-42](file://frontend/components/accessories/AccessoriesServices.tsx#L5-L42)
- [AccessoriesStandards.tsx:5-31](file://frontend/components/accessories/AccessoriesStandards.tsx#L5-L31)

## Architecture Overview
The service page is a composition layer. It imports the hero and standard sections, renders them in order, and attaches metadata and structured data. The sections themselves do not import each other; they only depend on shared animation and style primitives.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Page as "Car Accessories Page"
participant Intro as "AccessoriesIntro"
participant What as "AccessoriesWhat"
participant Benefits as "AccessoriesBenefits"
participant Services as "AccessoriesServices"
participant Standards as "AccessoriesStandards"
participant Reveal as "useReveal"
participant Styles as "globals.css"
Browser->>Page : Load service page
Page->>Intro : Render intro section
Page->>What : Render what section
Page->>Benefits : Render benefits section
Page->>Services : Render services section
Page->>Standards : Render standards section
Intro->>Reveal : Observe section visibility
What->>Reveal : Observe section visibility
Benefits->>Reveal : Observe section visibility
Services->>Reveal : Observe section visibility
Standards->>Reveal : Observe section visibility
Reveal-->>Styles : Apply animate-rise via CSS
Styles-->>Browser : Provide colors, fonts, keyframes, reduced-motion
```

**Diagram sources**
- [page.tsx:68-86](file://frontend/app/services/car-accessories/page.tsx#L68-L86)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Detailed Component Analysis

### Intro Section
The Intro section introduces the service, sets expectations, and includes an important fitment and safety note. It uses a two-column layout on large screens and a single column on smaller screens. Copy blocks are revealed one by one using staggered delays.

Key responsibilities:
- Establish service identity and location.
- Explain that fitment matters more than product pictures.
- Highlight wiring, mounting, inflation, airbag clearance, and reversibility.
- Provide a contextual link to related upgrades.

```mermaid
flowchart TD
Start(["Intro Section"]) --> Header["Eyebrow + Title"]
Header --> Paragraphs["Paragraph Array"]
Paragraphs --> HonestyNote["Important Callout Card"]
HonestyNote --> RelatedLink["Related Service Link"]
Start --> Motion["useReveal + animate-rise"]
Motion --> Style["Tailwind layout + ambient glow"]
```

**Diagram sources**
- [AccessoriesIntro.tsx:15-157](file://frontend/components/accessories/AccessoriesIntro.tsx#L15-L157)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

**Section sources**
- [AccessoriesIntro.tsx:6-10](file://frontend/components/accessories/AccessoriesIntro.tsx#L6-L10)
- [AccessoriesIntro.tsx:23-157](file://frontend/components/accessories/AccessoriesIntro.tsx#L23-L157)

### What Section
The What section explains four practical categories of accessories: protection, visibility, power/connection, and carrying capacity. It renders a joined hairline wall where each card has an index, icon, title, and short description.

Key responsibilities:
- Frame accessories as functional changes rather than engine changes.
- Group items into understandable categories.
- Use icons to reinforce meaning without heavy imagery.

```mermaid
classDiagram
class EffectCard {
+string index
+string title
+string copy
+ReactNode icon
}
class AccessoriesWhat {
+effects : EffectCard[]
+render()
}
AccessoriesWhat --> EffectCard : "renders"
```

**Diagram sources**
- [AccessoriesWhat.tsx:5-107](file://frontend/components/accessories/AccessoriesWhat.tsx#L5-L107)
- [AccessoriesWhat.tsx:113-236](file://frontend/components/accessories/AccessoriesWhat.tsx#L113-L236)

**Section sources**
- [AccessoriesWhat.tsx:5-107](file://frontend/components/accessories/AccessoriesWhat.tsx#L5-L107)
- [AccessoriesWhat.tsx:121-236](file://frontend/components/accessories/AccessoriesWhat.tsx#L121-L236)

### Benefits Section
The Benefits section lists six reasons to invest in accessories. Each benefit card contains an index, title, and copy. The layout is a responsive grid that adapts from one column on mobile to three columns on desktop.

Key responsibilities:
- Communicate practical value: fit, cleanliness, safety, charging, load capacity, resale value.
- Keep descriptions concise and grounded in daily use.
- Use hover states to emphasize interactivity without JavaScript-heavy effects.

```mermaid
flowchart TD
Start(["Benefits Section"]) --> Grid["Responsive Benefit Cards"]
Grid --> Card["Index + Icon + Title + Copy"]
Card --> Hover["Hover Lift + Border + Sheen"]
Start --> Motion["Staggered Reveal"]
```

**Diagram sources**
- [AccessoriesBenefits.tsx:5-36](file://frontend/components/accessories/AccessoriesBenefits.tsx#L5-L36)
- [AccessoriesBenefits.tsx:50-156](file://frontend/components/accessories/AccessoriesBenefits.tsx#L50-L156)

**Section sources**
- [AccessoriesBenefits.tsx:5-36](file://frontend/components/accessories/AccessoriesBenefits.tsx#L5-L36)
- [AccessoriesBenefits.tsx:50-156](file://frontend/components/accessories/AccessoriesBenefits.tsx#L50-L156)

### Services Section
The Services section presents the accessory categories offered. Each plate includes an index, title, copy, and tag such as Mats, Seats, Safety, Power, Carrying, or Storage. A footer rail communicates that items are supplied, fitted, and tested in-house, and links to the enquiry form.

Key responsibilities:
- Show the full range of accessories.
- Encourage incremental purchases.
- Connect users to availability checks and enquiries.

```mermaid
classDiagram
class ServicePlate {
+string index
+string title
+string copy
+string tag
}
class AccessoriesServices {
+areas : ServicePlate[]
+render()
}
AccessoriesServices --> ServicePlate : "renders"
```

**Diagram sources**
- [AccessoriesServices.tsx:5-42](file://frontend/components/accessories/AccessoriesServices.tsx#L5-L42)
- [AccessoriesServices.tsx:56-180](file://frontend/components/accessories/AccessoriesServices.tsx#L56-L180)

**Section sources**
- [AccessoriesServices.tsx:5-42](file://frontend/components/accessories/AccessoriesServices.tsx#L5-L42)
- [AccessoriesServices.tsx:56-180](file://frontend/components/accessories/AccessoriesServices.tsx#L56-L180)

### Standards Section
The Standards section defines the quality and safety baseline: vehicle-specific fitment, proper wiring and fusing, airbag-safe covers, stock and paperwork, and fitted-and-tested handover.

Key responsibilities:
- Make safety and process explicit.
- Reinforce that installation quality is as important as the product itself.
- Avoid marketing fluff in favor of clear operational promises.

```mermaid
flowchart TD
Start(["Standards Section"]) --> Rules["Numbered Standards"]
Rules --> Rule["Index + Title + Copy"]
Rule --> Quality["Fit + Wiring + Airbags + Paperwork + Testing"]
Start --> Motion["Staggered Reveal"]
```

**Diagram sources**
- [AccessoriesStandards.tsx:5-31](file://frontend/components/accessories/AccessoriesStandards.tsx#L5-L31)
- [AccessoriesStandards.tsx:45-139](file://frontend/components/accessories/AccessoriesStandards.tsx#L45-L139)

**Section sources**
- [AccessoriesStandards.tsx:5-31](file://frontend/components/accessories/AccessoriesStandards.tsx#L5-L31)
- [AccessoriesStandards.tsx:45-139](file://frontend/components/accessories/AccessoriesStandards.tsx#L45-L139)

## Dependency Analysis
The following diagram shows how the service page depends on components, which in turn depend on shared animation and global styles.

```mermaid
graph LR
Page["page.tsx"] --> Intro["AccessoriesIntro.tsx"]
Page --> What["AccessoriesWhat.tsx"]
Page --> Benefits["AccessoriesBenefits.tsx"]
Page --> Services["AccessoriesServices.tsx"]
Page --> Standards["AccessoriesStandards.tsx"]
Intro --> Reveal["useReveal.ts"]
What --> Reveal
Benefits --> Reveal
Services --> Reveal
Standards --> Reveal
All["All Components"] --> CSS["globals.css"]
CSS --> Theme["Tailwind theme + animations"]
```

**Diagram sources**
- [page.tsx:1-16](file://frontend/app/services/car-accessories/page.tsx#L1-L16)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-48](file://frontend/app/globals.css#L1-L48)

**Section sources**
- [page.tsx:1-16](file://frontend/app/services/car-accessories/page.tsx#L1-L16)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [globals.css:12-48](file://frontend/app/globals.css#L12-L48)

## Performance Considerations
- Animation strategy favors CSS. The `useReveal` hook flips a boolean once when the section enters the viewport, then relies on CSS animations and per-item delays.
- Reduced motion is respected. When `prefers-reduced-motion: reduce` is active, the hook immediately marks the section shown, avoiding unnecessary observer work.
- Global animations are defined in CSS variables and keyframes, keeping runtime logic minimal.
- Images in the hero use Next.js image handling with priority loading for above-the-fold content.
- Tailwind utilities are scanned explicitly so custom classes remain available during development.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

### Animations Do Not Trigger
- Check whether the section is inside the viewport when the page loads. If it is already visible, `useReveal` reveals it immediately.
- Verify that `IntersectionObserver` is available. If not, the hook falls back to showing the section right away.
- Confirm that `prefers-reduced-motion` is not unexpectedly disabling motion. In reduced-motion mode, animations are collapsed to near-zero duration.

**Section sources**
- [useReveal.ts:16-48](file://frontend/components/useReveal.ts#L16-L48)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

### Tailwind Classes Are Missing
- Ensure the project uses Tailwind v4 and that source directories are scanned.
- Confirm that `@source "../app"`, `@source "../components"`, and `@source "../lib"` are present in the global stylesheet.
- Restart the dev server if a file was added after the server started.

**Section sources**
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [package.json:14-32](file://frontend/package.json#L14-L32)

### Content Does Not Update After Editing
- Remember that each section reads its own local configuration array. Editing another section will not change this one.
- For cross-page navigation consistency, update the shared service links in `lib/services.ts` when adding or renaming service routes.

**Section sources**
- [AccessoriesIntro.tsx:6-10](file://frontend/components/accessories/AccessoriesIntro.tsx#L6-L10)
- [AccessoriesWhat.tsx:5-107](file://frontend/components/accessories/AccessoriesWhat.tsx#L5-L107)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)

### Accessibility Issues
- Decorative SVGs and animated backgrounds should use `aria-hidden`.
- Headings should remain semantic (`h1` for page hero, `h2` for section titles).
- Links must have readable labels and visible focus states.
- Avoid relying solely on color to convey meaning; use text, icons, or labels alongside color.

**Section sources**
- [AccessoriesHero.tsx:61-81](file://frontend/components/accessories/AccessoriesHero.tsx#L61-L81)
- [AccessoriesIntro.tsx:30-36](file://frontend/components/accessories/AccessoriesIntro.tsx#L30-L36)
- [AccessoriesWhat.tsx:181-231](file://frontend/components/accessories/AccessoriesWhat.tsx#L181-L231)

## Conclusion
The standard content sections are intentionally uniform: each section owns its data, uses shared motion behavior, and follows the same visual system. To maintain consistency:
- Add content by editing the local configuration array in the target section.
- Keep copy concise, practical, and focused on fitment, safety, and real-world use.
- Preserve the section’s layout structure and motion pattern unless there is a strong reason to change it.
- Use Tailwind utilities consistently and rely on the global theme for colors, fonts, and animations.
- Respect reduced motion and accessibility attributes when modifying markup.

[No sources needed since this section summarizes without analyzing specific files]