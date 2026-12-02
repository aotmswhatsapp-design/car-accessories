# Data Flow Patterns

<cite>
**Referenced Files in This Document**
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [AccessoriesIntro.tsx](file://frontend/components/accessories/AccessoriesIntro.tsx)
- [globals.css](file://frontend/app/globals.css)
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
This document explains how data flows through the Hunterz Car Accessories application, focusing on:
- Form data from user input to WhatsApp handoff
- Scroll-triggered animations using Intersection Observer
- Centralized service configuration and its flow into UI components
- Event handling, state updates, and cross-component communication patterns

The application is a Next.js frontend where most interactions are client-side. External communication happens through browser APIs such as `window.open` for WhatsApp links rather than server endpoints.

## Project Structure
At a high level:
- The home page composes top-level sections including navigation, hero, services, enquiry, and footer.
- Service pages under `app/services/*` render feature-specific content.
- Shared behavior lives in reusable components and hooks, notably the scroll reveal hook and the floating WhatsApp button.
- Centralized service metadata is exported from a single module and consumed by navigation and other UI parts.

```mermaid
graph TB
Home["Home Page<br/>app/page.tsx"] --> Navbar["Navbar<br/>components/Navbar.tsx"]
Home --> Enquiry["Enquiry Form<br/>components/Enquiry.tsx"]
Home --> ServicesSection["Services Section<br/>components/Services.tsx"]
Home --> Footer["Footer<br/>components/Footer.tsx"]
Navbar --> ServiceConfig["Service Links Config<br/>lib/services.ts"]
Enquiry --> RevealHook["Scroll Reveal Hook<br/>components/useReveal.ts"]
Enquiry --> WhatsAppHandoff["WhatsApp Handoff<br/>window.open"]
WhatsAppButton["Floating WhatsApp Button<br/>components/WhatsAppButton.tsx"] --> WhatsAppHandoff
ServicePage["Service Pages<br/>app/services/*"] --> RevealHook
ServicePage --> Enquiry
```

**Diagram sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Core Components
This section outlines the primary building blocks involved in data flow and state management.

- **Scroll Reveal Hook**: Provides a boolean reveal flag based on intersection with the viewport. It manages an internal ready/shown state and returns a ref plus a computed reveal value.
- **Enquiry Form**: Holds local form state, validates via HTML attributes, formats a message, and opens WhatsApp with prefilled text.
- **Floating WhatsApp Button**: Manages open/closed UI state, keyboard accessibility, and uses Intersection Observer to hide itself when the footer’s sentinel appears.
- **Service Configuration**: A single source of truth for service links used across navigation and related UI.
- **Navbar**: Uses service configuration and scroll events to update active states and manage dropdowns.

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:38-200](file://frontend/components/Navbar.tsx#L38-L200)

## Architecture Overview
The application follows a component-driven architecture with localized state and shared utilities:
- State is mostly local to components (form state, UI toggles).
- Cross-component communication occurs through props, shared configuration modules, and DOM-based signals (e.g., sentinel elements).
- External integrations are handled via browser APIs; there is no backend API layer visible in these files.

```mermaid
sequenceDiagram
participant User as "User"
participant Enquiry as "Enquiry Form"
participant Browser as "Browser"
participant WhatsApp as "WhatsApp"
User->>Enquiry : Fill name, phone, vehicle, service, requirement
Enquiry->>Enquiry : Update local form state
User->>Enquiry : Submit form
Enquiry->>Enquiry : Compose prefilled message
Enquiry->>Browser : window.open(WhatsApp link)
Browser-->>WhatsApp : Open chat with prefilled text
```

**Diagram sources**
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

## Detailed Component Analysis

### Scroll-Triggered Animation System
The scroll animation system is centered around a custom hook that uses Intersection Observer to flip a reveal flag once per element.

Key behaviors:
- If Intersection Observer is unavailable or reduced motion is preferred, it immediately reveals content.
- If the element is already visible during mount, it reveals without waiting.
- Otherwise, it observes the element and flips the reveal flag when intersecting, then disconnects the observer.
- Components receive a ref and a boolean reveal flag to apply CSS animations conditionally.

```mermaid
flowchart TD
Start(["Component mounts"]) --> CheckIO["Check IntersectionObserver support<br/>and reduced motion preference"]
CheckIO --> |Unavailable or reduced motion| ForceShow["Set ready=true, shown=true"]
CheckIO --> |Available| CheckVisible["Check if element is already visible"]
CheckVisible --> |Yes| ForceShow
CheckVisible --> |No| CreateObserver["Create IntersectionObserver"]
CreateObserver --> SetReady["Set ready=true, shown=false"]
SetReady --> Observe["Observe element"]
Observe --> Intersect{"Element intersects?"}
Intersect --> |Yes| Show["Set shown=true and disconnect observer"]
Intersect --> |No| Wait["Wait for intersection"]
Show --> End(["Return {ref, reveal}"])
ForceShow --> End
```

**Diagram sources**
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)

### Form Data Flow to WhatsApp
The enquiry form demonstrates controlled inputs, local state updates, and external handoff:
- Controlled inputs bind to a local form object.
- A helper updater function creates typed change handlers for each field.
- On submit, the form prevents default, builds a multi-line message, and opens WhatsApp with a prefilled URL-encoded message.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Enquiry Form"
participant State as "Local State"
participant Browser as "Browser"
participant WhatsApp as "WhatsApp"
User->>Form : Type into fields
Form->>State : setForm({ ...prev, key : value })
User->>Form : Click Submit
Form->>Form : Prevent default
Form->>Form : Build message string
Form->>Browser : window.open(wa.me link with encoded text)
Browser-->>WhatsApp : Open new tab/chat
```

**Diagram sources**
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)

### Floating WhatsApp Button and Sentinel Communication
The floating WhatsApp button manages its own visibility and interaction state:
- It maintains `open` and `clear` states.
- It finds a sentinel element marked with a specific attribute and uses Intersection Observer to determine whether to clear/hide itself.
- It provides quick reply options that open WhatsApp with predefined messages.

```mermaid
sequenceDiagram
participant Button as "WhatsAppButton"
participant DOM as "Document"
participant Observer as "IntersectionObserver"
participant Browser as "Browser"
participant WhatsApp as "WhatsApp"
Button->>DOM : Query sentinel elements
Button->>Observer : Observe sentinel
Observer-->>Button : Entry.isIntersecting changes
Button->>Button : Update clear state
User->>Button : Click quick reply
Button->>Browser : window.open(wa.me link with message)
Browser-->>WhatsApp : Open chat
```

**Diagram sources**
- [WhatsAppButton.tsx:24-50](file://frontend/components/WhatsAppButton.tsx#L24-L50)
- [WhatsAppButton.tsx:101-121](file://frontend/components/WhatsAppButton.tsx#L101-L121)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

### Centralized Service Configuration Pattern
Service metadata is centralized in a single module and consumed by navigation and related UI:
- The configuration exports an array of service objects with index, label, category, and href.
- The navbar consumes this list to build dropdowns and mobile menus, ensuring consistency across views.

```mermaid
flowchart LR
Config["serviceLinks config<br/>lib/services.ts"] --> Navbar["Navbar<br/>components/Navbar.tsx"]
Config --> OtherUI["Other UI that needs service routes"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:38-200](file://frontend/components/Navbar.tsx#L38-L200)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:38-200](file://frontend/components/Navbar.tsx#L38-L200)

### Event Handling and State Updates
Common patterns include:
- Controlled inputs updating local state via a generic updater function.
- Keyboard event listeners for accessibility (Escape to close menus or dialogs).
- Pointer and scroll event listeners managed with proper cleanup in effects.
- Route-aware resets to ensure consistent UI state after navigation.

Examples:
- Enquiry form controlled inputs and submit handler.
- WhatsApp button Escape key listener and toggle logic.
- Navbar scroll and resize listeners with debounced frame updates.

**Section sources**
- [Enquiry.tsx:97-119](file://frontend/components/Enquiry.tsx#L97-L119)
- [WhatsAppButton.tsx:52-61](file://frontend/components/WhatsAppButton.tsx#L52-L61)
- [Navbar.tsx:52-74](file://frontend/components/Navbar.tsx#L52-L74)
- [Navbar.tsx:148-191](file://frontend/components/Navbar.tsx#L148-L191)

### Cross-Component Communication Patterns
- **Props**: Parent components pass configuration or initial values down (e.g., default service selection).
- **Shared Modules**: Centralized configuration modules provide consistent data to multiple consumers.
- **DOM Signals**: Sentinel elements and IDs coordinate layout-dependent behavior (e.g., hiding floating buttons near footer).
- **Hooks**: Custom hooks encapsulate complex behavior like scroll observation and expose simple interfaces to components.

**Section sources**
- [Enquiry.tsx:77-95](file://frontend/components/Enquiry.tsx#L77-L95)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

## Dependency Analysis
The following diagram maps key dependencies among core files:

```mermaid
graph TB
useReveal["useReveal.ts"] --> AccessoriesIntro["AccessoriesIntro.tsx"]
useReveal --> Enquiry["Enquiry.tsx"]
services["services.ts"] --> Navbar["Navbar.tsx"]
Enquiry --> WhatsAppButton["WhatsAppButton.tsx"]
page["app/page.tsx"] --> Enquiry
page --> Navbar
AccessoriesHero["AccessoriesHero.tsx"] --> page
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [AccessoriesIntro.tsx:1-158](file://frontend/components/accessories/AccessoriesIntro.tsx#L1-L158)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:38-200](file://frontend/components/Navbar.tsx#L38-L200)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-L272)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)

## Performance Considerations
- **Intersection Observer usage**: Observers are created lazily and disconnected after first intersection to avoid unnecessary work.
- **Reduced motion support**: Both the reveal hook and global styles respect `prefers-reduced-motion`, minimizing animation overhead for users who prefer less motion.
- **Event listener cleanup**: Effects remove scroll, resize, pointer, and keyboard listeners to prevent memory leaks.
- **CSS-driven animations**: Many visual transitions are handled by CSS classes and keyframes, reducing JavaScript workload during animations.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- **Animations not triggering**: Ensure the target element has a ref passed to the reveal hook and that the element is within the viewport. Verify that Intersection Observer is available and reduced motion is not forcing immediate show.
- **WhatsApp link not opening**: Confirm that `window.open` is allowed by the browser and that the link includes a properly encoded message. Check that the WhatsApp number is correct.
- **Floating button not hiding**: Verify that the sentinel element exists and is visible in the DOM. Ensure the Intersection Observer is observing the correct element and that route changes do not remove the sentinel unexpectedly.
- **Navbar state inconsistencies**: After route changes, confirm that menu states reset and scroll listeners are cleaned up.

**Section sources**
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [Navbar.tsx:179-191](file://frontend/components/Navbar.tsx#L179-L191)

## Conclusion
The Hunterz Car Accessories application uses straightforward, component-local state combined with shared configuration and browser APIs to deliver a responsive and accessible experience:
- Form data flows from controlled inputs to local state and then to WhatsApp via URL-based handoff.
- Scroll-triggered animations rely on a robust Intersection Observer hook that gracefully handles edge cases and respects user preferences.
- Centralized service configuration ensures consistency across navigation and UI.
- Event handling and cleanup follow React best practices, improving reliability and performance.

These patterns make the codebase maintainable and extensible while keeping external integration simple and user-friendly.