# Enquiry Form Handling

<cite>
**Referenced Files in This Document**
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [page.tsx (Paint Protection Film)](file://frontend/app/services/paint-protection-film/page.tsx)
- [page.tsx (Ceramic Coating)](file://frontend/app/services/ceramic-coating/page.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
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
This document explains the enquiry form system used across the Hunterz Car Accessories website. It covers how the form manages state, validates input, processes submissions on the client side, and integrates with WhatsApp for messaging. It also documents how service preselection works from service pages, how contact information is displayed, and how multiple communication channels are supported. Finally, it provides guidance on customization, data flow between components, error handling strategies, and user experience considerations.

## Project Structure
The enquiry feature is implemented as a reusable React component that can be embedded into any page. Service pages pass a preselected service name to the form so users do not need to select it manually. A floating WhatsApp button provides an alternative quick-start path to start a conversation.

```mermaid
graph TB
subgraph "Service Pages"
PPF["Paint Protection Film Page"]
CER["Ceramic Coating Page"]
end
subgraph "Shared UI"
ENQ["Enquiry Form Component"]
WA_BTN["Floating WhatsApp Button"]
end
subgraph "External Services"
WHATSAPP["WhatsApp Web / App"]
end
PPF --> ENQ
CER --> ENQ
ENQ --> WHATSAPP
WA_BTN --> WHATSAPP
```

**Diagram sources**
- [page.tsx (Paint Protection Film):59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [page.tsx (Ceramic Coating):67-95](file://frontend/app/services/ceramic-coating/page.tsx#L67-L95)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [WhatsAppButton.tsx:24-35](file://frontend/components/WhatsAppButton.tsx#L24-L35)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [page.tsx (Paint Protection Film):59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [page.tsx (Ceramic Coating):67-95](file://frontend/app/services/ceramic-coating/page.tsx#L67-L95)

## Core Components
- Enquiry form component: Provides the consultation form, contact details, and WhatsApp handoff.
- Floating WhatsApp button: Offers a persistent chat entry point with quick replies.
- Service configuration: Centralized service list used by navigation and shared across the site.
- Scroll reveal hook: Used by the form section to animate content when scrolled into view.

Key responsibilities:
- Enquiry.tsx: State management, validation via HTML attributes, message composition, WhatsApp URL generation, contact display, and accessibility.
- WhatsAppButton.tsx: Floating chat dialog, quick reply options, keyboard support, and intersection-based visibility behavior.
- services.ts: Canonical service definitions used elsewhere; the form uses its own local service list for selection.
- useReveal.ts: IntersectionObserver-based animation trigger for smooth reveal effects.

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [WhatsAppButton.tsx:24-61](file://frontend/components/WhatsAppButton.tsx#L24-L61)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

## Architecture Overview
The enquiry flow is client-side only. On submit, the form composes a structured message and opens WhatsApp with a prefilled text payload. There is no backend submission or server-side processing. The same WhatsApp number is used consistently across the form and the floating button.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "Service Page"
participant Form as "Enquiry Form"
participant Browser as "Browser"
participant WA as "WhatsApp"
Page->>Form : Render with defaultService prop
User->>Form : Fill fields and click Send Enquiry
Form->>Form : Compose prefilled message
Form->>Browser : window.open(WhatsApp link)
Browser-->>WA : Open WhatsApp with prefilled text
WA-->>User : Chat starts with team
```

**Diagram sources**
- [page.tsx (Paint Protection Film):72-72](file://frontend/app/services/paint-protection-film/page.tsx#L72-L72)
- [page.tsx (Ceramic Coating):85-85](file://frontend/app/services/ceramic-coating/page.tsx#L85-L85)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Detailed Component Analysis

### Enquiry Form Component
The form is a client-side React component that:
- Manages local state for name, phone, vehicle, service, and requirement.
- Uses HTML required attributes for basic validation.
- Builds a multi-line message and opens WhatsApp via a wa.me link.
- Displays contact rows for call, WhatsApp, email, and physical address.
- Supports optional preselection of the service through a prop.

State management:
- Local state holds all form fields.
- A generic update helper updates one field at a time using dynamic keys.
- The service field can be preselected via the defaultService prop.

Validation logic:
- Required fields: Name and Phone.
- Optional fields: Vehicle, Service, Requirement.
- No custom regex or server-side validation is performed.

Client-side processing workflow:
- Prevent default form submission.
- Build a formatted message string.
- Encode the message and open a new tab to WhatsApp.

Contact information display:
- Contact items include icon, label, value, and optional href.
- Clickable rows open tel:, mailto:, or https: links.
- Address row is non-clickable and displays multiline text.

Accessibility and UX:
- Labels are associated with inputs via htmlFor/id.
- Auto-complete hints improve mobile typing.
- Visual feedback includes focus states and hover transitions.
- Section reveals on scroll using the shared hook.

```mermaid
flowchart TD
Start(["Form Mount"]) --> InitState["Initialize form state<br/>with defaultService"]
InitState --> Input["User edits fields"]
Input --> Validate{"Required fields filled?"}
Validate --> |No| Hint["HTML validation prevents submit"]
Validate --> |Yes| Submit["onSubmit handler"]
Submit --> Compose["Compose prefilled message"]
Compose --> Encode["URL-encode message"]
Encode --> OpenWA["Open WhatsApp link in new tab"]
OpenWA --> End(["Conversation started"])
```

**Diagram sources**
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Enquiry.tsx:168-206](file://frontend/components/Enquiry.tsx#L168-L206)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)

### Floating WhatsApp Button
The floating button:
- Opens a small dialog with quick-reply options.
- Opens WhatsApp with a prefilled message based on the selected option.
- Hides itself when a sentinel element becomes visible, avoiding overlap with the footer’s bottom bar.
- Supports closing via Escape key.

Behavior highlights:
- Uses Next.js pathname to re-evaluate sentinel visibility after route changes.
- Uses IntersectionObserver to detect when the sentinel element enters the viewport.
- Maintains accessible dialog semantics when open.

```mermaid
sequenceDiagram
participant User as "User"
participant WA_BTN as "WhatsAppButton"
participant DOM as "DOM Sentinel"
participant WA as "WhatsApp"
User->>WA_BTN : Click floating button
WA_BTN->>WA_BTN : Show dialog with quick replies
User->>WA_BTN : Select quick reply
WA_BTN->>WA_BTN : Compose prefilled message
WA_BTN->>WA : Open wa.me link
WA-->>User : Chat starts
Note over WA_BTN,DOM : Visibility toggled by IntersectionObserver
```

**Diagram sources**
- [WhatsAppButton.tsx:24-35](file://frontend/components/WhatsAppButton.tsx#L24-L35)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [WhatsAppButton.tsx:52-61](file://frontend/components/WhatsAppButton.tsx#L52-L61)
- [WhatsAppButton.tsx:101-122](file://frontend/components/WhatsAppButton.tsx#L101-L122)

**Section sources**
- [WhatsAppButton.tsx:24-61](file://frontend/components/WhatsAppButton.tsx#L24-L61)
- [WhatsAppButton.tsx:63-161](file://frontend/components/WhatsAppButton.tsx#L63-L161)

### Service Preselection Mechanism
Each dedicated service page renders the Enquiry component and passes a defaultService prop. This ensures the service dropdown is already set to the relevant service when the user scrolls to the form.

Examples:
- Paint Protection Film page sets the service to “Paint Protection Film (PPF)”.
- Ceramic Coating page sets the service to “Ceramic Coating”.

```mermaid
flowchart LR
Route["Service Route"] --> Page["Service Page Component"]
Page --> Enq["Enquiry(defaultService)"]
Enq --> Dropdown["Service dropdown preselected"]
```

**Diagram sources**
- [page.tsx (Paint Protection Film):72-72](file://frontend/app/services/paint-protection-film/page.tsx#L72-L72)
- [page.tsx (Ceramic Coating):85-85](file://frontend/app/services/ceramic-coating/page.tsx#L85-L85)
- [Enquiry.tsx:77-95](file://frontend/components/Enquiry.tsx#L77-L95)

**Section sources**
- [page.tsx (Paint Protection Film):59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [page.tsx (Ceramic Coating):67-95](file://frontend/app/services/ceramic-coating/page.tsx#L67-L95)
- [Enquiry.tsx:77-95](file://frontend/components/Enquiry.tsx#L77-L95)

### Contact Information Display and Multiple Channels
The form includes a contact panel with four entries:
- Call Us: Opens the device dialer.
- WhatsApp: Opens a direct chat link.
- Email: Opens the default mail client.
- Visit Us: Displays the physical address without a link.

Each item has an icon, label, value, and optional href. Non-link items render as plain rows.

**Section sources**
- [Enquiry.tsx:21-31](file://frontend/components/Enquiry.tsx#L21-L31)
- [Enquiry.tsx:168-206](file://frontend/components/Enquiry.tsx#L168-L206)

### Data Flow Between Components
- Service pages provide context via props to the Enquiry component.
- The Enquiry component owns its state and does not depend on global stores.
- The WhatsAppButton is independent and always available for quick access.
- The services.ts file defines canonical service metadata used by navigation; the form maintains its own service list for selection.

```mermaid
graph LR
ServicesConfig["services.ts"] --> Nav["Navigation (outside scope)"]
ServicePage["Service Page"] --> Enquiry["Enquiry.tsx"]
Enquiry --> WhatsApp["wa.me Link"]
WhatsAppButton["WhatsAppButton.tsx"] --> WhatsApp
```

**Diagram sources**
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)
- [Enquiry.tsx:8-17](file://frontend/components/Enquiry.tsx#L8-L17)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Enquiry.tsx:8-17](file://frontend/components/Enquiry.tsx#L8-L17)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)

## Dependency Analysis
- Enquiry.tsx depends on:
  - React hooks for state and refs.
  - useReveal for scroll-triggered animations.
  - WhatsApp integration via wa.me URLs.
- WhatsAppButton.tsx depends on:
  - Next.js routing hook for pathname.
  - IntersectionObserver for sentinel detection.
  - Keyboard event listener for accessibility.
- Service pages depend on:
  - Enquiry component with defaultService prop.
- services.ts is independent and consumed by other parts of the app (e.g., navigation).

```mermaid
graph TB
Enquiry["Enquiry.tsx"] --> Reveal["useReveal.ts"]
Enquiry --> WA["wa.me"]
WA_Btn["WhatsAppButton.tsx"] --> NextNav["Next.js usePathname"]
WA_Btn --> Observer["IntersectionObserver"]
WA_Btn --> WA
ServicePages["Service Pages"] --> Enquiry
ServicesCfg["services.ts"] -.-> OtherUI["Other UI (e.g., Navbar)"]
```

**Diagram sources**
- [Enquiry.tsx:3-4](file://frontend/components/Enquiry.tsx#L3-L4)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:3-4](file://frontend/components/WhatsAppButton.tsx#L3-L4)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [page.tsx (Paint Protection Film):72-72](file://frontend/app/services/paint-protection-film/page.tsx#L72-L72)
- [page.tsx (Ceramic Coating):85-85](file://frontend/app/services/ceramic-coating/page.tsx#L85-L85)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

**Section sources**
- [Enquiry.tsx:3-4](file://frontend/components/Enquiry.tsx#L3-L4)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:3-4](file://frontend/components/WhatsAppButton.tsx#L3-L4)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [page.tsx (Paint Protection Film):72-72](file://frontend/app/services/paint-protection-film/page.tsx#L72-L72)
- [page.tsx (Ceramic Coating):85-85](file://frontend/app/services/ceramic-coating/page.tsx#L85-L85)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

## Performance Considerations
- Client-only submission avoids network requests to a backend, reducing server load.
- Using wa.me links leverages the browser’s native ability to open external apps efficiently.
- IntersectionObserver is used sparingly and disconnected after use to avoid memory leaks.
- Animations rely on CSS classes and delays, minimizing JavaScript work during interactions.
- Avoid heavy computations inside onChange handlers; current implementation only updates state.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- WhatsApp link does not open:
  - Ensure the device supports wa.me links and the WhatsApp app or web client is installed.
  - Check browser pop-up blockers; the form opens a new tab.
- Prefilled message appears truncated:
  - Verify message length; very long messages may be limited by WhatsApp clients.
- Default service not showing:
  - Confirm the service page passes the correct defaultService prop matching the service list in the form.
- Validation errors persist:
  - The form relies on HTML required attributes; ensure required fields are filled before submitting.
- Floating WhatsApp button overlaps footer:
  - The button hides itself when the sentinel element becomes visible; verify the sentinel exists and is rendered.

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Conclusion
The enquiry form system provides a simple, client-side pathway to initiate conversations with the Hunterz team via WhatsApp. It emphasizes clarity, accessibility, and consistency across service pages by preselecting the relevant service. The floating WhatsApp button complements the form by offering quick access to common intents. For future enhancements, consider adding richer validation, analytics tracking, and optional backend submission while preserving the lightweight WhatsApp-first approach.

[No sources needed since this section summarizes without analyzing specific files]