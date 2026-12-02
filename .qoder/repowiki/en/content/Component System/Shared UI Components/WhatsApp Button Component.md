# WhatsApp Button Component

<cite>
**Referenced Files in This Document**
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [verify-whatsapp.mjs](file://frontend/verify-whatsapp.mjs)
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
This document explains the floating WhatsApp Button component that provides persistent chat access across all pages. It covers positioning, animations, click handlers, message formatting, contact configuration, deep linking behavior, responsive and accessibility features, customization options, integration with enquiry forms, context passing, and common issues such as URL encoding, mobile app detection, and fallback behaviors.

## Project Structure
The button is rendered globally from the root layout so it appears on every route. A sentinel element in the footer controls when the floating button should step aside to avoid overlapping the bottom bar.

```mermaid
graph TB
Root["Root Layout<br/>app/layout.tsx"] --> Button["Floating WhatsApp Button<br/>components/WhatsAppButton.tsx"]
Footer["Footer Bottom Bar<br/>components/Footer.tsx"] --> Sentinel["Sentinel Element<br/>data-whatsapp-clear"]
Button --> Sentinel
Enquiry["Enquiry Form<br/>components/Enquiry.tsx"] --> WA_API["WhatsApp API<br/>wa.me link"]
Button --> WA_API
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [WhatsAppButton.tsx:24-50](file://frontend/components/WhatsAppButton.tsx#L24-L50)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

**Section sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

## Core Components
- Floating WhatsApp Button: a fixed-position, right-aligned panel with quick-reply buttons and a default conversation starter. It opens a prefilled WhatsApp chat in a new tab.
- Footer sentinel: an element at the bottom of the page that hides the floating button when visible to prevent overlap with the “Back to top” area.
- Enquiry form: composes a structured message from user inputs and sends it via WhatsApp.

Key responsibilities:
- Positioning and visibility control based on scroll position and footer sentinel intersection.
- Message composition and URL-safe encoding for the WhatsApp API.
- Accessibility attributes for keyboard and screen reader support.
- Responsive sizing and safe-area behavior.

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Architecture Overview
The component integrates into the application shell and communicates with the WhatsApp API through a web link. The footer sentinel drives visibility logic.

```mermaid
sequenceDiagram
participant User as "User"
participant Button as "WhatsAppButton"
participant DOM as "Document & Footer"
participant WA as "WhatsApp API (wa.me)"
User->>Button : Click floating icon
Button->>Button : Toggle open state
alt Opened
User->>Button : Select quick reply or start conversation
Button->>WA : window.open(wa.me?text=encoded)
else Closed
User->>Button : Press Escape or close button
Button->>Button : Close dialog
end
Note over DOM : IntersectionObserver watches footer sentinel
DOM-->>Button : Intersection changes -> hide/show
```

**Diagram sources**
- [WhatsAppButton.tsx:29-61](file://frontend/components/WhatsAppButton.tsx#L29-L61)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

## Detailed Component Analysis

### Floating WhatsApp Button
- Positioning: Fixed to the bottom-right corner with responsive offsets. Uses CSS transitions for smooth opacity and transform changes.
- Visibility: Controlled by a sentinel element in the footer. When the footer’s bottom bar intersects the viewport, the button fades out and becomes non-interactive.
- Animation: Pulse dot behind the icon; fade/slide transitions when hidden; hover and active scale effects on the icon.
- Click handler: Opens `https://wa.me/<number>?text=<encoded>` in a new tab with security flags.
- Quick replies: Predefined messages are composed and encoded before opening the link.
- Accessibility:
  - Icon button exposes `aria-label` and `aria-expanded`.
  - Dialog has `role="dialog"` and `aria-label`.
  - Escape key closes the dialog.
  - Hidden when cleared via `aria-hidden`.
- Customization:
  - Contact number and default message are module-level constants.
  - Quick replies can be extended or localized.
  - Styling uses utility classes for colors, spacing, and responsive breakpoints.

```mermaid
flowchart TD
Start(["Mount"]) --> FindSentinel["Find footer sentinel<br/>[data-whatsapp-clear]"]
FindSentinel --> Observe{"Sentinel found?"}
Observe --> |No| Idle["Keep button visible"]
Observe --> |Yes| Watch["Observe intersection"]
Watch --> Intersect{"Intersecting?"}
Intersect --> |Yes| Hide["Hide button<br/>pointer-events:none"]
Intersect --> |No| Show["Show button"]
Hide --> End(["Idle"])
Show --> End
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

### Footer Sentinel
- Purpose: Marks the bottom bar where the floating button should step aside to avoid overlapping “Back to top”.
- Behavior: The button observes this element; when intersecting, it hides itself.
- Integration: Placed inside the footer’s bottom bar section.

**Section sources**
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

### Enquiry Form Integration
- Message composition: Collects name, phone, vehicle, service, and requirement fields, then joins them into a multi-line message.
- Deep linking: Opens WhatsApp with the composed text URL-encoded.
- Context passing: Service selection can be preselected when rendering the form with a default value.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Enquiry Form"
participant WA as "WhatsApp API (wa.me)"
User->>Form : Fill fields and submit
Form->>Form : Compose message from fields
Form->>WA : window.open(wa.me?text=encoded)
WA-->>User : Prefilled chat opened
```

**Diagram sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

**Section sources**
- [Enquiry.tsx:1-200](file://frontend/components/Enquiry.tsx#L1-L200)

### Global Placement
- The button is included once in the root layout so it persists across routes.
- Route transitions keep the outgoing page in the document, ensuring the sentinel resolves correctly during navigation.

**Section sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)

## Dependency Analysis
- Next.js navigation hook is used to reset observer behavior on route changes.
- DOM APIs: `querySelectorAll`, `IntersectionObserver`, `getClientRects`.
- Browser APIs: `window.open` with security flags.
- External dependency: WhatsApp Web API via `wa.me` links.

```mermaid
graph LR
Button["WhatsAppButton.tsx"] --> NextNav["Next Navigation Hook"]
Button --> DOM["DOM APIs"]
Button --> Browser["window.open"]
Browser --> WA["WhatsApp API (wa.me)"]
Footer["Footer.tsx"] --> DOM
```

**Diagram sources**
- [WhatsAppButton.tsx:3-5](file://frontend/components/WhatsAppButton.tsx#L3-L5)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Performance Considerations
- IntersectionObserver is lightweight and only observes one sentinel element.
- Transitions use GPU-friendly properties (`opacity`, `transform`).
- Avoid heavy reflows by toggling classes rather than inline styles.
- Debouncing or throttling is not required due to minimal work in observers and event handlers.
- Keep quick replies concise to minimize payload size in URLs.

## Troubleshooting Guide

- URL encoding issues:
  - Ensure all message content is URL-encoded before appending to the query string.
  - Use percent-encoding for spaces and special characters.
  - Verify that line breaks are preserved in the WhatsApp client.

- Mobile app detection:
  - The component always opens a web link. If a native app is preferred, consider adding platform detection and switching to a custom scheme or intent URL.
  - Test on iOS and Android devices to confirm behavior.

- Fallback behaviors:
  - If `window.open` is blocked by pop-up blockers, instruct users to allow pop-ups for the site.
  - Provide alternative contact methods (e.g., direct link in the footer).

- Visibility problems:
  - Confirm the footer contains the sentinel element with the correct attribute.
  - Check that the sentinel is actually laid out (has client rects) before observing.
  - Validate that the button’s container is not clipped by parent overflow or z-index conflicts.

- Accessibility checks:
  - Ensure `aria-label` and `aria-expanded` are present on the trigger button.
  - Verify that the dialog has `role="dialog"` and `aria-label`.
  - Confirm Escape key closes the dialog and focus management is appropriate.

- Verification script:
  - Use the provided verification script to capture screenshots and metrics across desktop and mobile viewports, including hover states, menu interactions, and bottom-of-page behavior.

**Section sources**
- [WhatsAppButton.tsx:29-61](file://frontend/components/WhatsAppButton.tsx#L29-L61)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [verify-whatsapp.mjs:1-236](file://frontend/verify-whatsapp.mjs#L1-L236)

## Conclusion
The WhatsApp Button component delivers a consistent, accessible, and responsive chat entry point across the application. It integrates cleanly with the global layout, respects footer boundaries, formats messages safely for the WhatsApp API, and supports quick replies and enquiry form context. With careful attention to URL encoding, pop-up handling, and accessibility attributes, it provides reliable handoff to WhatsApp for customer conversations.