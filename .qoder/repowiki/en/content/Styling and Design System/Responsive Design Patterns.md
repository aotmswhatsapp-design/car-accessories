# Responsive Design Patterns

<cite>
**Referenced Files in This Document**
- [globals.css](file://frontend/app/globals.css)
- [layout.tsx](file://frontend/app/layout.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [Commitment.tsx](file://frontend/components/Commitment.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [Experience.tsx](file://frontend/components/Experience.tsx)
- [TrustedBrands.tsx](file://frontend/components/TrustedBrands.tsx)
- [InteriorWhat.tsx](file://frontend/components/interior/InteriorWhat.tsx)
- [postcss.config.mjs](file://postcss.config.mjs)
- [next.config.ts](file://frontend/next.config.ts)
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
This document explains the responsive design approach and mobile-first principles used across the project. It focuses on how the navigation adapts from desktop dropdowns to a mobile hamburger panel, how breakpoints are applied, how scroll behavior is managed, and how spacing, typography, and components adapt from small screens to large ones. It also provides cross-device testing strategies and performance guidance for responsive images and media queries.

## Project Structure
The responsive behavior is primarily implemented through:
- Global CSS and Tailwind utilities for theming, animations, reduced motion, and base styles.
- A Next.js root layout that sets fonts, smooth scrolling, and global body structure.
- A client-side Navbar component that implements both desktop and mobile navigation patterns.
- Shared service link data so the desktop dropdown and mobile accordion stay consistent.
- Floating WhatsApp button with intersection-based visibility logic.
- Feature components using Tailwind breakpoint prefixes for grid, spacing, and typography scaling.

```mermaid
graph TB
Root["Root Layout<br/>fonts, html/body, smooth scroll"] --> Globals["Global Styles<br/>theme, animations, reduced motion"]
Root --> Navbar["Navbar<br/>desktop + mobile nav"]
Root --> WhatsApp["WhatsApp Button<br/>floating chat trigger"]
Navbar --> ServicesData["Service Links Data<br/>shared list"]
Components["Feature Components<br/>grids, spacing, typography"] --> Globals
Components --> Navbar
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)

## Core Components
- Global theme and animations:
  - Colors, fonts, and keyframes are defined in the global stylesheet.
  - Reduced motion preference disables heavy animations for accessibility.
  - Scroll padding ensures anchor jumps clear the fixed header.
- Root layout:
  - Applies Google fonts via variables.
  - Enables smooth scrolling globally.
  - Wraps application content and floating WhatsApp button.
- Navbar:
  - Fixed header with transparent-to-solid transition on scroll.
  - Desktop: horizontal links with hover/focus-driven services dropdown.
  - Mobile: hamburger button reveals a full-height slide-in panel with an accordion for services.
  - Body scroll lock while the mobile panel is open; Escape closes it.
  - Active section highlighting on the landing page.
  - Custom anchor navigation that releases scroll lock before scrolling.
- Service links:
  - Single source of truth for eight service categories shared by both desktop and mobile menus.
- WhatsApp button:
  - Floating action button that opens a pre-filled chat.
  - Uses IntersectionObserver to hide when footer sentinel is visible.

**Section sources**
- [globals.css:12-359](file://frontend/app/globals.css#L12-L359)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Architecture Overview
Responsive behavior is achieved through a combination of Tailwind’s breakpoint classes and targeted JavaScript for interactive states. The navbar is the central responsive control point, coordinating:
- Visibility toggling between desktop links and mobile panel.
- Dropdown vs. accordion presentation for services.
- Scroll state and active section detection.
- Accessibility attributes for expanded panels and focus management.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar"
participant DOM as "Document"
participant Window as "Window"
User->>Nav : Click hamburger (mobile)
Nav->>DOM : Set body overflow hidden
Nav->>Nav : Toggle mobile panel open
User->>Nav : Press Escape
Nav->>DOM : Restore body overflow
Nav->>Nav : Close mobile panel
User->>Nav : Hover Services (desktop)
Nav->>Nav : Open dropdown
User->>Nav : Move pointer away
Nav->>Nav : Delayed close dropdown
User->>Nav : Click anchor link
Nav->>DOM : Release scroll lock
Nav->>Window : Smooth scroll to section
Nav->>Nav : Update active section
```

**Diagram sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

## Detailed Component Analysis

### Navigation System: Breakpoints, Dropdowns, and Hamburger Panel
- Breakpoint usage:
  - Mobile-only elements use `lg:hidden` to hide at the large breakpoint.
  - Desktop-only elements use `hidden lg:flex` to show at the large breakpoint.
  - The mobile panel uses `h-[calc(100svh-68px)]` to fill available viewport height minus the fixed header.
- Desktop dropdown:
  - Triggered by hover and focus; closed after a short delay to allow interaction.
  - Keyboard Escape closes the dropdown.
  - Pointer-down outside closes the dropdown.
  - Contains a two-column grid of service cards with current-page highlighting.
- Mobile panel:
  - Hamburger button toggles the panel and locks body scroll.
  - Services section becomes an accordion with expand/collapse animation.
  - Anchor clicks release scroll lock, close the panel, and smoothly scroll to the target section.
  - Active section highlighting mirrors desktop behavior on the landing page.

```mermaid
flowchart TD
Start(["Open Mobile Menu"]) --> LockScroll["Lock body scroll"]
LockScroll --> ShowPanel["Show mobile panel"]
ShowPanel --> Interact{"User Interaction"}
Interact --> |Click anchor| Release["Release scroll lock"]
Release --> ClosePanel["Close panel"]
ClosePanel --> ScrollTo["Smooth scroll to section"]
Interact --> |Press Escape| ClosePanel
Interact --> |Toggle services| Accordion["Toggle services accordion"]
Accordion --> Interact
```

**Diagram sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:459-487](file://frontend/components/Navbar.tsx#L459-L487)
- [Navbar.tsx:491-659](file://frontend/components/Navbar.tsx#L491-L659)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)

### Breakpoint Strategy and Container Usage
- Breakpoints observed in components:
  - Small screens: default styles.
  - `sm:` for tablets and larger phones.
  - `lg:` for laptops and desktops.
  - `xl:` for extra-large screens.
- Grid adaptation:
  - Single column on mobile, multi-column grids on larger screens.
  - Example components use `sm:grid-cols-*` and `lg:grid-cols-*` to reflow content.
- Spacing and typography:
  - Text sizes scale up with `sm:text-*` and `lg:` variants.
  - Padding and gaps increase with `sm:` and `lg:` utilities.
- Container widths:
  - Components wrap content in `max-w-7xl` containers with responsive horizontal padding (`px-6 lg:px-10`).

```mermaid
classDiagram
class Commitment {
"+responsive grid"
"+text scaling sm/lg"
}
class Enquiry {
"+form input scaling"
"+section grid lg"
}
class Experience {
"+hero text clamp"
"+grid columns lg"
}
class TrustedBrands {
"+grid layout lg"
}
class InteriorWhat {
"+effects grid sm/lg"
}
Commitment --> Tailwind : "uses breakpoints"
Enquiry --> Tailwind : "uses breakpoints"
Experience --> Tailwind : "uses breakpoints"
TrustedBrands --> Tailwind : "uses breakpoints"
InteriorWhat --> Tailwind : "uses breakpoints"
```

**Diagram sources**
- [Commitment.tsx:60-201](file://frontend/components/Commitment.tsx#L60-L201)
- [Enquiry.tsx:140-236](file://frontend/components/Enquiry.tsx#L140-L236)
- [Experience.tsx:41-133](file://frontend/components/Experience.tsx#L41-L133)
- [TrustedBrands.tsx:72-75](file://frontend/components/TrustedBrands.tsx#L72-L75)
- [InteriorWhat.tsx:183-197](file://frontend/components/interior/InteriorWhat.tsx#L183-L197)

**Section sources**
- [Commitment.tsx:60-201](file://frontend/components/Commitment.tsx#L60-L201)
- [Enquiry.tsx:140-236](file://frontend/components/Enquiry.tsx#L140-L236)
- [Experience.tsx:41-133](file://frontend/components/Experience.tsx#L41-L133)
- [TrustedBrands.tsx:72-75](file://frontend/components/TrustedBrands.tsx#L72-L75)
- [InteriorWhat.tsx:183-197](file://frontend/components/interior/InteriorWhat.tsx#L183-L197)

### Mobile Panel Implementation: Body Scroll Lock and Touch Interactions
- Body scroll lock:
  - When the mobile panel opens, body overflow is set to hidden.
  - On close or route change, previous overflow value is restored.
- Touch interactions:
  - Hamburger button toggles the panel.
  - Services accordion toggles within the panel.
  - Anchor clicks inside the panel release scroll lock and navigate smoothly.
- Accessibility:
  - `aria-expanded`, `aria-controls`, and `inert` manage focus and interactivity.
  - Escape key closes both dropdown and mobile panel.

```mermaid
stateDiagram-v2
[*] --> Closed
Closed --> Open : "open menu"
Open --> Closed : "close menu / escape"
Open --> Scrolling : "click anchor"
Scrolling --> Closed : "scroll complete"
```

**Diagram sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:459-487](file://frontend/components/Navbar.tsx#L459-L487)
- [Navbar.tsx:491-659](file://frontend/components/Navbar.tsx#L491-L659)

**Section sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:459-487](file://frontend/components/Navbar.tsx#L459-L487)
- [Navbar.tsx:491-659](file://frontend/components/Navbar.tsx#L491-L659)

### Typography Scaling and Consistent Spacing
- Typography:
  - Base font variables are set in the root layout.
  - Display and sans-serif fonts are applied via CSS variables.
  - Text sizes scale with `sm:` and `lg:` utilities across components.
- Spacing:
  - Horizontal padding increases from `px-6` to `lg:px-10`.
  - Grid gaps and vertical spacing scale with `sm:` and `lg:` utilities.
- Consistency:
  - All feature components follow the same pattern of responsive grids and scaled text.

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [globals.css:12-35](file://frontend/app/globals.css#L12-L35)
- [Commitment.tsx:60-201](file://frontend/components/Commitment.tsx#L60-L201)
- [Enquiry.tsx:140-236](file://frontend/components/Enquiry.tsx#L140-L236)
- [Experience.tsx:41-133](file://frontend/components/Experience.tsx#L41-L133)
- [TrustedBrands.tsx:72-75](file://frontend/components/TrustedBrands.tsx#L72-L75)
- [InteriorWhat.tsx:183-197](file://frontend/components/interior/InteriorWhat.tsx#L183-L197)

### Cross-Device Testing Strategies
- Viewport ranges:
  - Test at common breakpoints: ~390px (mobile), ~768px (tablet), ~1024px (laptop), ~1440px (desktop).
- Navigation:
  - Verify hamburger toggle, body scroll lock, and Escape handling on mobile.
  - Verify desktop dropdown hover/focus and pointer-outside close.
- Anchors and scroll:
  - Confirm smooth scrolling respects reduced motion preferences.
  - Ensure anchor jumps clear the fixed header offset.
- Floating actions:
  - Validate WhatsApp button visibility and intersection-based hiding near footer.

[No sources needed since this section provides general guidance]

### Performance Considerations for Responsive Images and Media Queries
- Images:
  - Use Next.js Image with appropriate width/height and priority where needed.
  - Prefer responsive srcset or Next.js automatic optimization for different viewports.
- Animations:
  - Respect `prefers-reduced-motion` to disable heavy animations.
- Build pipeline:
  - Tailwind PostCSS plugin processes utility classes efficiently.
  - Next.js config enables caching and partial prefetching for faster navigation.

**Section sources**
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)

## Dependency Analysis
The responsive system depends on:
- Tailwind utilities for breakpoints, spacing, and typography.
- Next.js routing and navigation hooks for active states and route transitions.
- Shared service link data to keep menus synchronized.
- Global CSS for theme, animations, and reduced motion.

```mermaid
graph LR
Tailwind["Tailwind Utilities"] --> Navbar
Tailwind --> Components
NextRouting["Next Routing Hooks"] --> Navbar
ServicesData["Service Links"] --> Navbar
Globals["Global CSS"] --> Navbar
Globals --> Components
```

**Diagram sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)

## Performance Considerations
- Reduce motion:
  - Respect user preferences by disabling animations when requested.
- Efficient updates:
  - Use passive scroll listeners and requestAnimationFrame for smooth updates.
- Build optimizations:
  - Tailwind PostCSS processing and Next.js caching improve build and runtime performance.
- Floating UI:
  - IntersectionObserver avoids unnecessary reflows by only reacting when the sentinel enters the viewport.

**Section sources**
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)
- [Navbar.tsx:52-74](file://frontend/components/Navbar.tsx#L52-L74)
- [postcss.config.mjs:1-7](file://postcss.config.mjs#L1-L7)
- [next.config.ts:1-17](file://frontend/next.config.ts#L1-L17)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Troubleshooting Guide
- Mobile panel not closing:
  - Ensure Escape listener is attached and body overflow is restored.
- Anchor jump lands under header:
  - Confirm custom scroll function releases scroll lock and applies correct offset.
- Dropdown disappears too quickly:
  - Check delayed close timer and pointer-outside handler.
- Active section not updating:
  - Verify scroll probe calculation and findSection logic.
- WhatsApp button overlaps footer:
  - Ensure sentinel element exists and IntersectionObserver threshold is correct.

**Section sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Conclusion
The project follows a mobile-first approach with Tailwind breakpoints, consistent spacing and typography scaling, and a robust navigation system that adapts from desktop dropdowns to a mobile accordion panel. Body scroll locking, keyboard support, and reduced motion preferences ensure accessibility and performance. Shared service data keeps menus synchronized, while global styles and build configuration optimize the experience across devices.