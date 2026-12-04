# Hero Components

<cite>
**Referenced Files in This Document**
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [CeramicHero.tsx](file://frontend/components/ceramic/CeramicHero.tsx)
- [InteriorHero.tsx](file://frontend/components/interior/InteriorHero.tsx)
- [OffroadHero.tsx](file://frontend/components/offroad/OffroadHero.tsx)
- [PpfHero.tsx](file://frontend/components/ppf/PpfHero.tsx)
- [SoundHero.tsx](file://frontend/components/sound/SoundHero.tsx)
- [TharHero.tsx](file://frontend/components/thar/TharHero.tsx)
- [WheelsHero.tsx](file://frontend/components/wheels/WheelsHero.tsx)
- [Herosection.tsx](file://frontend/components/Herosection.tsx)
- [Herosection.module.css](file://frontend/components/Herosection.module.css)
- [globals.css](file://frontend/app/globals.css)
</cite>

## Update Summary
**Changes Made**
- Updated Enhanced Hero Section Architecture with advanced visual elements and improved CSS styling
- Added comprehensive documentation for the new Herosection component with interactive dial system
- Expanded animation system documentation with new keyframe animations and parallax effects
- Updated responsive layout patterns with mobile-first flat panel design
- Enhanced accessibility considerations for interactive elements and screen readers

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Enhanced Hero Section System](#enhanced-hero-section-system)
7. [Dependency Analysis](#dependency-analysis)
8. [Performance Considerations](#performance-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)
11. [Appendices](#appendices)

## Introduction
This document explains the hero components used across eight service categories: Car Accessories, Ceramic Coating, Interior Upgrades, 4x4 Modification, Paint Protection Film, Sound Proofing, Thar Mods, and Alloy Wheels & Tyres. Each hero follows a consistent structure: breadcrumb navigation, animated eyebrow element, headline typography with shimmer, description text, call-to-action buttons, specification grid, and a visual panel with images and layered animations. The design uses Tailwind utilities, CSS custom properties, and keyframe animations defined centrally. Responsive layout patterns ensure mobile-first readability while expanding into a two-column layout on larger screens. Accessibility is addressed through semantic landmarks, ARIA attributes, meaningful image descriptions, focus-friendly links, and reduced-motion support.

**Updated** Enhanced with advanced interactive elements including dynamic dial navigation, parallax effects, and sophisticated animation systems.

## Project Structure
Each service has its own hero component under `frontend/components/<service>/<Service>Hero.tsx`. All heroes share the same structural pattern and rely on global styles for colors, fonts, animations, and utility classes. The enhanced Herosection component provides a more sophisticated interactive experience with dynamic content switching and advanced visual effects.

```mermaid
graph TB
subgraph "Service Pages"
ACC["Car Accessories Page"]
CER["Ceramic Coating Page"]
INT["Interior Upgrades Page"]
OFF["4x4 Modification Page"]
PPF["Paint Protection Film Page"]
SND["Sound Proofing Page"]
THR["Thar Mods Page"]
WHE["Alloy Wheels & Tyres Page"]
end
subgraph "Standard Hero Components"
HACC["AccessoriesHero.tsx"]
HCER["CeramicHero.tsx"]
HINT["InteriorHero.tsx"]
HOFF["OffroadHero.tsx"]
HPPF["PpfHero.tsx"]
HSND["SoundHero.tsx"]
HTHR["TharHero.tsx"]
HWHE["WheelsHero.tsx"]
end
subgraph "Enhanced Hero System"
HERO["Herosection.tsx<br/>Interactive Dial System"]
HEROCSS["Herosection.module.css<br/>Advanced Styling"]
end
subgraph "Shared Styles"
CSS["globals.css<br/>Colors, Fonts, Animations, Utilities"]
end
ACC --> HACC
CER --> HCER
INT --> HINT
OFF --> HOFF
PPF --> HPPF
SND --> HSND
THR --> HTHR
WHE --> HWHE
HERO --> HEROCSS
HACC --> CSS
HCER --> CSS
HINT --> CSS
HOFF --> CSS
HPPF --> CSS
HSND --> CSS
HTHR --> CSS
HWHE --> CSS
HERO --> CSS
HEROCSS --> CSS
```

**Diagram sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [Herosection.tsx:1-1166](file://frontend/components/Herosection.tsx#L1-L1166)
- [Herosection.module.css:1-1699](file://frontend/components/Herosection.module.css#L1-L1699)
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [Herosection.tsx:1-1166](file://frontend/components/Herosection.tsx#L1-L1166)
- [Herosection.module.css:1-1699](file://frontend/components/Herosection.module.css#L1-L1699)
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)

## Core Components
All eight hero components implement the same core sections:
- Breadcrumb navigation with Home, Services, and current page.
- Eyebrow pill with rotating beam border and pulsing dot.
- Headline using display font, uppercase tracking, and shimmer highlight.
- Short tagline followed by descriptive paragraph.
- Primary and secondary call-to-action buttons with hover effects.
- Specification grid with index, title, and meta label.
- Visual panel containing an image, legibility gradients, light sweep, scanner line, corner brackets, and caption.
- Bottom rail listing service-specific details or checks.

The primary differences are content-specific strings, image paths, and the bottom rail labels. For example, some services show "Supplied and fitted," others "Applied in-house," "Set up in-house," or "Installed in-house."

**Updated** Enhanced with advanced interactive features including dynamic content switching, parallax mouse tracking, and sophisticated animation timing.

**Section sources**
- [AccessoriesHero.tsx:30-272](file://frontend/components/accessories/AccessoriesHero.tsx#L30-L272)
- [CeramicHero.tsx:31-273](file://frontend/components/ceramic/CeramicHero.tsx#L31-L273)
- [InteriorHero.tsx:30-273](file://frontend/components/interior/InteriorHero.tsx#L30-L273)
- [OffroadHero.tsx:31-273](file://frontend/components/offroad/OffroadHero.tsx#L31-L273)
- [PpfHero.tsx:31-266](file://frontend/components/ppf/PpfHero.tsx#L31-L266)
- [SoundHero.tsx:30-273](file://frontend/components/sound/SoundHero.tsx#L30-L273)
- [TharHero.tsx:30-273](file://frontend/components/thar/TharHero.tsx#L30-L273)
- [WheelsHero.tsx:31-274](file://frontend/components/wheels/WheelsHero.tsx#L31-L274)

## Architecture Overview
The hero architecture is component-driven and style-driven:
- Each service hero is a self-contained React component that composes shared UI primitives (links, images, grids).
- Global styles define color tokens, fonts, animation keyframes, and utility classes such as `text-shimmer` and `.beam-ring`.
- Tailwind utilities provide responsive layouts, spacing, typography, and motion classes.
- Animations are pure CSS to avoid observer dependencies above the fold.
- Enhanced Herosection provides advanced interactive features with JavaScript-driven animations and state management.

```mermaid
classDiagram
class AccessoriesHero {
+breadcrumb()
+eyebrow()
+headline()
+description()
+ctas()
+specs()
+visual()
+rail()
}
class CeramicHero
class InteriorHero
class OffroadHero
class PpfHero
class SoundHero
class TharHero
class WheelsHero
class Herosection {
+features[]
+activeIndex
+copyIndex
+geometry
+dialNavigation()
+parallaxEffects()
+autoPlay()
+searchOverlay()
}
AccessoriesHero <|-- CeramicHero
AccessoriesHero <|-- InteriorHero
AccessoriesHero <|-- OffroadHero
AccessoriesHero <|-- PpfHero
AccessoriesHero <|-- SoundHero
AccessoriesHero <|-- TharHero
AccessoriesHero <|-- WheelsHero
class GlobalsCSS {
+colors
+fonts
+animations
+utilities
}
AccessoriesHero --> GlobalsCSS : "uses"
CeramicHero --> GlobalsCSS : "uses"
InteriorHero --> GlobalsCSS : "uses"
OffroadHero --> GlobalsCSS : "uses"
PpfHero --> GlobalsCSS : "uses"
SoundHero --> GlobalsCSS : "uses"
TharHero --> GlobalsCSS : "uses"
WheelsHero --> GlobalsCSS : "uses"
Herosection --> GlobalsCSS : "uses"
Herosection --> HerosectionCSS : "styles"
```

**Diagram sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [Herosection.tsx:1-1166](file://frontend/components/Herosection.tsx#L1-L1166)
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)

## Detailed Component Analysis

### Consistent Hero Structure
Every hero section contains:
- A top-level `<section>` with dark background and padding.
- Ambient background layer with subtle grid, glowing orbs, drifting dots, and a top hairline.
- Breadcrumb inside a `<nav aria-label="Breadcrumb">`.
- Two-column grid on large screens; stacked on small screens.
- Left column: eyebrow pill, headline, tagline, description, CTAs, specs grid.
- Right column: visual card with image, overlays, animations, captions.
- Bottom rail with service-specific tags and a location badge.

**Updated** Enhanced with advanced parallax effects, dynamic content switching, and sophisticated animation timing for smoother transitions.

```mermaid
flowchart TD
Start(["Hero Section"]) --> Breadcrumb["Breadcrumb Navigation"]
Breadcrumb --> Eyebrow["Eyebrow Pill with Beam Ring"]
Eyebrow --> Headline["Headline with Shimmer"]
Headline --> Tagline["Short Tagline"]
Tagline --> Description["Description Paragraph"]
Description --> CTAs["Primary and Secondary Buttons"]
CTAs --> Specs["Specification Grid"]
Specs --> Visual["Visual Card with Image"]
Visual --> Overlays["Legibility Gradients"]
Overlays --> Sweep["Light Sweep Animation"]
Sweep --> Scanner["Scanner Line Animation"]
Scanner --> Brackets["Corner Bracket Animations"]
Brackets --> Caption["Workshop Caption and Location Badge"]
Caption --> Rail["Bottom Service Rail"]
Rail --> Parallax["Parallax Effects"]
Parallax --> End(["End"])
```

**Diagram sources**
- [AccessoriesHero.tsx:30-272](file://frontend/components/accessories/AccessoriesHero.tsx#L30-L272)
- [CeramicHero.tsx:31-273](file://frontend/components/ceramic/CeramicHero.tsx#L31-L273)
- [InteriorHero.tsx:30-273](file://frontend/components/interior/InteriorHero.tsx#L30-L273)
- [OffroadHero.tsx:31-273](file://frontend/components/offroad/OffroadHero.tsx#L31-L273)
- [PpfHero.tsx:31-266](file://frontend/components/ppf/PpfHero.tsx#L31-L266)
- [SoundHero.tsx:30-273](file://frontend/components/sound/SoundHero.tsx#L30-L273)
- [TharHero.tsx:30-273](file://frontend/components/thar/TharHero.tsx#L30-L273)
- [WheelsHero.tsx:31-274](file://frontend/components/wheels/WheelsHero.tsx#L31-L274)

### Breadcrumb Navigation
- Uses semantic `<nav aria-label="Breadcrumb">` with ordered list.
- Links to Home and Services; current page marked with `aria-current="page"`.
- Small, uppercase, tracked text with flame-colored separators.
- Animated entrance via `animate-rise` with staggered delay.

**Section sources**
- [AccessoriesHero.tsx:60-82](file://frontend/components/accessories/AccessoriesHero.tsx#L60-L82)
- [CeramicHero.tsx:61-83](file://frontend/components/ceramic/CeramicHero.tsx#L61-L83)
- [InteriorHero.tsx:60-82](file://frontend/components/interior/InteriorHero.tsx#L60-L82)
- [OffroadHero.tsx:61-83](file://frontend/components/offroad/OffroadHero.tsx#L61-L83)
- [PpfHero.tsx:61-83](file://frontend/components/ppf/PpfHero.tsx#L61-L83)
- [SoundHero.tsx:61-82](file://frontend/components/sound/SoundHero.tsx#L61-L82)
- [TharHero.tsx:61-82](file://frontend/components/thar/TharHero.tsx#L61-L82)
- [WheelsHero.tsx:61-83](file://frontend/components/wheels/WheelsHero.tsx#L61-L83)

### Animated Eyebrow Elements
- Pill-shaped container with `overflow-hidden` and a rotated conic gradient ring.
- Rotating beam border created by `.beam-ring` and `animate-beam`.
- Pulsing dot using `animate-pulse-dot`.
- Staggered entrance via `animate-rise`.

**Section sources**
- [AccessoriesHero.tsx:87-99](file://frontend/components/accessories/AccessoriesHero.tsx#L87-L99)
- [CeramicHero.tsx:88-100](file://frontend/components/ceramic/CeramicHero.tsx#L88-L100)
- [InteriorHero.tsx:87-99](file://frontend/components/interior/InteriorHero.tsx#L87-L99)
- [OffroadHero.tsx:88-100](file://frontend/components/offroad/OffroadHero.tsx#L88-L100)
- [PpfHero.tsx:88-100](file://frontend/components/ppf/PpfHero.tsx#L88-L100)
- [SoundHero.tsx:87-99](file://frontend/components/sound/SoundHero.tsx#L87-L99)
- [TharHero.tsx:87-99](file://frontend/components/thar/TharHero.tsx#L87-L99)
- [WheelsHero.tsx:88-100](file://frontend/components/wheels/WheelsHero.tsx#L88-L100)
- [globals.css:335-344](file://frontend/app/globals.css#L335-L344)

### Headline Typography
- Display font, uppercase, tight leading, and responsive clamp sizing.
- Shimmer effect applied to the main service name using `text-shimmer`.
- City name highlighted with flame color.
- Entrance animation with staggered delay.

**Section sources**
- [AccessoriesHero.tsx:101-111](file://frontend/components/accessories/AccessoriesHero.tsx#L101-L111)
- [CeramicHero.tsx:102-112](file://frontend/components/ceramic/CeramicHero.tsx#L102-L112)
- [InteriorHero.tsx:101-111](file://frontend/components/interior/InteriorHero.tsx#L101-L111)
- [OffroadHero.tsx:102-112](file://frontend/components/offroad/OffroadHero.tsx#L102-L112)
- [PpfHero.tsx:102-112](file://frontend/components/ppf/PpfHero.tsx#L102-L112)
- [SoundHero.tsx:101-111](file://frontend/components/sound/SoundHero.tsx#L101-L111)
- [TharHero.tsx:101-111](file://frontend/components/thar/TharHero.tsx#L101-L111)
- [WheelsHero.tsx:102-113](file://frontend/components/wheels/WheelsHero.tsx#L102-L113)
- [globals.css:304-313](file://frontend/app/globals.css#L304-L313)

### Description Text
- Short tagline with uppercase tracking and flame accent.
- Descriptive paragraph explaining value proposition and fitment approach.
- Responsive font sizes and readable line height.
- Staggered entrance animation.

**Section sources**
- [AccessoriesHero.tsx:113-127](file://frontend/components/accessories/AccessoriesHero.tsx#L113-L127)
- [CeramicHero.tsx:114-128](file://frontend/components/ceramic/CeramicHero.tsx#L114-L128)
- [InteriorHero.tsx:113-128](file://frontend/components/interior/InteriorHero.tsx#L113-L128)
- [OffroadHero.tsx:114-128](file://frontend/components/offroad/OffroadHero.tsx#L114-L128)
- [PpfHero.tsx:114-121](file://frontend/components/ppf/PpfHero.tsx#L114-L121)
- [SoundHero.tsx:113-128](file://frontend/components/sound/SoundHero.tsx#L113-L128)
- [TharHero.tsx:113-128](file://frontend/components/thar/TharHero.tsx#L113-L128)
- [WheelsHero.tsx:115-129](file://frontend/components/wheels/WheelsHero.tsx#L115-L129)

### Call-to-Action Buttons
- Primary button with flame background, shadow, and shine sweep on hover.
- Secondary button with outline and subtle hover state.
- Both include arrow icon with transform on hover.
- Anchor targets point to enquiry or coverage sections.

**Section sources**
- [AccessoriesHero.tsx:129-157](file://frontend/components/accessories/AccessoriesHero.tsx#L129-L157)
- [CeramicHero.tsx:130-158](file://frontend/components/ceramic/CeramicHero.tsx#L130-L158)
- [InteriorHero.tsx:130-158](file://frontend/components/interior/InteriorHero.tsx#L130-L158)
- [OffroadHero.tsx:130-158](file://frontend/components/offroad/OffroadHero.tsx#L130-L158)
- [PpfHero.tsx:123-151](file://frontend/components/ppf/PpfHero.tsx#L123-L151)
- [SoundHero.tsx:130-158](file://frontend/components/sound/SoundHero.tsx#L130-L158)
- [TharHero.tsx:130-158](file://frontend/components/thar/TharHero.tsx#L130-L158)
- [WheelsHero.tsx:131-159](file://frontend/components/wheels/WheelsHero.tsx#L131-L159)

### Specification Grid
- Three-column grid with index, title, and meta label.
- Dividers between columns and borders for structure.
- Staggered entrance animation.
- Content varies per service to reflect relevant categories.

**Section sources**
- [AccessoriesHero.tsx:159-177](file://frontend/components/accessories/AccessoriesHero.tsx#L159-L177)
- [CeramicHero.tsx:160-178](file://frontend/components/ceramic/CeramicHero.tsx#L160-L178)
- [InteriorHero.tsx:160-178](file://frontend/components/interior/InteriorHero.tsx#L160-L178)
- [OffroadHero.tsx:160-178](file://frontend/components/offroad/OffroadHero.tsx#L160-L178)
- [PpfHero.tsx:153-171](file://frontend/components/ppf/PpfHero.tsx#L153-L171)
- [SoundHero.tsx:160-178](file://frontend/components/sound/SoundHero.tsx#L160-L178)
- [TharHero.tsx:160-178](file://frontend/components/thar/TharHero.tsx#L160-L178)
- [WheelsHero.tsx:161-179](file://frontend/components/wheels/WheelsHero.tsx#L161-L179)

### Visual Elements with Images and Animations
- Image uses Next.js `Image` with fill, priority, and responsive sizes.
- Legibility overlays use gradients to improve contrast.
- Light sweep and scanner line add dynamic highlights.
- Corner brackets animate in with staggered delays.
- Caption includes workshop label and city badge with pulsing dot.

**Updated** Enhanced with parallax mouse tracking, smooth transitions, and advanced animation timing for better user experience.

```mermaid
sequenceDiagram
participant User as "User"
participant Hero as "Hero Component"
participant Image as "Next Image"
participant Overlay as "Overlays"
participant Anim as "Animations"
participant Parallax as "Parallax System"
User->>Hero : Load service page
Hero->>Image : Render image with fill and priority
Hero->>Overlay : Apply legibility gradients
Overlay->>Anim : Trigger sweep and scan
Anim-->>Overlay : Animate light sweep and scanner line
Hero->>Anim : Animate corner brackets
Anim-->>Hero : Show bracket frames
Hero->>Parallax : Initialize mouse tracking
Parallax-->>Hero : Update CSS variables
Hero->>User : Present caption and location badge
```

**Diagram sources**
- [AccessoriesHero.tsx:181-246](file://frontend/components/accessories/AccessoriesHero.tsx#L181-L246)
- [CeramicHero.tsx:181-247](file://frontend/components/ceramic/CeramicHero.tsx#L181-L247)
- [InteriorHero.tsx:181-247](file://frontend/components/interior/InteriorHero.tsx#L181-L247)
- [OffroadHero.tsx:181-247](file://frontend/components/offroad/OffroadHero.tsx#L181-L247)
- [PpfHero.tsx:174-239](file://frontend/components/ppf/PpfHero.tsx#L174-L239)
- [SoundHero.tsx:181-247](file://frontend/components/sound/SoundHero.tsx#L181-L247)
- [TharHero.tsx:181-247](file://frontend/components/thar/TharHero.tsx#L181-L247)
- [WheelsHero.tsx:182-247](file://frontend/components/wheels/WheelsHero.tsx#L182-L247)

**Section sources**
- [AccessoriesHero.tsx:181-246](file://frontend/components/accessories/AccessoriesHero.tsx#L181-L246)
- [CeramicHero.tsx:181-247](file://frontend/components/ceramic/CeramicHero.tsx#L181-L247)
- [InteriorHero.tsx:181-247](file://frontend/components/interior/InteriorHero.tsx#L181-L247)
- [OffroadHero.tsx:181-247](file://frontend/components/offroad/OffroadHero.tsx#L181-L247)
- [PpfHero.tsx:174-239](file://frontend/components/ppf/PpfHero.tsx#L174-L239)
- [SoundHero.tsx:181-247](file://frontend/components/sound/SoundHero.tsx#L181-L247)
- [TharHero.tsx:181-247](file://frontend/components/thar/TharHero.tsx#L181-L247)
- [WheelsHero.tsx:182-247](file://frontend/components/wheels/WheelsHero.tsx#L182-L247)

### Bottom Rail
- Lists service-specific items separated by rotated dividers.
- Includes a right-aligned label indicating in-house handling.
- Hidden on small screens except where needed; visible on large screens.

**Section sources**
- [AccessoriesHero.tsx:249-267](file://frontend/components/accessories/AccessoriesHero.tsx#L249-L267)
- [CeramicHero.tsx:250-268](file://frontend/components/ceramic/CeramicHero.tsx#L250-L268)
- [InteriorHero.tsx:250-268](file://frontend/components/interior/InteriorHero.tsx#L250-L268)
- [OffroadHero.tsx:250-268](file://frontend/components/offroad/OffroadHero.tsx#L250-L268)
- [PpfHero.tsx:243-261](file://frontend/components/ppf/PpfHero.tsx#L243-L261)
- [SoundHero.tsx:250-268](file://frontend/components/sound/SoundHero.tsx#L250-L268)
- [TharHero.tsx:250-268](file://frontend/components/thar/TharHero.tsx#L250-L268)
- [WheelsHero.tsx:251-269](file://frontend/components/wheels/WheelsHero.tsx#L251-L269)

## Enhanced Hero Section System

### Interactive Dial Navigation
The enhanced Herosection component introduces a sophisticated five-segment radial dial system that provides interactive navigation between different service categories. The dial features:

- **Dynamic SVG Geometry**: Computed ellipse mathematics create precise positioning along the dome curve
- **Active State Management**: Glowing orange arc segments highlight the currently selected feature
- **Auto-play Functionality**: Automatic rotation through features with configurable dwell time
- **Keyboard Navigation**: Arrow keys and number keys for accessible navigation
- **Touch Support**: Optimized for mobile interaction with proper touch feedback

**Section sources**
- [Herosection.tsx:214-336](file://frontend/components/Herosection.tsx#L214-L336)
- [Herosection.tsx:380-437](file://frontend/components/Herosection.tsx#L380-L437)
- [Herosection.tsx:967-998](file://frontend/components/Herosesection.tsx#L967-L998)

### Advanced Visual Effects
The enhanced system includes sophisticated visual effects that respond to user interaction:

- **Parallax Mouse Tracking**: Subtle movement effects that follow cursor position
- **Smooth Transitions**: Cubic-bezier easing functions for natural-feeling animations
- **Layered Depth**: Multiple z-index layers creating depth perception
- **Responsive Scaling**: Dynamic sizing based on viewport dimensions
- **Performance Optimization**: GPU-accelerated transforms and will-change hints

**Section sources**
- [Herosection.tsx:487-526](file://frontend/components/Herosection.tsx#L487-L526)
- [Herosection.module.css:47-54](file://frontend/components/Herosection.module.css#L47-L54)
- [Herosection.module.css:151-153](file://frontend/components/Herosection.module.css#L151-L153)

### Mobile-First Flat Panel Design
Below 960px, the system switches from the elliptical dome to a rectangular panel layout:

- **Straight Tab Row**: Five horizontal tabs replace the radial dial
- **Optimized Touch Targets**: Minimum 44px touch targets for accessibility
- **Simplified Animations**: Reduced complexity for better mobile performance
- **Adaptive Typography**: Responsive font scaling for readability
- **Hidden Labels**: Compact presentation on smaller screens

**Section sources**
- [Herosection.module.css:1448-1699](file://frontend/components/Herosection.module.css#L1448-L1699)

### Search and Navigation Overlay
The enhanced system includes a comprehensive search overlay with:

- **Real-time Filtering**: Instant search results as users type
- **Keyword Matching**: Searches across titles, subtitles, and keywords
- **Modal Presentation**: Full-screen overlay with backdrop blur
- **Accessibility Features**: Proper ARIA attributes and keyboard navigation
- **Result Highlighting**: Visual feedback for matching terms

**Section sources**
- [Herosection.tsx:584-592](file://frontend/components/Herosection.tsx#L584-L592)
- [Herosection.tsx:1088-1162](file://frontend/components/Herosection.tsx#L1088-L1162)
- [Herosection.module.css:1208-1318](file://frontend/components/Herosection.module.css#L1208-L1318)

## Dependency Analysis
- Components depend on Tailwind utilities for layout, spacing, typography, and motion.
- Global CSS defines theme tokens, animation keyframes, and reusable utilities.
- No runtime JavaScript is required for hero animations; they are pure CSS.
- Images are loaded via Next.js optimization with responsive sizing.
- Enhanced Herosection requires additional JavaScript for interactive features and state management.

**Updated** Enhanced with additional dependencies for interactive features including requestAnimationFrame for smooth animations and ResizeObserver for responsive geometry calculations.

```mermaid
graph LR
Tailwind["Tailwind Utilities"] --> Heroes["Hero Components"]
Globals["globals.css"] --> Heroes
NextImage["Next Image"] --> Heroes
ReactJS["React Hooks"] --> Herosection
RequestFrame["requestAnimationFrame"] --> Herosection
ResizeObserver["ResizeObserver"] --> Herosection
Heroes --> Browser["Browser Rendering"]
Herosection --> Browser
```

**Diagram sources**
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [Herosection.tsx:1-1166](file://frontend/components/Herosection.tsx#L1-L1166)

**Section sources**
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-L273)
- [InteriorHero.tsx:1-273](file://frontend/components/interior/InteriorHero.tsx#L1-L273)
- [OffroadHero.tsx:1-273](file://frontend/components/offroad/OffroadHero.tsx#L1-L273)
- [PpfHero.tsx:1-266](file://frontend/components/ppf/PpfHero.tsx#L1-L266)
- [SoundHero.tsx:1-273](file://frontend/components/sound/SoundHero.tsx#L1-L273)
- [TharHero.tsx:1-273](file://frontend/components/thar/TharHero.tsx#L1-L273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-L274)
- [Herosection.tsx:1-1166](file://frontend/components/Herosection.tsx#L1-L1166)

## Performance Considerations
- Animations are pure CSS to avoid JavaScript overhead and observer waits above the fold.
- Use `priority` and `sizes` on images to optimize loading and rendering.
- Avoid heavy transforms on scroll-sensitive elements; keep animations GPU-accelerated where possible.
- Respect `prefers-reduced-motion` to minimize motion for users who prefer it.
- Keep staggered delays short to maintain perceived performance.
- Enhanced system uses requestAnimationFrame for smooth 60fps animations.
- ResizeObserver efficiently handles responsive geometry recalculation.
- Memory cleanup prevents leaks from event listeners and animation frames.

**Updated** Enhanced with advanced performance optimizations including RAF-based animations, efficient memory management, and responsive geometry calculations.

## Troubleshooting Guide
- If animations do not appear, verify that `globals.css` is imported and Tailwind scans the components directory.
- Ensure `animate-*` classes match the keys defined in the theme.
- Check that image paths exist under `/services/` and that Next.js can resolve them.
- Confirm that `aria-label` and `aria-current` are present for accessibility.
- Test reduced-motion behavior to ensure animations are disabled appropriately.
- Verify that JavaScript dependencies are properly loaded for enhanced features.
- Check browser console for any JavaScript errors affecting interactive elements.
- Ensure proper cleanup of event listeners and animation frames in development.

**Updated** Enhanced troubleshooting for interactive features including JavaScript debugging and performance monitoring.

**Section sources**
- [globals.css:1-10](file://frontend/app/globals.css#L1-L10)
- [globals.css:375-383](file://frontend/app/globals.css#L375-L383)
- [AccessoriesHero.tsx:192-199](file://frontend/components/accessories/AccessoriesHero.tsx#L192-L199)
- [CeramicHero.tsx:193-200](file://frontend/components/ceramic/CeramicHero.tsx#L193-L200)
- [InteriorHero.tsx:193-200](file://frontend/components/interior/InteriorHero.tsx#L193-L200)
- [OffroadHero.tsx:193-200](file://frontend/components/offroad/OffroadHero.tsx#L193-L200)
- [PpfHero.tsx:186-193](file://frontend/components/ppf/PpfHero.tsx#L186-L193)
- [SoundHero.tsx:193-200](file://frontend/components/sound/SoundHero.tsx#L193-L200)
- [TharHero.tsx:193-200](file://frontend/components/thar/TharHero.tsx#L193-L200)
- [WheelsHero.tsx:194-201](file://frontend/components/wheels/WheelsHero.tsx#L194-L201)

## Conclusion
The hero components across all eight services follow a unified design system. They combine breadcrumb navigation, animated eyebrow elements, headline typography, description text, call-to-action buttons, specification grids, and visually rich panels with images and animations. The system relies on Tailwind utilities and globally defined CSS custom properties and keyframes. Responsive layouts and accessibility features ensure broad usability. Customizing content per service involves updating strings, images, and bottom rail labels while preserving the established visual language and interaction patterns.

**Updated** Enhanced with advanced interactive features including dynamic dial navigation, parallax effects, and sophisticated animation systems that provide a premium user experience while maintaining accessibility and performance standards.

## Appendices

### Animation System Reference
- Rise: entrance from below with opacity transition.
- Glow: ambient orb scaling and opacity.
- Sweep: diagonal light pass over image.
- Scan: horizontal line moving vertically.
- Orbit: rotation used for beam ring.
- Bracket: corner frame scale-in.
- Drift: floating particles.
- Pulse Dot: pulsing indicator.
- Shimmer: text highlight sweep.
- **Updated** Enhanced with carEntrance, parallax transforms, and smooth transition timing functions.

**Section sources**
- [globals.css:26-47](file://frontend/app/globals.css#L26-L47)
- [globals.css:49-285](file://frontend/app/globals.css#L49-L285)
- [globals.css:304-313](file://frontend/app/globals.css#L304-L313)
- [Herosection.module.css:846-855](file://frontend/components/Herosection.module.css#L846-L855)

### Responsive Layout Patterns
- Mobile-first stacking with single-column copy and visual.
- Large screens switch to a 12-column grid with 7/5 split.
- Bottom rail items wrap and hide non-essential labels on small screens.
- Scroll padding accounts for fixed navbar offset.
- **Updated** Enhanced with flat panel layout below 960px and adaptive typography scaling.

**Section sources**
- [AccessoriesHero.tsx:84-85](file://frontend/components/accessories/AccessoriesHero.tsx#L84-L85)
- [CeramicHero.tsx:85-86](file://frontend/components/ceramic/CeramicHero.tsx#L85-L86)
- [InteriorHero.tsx:84-85](file://frontend/components/interior/InteriorHero.tsx#L84-L85)
- [OffroadHero.tsx:85-86](file://frontend/components/offroad/OffroadHero.tsx#L85-L86)
- [PpfHero.tsx:85-86](file://frontend/components/ppf/PpfHero.tsx#L85-L86)
- [SoundHero.tsx:84-85](file://frontend/components/sound/SoundHero.tsx#L84-L85)
- [TharHero.tsx:84-85](file://frontend/components/thar/TharHero.tsx#L84-L85)
- [WheelsHero.tsx:85-86](file://frontend/components/wheels/WheelsHero.tsx#L85-L86)
- [globals.css:346-349](file://frontend/app/globals.css#L346-L349)
- [Herosection.module.css:1362-1437](file://frontend/components/Herosection.module.css#L1362-L1437)

### Accessibility Considerations
- Semantic landmarks: `<nav aria-label="Breadcrumb">`, `<h1>` for headline.
- Current page indicated with `aria-current="page"`.
- Decorative elements marked `aria-hidden`.
- Meaningful alt text on images describing the scene and location.
- Reduced motion respected via media query.
- **Updated** Enhanced with interactive element accessibility including aria-pressed states, keyboard navigation, and screen reader announcements.

**Section sources**
- [AccessoriesHero.tsx:61-82](file://frontend/components/accessories/AccessoriesHero.tsx#L61-L82)
- [AccessoriesHero.tsx:192-199](file://frontend/components/accessories/AccessoriesHero.tsx#L192-L199)
- [globals.css:375-383](file://frontend/app/globals.css#L375-L383)
- [Herosection.tsx:985-986](file://frontend/components/Herosection.tsx#L985-L986)
- [Herosection.tsx:1091-1092](file://frontend/components/Herosection.tsx#L1091-L1092)

### Customization Examples
- Change service name in eyebrow and headline to match the offering.
- Update description paragraph to reflect unique value propositions.
- Adjust CTA labels and targets for different flows (quote vs appointment vs coverage).
- Replace spec titles and metas to align with service categories.
- Swap image path and alt text to represent the actual service imagery.
- Modify bottom rail items to list relevant checks or zones.
- **Updated** Enhanced with customization options for interactive features including dial configuration, animation timing, and responsive breakpoints.

**Section sources**
- [AccessoriesHero.tsx:4-17](file://frontend/components/accessories/AccessoriesHero.tsx#L4-L17)
- [CeramicHero.tsx:4-17](file://frontend/components/ceramic/CeramicHero.tsx#L4-L17)
- [InteriorHero.tsx:4-17](file://frontend/components/interior/InteriorHero.tsx#L4-L17)
- [OffroadHero.tsx:4-17](file://frontend/components/offroad/OffroadHero.tsx#L4-L17)
- [PpfHero.tsx:4-17](file://frontend/components/ppf/PpfHero.tsx#L4-L17)
- [SoundHero.tsx:4-17](file://frontend/components/sound/SoundHero.tsx#L4-L17)
- [TharHero.tsx:4-17](file://frontend/components/thar/TharHero.tsx#L4-L17)
- [WheelsHero.tsx:4-17](file://frontend/components/wheels/WheelsHero.tsx#L4-L17)
- [Herosection.tsx:42-195](file://frontend/components/Herosection.tsx#L42-L195)