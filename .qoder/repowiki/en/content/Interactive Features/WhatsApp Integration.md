# WhatsApp Integration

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
This document explains the WhatsApp integration used across the site. It covers the floating WhatsApp button, its positioning and responsive behavior, accessibility features, quick reply system, automatic hiding when the footer is visible using Intersection Observer, configuration options for phone numbers and messages, and security considerations for external links. It also includes examples of customization and troubleshooting guidance.

## Project Structure
The WhatsApp feature spans a few focused files:
- A client-side floating component that renders the button and chat dialog.
- The root layout that mounts the floating component globally.
- Footer elements that provide an alternative WhatsApp link and act as a sentinel for auto-hiding.
- An enquiry form that composes a prefilled message and opens WhatsApp.
- A verification script that automates testing across desktop and mobile viewports.

```mermaid
graph TB
Layout["Root Layout<br/>mounts global component"] --> Button["Floating WhatsApp Button"]
Button --> FooterSentinel["Footer Bottom Bar<br/>data-whatsapp-clear"]
Button --> QuickReplies["Quick Replies Dialog"]
Enquiry["Enquiry Form"] --> WhatsAppAPI["wa.me Link"]
Button --> WhatsAppAPI
Verify["Automated Verification Script"] --> Browser["Headless Chrome via CDP"]
Browser --> Button
Browser --> FooterSentinel
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Footer.tsx:180-191](file://frontend/components/Footer.tsx#L180-L191)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [verify-whatsapp.mjs:144-227](file://frontend/verify-whatsapp.mjs#L144-L227)

**Section sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Footer.tsx:180-191](file://frontend/components/Footer.tsx#L180-L191)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [verify-whatsapp.mjs:144-227](file://frontend/verify-whatsapp.mjs#L144-L227)

## Core Components
- Floating WhatsApp Button: A fixed-position button pinned to the bottom-right corner. It opens a pre-filled WhatsApp chat in a new tab and provides a quick-reply dialog with predefined topics and a custom message option.
- Footer Sentinel: A footer element marked with a data attribute that triggers automatic hiding of the floating button when it becomes visible near the viewport bottom.
- Enquiry Form: A no-backend form that composes a structured message and opens WhatsApp with the encoded text.

Key behaviors:
- Positioning: Fixed at bottom-right with responsive offsets.
- Visibility: Auto-hides when the footer’s bottom bar enters the viewport; reappears on scroll up.
- Accessibility: Uses aria-label, aria-expanded, role="dialog", keyboard support (Escape to close), and aria-hidden when hidden.
- Security: External links open in a new tab with rel="noopener noreferrer" and use encodeURIComponent for safe URL encoding.

**Section sources**
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Footer.tsx:180-191](file://frontend/components/Footer.tsx#L180-L191)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Architecture Overview
The integration uses a simple client-side architecture:
- Root layout mounts the floating component once per page.
- The floating component observes a sentinel element in the DOM to decide visibility.
- Click actions open wa.me links with pre-encoded messages.
- The footer contains both a direct WhatsApp link and the sentinel element.
- The enquiry form composes a multi-line message and opens WhatsApp.

```mermaid
sequenceDiagram
participant User as "User"
participant Layout as "Root Layout"
participant Button as "WhatsAppButton"
participant Footer as "Footer"
participant WA as "WhatsApp API (wa.me)"
Layout->>Button : Mount globally
User->>Button : Click floating button
Button->>Button : Open quick replies dialog
User->>Button : Select quick reply or start conversation
Button->>WA : window.open(wa.me?text=encodedMessage)
Note over Button,WA : Opens in new tab with noopener,noreferrer
User->>Footer : Scroll to bottom
Footer-->>Button : Sentinel intersects viewport
Button->>Button : Hide floating button
User->>Footer : Scroll up
Footer-->>Button : Sentinel leaves viewport
Button->>Button : Show floating button again
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [WhatsAppButton.tsx:29-50](file://frontend/components/WhatsAppButton.tsx#L29-L50)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

## Detailed Component Analysis

### Floating WhatsApp Button
Responsibilities:
- Render a fixed-position FAB with accessible labels and expanded state.
- Manage a quick-reply dialog with predefined messages and a default message.
- Observe a sentinel element to hide/show based on footer visibility.
- Open WhatsApp with a properly encoded message.

Positioning and responsive behavior:
- Fixed at bottom-right with smaller offsets on small screens and larger offsets on medium+ screens.
- Transitions smoothly into a hidden state when the footer is visible.

Accessibility:
- aria-label toggles between open/close states.
- aria-expanded reflects dialog state.
- Escape key closes the dialog.
- Dialog has role="dialog" and aria-label.

Quick replies:
- Predefined options compose a friendly greeting plus the selected topic.
- “Start a conversation” uses a default message.

Intersection Observer logic:
- Finds the first visible element with the sentinel attribute.
- Observes intersection with a bottom margin so the button hides before the footer overlaps.
- Re-runs on route changes to resolve the correct sentinel copy during transitions.

Security:
- Links open in a new tab with noopener and noreferrer.
- Message text is URL-encoded before appending to the query string.

```mermaid
flowchart TD
Start(["Mount component"]) --> FindSentinel["Find sentinel element"]
FindSentinel --> HasSentinel{"Sentinel found?"}
HasSentinel --> |No| Idle["Do nothing"]
HasSentinel --> |Yes| Observe["Observe intersection"]
Observe --> Intersect{"Intersecting?"}
Intersect --> |Yes| Hide["Hide floating button"]
Intersect --> |No| Show["Show floating button"]
Hide --> End(["Idle"])
Show --> End
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

**Section sources**
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)

### Footer Sentinel and WhatsApp Link
The footer provides:
- A direct WhatsApp link styled as a compact action.
- A bottom bar element marked with a sentinel attribute used by the floating button to auto-hide.

Behavior:
- When the bottom bar enters the viewport from below, the floating button fades out and becomes non-interactive.
- When scrolling back up, the floating button returns.

**Section sources**
- [Footer.tsx:180-191](file://frontend/components/Footer.tsx#L180-L191)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

### Enquiry Form WhatsApp Handoff
The enquiry form:
- Collects name, phone, vehicle, service, and requirement.
- Composes a multi-line message.
- Encodes the message and opens WhatsApp in a new tab.

This complements the floating button by offering a contextual way to start a conversation from any page containing the form.

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

### Automated Verification Script
The verification script:
- Launches headless Chrome with remote debugging.
- Navigates to the app and probes the floating button across desktop and mobile viewports.
- Simulates hover, scroll-to-bottom, navigation, and menu interactions.
- Captures screenshots and writes a JSON report including box positions, styles, and console errors.

Use this script to validate responsiveness, accessibility attributes, and Intersection Observer behavior under automated conditions.

**Section sources**
- [verify-whatsapp.mjs:144-227](file://frontend/verify-whatsapp.mjs#L144-L227)

## Dependency Analysis
- Root layout imports and mounts the floating component globally, ensuring it appears on every route.
- The floating component depends on:
  - Next navigation hook to reset observer on route change.
  - DOM queries for the sentinel element.
  - IntersectionObserver API for visibility detection.
  - Window APIs for opening external links safely.
- Footer provides the sentinel element and an alternative WhatsApp entry point.
- Enquiry form composes and sends messages independently of the floating button.

```mermaid
graph LR
Layout["app/layout.tsx"] --> Button["components/WhatsAppButton.tsx"]
Button --> Footer["components/Footer.tsx"]
Enquiry["components/Enquiry.tsx"] --> Button
Verify["verify-whatsapp.mjs"] --> Button
Verify --> Footer
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Footer.tsx:180-191](file://frontend/components/Footer.tsx#L180-L191)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [verify-whatsapp.mjs:144-227](file://frontend/verify-whatsapp.mjs#L144-L227)

**Section sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Footer.tsx:180-191](file://frontend/components/Footer.tsx#L180-L191)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [verify-whatsapp.mjs:144-227](file://frontend/verify-whatsapp.mjs#L144-L227)

## Performance Considerations
- IntersectionObserver is lightweight and only observes one sentinel element.
- The observer disconnects on cleanup to avoid memory leaks.
- Route changes trigger re-resolution of the sentinel to handle Next.js transitions where outgoing pages remain in the DOM.
- Avoid heavy computations inside the observer callback; current implementation only updates a boolean flag.
- Keep quick replies concise to minimize URL length while preserving readability.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

Common issues and resolutions:
- Button does not hide at the bottom:
  - Ensure the footer bottom bar includes the sentinel attribute.
  - Confirm the sentinel element is visible in the DOM and has dimensions.
  - Check that the observer is connected after mount and route change.

- Button remains visible but not clickable:
  - Hidden state sets pointer-events to none; verify CSS classes are applied correctly.
  - Inspect z-index and stacking context to ensure the button is above other content.

- Message not URL-encoded:
  - Ensure all user-provided text is encoded before appending to the query string.
  - Validate that special characters do not break the wa.me URL.

- Security warnings for external links:
  - Always open external links in a new tab with rel="noopener noreferrer".
  - Avoid passing untrusted input directly into URLs without encoding.

- Accessibility problems:
  - Verify aria-label and aria-expanded reflect the current state.
  - Ensure Escape key closes the dialog and focus management is reasonable.

- Mobile menu overlap:
  - Confirm the floating button is not covered by the mobile navigation panel.
  - Use the verification script to capture hit-testing results and adjust z-index if needed.

- Verification script failures:
  - Ensure Chrome path and port settings match your environment.
  - Wait for the server to be ready before running the script.
  - Review the generated JSON report and screenshots for diagnostics.

**Section sources**
- [WhatsAppButton.tsx:37-61](file://frontend/components/WhatsAppButton.tsx#L37-L61)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [verify-whatsapp.mjs:144-227](file://frontend/verify-whatsapp.mjs#L144-L227)

## Conclusion
The WhatsApp integration provides a consistent, accessible, and secure handoff to WhatsApp across the site. The floating button offers quick access with predefined topics and a default message, while the footer sentinel ensures a clean experience at the bottom of long pages. The enquiry form complements the floating button by composing detailed messages. Configuration is centralized in the component constants, making it easy to update phone numbers and messages. The verification script helps maintain correctness across devices and interactions.

[No sources needed since this section summarizes without analyzing specific files]