# Navigation Bar Component

<cite>
**Referenced Files in This Document**
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [layout.tsx](file://frontend/app/layout.tsx)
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
This document explains the Navbar component that provides responsive navigation across the application. It covers:
- Desktop dropdown menu for Services
- Mobile hamburger menu with panel and accordion behavior
- Active section highlighting based on scroll position
- Integration with the services configuration file for dynamic menu generation
- Body scroll locking when the mobile menu is open
- Keyboard navigation and accessibility attributes
- Styling patterns, prop-like customization points, and Next.js routing integration
- Common issues such as menu positioning, z-index management, and performance considerations for large navigation structures

The Navbar is a client-side React component built with Next.js, Tailwind CSS, and the project’s shared services configuration.

## Project Structure
The Navbar lives under `frontend/components` and consumes a centralized service list from `frontend/lib/services.ts`. The root layout applies global font variables and smooth scrolling to the document.

```mermaid
graph TB
subgraph "Frontend"
Layout["app/layout.tsx"]
Navbar["components/Navbar.tsx"]
ServicesConfig["lib/services.ts"]
end
Layout --> Navbar
Navbar --> ServicesConfig
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [Navbar.tsx:1-16](file://frontend/components/Navbar.tsx#L1-L16)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [Navbar.tsx:1-16](file://frontend/components/Navbar.tsx#L1-L16)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Core Components
- Navbar component: fixed header with transparent-to-solid transition, desktop links, Services dropdown, mobile hamburger panel, and active section tracking.
- Services configuration: typed array of service entries consumed by both desktop dropdown and mobile sub-list to keep menus synchronized.

Key responsibilities:
- Responsive UI switching between desktop and mobile navigation
- Scroll-aware visual state (solid background, active link underline)
- Section anchor navigation with precise offset handling
- Dropdown and mobile panel state management
- Accessibility attributes and keyboard support
- Integration with Next.js routing via `usePathname` and `<Link>`

**Section sources**
- [Navbar.tsx:41-204](file://frontend/components/Navbar.tsx#L41-L204)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Architecture Overview
The Navbar orchestrates multiple behaviors through React state, effects, and event handlers. It reads route context from Next.js and renders different navigation modes depending on screen size.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar.tsx"
participant Next as "Next.js Router"
participant DOM as "Document / Window"
participant Svc as "services.ts"
User->>Nav : Clicks a nav item or brand
Nav->>Nav : goTo(id) or goHome()
Nav->>DOM : Release scroll lock if needed
Nav->>DOM : window.scrollTo({ top, behavior })
Nav->>Next : history.replaceState(hash)
Note over Nav,Svc : Desktop dropdown uses Svc.serviceLinks
Nav->>Svc : Read serviceLinks for menu items
Svc-->>Nav : ServiceLink[]
```

**Diagram sources**
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:354-398](file://frontend/components/Navbar.tsx#L354-L398)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

## Detailed Component Analysis

### State and Lifecycle
- Scrolled state: toggles solid background after a small scroll threshold using `requestAnimationFrame` throttled scroll listener.
- Mobile panel state: opens/closes hamburger panel; locks body scroll while open; closes on Escape and when viewport crosses desktop breakpoint.
- Services dropdown state: hover to open, delayed close to allow pointer movement into the panel; Escape closes; click outside closes.
- Active section state: only on home page; computes visible section based on scroll position and header height; highlights last section at bottom.
- Route change cleanup: resets all menus and scrolls to top unless navigating via hash.

```mermaid
flowchart TD
Start(["Mount Navbar"]) --> Init["Initialize states<br/>scrolled, open, servicesOpen,<br/>mobileServicesOpen, activeId"]
Init --> ScrollEffect["Scroll effect<br/>setScrolled"]
Init --> PanelEffect["Panel effect<br/>body overflow lock + Escape"]
Init --> BreakpointEffect["Breakpoint effect<br/>close mobile on desktop"]
Init --> ActiveEffect["Active section effect<br/>only on '/'"]
ScrollEffect --> Render["Render header + links"]
PanelEffect --> Render
BreakpointEffect --> Render
ActiveEffect --> Render
Render --> Interact{"User interaction?"}
Interact --> |Click nav| GoTo["goTo(id)<br/>scroll + replaceState"]
Interact --> |Hover services| OpenDropdown["openServices/closeServices"]
Interact --> |Hamburger| TogglePanel["toggle open"]
GoTo --> Render
OpenDropdown --> Render
TogglePanel --> Render
```

**Diagram sources**
- [Navbar.tsx:52-74](file://frontend/components/Navbar.tsx#L52-L74)
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:179-191](file://frontend/components/Navbar.tsx#L179-L191)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

**Section sources**
- [Navbar.tsx:52-191](file://frontend/components/Navbar.tsx#L52-L191)

### Desktop Navigation and Services Dropdown
- Desktop links are rendered inside a `<nav aria-label="Primary">`.
- The Services entry is a button with an expandable panel:
  - Controlled by `servicesOpen`
  - Uses `aria-expanded`, `aria-controls`, and `inert` for accessibility
  - Hover opens; a short timeout delays closing to allow moving the cursor into the panel
  - Escape key and pointer-down outside close the panel
  - The panel lists `serviceLinks` from the services configuration, marking the current route with `aria-current="page"`

```mermaid
classDiagram
class Navbar {
+state scrolled
+state open
+state servicesOpen
+state mobileServicesOpen
+state activeId
+openServices()
+closeServices()
+goTo(id)
+goHome()
}
class ServicesConfig {
+ServiceLink[] serviceLinks
}
Navbar --> ServicesConfig : "reads serviceLinks"
```

**Diagram sources**
- [Navbar.tsx:300-433](file://frontend/components/Navbar.tsx#L300-L433)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [Navbar.tsx:300-433](file://frontend/components/Navbar.tsx#L300-L433)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

### Mobile Hamburger Menu and Panel
- The hamburger button toggles `open` and exposes `aria-expanded`, `aria-controls`, and dynamic `aria-label`.
- The mobile panel:
  - Is hidden off-screen and fades in when open
  - Locks body scroll while open
  - Contains the same structure as desktop but as an inline accordion for Services
  - Uses `inert` to disable focus when closed
  - Closes on Escape and when clicking a link

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar.tsx"
participant DOM as "Document / Window"
User->>Nav : Tap hamburger
Nav->>Nav : setOpen(true)
Nav->>DOM : document.body.style.overflow = "hidden"
Nav->>DOM : Add keydown listener for Escape
User->>Nav : Press Escape
Nav->>Nav : setOpen(false)
Nav->>DOM : Restore previous overflow
Nav->>DOM : Remove keydown listener
```

**Diagram sources**
- [Navbar.tsx:76-93](file://frontend/components/Navbar.tsx#L76-L93)
- [Navbar.tsx:459-487](file://frontend/components/Navbar.tsx#L459-L487)
- [Navbar.tsx:491-658](file://frontend/components/Navbar.tsx#L491-L658)

**Section sources**
- [Navbar.tsx:76-93](file://frontend/components/Navbar.tsx#L76-L93)
- [Navbar.tsx:459-658](file://frontend/components/Navbar.tsx#L459-L658)

### Active Section Highlighting Based on Scroll Position
- Only active on the home route (`pathname === "/"`).
- Computes the currently visible section by comparing each target element’s top position against a probe value that includes header height and padding.
- Highlights the final section when near the bottom of the page.
- Uses `requestAnimationFrame` to avoid excessive re-renders during scroll.

```mermaid
flowchart TD
A["On scroll / resize"] --> B["Compute header height"]
B --> C["Probe = scrollY + headerHeight + 32"]
C --> D["Iterate section IDs"]
D --> E{"Element top <= Probe?"}
E --> |Yes| F["Set current = id"]
E --> |No| G["Keep previous current"]
F --> H{"At bottom of page?"}
G --> H
H --> |Yes| I["current = last ID"]
H --> |No| J["Use computed current"]
I --> K["Update activeId"]
J --> K
```

**Diagram sources**
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)

**Section sources**
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)

### Anchor Navigation and Routing Integration
- `goTo(id)` calculates a precise scroll target accounting for header height and adds a small extra offset.
- Respects reduced motion preferences by switching between smooth and instant scrolling.
- Releases the mobile panel’s scroll lock before scrolling and updates the URL hash without forcing a full route change.
- Brand logo navigates to home; when already on home, it scrolls to the top instead of reloading.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar.tsx"
participant DOM as "Window / History"
User->>Nav : Click "#services"
Nav->>Nav : goTo("services")
Nav->>DOM : document.body.style.overflow = ""
Nav->>Nav : setOpen(false)
Nav->>DOM : window.scrollTo({ top, behavior })
Nav->>DOM : history.replaceState(null, "", "#services")
```

**Diagram sources**
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:256-259](file://frontend/components/Navbar.tsx#L256-L259)

**Section sources**
- [Navbar.tsx:221-259](file://frontend/components/Navbar.tsx#L221-L259)

### Services Configuration Integration
- The navbar imports `serviceLinks` from `@/lib/services`.
- Both desktop dropdown and mobile sub-list render the same data, ensuring consistency.
- Each service entry includes index, label, category, and href. Current route detection marks the active service.

```mermaid
erDiagram
SERVICE_LINK {
string index
string label
string category
string href
}
NAVBAR_DROPSDOWN ||--o{ SERVICE_LINK : "renders"
MOBILE_PANEL ||--o{ SERVICE_LINK : "renders"
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:354-398](file://frontend/components/Navbar.tsx#L354-L398)
- [Navbar.tsx:552-592](file://frontend/components/Navbar.tsx#L552-L592)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:354-398](file://frontend/components/Navbar.tsx#L354-L398)
- [Navbar.tsx:552-592](file://frontend/components/Navbar.tsx#L552-L592)

### Accessibility Features
- Skip-to-content link for keyboard users.
- Semantic `<header>` and `<nav>` elements with descriptive `aria-label`.
- Buttons expose `aria-expanded` and `aria-controls`; panels use `id` references.
- Links use `aria-current="page"` for current service and `aria-current="location"` for active sections.
- Decorative icons use `aria-hidden`.
- Escape key closes menus and panels.
- Focus styles are provided for the skip link.

**Section sources**
- [Navbar.tsx:270-276](file://frontend/components/Navbar.tsx#L270-L276)
- [Navbar.tsx:301-329](file://frontend/components/Navbar.tsx#L301-L329)
- [Navbar.tsx:331-419](file://frontend/components/Navbar.tsx#L331-L419)
- [Navbar.tsx:459-487](file://frontend/components/Navbar.tsx#L459-L487)
- [Navbar.tsx:491-658](file://frontend/components/Navbar.tsx#L491-L658)

### Styling Patterns and Customization Points
- Fixed header with transparent background initially, transitioning to a blurred, solid bar after scrolling or when the mobile panel is open.
- Underline animation for active/hovered links using transform scale.
- Tailwind utility classes control spacing, typography, colors, transitions, and responsive visibility.
- Z-index layering:
  - Header: `z-50`
  - Dropdown panel: `z-50`
  - Mobile panel: `z-40`
- Reduced motion preference respected for smooth scrolling.

Customization tips:
- Adjust the scroll threshold for solid background by modifying the threshold check.
- Change the header height used for offsets if the header dimensions change.
- Update `serviceLinks` to add, remove, or reorder services.
- Modify breakpoints by changing the media query used to close the mobile panel.

**Section sources**
- [Navbar.tsx:261-268](file://frontend/components/Navbar.tsx#L261-L268)
- [Navbar.tsx:205-213](file://frontend/components/Navbar.tsx#L205-L213)
- [Navbar.tsx:237-239](file://frontend/components/Navbar.tsx#L237-L239)
- [Navbar.tsx:331-338](file://frontend/components/Navbar.tsx#L331-L338)
- [Navbar.tsx:491-497](file://frontend/components/Navbar.tsx#L491-L497)

### Integration Examples with Next.js Routing
- Use `usePathname` to determine active routes and conditionally highlight sections.
- Use `<Link>` for internal navigation; the component intercepts anchor clicks to provide smooth scrolling with correct offsets.
- Hash-based navigation updates the URL without forcing a full reload.
- When navigating away from the home page, the component resets menus and scrolls to the top.

Integration checklist:
- Ensure target sections exist on the home page with matching `id` values.
- Keep the header height consistent with the offset calculations.
- Avoid overriding global smooth scrolling behavior that could conflict with the component’s scroll logic.

**Section sources**
- [Navbar.tsx:42-43](file://frontend/components/Navbar.tsx#L42-L43)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:179-191](file://frontend/components/Navbar.tsx#L179-L191)

## Dependency Analysis
The Navbar depends on:
- Next.js runtime APIs: `usePathname`, `next/link`, `next/image`
- Global document/window APIs for scroll and events
- Shared services configuration for menu data

```mermaid
graph LR
Next["Next.js Runtime"] --> Navbar["Navbar.tsx"]
DOM["Window / Document"] --> Navbar
Services["services.ts"] --> Navbar
```

**Diagram sources**
- [Navbar.tsx:1-7](file://frontend/components/Navbar.tsx#L1-L7)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [Navbar.tsx:1-7](file://frontend/components/Navbar.tsx#L1-L7)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Performance Considerations
- Scroll listeners are throttled via `requestAnimationFrame` to minimize re-renders.
- Event listeners are attached and detached in effects to prevent memory leaks.
- Passive scroll listeners improve scroll performance.
- The dropdown uses a short delay to close, reducing frequent state changes during hover.
- For very large navigation structures:
  - Consider virtualizing long lists if the number of services grows significantly.
  - Avoid heavy computations inside scroll handlers; keep them minimal.
  - Prefer CSS transitions over JS animations where possible.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

Common issues and resolutions:

- Menu not appearing or overlapping incorrectly:
  - Verify z-index hierarchy: header and dropdown should be higher than content; mobile panel is lower than header.
  - Ensure no parent container overrides `overflow` or `z-index`.

- Body scroll remains locked when opening mobile menu:
  - Confirm that the component mounts and sets `document.body.style.overflow = "hidden"` when open.
  - Check that cleanup restores the previous overflow value on unmount or when the panel closes.

- Active section not highlighting:
  - Ensure target sections have matching `id` attributes.
  - Confirm the home route is active; active highlighting is disabled on non-home pages.
  - Validate header height calculation matches actual rendered height.

- Smooth scrolling not working:
  - Respect `prefers-reduced-motion`; the component switches to instant scrolling when the user prefers reduced motion.
  - Ensure global CSS does not interfere with `window.scrollTo`.

- Dropdown closes unexpectedly:
  - Hover interactions use a short delay; ensure pointer stays within the trigger area or panel.
  - Clicking outside closes the dropdown; verify event delegation is not interfering.

- Route changes do not reset menus:
  - The component resets menus on pathname changes; confirm no custom router behavior bypasses this effect.

**Section sources**
- [Navbar.tsx:76-93](file://frontend/components/Navbar.tsx#L76-L93)
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:179-191](file://frontend/components/Navbar.tsx#L179-L191)
- [Navbar.tsx:237-239](file://frontend/components/Navbar.tsx#L237-L239)

## Conclusion
The Navbar component delivers a robust, accessible, and responsive navigation experience. It integrates tightly with Next.js routing, uses a centralized services configuration for consistent menu data, and implements careful scroll and state management to maintain performance and usability. By following the styling patterns and troubleshooting guidance, teams can extend and customize the navigation confidently while preserving accessibility and responsiveness.

[No sources needed since this section summarizes without analyzing specific files]