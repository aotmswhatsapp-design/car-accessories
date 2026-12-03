# Navigation Bar Component

<cite>
**Referenced Files in This Document**
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [SiteNavbar.tsx](file://frontend/components/SiteNavbar.tsx)
- [account-nav.tsx](file://frontend/components/auth/account-nav.tsx)
- [account-slot.tsx](file://frontend/components/auth/account-slot.tsx)
- [account-fallback.tsx](file://frontend/components/auth/account-fallback.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
</cite>

## Update Summary
**Changes Made**
- Updated documentation to reflect the new authentication-focused navigation system
- Added comprehensive coverage of the SiteNavbar wrapper component with server-side session resolution
- Documented the integration with authentication components and account management
- Updated architecture diagrams to show the new component hierarchy
- Enhanced accessibility features documentation for authentication elements
- Added troubleshooting guidance for authentication-related navigation issues

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Authentication Integration](#authentication-integration)
7. [Dependency Analysis](#dependency-analysis)
8. [Performance Considerations](#performance-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document explains the Navbar component that provides responsive navigation across the application with integrated authentication support. The system has been updated to feature a new authentication-focused navigation pattern that includes:

- Desktop dropdown menu for Services with dynamic content
- Mobile hamburger menu with panel functionality and accordion behavior
- Active section highlighting based on scroll position
- Server-side rendered account slots with Suspense boundaries
- Authentication-aware navigation with sign-in/sign-out functionality
- Body scroll locking mechanism when mobile menu is open
- Keyboard navigation support and comprehensive accessibility features
- Integration with Next.js routing and authentication flows

The Navbar is a client-side React component built with Next.js, Tailwind CSS, and integrates seamlessly with the project's authentication system through the SiteNavbar wrapper.

## Project Structure
The navigation system now consists of multiple coordinated components under `frontend/components`, with the main Navbar component receiving authentication data from the SiteNavbar wrapper. The root layout applies global font variables and smooth scrolling to the document.

```mermaid
graph TB
subgraph "Frontend"
Layout["app/layout.tsx"]
Page["app/page.tsx"]
SiteNavbar["components/SiteNavbar.tsx"]
Navbar["components/Navbar.tsx"]
AuthNav["components/auth/account-nav.tsx"]
AuthSlot["components/auth/account-slot.tsx"]
AuthFallback["components/auth/account-fallback.tsx"]
end
Layout --> Page
Page --> SiteNavbar
SiteNavbar --> Navbar
SiteNavbar --> AuthFallback
SiteNavbar --> AuthSlot
AuthSlot --> AuthNav
Navbar --> AuthNav
```

**Diagram sources**
- [layout.tsx:50-62](file://frontend/app/layout.tsx#L50-L62)
- [page.tsx:21-48](file://frontend/app/page.tsx#L21-L48)
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)
- [Navbar.tsx:59-63](file://frontend/components/Navbar.tsx#L59-L63)

**Section sources**
- [layout.tsx:50-62](file://frontend/app/layout.tsx#L50-L62)
- [page.tsx:21-48](file://frontend/app/page.tsx#L21-L48)
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)

## Core Components
The navigation system now comprises several specialized components working together:

- **Navbar component**: Core navigation with fixed header, transparent-to-solid transition, desktop links, Services dropdown, mobile hamburger panel, active section tracking, and authentication slot integration
- **SiteNavbar wrapper**: Server-side session resolution with Suspense boundaries, WhatsApp button integration, and account slot management
- **Account navigation components**: Desktop and mobile authentication UI with sign-in/sign-out functionality
- **Account fallback components**: Placeholder rendering during session resolution to prevent UI flicker

Key responsibilities:
- Responsive UI switching between desktop and mobile navigation modes
- Scroll-aware visual state management (solid background, active link underline)
- Section anchor navigation with precise offset handling
- Dropdown and mobile panel state management with accessibility attributes
- Server-side authentication with client-side streaming updates
- Integration with Next.js routing via `usePathname` and `<Link>`
- Performance optimization through Suspense boundaries and cached account data

**Section sources**
- [Navbar.tsx:59-63](file://frontend/components/Navbar.tsx#L59-L63)
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)
- [account-nav.tsx:223-260](file://frontend/components/auth/account-nav.tsx#L223-L260)

## Architecture Overview
The navigation system orchestrates multiple behaviors through React state, effects, and event handlers while integrating with Next.js authentication. The SiteNavbar wrapper handles server-side session resolution, while the Navbar focuses on presentation and interaction logic.

```mermaid
sequenceDiagram
participant User as "User"
participant SiteNavbar as "SiteNavbar.tsx"
participant Navbar as "Navbar.tsx"
participant AuthSlot as "account-slot.tsx"
participant AuthNav as "account-nav.tsx"
participant API as "Auth API"
User->>SiteNavbar : Navigate to page
SiteNavbar->>AuthSlot : Render account slots
AuthSlot->>API : getCurrentUser()
API-->>AuthSlot : User data
AuthSlot->>AuthNav : Pass user prop
AuthNav->>Navbar : Render with account data
Navbar->>Navbar : Initialize navigation state
Navbar->>Navbar : Setup scroll listeners
Navbar->>Navbar : Setup keyboard handlers
Note over Navbar,AuthNav : Both components share authentication state
```

**Diagram sources**
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)
- [account-slot.tsx:12-22](file://frontend/components/auth/account-slot.tsx#L12-L22)
- [account-nav.tsx:223-260](file://frontend/components/auth/account-nav.tsx#L223-L260)
- [Navbar.tsx:74-96](file://frontend/components/Navbar.tsx#L74-L96)

## Detailed Component Analysis

### State and Lifecycle Management
The Navbar component manages multiple states for optimal performance and user experience:

- **Scrolled state**: Toggles solid background after scroll threshold using `requestAnimationFrame` throttled scroll listener
- **Mobile panel state**: Opens/closes hamburger panel; locks body scroll while open; closes on Escape and viewport breakpoint changes
- **Services dropdown state**: Hover to open, delayed close to allow pointer movement into panel; Escape closes; click outside closes
- **Active section state**: Only on home page; computes visible section based on scroll position and header height; highlights last section at bottom
- **Route change cleanup**: Resets all menus and scrolls to top unless navigating via hash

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
- [Navbar.tsx:74-96](file://frontend/components/Navbar.tsx#L74-L96)
- [Navbar.tsx:98-115](file://frontend/components/Navbar.tsx#L98-L115)
- [Navbar.tsx:117-126](file://frontend/components/Navbar.tsx#L117-L126)
- [Navbar.tsx:128-168](file://frontend/components/Navbar.tsx#L128-L168)

**Section sources**
- [Navbar.tsx:74-168](file://frontend/components/Navbar.tsx#L74-L168)

### Desktop Navigation and Services Dropdown
Desktop navigation renders inside a semantic `<nav aria-label="Primary">` element with enhanced accessibility:

- The Services entry uses a button with expandable panel controlled by `servicesOpen`
- Uses `aria-expanded`, `aria-controls`, and `inert` for proper accessibility
- Hover opens with short timeout delay for closing to allow cursor movement into panel
- Escape key and pointer-down outside close the panel
- Panel lists service links from configuration, marking current route with `aria-current="page"`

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
class AccountNav {
+user : PublicUser
+isStaff() : boolean
+renderSignOut()
}
Navbar --> AccountNav : "receives as prop"
```

**Diagram sources**
- [Navbar.tsx:327-472](file://frontend/components/Navbar.tsx#L327-L472)
- [account-nav.tsx:223-260](file://frontend/components/auth/account-nav.tsx#L223-L260)

**Section sources**
- [Navbar.tsx:327-472](file://frontend/components/Navbar.tsx#L327-L472)
- [account-nav.tsx:223-260](file://frontend/components/auth/account-nav.tsx#L223-L260)

### Mobile Hamburger Menu and Panel
The mobile navigation provides full-screen panel access with comprehensive functionality:

- Hamburger button toggles `open` state with `aria-expanded`, `aria-controls`, and dynamic `aria-label`
- Mobile panel is hidden off-screen and fades in when open
- Locks body scroll while open to prevent background scrolling
- Contains same structure as desktop but as inline accordion for Services
- Uses `inert` to disable focus when closed
- Closes on Escape key and when clicking any link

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
- [Navbar.tsx:98-115](file://frontend/components/Navbar.tsx#L98-L115)
- [Navbar.tsx:533-732](file://frontend/components/Navbar.tsx#L533-L732)

**Section sources**
- [Navbar.tsx:98-115](file://frontend/components/Navbar.tsx#L98-L115)
- [Navbar.tsx:533-732](file://frontend/components/Navbar.tsx#L533-L732)

### Active Section Highlighting Based on Scroll Position
Section highlighting is optimized for performance and accuracy:

- Only active on the home route (`pathname === "/"`)
- Computes currently visible section by comparing each target element's top position against probe value including header height and padding
- Highlights final section when near bottom of page
- Uses `requestAnimationFrame` to avoid excessive re-renders during scroll
- Handles Next.js route transitions with display:none wrapper detection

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
- [Navbar.tsx:128-168](file://frontend/components/Navbar.tsx#L128-L168)

**Section sources**
- [Navbar.tsx:128-168](file://frontend/components/Navbar.tsx#L128-L168)

### Anchor Navigation and Routing Integration
Navigation provides precise control over scrolling behavior:

- `goTo(id)` calculates exact scroll target accounting for header height with small extra offset
- Respects reduced motion preferences by switching between smooth and instant scrolling
- Releases mobile panel's scroll lock before scrolling and updates URL hash without forcing full route change
- Brand logo navigates to home; when already on home, scrolls to top instead of reloading
- Handles modified clicks (metaKey, ctrlKey, shiftKey, altKey) for browser default behavior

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
- [Navbar.tsx:247-275](file://frontend/components/Navbar.tsx#L247-L275)

**Section sources**
- [Navbar.tsx:247-275](file://frontend/components/Navbar.tsx#L247-L275)

## Authentication Integration

### SiteNavbar Wrapper Component
The SiteNavbar serves as the primary integration point between the Navbar and authentication system:

- Wraps Navbar with server-rendered account slots using Suspense boundaries
- Resolves session on server side to prevent "Sign in" pill flashing on every refresh
- Each account slot sits in its own Suspense boundary for optimal streaming
- Passes `currentPath` prop to Navbar for accurate active link highlighting
- Integrates floating WhatsApp button for public site communication

```mermaid
flowchart TD
Page["Page Component"] --> SiteNavbar["SiteNavbar"]
SiteNavbar --> Navbar["Navbar"]
SiteNavbar --> Suspense1["Suspense: AccountNavDesktopSlot"]
SiteNavbar --> Suspense2["Suspense: AccountNavMobileSlot"]
Suspense1 --> AccountDesktop["AccountNavDesktop"]
Suspense2 --> AccountMobile["AccountNavMobile"]
AccountDesktop --> AuthAPI["getCurrentUser()"]
AccountMobile --> AuthAPI
```

**Diagram sources**
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)
- [account-slot.tsx:12-22](file://frontend/components/auth/account-slot.tsx#L12-L22)

**Section sources**
- [SiteNavbar.tsx:21-40](file://frontend/components/SiteNavbar.tsx#L21-L40)
- [account-slot.tsx:12-22](file://frontend/components/auth/account-slot.tsx#L12-L22)

### Account Navigation Components
Authentication UI provides context-aware navigation options:

- **Desktop AccountNav**: Shows "Sign in" pill when logged out, or user menu when authenticated
- **Mobile AccountNav**: Full-width buttons for sign-in or account actions
- **Staff vs Customer**: Different menu items based on user role (staff gets Dashboard link)
- **Session Management**: Uses HttpOnly cookies with server-side resolution
- **Cache Optimization**: Module-scoped cache prevents UI flicker during route changes

Key features:
- Sign-in links include `next` parameter for post-authentication redirect
- Sign-out functionality clears cookie and triggers server re-render
- User initials displayed in avatar for authenticated users
- Email and name truncation for long values
- Proper ARIA attributes for screen reader accessibility

**Section sources**
- [account-nav.tsx:223-260](file://frontend/components/auth/account-nav.tsx#L223-L260)
- [account-nav.tsx:268-360](file://frontend/components/auth/account-nav.tsx#L268-L360)

### Account Fallback Components
Fallback components provide seamless user experience during session resolution:

- **AccountFallbackDesktop**: Neutral placeholder or cached account data
- **AccountFallbackMobile**: Matching placeholder dimensions for consistent layout
- **Cache Strategy**: Reads cached account data to avoid showing "Sign in" pill for signed-in users
- **Animation**: Subtle pulse animation indicates loading state
- **Accessibility**: Hidden from screen readers during loading

**Section sources**
- [account-fallback.tsx:14-38](file://frontend/components/auth/account-fallback.tsx#L14-L38)

### Accessibility Features
Comprehensive accessibility implementation across all navigation components:

- Skip-to-content link for keyboard users with focus styles
- Semantic `<header>` and `<nav>` elements with descriptive `aria-label`
- Buttons expose `aria-expanded` and `aria-controls`; panels use `id` references
- Links use `aria-current="page"` for current service and `aria-current="location"` for active sections
- Decorative icons use `aria-hidden`
- Escape key closes menus and panels throughout the interface
- Focus styles provided for skip link and interactive elements
- Screen reader optimized account menu with proper roles and labels

**Section sources**
- [Navbar.tsx:296-302](file://frontend/components/Navbar.tsx#L296-L302)
- [Navbar.tsx:327-472](file://frontend/components/Navbar.tsx#L327-L472)
- [account-nav.tsx:129-220](file://frontend/components/auth/account-nav.tsx#L129-L220)

### Styling Patterns and Customization Points
Consistent design system implementation with responsive considerations:

- Fixed header with transparent background initially, transitioning to blurred, solid bar after scrolling or when mobile panel is open
- Underline animation for active/hovered links using transform scale
- Tailwind utility classes control spacing, typography, colors, transitions, and responsive visibility
- Z-index layering: Header `z-50`, Dropdown panel `z-50`, Mobile panel `z-40`
- Reduced motion preference respected for smooth scrolling
- Consistent color scheme with flame accent colors and ink backgrounds

Customization tips:
- Adjust scroll threshold for solid background by modifying threshold check
- Change header height used for offsets if header dimensions change
- Modify breakpoints by changing media query used to close mobile panel
- Update account styling by modifying the PILL constant in account-nav.tsx

**Section sources**
- [Navbar.tsx:288-295](file://frontend/components/Navbar.tsx#L288-L295)
- [account-nav.tsx:75-76](file://frontend/components/auth/account-nav.tsx#L75-L76)

### Integration Examples with Next.js Routing
Seamless integration with Next.js routing and authentication:

- Use `usePathname` to determine active routes and conditionally highlight sections
- Use `<Link>` for internal navigation; component intercepts anchor clicks for smooth scrolling with correct offsets
- Hash-based navigation updates URL without forcing full reload
- When navigating away from home page, component resets menus and scrolls to top
- Authentication redirects preserve original destination via `next` parameter

Integration checklist:
- Ensure target sections exist on home page with matching `id` values
- Keep header height consistent with offset calculations
- Avoid overriding global smooth scrolling behavior that could conflict with component's scroll logic
- Configure authentication endpoints properly for sign-in/sign-out flows

**Section sources**
- [Navbar.tsx:247-275](file://frontend/components/Navbar.tsx#L247-L275)
- [account-nav.tsx:54-62](file://frontend/components/auth/account-nav.tsx#L54-L62)

## Dependency Analysis
The navigation system depends on multiple layers of Next.js APIs and authentication services:

- **Next.js runtime APIs**: `usePathname`, `next/link`, `next/image`, `useRouter`
- **Global document/window APIs**: For scroll events, keyboard handling, and DOM manipulation
- **Authentication services**: Session management, user data retrieval, and logout functionality
- **Shared utilities**: Type definitions, formatting helpers, and class name utilities

```mermaid
graph LR
Next["Next.js Runtime"] --> Navbar["Navbar.tsx"]
Auth["Auth Services"] --> AccountNav["account-nav.tsx"]
DOM["Window / Document"] --> Navbar
SiteNavbar["SiteNavbar.tsx"] --> Navbar
SiteNavbar --> AccountSlot["account-slot.tsx"]
AccountSlot --> AccountNav
```

**Diagram sources**
- [Navbar.tsx:1-7](file://frontend/components/Navbar.tsx#L1-L7)
- [SiteNavbar.tsx:1-5](file://frontend/components/SiteNavbar.tsx#L1-L5)
- [account-slot.tsx:1-3](file://frontend/components/auth/account-slot.tsx#L1-L3)

**Section sources**
- [Navbar.tsx:1-7](file://frontend/components/Navbar.tsx#L1-L7)
- [SiteNavbar.tsx:1-5](file://frontend/components/SiteNavbar.tsx#L1-L5)

## Performance Considerations
Optimized for both performance and user experience:

- Scroll listeners are throttled via `requestAnimationFrame` to minimize re-renders
- Event listeners are attached and detached in effects to prevent memory leaks
- Passive scroll listeners improve scroll performance
- Dropdown uses short delay to close, reducing frequent state changes during hover
- Server-side session resolution prevents client-side authentication overhead
- Suspense boundaries enable progressive rendering of account components
- Module-scoped cache prevents repeated authentication lookups during route changes
- For large navigation structures:
  - Consider virtualizing long lists if services grow significantly
  - Avoid heavy computations inside scroll handlers; keep them minimal
  - Prefer CSS transitions over JS animations where possible

## Troubleshooting Guide

Common issues and resolutions:

**Menu not appearing or overlapping incorrectly:**
- Verify z-index hierarchy: header and dropdown should be higher than content; mobile panel is lower than header
- Ensure no parent container overrides `overflow` or `z-index`

**Body scroll remains locked when opening mobile menu:**
- Confirm that component mounts and sets `document.body.style.overflow = "hidden"` when open
- Check that cleanup restores previous overflow value on unmount or when panel closes

**Active section not highlighting:**
- Ensure target sections have matching `id` attributes
- Confirm home route is active; active highlighting is disabled on non-home pages
- Validate header height calculation matches actual rendered height

**Smooth scrolling not working:**
- Respect `prefers-reduced-motion`; component switches to instant scrolling when user prefers reduced motion
- Ensure global CSS does not interfere with `window.scrollTo`

**Dropdown closes unexpectedly:**
- Hover interactions use short delay; ensure pointer stays within trigger area or panel
- Clicking outside closes dropdown; verify event delegation is not interfering

**Route changes do not reset menus:**
- Component resets menus on pathname changes; confirm no custom router behavior bypasses this effect

**Authentication-related issues:**
- Sign-in pill shows on every refresh: Ensure SiteNavbar resolves session on server side
- Account data not updating: Check Suspense boundaries and module-scoped cache
- Sign-out not working: Verify auth API endpoint and cookie clearing
- Route redirect after login failing: Check `next` parameter encoding and authentication flow

**Performance issues:**
- Excessive re-renders: Verify requestAnimationFrame usage in scroll handlers
- Memory leaks: Check event listener cleanup in useEffect hooks
- Slow initial load: Ensure Suspense boundaries are properly configured

**Section sources**
- [Navbar.tsx:98-115](file://frontend/components/Navbar.tsx#L98-L115)
- [Navbar.tsx:128-168](file://frontend/components/Navbar.tsx#L128-L168)
- [SiteNavbar.tsx:7-20](file://frontend/components/SiteNavbar.tsx#L7-L20)
- [account-nav.tsx:10-24](file://frontend/components/auth/account-nav.tsx#L10-L24)

## Conclusion
The updated Navbar component delivers a robust, accessible, and responsive navigation experience with comprehensive authentication integration. The new architecture separates concerns between presentation (Navbar), session management (SiteNavbar), and authentication UI (account components), creating a maintainable and scalable system.

Key improvements include:
- Server-side session resolution eliminates authentication flicker
- Suspense boundaries enable progressive rendering
- Module-scoped caching optimizes performance
- Comprehensive accessibility features throughout
- Seamless integration with Next.js routing and authentication flows

By following the styling patterns and troubleshooting guidance, teams can extend and customize the navigation confidently while preserving accessibility, responsiveness, and performance characteristics. The modular design allows for easy addition of new authentication features or navigation enhancements without disrupting existing functionality.