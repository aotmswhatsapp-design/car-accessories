# Navigation System

<cite>
**Referenced Files in This Document**
- [services.ts](file://frontend/lib/services.ts)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [SiteNavbar.tsx](file://frontend/components/SiteNavbar.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [admin-nav.tsx](file://frontend/components/admin/admin-nav.tsx)
- [AdminShell.module.css](file://frontend/components/admin/AdminShell.module.css)
</cite>

## Update Summary
**Changes Made**
- Added comprehensive documentation for the enhanced admin navigation system with improved styling
- Updated architecture overview to include admin navigation as a separate component
- Added detailed documentation for admin navigation improvements including icon sizing, active states, badges, and typography
- Enhanced troubleshooting guide with admin navigation-specific considerations
- Updated dependency analysis to include admin navigation components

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
This document explains the enhanced navigation system for the car accessories website, featuring improved site navigation structure and mobile responsiveness through a three-component architecture. The system now includes:

- **SiteNavbar**: Server-rendered wrapper component that handles session resolution and integrates account navigation slots
- **Navbar**: Core responsive navigation with desktop dropdown menus and mobile hamburger panel
- **WhatsAppButton**: Floating action button with intelligent footer detection
- **AdminNav**: Enhanced administrative navigation with improved styling, better icon sizing, active state indicators, proper section labels, and improved badge styling with gradients
- **Service Configuration**: Centralized service links that drive both desktop and mobile experiences

The enhanced architecture provides better separation of concerns, improved server-side rendering performance, maintains consistent behavior across all screen sizes while preventing hydration mismatches for authenticated users, and includes a sophisticated admin interface with visual feedback and accessibility features.

## Project Structure
The navigation logic is now organized into four primary components and one shared configuration file:

- `frontend/lib/services.ts` defines the canonical list of services used by the navbar
- `frontend/components/Navbar.tsx` implements the core responsive navigation, dropdown behavior, active section tracking, and mobile panel
- `frontend/components/SiteNavbar.tsx` provides server-side rendering wrapper with account slot integration
- `frontend/components/WhatsAppButton.tsx` provides the floating WhatsApp handoff with footer sentinel detection
- `frontend/components/admin/admin-nav.tsx` provides enhanced administrative navigation with improved styling and visual feedback
- `frontend/components/admin/AdminShell.module.css` contains advanced CSS modules for admin navigation styling

```mermaid
graph TB
Services["Service Configuration<br/>frontend/lib/services.ts"] --> SiteNavbar["Server Wrapper<br/>frontend/components/SiteNavbar.tsx"]
SiteNavbar --> Navbar["Core Navigation<br/>frontend/components/Navbar.tsx"]
SiteNavbar --> WhatsApp["Floating WhatsApp Button<br/>frontend/components/WhatsAppButton.tsx"]
AdminNav["Admin Navigation<br/>frontend/components/admin/admin-nav.tsx"] --> AdminCSS["Admin Styling<br/>frontend/components/admin/AdminShell.module.css"]
Navbar --> DesktopDropdown["Desktop Dropdown Menu"]
Navbar --> MobilePanel["Mobile Hamburger Panel"]
Navbar --> AnchorScroll["Anchor Scroll & Active Section"]
Navbar --> BodyLock["Body Scroll Lock"]
WhatsApp --> FooterSentinel["Footer Sentinel Element"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)
- [Navbar.tsx:1-735](file://frontend/components/Navbar.tsx#L1-L735)
- [WhatsAppButton.tsx:1-163](file://frontend/components/WhatsAppButton.tsx#L1-L163)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)
- [Navbar.tsx:1-735](file://frontend/components/Navbar.tsx#L1-L735)
- [WhatsAppButton.tsx:1-163](file://frontend/components/WhatsAppButton.tsx#L1-L163)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)

## Core Components

### Service Configuration (`services.ts`)
- Exports a typed array of service links with index, label, category, and href
- Used by both desktop dropdown and mobile accordion so they never drift apart
- Provides centralized management of eight service categories

### Navbar (`Navbar.tsx`)
- Renders a fixed header that becomes solid after scrolling or when the mobile panel opens
- Provides a desktop dropdown for "Services" with hover/focus/open/close behavior
- Provides a mobile hamburger panel with an inline accordion for "Services"
- Highlights the active section on the home page based on scroll position
- Implements anchor navigation with a consistent offset and respects reduced motion
- Locks body scroll while the mobile panel is open and restores it on navigation
- Accepts account navigation slots from parent component for authentication state

### SiteNavbar (`SiteNavbar.tsx`)
- Server-rendered wrapper component that resolves user session before client hydration
- Integrates Navbar with WhatsAppButton and account navigation slots
- Uses Suspense boundaries for account components to maintain prerendering performance
- Prevents hydration mismatches by resolving auth state on the server
- Passes current path prop to avoid URL reads during prerendering

### WhatsAppButton (`WhatsAppButton.tsx`)
- Floating action button pinned to the bottom-right corner
- Opens a pre-filled WhatsApp chat in a new tab
- Hides itself when a sentinel element in the footer becomes visible using IntersectionObserver
- Integrated automatically through SiteNavbar wrapper

### AdminNav (`admin-nav.tsx`)
- Enhanced administrative sidebar navigation with improved visual design
- Features consistent icon sizing with standardized dimensions (h-5 w-5)
- Provides active state indicators with gradient backgrounds, borders, and glow effects
- Includes proper section labels with improved typography and spacing
- Supports badge notifications with gradient styling for different tones (flame/amber)
- Implements accessible navigation with proper ARIA attributes and keyboard support
- Responsive design that adapts between horizontal and vertical layouts

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-735](file://frontend/components/Navbar.tsx#L1-L735)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)
- [WhatsAppButton.tsx:1-163](file://frontend/components/WhatsAppButton.tsx#L1-L163)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)

## Architecture Overview
The enhanced navigation architecture separates responsibilities across multiple layers:

- **Data Layer**: `serviceLinks` in `services.ts` provides centralized service configuration
- **Integration Layer**: `SiteNavbar.tsx` handles server-side rendering, session resolution, and component composition
- **Presentation Layer**: `Navbar.tsx` renders both desktop and mobile UIs and consumes service data
- **Interaction Layer**: `Navbar.tsx` handles scroll events, keyboard interactions, pointer events, and route changes
- **External Integration**: `WhatsAppButton.tsx` integrates with WhatsApp and observes the footer sentinel to hide itself
- **Administrative Interface**: `AdminNav.tsx` provides enhanced admin navigation with visual feedback and accessibility

```mermaid
sequenceDiagram
participant User as "User"
participant SiteNavbar as "SiteNavbar.tsx"
participant Navbar as "Navbar.tsx"
participant AdminNav as "AdminNav.tsx"
participant DOM as "Document"
participant Router as "Next.js Router"
participant WA as "WhatsAppButton.tsx"
User->>SiteNavbar : Page loads
SiteNavbar->>SiteNavbar : Resolve session (server)
SiteNavbar->>Navbar : Render with account slots
SiteNavbar->>WA : Mount WhatsApp button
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
User->>AdminNav : Navigate admin sections
AdminNav->>AdminNav : Update active state with gradient
AdminNav-->>User : Visual feedback with icons and badges
```

**Diagram sources**
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)
- [Navbar.tsx:148-191](file://frontend/components/Navbar.tsx#L148-L191)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [admin-nav.tsx:135-171](file://frontend/components/admin/admin-nav.tsx#L135-L171)

## Detailed Component Analysis

### Service Configuration (`services.ts`)
- Purpose: Centralize the eight service categories so the navbar's desktop dropdown and mobile accordion always match
- Shape: Each item includes:
  - `index`: Displayed ordinal like "01", "02"
  - `label`: Human-readable service name
  - `category`: Grouping label shown under each service
  - `href`: Target route path

Extending this file automatically updates both desktop and mobile service lists.

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

### SiteNavbar (`SiteNavbar.tsx`)

#### Server-Side Rendering Benefits
- Resolves user session on the server before client hydration
- Prevents hydration mismatches where signed-in users would see "Sign in" pill on every refresh
- Uses Suspense boundaries around account components to maintain prerendering performance
- Passes `currentPath` prop to avoid blocking prerendering with URL reads
- Automatically mounts WhatsAppButton for all public pages while excluding admin screens

```mermaid
flowchart TD
Mount["Component mounts"] --> ResolveSession["Resolve user session (server)"]
ResolveSession --> CreateSlots["Create account navigation slots"]
CreateSlots --> WrapNavbar["Wrap Navbar with account slots"]
WrapNavbar --> MountWA["Mount WhatsAppButton"]
MountWA --> Prerender["Prerender complete"]
```

**Diagram sources**
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)

**Section sources**
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)

### Navbar (`Navbar.tsx`)

#### State and Responsibilities
- Tracks whether the header should be solid (`scrolled`)
- Controls mobile panel visibility (`open`)
- Controls desktop dropdown visibility (`servicesOpen`) and mobile accordion (`mobileServicesOpen`)
- Tracks the active section id (`activeId`) for the landing page
- Uses refs for the header element, dropdown container, and close timer
- Accepts account navigation slots from parent component

#### Desktop Dropdown Behavior
- Opens on hover, focus, or click
- Closes after a short delay to allow moving into the dropdown
- Closes on Escape key or pointer outside the dropdown
- Highlights "Services" when any service route is active, when the dropdown is open, or when the "Services" section is in view on the home page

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
- Only applies on the home page (`pathname === "/"`)
- Computes a probe threshold using the current scroll position plus header height and a small buffer
- Iterates through known section ids and marks the last one whose top is above the probe
- Forces the final section when scrolled to the bottom
- Updates `activeId` only when changed to avoid unnecessary re-renders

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
- Intercepts anchor clicks to compute a precise target position
- Calculates the target top using the element's bounding rect and window scroll, minus header height and a small offset
- Respects reduced motion preferences
- Releases the mobile panel's body scroll lock before scrolling
- Replaces the URL hash without reloading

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
- The hamburger button toggles the mobile panel
- When opened, sets `document.body.style.overflow = "hidden"` to prevent background scrolling
- Restores previous overflow value on cleanup
- Closes the panel on Escape key press
- Automatically closes the panel when the viewport crosses the desktop breakpoint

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
- On route change, closes both desktop dropdown and mobile panel
- Scrolls to the top unless the URL already contains a hash
- Ensures timers are cleaned up to avoid stale closures

**Section sources**
- [Navbar.tsx:179-198](file://frontend/components/Navbar.tsx#L179-L198)

### WhatsAppButton (`WhatsAppButton.tsx`)

#### Floating Button Behavior
- Fixed-position button pinned to the bottom-right corner
- Toggles a dialog with quick reply options and a default message
- Opens WhatsApp in a new tab with a pre-filled message

#### Footer Sentinel Integration
- Observes elements marked with `data-whatsapp-clear`
- Uses IntersectionObserver to detect when the footer sentinel enters the viewport
- Hides the floating button when the sentinel is visible to avoid overlap with the footer's own WhatsApp link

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
- [WhatsAppButton.tsx:1-163](file://frontend/components/WhatsAppButton.tsx#L1-L163)

### AdminNav (`admin-nav.tsx`)

#### Enhanced Styling and Visual Feedback
- **Consistent Icon Sizing**: All navigation icons use standardized dimensions (`h-5 w-5`) with consistent stroke properties for uniform appearance
- **Active State Indicators**: Active navigation items feature gradient backgrounds (`rgba(255, 106, 18, 0.24)` to `rgba(255, 143, 69, 0.12)`), colored borders, box shadows, and text glow effects
- **Improved Badge Styling**: Notification badges use gradient backgrounds with flame orange colors (`from-[#ff6a12] to-[#ff8f45]`) and amber tones for different alert levels
- **Typography Enhancements**: Navigation label uses proper uppercase tracking (`tracking-[0.24em]`) and appropriate font weights for clear hierarchy
- **Spacing Improvements**: Consistent padding (`px-4 py-3`), gaps (`gap-3`), and margins create visual rhythm throughout the navigation

#### Accessibility and Interaction
- Proper ARIA attributes for screen readers (`aria-label`, `aria-current`)
- Keyboard navigation support with focus management
- Semantic HTML structure with `<nav>` and `<ul>` elements
- Color contrast compliance for accessibility

```mermaid
flowchart TD
NavItem["Navigation Item"] --> Icon["Icon (h-5 w-5)"]
NavItem --> Label["Label with Typography"]
NavItem --> Badge["Badge with Gradient"]
Active["Active State"] --> GradientBg["Gradient Background"]
Active --> ColoredBorder["Colored Border"]
Active --> GlowEffect["Glow Effect"]
Active --> Underline["Underline Decoration"]
```

**Diagram sources**
- [admin-nav.tsx:135-171](file://frontend/components/admin/admin-nav.tsx#L135-L171)
- [AdminShell.module.css:187-225](file://frontend/components/admin/AdminShell.module.css#L187-L225)

**Section sources**
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-178)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-226)

## Dependency Analysis
The enhanced navigation system has clear dependency relationships:

- `SiteNavbar.tsx` depends on:
  - `Navbar.tsx` for core navigation functionality
  - `WhatsAppButton.tsx` for floating contact integration
  - Account navigation components for authentication state
  - Suspense for asynchronous account loading

- `Navbar.tsx` depends on:
  - `serviceLinks` from `services.ts` for the service list
  - Browser APIs (`window`, `document`, `IntersectionObserver` via WhatsAppButton)
  - Account navigation slots passed from parent component

- `WhatsAppButton.tsx` depends on:
  - DOM sentinel elements to determine when to hide
  - WhatsApp web API via `wa.me` links

- `AdminNav.tsx` depends on:
  - `AdminShell.module.css` for advanced styling and animations
  - Next.js router for active state detection
  - Utility functions for conditional styling

```mermaid
graph LR
ServicesTS["services.ts"] --> NavbarTSX["Navbar.tsx"]
SiteNavbarTSX["SiteNavbar.tsx"] --> NavbarTSX
SiteNavbarTSX --> WhatsAppTSX["WhatsAppButton.tsx"]
AccountComponents["Account Components"] --> SiteNavbarTSX
NavbarTSX --> BrowserAPIs["Browser APIs"]
WhatsAppTSX --> BrowserAPIs
AdminNavTSX["AdminNav.tsx"] --> AdminCSS["AdminShell.module.css"]
AdminNavTSX --> Router["Next.js Router"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)
- [Navbar.tsx:1-735](file://frontend/components/Navbar.tsx#L1-L735)
- [WhatsAppButton.tsx:1-163](file://frontend/components/WhatsAppButton.tsx#L1-L163)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-178)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-226)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)
- [Navbar.tsx:1-735](file://frontend/components/Navbar.tsx#L1-L735)
- [WhatsAppButton.tsx:1-163](file://frontend/components/WhatsAppButton.tsx#L1-L163)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-178)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-226)

## Performance Considerations
- Scroll handlers use `requestAnimationFrame` to batch updates and reduce layout thrashing
- Passive scroll listeners improve scroll performance
- Dropdown close uses a short timeout to balance responsiveness and usability
- Active section detection updates state only when the computed id changes
- Reduced motion preference is respected for smooth scrolling
- Server-side session resolution prevents hydration mismatches and improves initial render performance
- Suspense boundaries ensure account components don't block page prerendering
- SiteNavbar passes currentPath prop to avoid URL reads during prerendering
- Admin navigation uses CSS modules for optimized styling and minimal runtime overhead
- Icon components are defined once and reused for consistent performance

## Troubleshooting Guide

### SiteNavbar Issues
- Hydration mismatch errors:
  - Ensure SessionNavbar is used instead of direct Navbar import
  - Verify account components are wrapped in Suspense boundaries
  - Check that currentPath prop is provided from parent component

- Account slots not rendering:
  - Confirm AccountNavDesktopSlot and AccountNavMobileSlot are properly imported
  - Verify Suspense fallback components are provided
  - Check that session resolution completes before hydration

### Navbar Issues
- Dropdown does not close on hover out:
  - Verify pointer events are not blocked by other overlays
  - Ensure the dropdown ref is attached to the correct container
  - Check that Escape key handler is active when the dropdown is open

- Active section highlight not updating:
  - Confirm the target sections exist on the home page and have matching ids
  - Ensure the header height is measured correctly; fallback values are provided
  - Check that the component is mounted on the home route

- Mobile panel leaves page scrolled:
  - Confirm body overflow is restored on cleanup
  - Ensure the panel closes on route change or anchor navigation

### WhatsAppButton Issues
- WhatsApp button overlaps footer:
  - Ensure the footer contains an element with `data-whatsapp-clear`
  - Verify IntersectionObserver is observing the sentinel and setting clear state

- Button not hiding on mobile:
  - Check that the component is mounted through SiteNavbar
  - Verify CSS classes are not being overridden by custom styles

### AdminNav Issues
- Icons appear inconsistent:
  - Verify iconProps object is properly defined with consistent dimensions
  - Check that all SVG icons use the same viewBox and stroke properties
  - Ensure CSS classes are applied correctly to icon containers

- Active state not showing:
  - Confirm pathname comparison logic matches expected routes
  - Verify AdminShell.module.css classes are properly imported
  - Check that cn utility function is available for conditional styling

- Badge styling issues:
  - Ensure badgeTone prop is correctly set ("flame" or "amber")
  - Verify gradient classes are applied based on badge tone
  - Check that shadow and border styles are not being overridden

**Section sources**
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [admin-nav.tsx:135-171](file://frontend/components/admin/admin-nav.tsx#L135-L171)
- [AdminShell.module.css:187-225](file://frontend/components/admin/AdminShell.module.css#L187-L225)

## Conclusion
The enhanced navigation system provides a robust, scalable architecture that separates concerns across specialized components. The addition of SiteNavbar as a server-side wrapper ensures proper session handling and prevents hydration mismatches, while maintaining clean separation between navigation logic, presentation, and external integrations. The system continues to provide robust dropdown and accordion interactions, accurate active section highlighting, safe anchor navigation with consistent offsets, and a friendly WhatsApp handoff that gracefully hides near the footer. The enhanced admin navigation adds professional visual feedback with consistent icon sizing, active state indicators, improved badge styling with gradients, and proper typography. Extending the system involves updating the service configuration and optionally adding new sections or routes, following the established patterns described here.

## Appendices

### How to Add a New Service Item
- Edit `frontend/lib/services.ts` and add a new entry to `serviceLinks` with:
  - A unique `index`
  - A human-readable `label`
  - A `category` grouping label
  - An `href` pointing to the service route
- Create the corresponding service page under `app/services/<slug>/page.tsx`
- The desktop dropdown and mobile accordion will automatically include the new service

**Section sources**
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

### How to Customize Dropdown Behavior
- Adjust hover-to-open and delayed-close timing in the dropdown handlers
- Modify keyboard and pointer-outside-cleanup logic to suit your UX needs
- Update accessibility attributes (`aria-expanded`, `aria-controls`) if you change structure

**Section sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)

### How to Handle Mobile Interactions
- Toggle the mobile panel via the hamburger button
- Use the inline accordion for "Services" within the mobile panel
- Rely on automatic body scroll locking while the panel is open
- Anchor links inside the panel will release the lock and scroll to the target section

**Section sources**
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

### How to Integrate the WhatsApp Button
- Place the WhatsApp button component in your layout or page through SiteNavbar
- Ensure the footer has an element with `data-whatsapp-clear` so the button hides near the footer
- Customize the phone number, default message, and quick replies in the component

**Section sources**
- [WhatsAppButton.tsx:6-13](file://frontend/components/WhatsAppButton.tsx#L6-L13)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

### How to Use SiteNavbar for Server-Side Rendering
- Import SiteNavbar instead of Navbar directly in your layout
- Provide currentPath prop from your page component
- Ensure account navigation components are properly configured
- Verify Suspense boundaries are set up for account components

**Section sources**
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)

### How to Customize Admin Navigation Styling
- Modify icon dimensions in the `iconProps` object for consistent sizing
- Update active state styles in `AdminShell.module.css` for visual feedback
- Adjust badge colors and gradients based on notification importance
- Customize typography and spacing for better readability
- Add new navigation items with proper ARIA attributes and accessibility

**Section sources**
- [admin-nav.tsx:9-16](file://frontend/components/admin/admin-nav.tsx#L9-L16)
- [AdminShell.module.css:187-225](file://frontend/components/admin/AdminShell.module.css#L187-L225)