# Navigation System

<cite>
**Referenced Files in This Document**
- [services.ts](file://frontend/lib/services.ts)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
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
This document explains the navigation system for the car accessories website. It covers:
- Responsive navigation with a desktop dropdown menu and a mobile hamburger panel.
- Service configuration that drives both desktop and mobile service lists.
- Active section highlighting based on scroll position on the landing page.
- Body scroll locking when the mobile panel is open.
- Integration with the floating WhatsApp button, including automatic hiding near the footer.

The goal is to help you understand how the navigation works and how to extend it safely without breaking consistency between desktop and mobile experiences.

## Project Structure
The navigation logic lives primarily in two components and one shared configuration file:
- `frontend/lib/services.ts` defines the canonical list of services used by the navbar.
- `frontend/components/Navbar.tsx` implements the responsive navigation, dropdown behavior, active section tracking, and mobile panel.
- `frontend/components/WhatsAppButton.tsx` provides the floating WhatsApp handoff and hides itself when the footer sentinel becomes visible.

```mermaid
graph TB
Services["Service Configuration<br/>frontend/lib/services.ts"] --> Navbar["Responsive Navigation<br/>frontend/components/Navbar.tsx"]
Navbar --> DesktopDropdown["Desktop Dropdown Menu"]
Navbar --> MobilePanel["Mobile Hamburger Panel"]
Navbar --> AnchorScroll["Anchor Scroll & Active Section"]
Navbar --> BodyLock["Body Scroll Lock"]
WhatsApp["Floating WhatsApp Button<br/>frontend/components/WhatsAppButton.tsx"] --> FooterSentinel["Footer Sentinel Element"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Core Components
- Service configuration (`services.ts`)
  - Exports a typed array of service links with index, label, category, and href.
  - Used by both desktop dropdown and mobile accordion so they never drift apart.

- Navbar (`Navbar.tsx`)
  - Renders a fixed header that becomes solid after scrolling or when the mobile panel opens.
  - Provides a desktop dropdown for “Services” with hover/focus/open/close behavior.
  - Provides a mobile hamburger panel with an inline accordion for “Services”.
  - Highlights the active section on the home page based on scroll position.
  - Implements anchor navigation with a consistent offset and respects reduced motion.
  - Locks body scroll while the mobile panel is open and restores it on navigation.

- WhatsAppButton (`WhatsAppButton.tsx`)
  - Floating action button pinned to the bottom-right corner.
  - Opens a pre-filled WhatsApp chat in a new tab.
  - Hides itself when a sentinel element in the footer becomes visible using IntersectionObserver.

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Architecture Overview
The navigation architecture separates data from presentation:
- Data layer: `serviceLinks` in `services.ts`.
- Presentation layer: `Navbar.tsx` renders both desktop and mobile UIs and consumes `serviceLinks`.
- Interaction layer: `Navbar.tsx` handles scroll events, keyboard interactions, pointer events, and route changes.
- External integration: `WhatsAppButton.tsx` integrates with WhatsApp and observes the footer sentinel to hide itself.

```mermaid
sequenceDiagram
participant User as "User"
participant Navbar as "Navbar.tsx"
participant DOM as "Document"
participant Router as "Next.js Router"
participant WA as "WhatsAppButton.tsx"
User->>Navbar : Clicks "Services" (desktop)
Navbar->>Navbar : Open dropdown state
Navbar-->>User : Show dropdown with serviceLinks
User->>Navbar : Clicks a service link
Navbar->>Router : Navigate to /services/...
Router-->>Navbar : Route change event
Navbar->>DOM : Close menus, scroll to top
User->>Navbar : Opens mobile panel
Navbar->>DOM : Set body overflow hidden
User->>Navbar : Clicks anchor link
Navbar->>DOM : Release body lock, scroll to section
User->>WA : Opens WhatsApp dialog
WA->>WA : Observe footer sentinel
WA-->>User : Hide button when sentinel visible
```

**Diagram sources**
- [Navbar.tsx:148-191](file://frontend/components/Navbar.tsx#L148-L191)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Detailed Component Analysis

### Service Configuration (`services.ts`)
- Purpose: Centralize the eight service categories so the navbar’s desktop dropdown and mobile accordion always match.
- Shape: Each item includes:
  - `index`: Displayed ordinal like “01”, “02”.
  - `label`: Human-readable service name.
  - `category`: Grouping label shown under each service.
  - `href`: Target route path.

Extending this file automatically updates both desktop and mobile service lists.

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

### Navbar (`Navbar.tsx`)

#### State and Responsibilities
- Tracks whether the header should be solid (`scrolled`).
- Controls mobile panel visibility (`open`).
- Controls desktop dropdown visibility (`servicesOpen`) and mobile accordion (`mobileServicesOpen`).
- Tracks the active section id (`activeId`) for the landing page.
- Uses refs for the header element, dropdown container, and close timer.

#### Desktop Dropdown Behavior
- Opens on hover, focus, or click.
- Closes after a short delay to allow moving into the dropdown.
- Closes on Escape key or pointer outside the dropdown.
- Highlights “Services” when any service route is active, when the dropdown is open, or when the “Services” section is in view on the home page.

```mermaid
flowchart TD
Start(["Hover/Focus/Click 'Services'"]) --> Open["Set servicesOpen = true"]
Open --> HoverInside{"Pointer inside dropdown?"}
HoverInside --> |Yes| KeepOpen["Keep dropdown open"]
HoverInside --> |No| DelayClose["Start 180ms timeout"]
DelayClose --> TimeoutExpired{"Timeout expired?"}
TimeoutExpired --> |Yes| Close["Set servicesOpen = false"]
TimeoutExpired --> |No| KeepOpen
Close --> End(["Idle"])
KeepOpen --> End
```

**Diagram sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)

**Section sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)

#### Active Section Highlighting
- Only applies on the home page (`pathname === "/"`).
- Computes a probe threshold using the current scroll position plus header height and a small buffer.
- Iterates through known section ids and marks the last one whose top is above the probe.
- Forces the final section when scrolled to the bottom.
- Updates `activeId` only when changed to avoid unnecessary re-renders.

```mermaid
flowchart TD
Scroll["Scroll/Resize Event"] --> Compute["Compute probe = scrollY + headerHeight + 32"]
Compute --> Iterate["For each section id"]
Iterate --> CheckTop["Get element top + scrollY"]
CheckTop --> AboveProbe{"Above probe?"}
AboveProbe --> |Yes| Mark["Mark id as current"]
AboveProbe --> |No| Next["Check next id"]
Mark --> Next
Next --> Bottom{"At document bottom?"}
Bottom --> |Yes| ForceLast["Force last section id"]
Bottom --> |No| UpdateState["Update activeId if changed"]
ForceLast --> UpdateState
UpdateState --> End(["Done"])
```

**Diagram sources**
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)

**Section sources**
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)

#### Anchor Navigation and Offset Handling
- Intercepts anchor clicks to compute a precise target position.
- Calculates the target top using the element’s bounding rect and window scroll, minus header height and a small offset.
- Respects reduced motion preferences.
- Releases the mobile panel’s body scroll lock before scrolling.
- Replaces the URL hash without reloading.

```mermaid
sequenceDiagram
participant User as "User"
participant Navbar as "Navbar.tsx"
participant DOM as "Document"
User->>Navbar : Click anchor "#section"
Navbar->>Navbar : findSection(id)
alt Section found
Navbar->>DOM : Calculate target top with header offset
Navbar->>DOM : Clear body overflow
Navbar->>DOM : setOpen(false)
Navbar->>DOM : scrollTo({ top, behavior })
Navbar->>DOM : history.replaceState("#id")
else Section not found
Navbar-->>User : Let default link behavior proceed
end
```

**Diagram sources**
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

**Section sources**
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

#### Mobile Panel and Body Scroll Lock
- The hamburger button toggles the mobile panel.
- When opened, sets `document.body.style.overflow = "hidden"` to prevent background scrolling.
- Restores previous overflow value on cleanup.
- Closes the panel on Escape key press.
- Automatically closes the panel when the viewport crosses the desktop breakpoint.

```mermaid
stateDiagram-v2
[*] --> Closed
Closed --> Open : "Hamburger clicked"
Open --> Closed : "Escape pressed"
Open --> Closed : "Viewport >= 1024px"
Open --> Closed : "Navigate to anchor"
```

**Diagram sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

**Section sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

#### Route Change Cleanup
- On route change, closes both desktop dropdown and mobile panel.
- Scrolls to the top unless the URL already contains a hash.
- Ensures timers are cleaned up to avoid stale closures.

**Section sources**
- [Navbar.tsx:179-198](file://frontend/components/Navbar.tsx#L179-L198)

### WhatsAppButton (`WhatsAppButton.tsx`)

#### Floating Button Behavior
- Fixed-position button pinned to the bottom-right corner.
- Toggles a dialog with quick reply options and a default message.
- Opens WhatsApp in a new tab with a pre-filled message.

#### Footer Sentinel Integration
- Observes elements marked with `data-whatsapp-clear`.
- Uses IntersectionObserver to detect when the footer sentinel enters the viewport.
- Hides the floating button when the sentinel is visible to avoid overlap with the footer’s own WhatsApp link.

```mermaid
flowchart TD
Mount["Component mounts"] --> FindSentinel["Find elements with data-whatsapp-clear"]
FindSentinel --> Observe["Create IntersectionObserver"]
Observe --> Visible{"Sentinel visible?"}
Visible --> |Yes| Hide["Hide floating button"]
Visible --> |No| Show["Show floating button"]
Hide --> End(["Idle"])
Show --> End
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Dependency Analysis
- `Navbar.tsx` depends on:
  - `serviceLinks` from `services.ts` for the service list.
  - Next.js router hooks (`usePathname`) for route-aware behavior.
  - Browser APIs (`window`, `document`, `IntersectionObserver` via WhatsAppButton).
- `WhatsAppButton.tsx` depends on:
  - DOM sentinel elements to determine when to hide.
  - WhatsApp web API via `wa.me` links.

```mermaid
graph LR
ServicesTS["services.ts"] --> NavbarTSX["Navbar.tsx"]
NavbarTSX --> WhatsAppTSX["WhatsAppButton.tsx"]
NavbarTSX --> BrowserAPIs["Browser APIs"]
WhatsAppTSX --> BrowserAPIs
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Performance Considerations
- Scroll handlers use `requestAnimationFrame` to batch updates and reduce layout thrashing.
- Passive scroll listeners improve scroll performance.
- Dropdown close uses a short timeout to balance responsiveness and usability.
- Active section detection updates state only when the computed id changes.
- Reduced motion preference is respected for smooth scrolling.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Dropdown does not close on hover out:
  - Verify pointer events are not blocked by other overlays.
  - Ensure the dropdown ref is attached to the correct container.
  - Check that Escape key handler is active when the dropdown is open.

- Active section highlight not updating:
  - Confirm the target sections exist on the home page and have matching ids.
  - Ensure the header height is measured correctly; fallback values are provided.
  - Check that the component is mounted on the home route.

- Mobile panel leaves page scrolled:
  - Confirm body overflow is restored on cleanup.
  - Ensure the panel closes on route change or anchor navigation.

- WhatsApp button overlaps footer:
  - Ensure the footer contains an element with `data-whatsapp-clear`.
  - Verify IntersectionObserver is observing the sentinel and setting clear state.

**Section sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Conclusion
The navigation system cleanly separates service data from presentation, ensuring consistent behavior across desktop and mobile. It provides robust dropdown and accordion interactions, accurate active section highlighting, safe anchor navigation with consistent offsets, and a friendly WhatsApp handoff that gracefully hides near the footer. Extending the system involves updating the service configuration and optionally adding new sections or routes, following the patterns described here.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### How to Add a New Service Item
- Edit `frontend/lib/services.ts` and add a new entry to `serviceLinks` with:
  - A unique `index`.
  - A human-readable `label`.
  - A `category` grouping label.
  - An `href` pointing to the service route.
- Create the corresponding service page under `app/services/<slug>/page.tsx`.
- The desktop dropdown and mobile accordion will automatically include the new service.

**Section sources**
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

### How to Customize Dropdown Behavior
- Adjust hover-to-open and delayed-close timing in the dropdown handlers.
- Modify keyboard and pointer-outside-cleanup logic to suit your UX needs.
- Update accessibility attributes (`aria-expanded`, `aria-controls`) if you change structure.

**Section sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)

### How to Handle Mobile Interactions
- Toggle the mobile panel via the hamburger button.
- Use the inline accordion for “Services” within the mobile panel.
- Rely on automatic body scroll locking while the panel is open.
- Anchor links inside the panel will release the lock and scroll to the target section.

**Section sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

### How to Integrate the WhatsApp Button
- Place the WhatsApp button component in your layout or page.
- Ensure the footer has an element with `data-whatsapp-clear` so the button hides near the footer.
- Customize the phone number, default message, and quick replies in the component.

**Section sources**
- [WhatsAppButton.tsx:6-13](file://frontend/components/WhatsAppButton.tsx#L6-L13)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)