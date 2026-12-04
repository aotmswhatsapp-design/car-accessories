# Component Architecture

<cite>
**Referenced Files in This Document**
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [services.ts](file://frontend/lib/services.ts)
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [AccessoriesIntro.tsx](file://frontend/components/accessories/AccessoriesIntro.tsx)
- [AdminShell.module.css](file://frontend/components/admin/AdminShell.module.css)
- [admin-ui.ts](file://frontend/components/admin/admin-ui.ts)
- [admin-chrome.tsx](file://frontend/components/admin/admin-chrome.tsx)
- [admin-nav.tsx](file://frontend/components/admin/admin-nav.tsx)
- [panel.tsx](file://frontend/components/admin/panel.tsx)
- [protected layout.tsx](file://frontend/app/admin/(protected)/layout.tsx)
</cite>

## Update Summary
**Changes Made**
- Added comprehensive documentation for the enhanced admin shell system with glassmorphism styling
- Documented the new reusable admin components including AdminChrome, AdminNav, and shared UI constants
- Updated architecture overview to include the admin panel as a separate architectural layer
- Added detailed analysis of the glassmorphism design system and responsive layouts
- Included examples of how admin components integrate with the overall application architecture

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Admin Shell System](#admin-shell-system)
7. [Dependency Analysis](#dependency-analysis)
8. [Performance Considerations](#performance-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document explains the component architecture used across the Hunterz Car Accessories application. It focuses on how shared components are separated from service-specific sections, how pages are composed by combining reusable blocks, and how client-side and server-side responsibilities are divided. The architecture now includes a sophisticated admin shell system featuring glassmorphism effects, consistent styling primitives, and responsive layouts. It also documents prop interfaces, state management patterns, parent-to-child data flow, and the scroll-based animation hook system that powers reveal effects.

## Project Structure
The application is a Next.js project with:
- A root layout that sets global fonts, metadata, and a floating WhatsApp button.
- A home page that composes shared sections such as Navbar, Hero, Services, Why Hunterz, Reach, Statement, Enquiry, and Footer.
- Service pages under `app/services/*` that compose their own section folders under `components/<service>/`.
- Shared UI components at `components/`, including Navbar, Hero, Enquiry, and the scroll reveal hook.
- An enhanced admin shell system with reusable components providing consistent glassmorphism styling and responsive layouts.
- A central services configuration module that keeps navigation and routing consistent.

```mermaid
graph TB
Root["Root Layout<br/>fonts, metadata, body"] --> Home["Home Page<br/>composes shared sections"]
Root --> ServicePages["Service Pages<br/>e.g., car-accessories"]
Root --> AdminLayout["Admin Layout<br/>Protected routes"]
Home --> Shared["Shared Components<br/>Navbar, Hero, Enquiry, Footer"]
ServicePages --> ServiceSections["Service Sections<br/>accessories/*, ceramic/*, wheels/*, etc."]
ServicePages --> Shared
AdminLayout --> AdminShell["Admin Shell System<br/>glassmorphism + responsive"]
Shared --> Hook["Scroll Reveal Hook<br/>useReveal"]
Shared --> NavConfig["Services Config<br/>lib/services.ts"]
AdminShell --> AdminComponents["Admin Components<br/>chrome, nav, panel"]
AdminComponents --> AdminStyles["Admin Styles<br/>CSS modules + UI constants"]
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)
- [admin-ui.ts:1-78](file://frontend/components/admin/admin-ui.ts#L1-L78)
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [protected layout.tsx:1-40](file://frontend/app/admin/(protected)/layout.tsx#L1-L40)

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

## Core Components
- Root layout provides global fonts, SEO metadata, and wraps all pages with a full-height body and a floating WhatsApp button.
- The home page composes shared sections in a fixed order to build the landing experience.
- Navbar is a client-side component that manages scroll state, active section highlighting, mobile menu, and a services dropdown.
- Hero is a client-side component that renders the hero content, animated stats, brand marquee, and scroll-driven depth effect.
- Enquiry is a client-side form that composes a WhatsApp message and opens it in a new tab; it accepts a default service prop for preselection.
- useReveal is a client-side hook that reveals elements when they enter the viewport using IntersectionObserver and CSS animations.
- AdminChrome provides a complete admin shell with frosted glass sidebar, live telemetry bar, and responsive layout.
- AdminNav offers consistent navigation with active states, badges, and glassmorphism styling.
- Panel components provide shared headers, notices, and empty states with consistent styling.

Key responsibilities:
- Server components handle metadata, schema markup, and page composition.
- Client components manage interactivity, scroll behavior, and animations.
- Shared components provide consistent visual language and interaction patterns across pages.
- Admin components implement a cohesive glassmorphism design system with responsive layouts.

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [panel.tsx:1-71](file://frontend/components/admin/panel.tsx#L1-L71)

## Architecture Overview
The application follows a layered composition pattern with distinct architectural layers:
- Root layout defines global shell and assets.
- Pages (home and service routes) act as containers that import and arrange sections.
- Shared components (Navbar, Hero, Enquiry, Footer) are reused across pages.
- Service-specific sections live under feature folders and mirror a consistent set of blocks (hero, intro, what, benefits, process, compare, fit, care, faq, local).
- Admin shell system provides a complete administrative interface with glassmorphism styling and responsive layouts.
- Navigation and routing data are centralized in a services config module to keep links consistent between navbar and pages.

```mermaid
graph TB
subgraph "Shell Layer"
L["layout.tsx"]
AL["admin/(protected)/layout.tsx"]
end
subgraph "Page Layer"
H["app/page.tsx"]
S["app/services/*/page.tsx"]
AP["app/admin/(protected)/*"]
end
subgraph "Shared Components"
N["components/Navbar.tsx"]
HE["components/Hero.tsx"]
E["components/Enquiry.tsx"]
F["components/Footer.tsx"]
end
subgraph "Service Sections"
A1["components/accessories/*"]
C1["components/ceramic/*"]
W1["components/wheels/*"]
O1["components/offroad/*"]
I1["components/interior/*"]
P1["components/ppf/*"]
U1["components/sound/*"]
T1["components/thar/*"]
end
subgraph "Admin Shell System"
AC["components/admin/admin-chrome.tsx"]
AN["components/admin/admin-nav.tsx"]
AP2["components/admin/panel.tsx"]
AS["components/admin/AdminShell.module.css"]
AU["components/admin/admin-ui.ts"]
end
subgraph "Utilities"
R["components/useReveal.ts"]
SVC["lib/services.ts"]
end
L --> H
L --> S
AL --> AP
H --> N
H --> HE
H --> E
H --> F
S --> N
S --> A1
S --> C1
S --> W1
S --> O1
S --> I1
S --> P1
S --> U1
S --> T1
AP --> AC
AC --> AN
AC --> AP2
AC --> AS
AP2 --> AU
N --> SVC
E --> R
A1 --> R
C1 --> R
W1 --> R
O1 --> R
I1 --> R
P1 --> R
U1 --> R
T1 --> R
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [panel.tsx:1-71](file://frontend/components/admin/panel.tsx#L1-L71)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)
- [admin-ui.ts:1-78](file://frontend/components/admin/admin-ui.ts#L1-L78)
- [protected layout.tsx:1-40](file://frontend/app/admin/(protected)/layout.tsx#L1-L40)

## Detailed Component Analysis

### Root Layout and Global Shell
- Sets Google fonts via CSS variables.
- Declares site-wide metadata for title, description, and keywords.
- Wraps children in html/body with smooth scrolling and antialiasing.
- Injects a floating WhatsAppButton into every page.

```mermaid
flowchart TD
Start(["App bootstrap"]) --> Fonts["Load Google fonts<br/>and CSS variables"]
Fonts --> Meta["Set site metadata"]
Meta --> Body["Render <body> with children"]
Body --> WhatsApp["Append WhatsAppButton"]
WhatsApp --> End(["Page ready"])
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)

### Home Page Composition
- Imports shared components and arranges them in a logical sequence.
- Uses a main container to stack sections vertically.
- No client-side logic here; pure composition.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Layout as "Root Layout"
participant Home as "Home Page"
participant Navbar as "Navbar"
participant Hero as "Hero"
participant Enquiry as "Enquiry"
participant Footer as "Footer"
Browser->>Layout : Render root
Layout-->>Home : Provide children
Home->>Navbar : Render top nav
Home->>Hero : Render hero block
Home->>Enquiry : Render contact block
Home->>Footer : Render footer
Navbar-->>Browser : Interactive header
Hero-->>Browser : Animated hero
Enquiry-->>Browser : Contact form
Footer-->>Browser : Site footer
```

**Diagram sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

### Navbar: Client-Side Navigation and Scroll State
Responsibilities:
- Tracks scroll position to switch from transparent to solid header.
- Highlights the active section on the home page based on scroll position.
- Manages desktop services dropdown and mobile accordion.
- Provides precise anchor scrolling with header offset handling.
- Integrates with the centralized services list for consistent navigation.

```mermaid
classDiagram
class Navbar {
+state scrolled
+state open
+state servicesOpen
+state activeId
+goTo(id) void
+openServices() void
+closeServices() void
+goHome(event) void
}
class ServicesConfig {
+serviceLinks : ServiceLink[]
}
Navbar --> ServicesConfig : "reads serviceLinks"
```

**Diagram sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

### Hero: Client-Side Animations and Scroll Depth
Responsibilities:
- Renders hero content, animated statistics, brand marquee, and service ticker.
- Computes a scroll-driven depth variable to animate background layers.
- Respects reduced motion preferences.

```mermaid
flowchart TD
Init(["Mount Hero"]) --> Observe["Observe scroll events"]
Observe --> Compute["Compute progress from rect.top / height"]
Compute --> UpdateCSS["Write --sp CSS variable"]
UpdateCSS --> Animate["Apply CSS transitions/animations"]
Animate --> Reduced{"prefers-reduced-motion?"}
Reduced --> |Yes| Skip["Skip JS animation"]
Reduced --> |No| Continue["Continue animation loop"]
Skip --> End(["Idle"])
Continue --> End
```

**Diagram sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)

### Enquiry Form: Client-Side State and WhatsApp Integration
Responsibilities:
- Maintains local form state for name, phone, vehicle, service, and requirement.
- Accepts a default service prop to preselect the service field.
- On submit, builds a formatted message and opens WhatsApp with prefilled text.
- Uses the reveal hook to animate entrance.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Enquiry Form"
participant Hook as "useReveal"
participant WA as "WhatsApp Web"
User->>Form : Fill fields
Form->>Hook : Observe section visibility
Hook-->>Form : Reveal flag
User->>Form : Submit
Form->>Form : Compose message
Form->>WA : window.open(wa.me/?text=...)
WA-->>User : New chat opened
```

**Diagram sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### Service Page Composition: Car Accessories Example
Responsibilities:
- Declares page-level metadata and Open Graph tags.
- Injects JSON-LD schema for SEO.
- Composes service-specific sections in a consistent order.
- Passes a default service to the shared Enquiry component.

```mermaid
sequenceDiagram
participant Router as "Next Router"
participant Page as "CarAccessoriesPage"
participant Sections as "Accessories Sections"
participant Enq as "Enquiry"
participant Schema as "JSON-LD"
Router->>Page : Load route
Page->>Schema : Inject service schema
Page->>Sections : Render hero, intro, what, benefits, services, standards, process, compare, fit, care, faq, local
Page->>Enq : Render with defaultService="Car Accessories"
Sections-->>Router : Complete render
Enq-->>Router : Complete render
```

**Diagram sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

**Section sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)

### Service Section Pattern: AccessoriesHero and AccessoriesIntro
- AccessoriesHero is a server component that renders above-the-fold content with pure CSS animations and no observer dependency.
- AccessoriesIntro uses the reveal hook to animate paragraphs and callouts once visible.

```mermaid
classDiagram
class AccessoriesHero {
+renders breadcrumb
+renders headline and copy
+renders CTAs
+renders specs grid
+renders image card
}
class AccessoriesIntro {
+uses useReveal()
+renders paragraphs
+renders important note
}
AccessoriesIntro --> useReveal : "scroll-triggered reveal"
```

**Diagram sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Admin Shell System

### Enhanced Admin Shell Architecture
The admin shell system provides a complete administrative interface built on a sophisticated glassmorphism design system. It consists of three main layers:

1. **Shell Layer**: AdminChrome component that provides the complete layout with frosted glass sidebar, live telemetry bar, and responsive design.
2. **Navigation Layer**: AdminNav component offering consistent navigation with active states, badges, and glassmorphism styling.
3. **Styling Layer**: Comprehensive CSS modules and TypeScript constants providing consistent visual language.

```mermaid
graph TB
subgraph "Admin Shell Architecture"
AC["AdminChrome<br/>Main Container"]
AN["AdminNav<br/>Sidebar Navigation"]
PS["Panel Components<br/>Headers & States"]
CS["CSS Modules<br/>AdminShell.module.css"]
TS["TypeScript Constants<br/>admin-ui.ts"]
end
subgraph "Design System"
GS["Glass Morphism<br/>backdrop-filter blur"]
GR["Gradient Orbs<br/>warm orange accents"]
RP["Responsive Layout<br/>mobile-first approach"]
ST["Typography Scale<br/>consistent sizing"]
end
AC --> AN
AC --> PS
AC --> CS
AN --> CS
PS --> CS
CS --> TS
AC --> GS
AC --> GR
AC --> RP
AC --> ST
```

**Diagram sources**
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [panel.tsx:1-71](file://frontend/components/admin/panel.tsx#L1-L71)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)
- [admin-ui.ts:1-78](file://frontend/components/admin/admin-ui.ts#L1-L78)

### AdminChrome: Main Container Component
The AdminChrome component serves as the primary container for all admin pages, providing:

- **Frosted Glass Sidebar**: Responsive sidebar with navigation, user profile, and branding
- **Live Telemetry Bar**: Real-time database status and summary statistics
- **Background Effects**: Warm charcoal backdrop with gradient orbs and studio grid
- **Responsive Layout**: Mobile-first design that adapts from stacked to side-by-side layouts

Key features:
- Fetches live database summary and health status
- Displays real-time connection status with animated indicators
- Shows product, order, and enquiry counts
- Provides refresh functionality for live data updates
- Handles user authentication and role display

**Section sources**
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)

### AdminNav: Navigation Component
The AdminNav component provides consistent navigation across all admin sections with:

- **Active State Management**: Automatic highlighting based on current pathname
- **Badge Support**: Visual indicators for new enquiries, orders, and low stock items
- **Icon System**: Consistent SVG icons with proper accessibility attributes
- **Glassmorphism Styling**: Active items feature gradient backgrounds and glow effects

Navigation items include:
- Admin dashboard
- Products management (with low stock badge)
- Enquiries (with new count badge)
- Orders (with new count badge)
- Customers
- Categories
- Coupons
- Settings

**Section sources**
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)

### Panel Components: Shared UI Elements
The panel components provide consistent headers, notices, and empty states:

- **PageHeader**: Standardized page headers with eyebrow text, titles, descriptions, and actions
- **Notice**: Alert boxes for API errors and important notifications
- **EmptyState**: Consistent empty state messaging with decorative elements

These components ensure visual consistency across all admin screens while maintaining the glassmorphism design language.

**Section sources**
- [panel.tsx:1-71](file://frontend/components/admin/panel.tsx#L1-L71)

### Glassmorphism Design System
The admin shell implements a comprehensive glassmorphism design system through:

#### CSS Modules (AdminShell.module.css)
- **Backdrop Effects**: Layered warm charcoal gradients with radial overlays
- **Glass Surfaces**: Frosted glass panels with backdrop-filter blur and transparency
- **Gradient Orbs**: Warm orange and silver ambient lighting effects
- **Typography**: Signature metallic-orange gradient titles with underline decorations
- **Navigation States**: Active and idle states with glow effects and border treatments
- **Responsive Breakpoints**: Mobile-first approach with tablet and desktop optimizations

#### TypeScript Constants (admin-ui.ts)
- **Card Variants**: Primary and hover states for glass cards
- **Input Components**: Styled form inputs with focus states and accessibility
- **Button Systems**: Primary, secondary, compact, and danger variants
- **Typography Classes**: Labels, headings, and link decorations
- **Status Indicators**: Badges, pills, and skeleton loading states

The design system ensures consistent visual language across all admin components while providing flexible building blocks for different use cases.

**Section sources**
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)
- [admin-ui.ts:1-78](file://frontend/components/admin/admin-ui.ts#L1-L78)

### Admin Layout Integration
The admin layout integrates with the authentication system and provides loading states:

- **Suspense Boundary**: Wraps admin content with loading fallback
- **Authentication Guard**: Ensures only staff users can access admin routes
- **Loading Shell**: Provides branded loading indicator during authentication
- **Error Handling**: Graceful fallbacks for authentication failures

```mermaid
flowchart TD
Start(["Admin Route Access"]) --> Suspense["Suspense Boundary"]
Suspense --> AuthCheck["requireStaff()"]
AuthCheck --> |Success| AdminChrome["AdminChrome Component"]
AuthCheck --> |Failure| Redirect["Redirect to Login"]
AdminChrome --> Content["Admin Content"]
Suspense --> Loading["AdminLoadingShell"]
```

**Diagram sources**
- [protected layout.tsx:1-40](file://frontend/app/admin/(protected)/layout.tsx#L1-L40)

**Section sources**
- [protected layout.tsx:1-40](file://frontend/app/admin/(protected)/layout.tsx#L1-L40)

## Dependency Analysis
- Navbar depends on the centralized services configuration to keep navigation consistent across desktop and mobile views.
- Enquiry depends on the reveal hook for scroll-triggered animations.
- Service pages depend on both shared components and feature-specific sections.
- Hero and service heroes rely on CSS animations and optional scroll-driven variables.
- AdminChrome depends on admin-api for live data and auth-server for user authentication.
- AdminNav depends on next/navigation for pathname-based active states.
- Panel components depend on AdminShell CSS modules for consistent styling.
- All admin components share the admin-ui.ts constants for visual consistency.

```mermaid
graph LR
SVC["lib/services.ts"] --> NAV["components/Navbar.tsx"]
REVEAL["components/useReveal.ts"] --> ENQ["components/Enquiry.tsx"]
REVEAL --> ACCINTRO["components/accessories/AccessoriesIntro.tsx"]
PAGE["app/page.tsx"] --> NAV
PAGE --> HERO["components/Hero.tsx"]
PAGE --> ENQ
SERVICEPAGE["app/services/car-accessories/page.tsx"] --> ACCSECTIONS["components/accessories/*"]
SERVICEPAGE --> ENQ
ADMINCHROME["components/admin/admin-chrome.tsx"] --> ADMINAPI["lib/admin-api.ts"]
ADMINCHROME --> AUTHSERVER["lib/auth-server.ts"]
ADMINNAV["components/admin/admin-nav.tsx"] --> NEXTNAV["next/navigation"]
PANEL["components/admin/panel.tsx"] --> ADMINCSS["AdminShell.module.css"]
ADMINCSS --> ADMINUI["admin-ui.ts"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [panel.tsx:1-71](file://frontend/components/admin/panel.tsx#L1-L71)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)
- [admin-ui.ts:1-78](file://frontend/components/admin/admin-ui.ts#L1-L78)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-L95)
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)
- [panel.tsx:1-71](file://frontend/components/admin/panel.tsx#L1-L71)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)
- [admin-ui.ts:1-78](file://frontend/components/admin/admin-ui.ts#L1-L78)

## Performance Considerations
- Use requestAnimationFrame for scroll handlers to avoid layout thrashing.
- Respect prefers-reduced-motion to disable heavy animations when requested.
- Keep above-the-fold content free of observers where possible to avoid initial paint delays.
- Centralize navigation data to reduce duplication and re-renders caused by inconsistent lists.
- Prefer CSS animations for entrance effects and reserve JavaScript for state changes only.
- Admin shell uses efficient CSS backdrop-filter for glassmorphism effects.
- AdminChrome fetches data concurrently using Promise.all for optimal performance.
- AdminNav uses client-side routing for instant navigation without page reloads.
- Glass morphism effects are optimized with proper isolation and will-change properties.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Anchor links not scrolling correctly: Ensure target sections exist and have IDs; verify header offset calculation before scrolling.
- Mobile menu not closing: Confirm Escape key listener and pointer-outside clicks are wired; ensure body overflow lock is released before scrolling.
- Reveal animations not triggering: Check IntersectionObserver availability and threshold; confirm element is within viewport after mount.
- Services dropdown flickering: Adjust close delay and hover boundaries; ensure inert attribute toggles correctly.
- Admin shell not displaying: Verify authentication guard is working and user has proper permissions.
- Glassmorphism effects not rendering: Check browser support for backdrop-filter and ensure proper CSS isolation.
- Admin navigation not updating: Confirm pathname detection logic and active state calculations.
- Live telemetry not showing: Verify admin-api endpoints are accessible and database connection is healthy.

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [admin-chrome.tsx:1-176](file://frontend/components/admin/admin-chrome.tsx#L1-L176)
- [admin-nav.tsx:1-178](file://frontend/components/admin/admin-nav.tsx#L1-L178)

## Conclusion
The Hunterz Car Accessories application uses a clear separation between shared and service-specific components. Pages act as composition layers that combine reusable sections while keeping client-side concerns isolated in dedicated components. The reveal hook standardizes scroll-triggered animations, and centralized navigation data ensures consistency across the app. 

The enhanced admin shell system adds a sophisticated administrative interface featuring glassmorphism styling, responsive layouts, and consistent visual language. The admin components provide a complete solution for managing the car accessories business with real-time data, intuitive navigation, and professional styling that matches the storefront's brand identity.

This architecture supports scalability, maintainability, and a consistent user experience across the home page, individual service routes, and the administrative panel. The modular design allows for easy extension and modification while maintaining visual and functional consistency throughout the application.

[No sources needed since this section summarizes without analyzing specific files]