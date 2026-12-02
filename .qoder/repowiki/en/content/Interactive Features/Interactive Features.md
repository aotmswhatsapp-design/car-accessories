# Interactive Features

<cite>
**Referenced Files in This Document**
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [globals.css](file://frontend/app/globals.css)
- [Footer.tsx](file://frontend/components/Footer.tsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Accessibility Considerations](#accessibility-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document explains the interactive features that drive user engagement on the site:
- WhatsApp integration through a floating button and an enquiry form.
- Enquiry form state management, validation, and client-side submission workflow.
- Scroll-triggered reveal animations powered by Intersection Observer.
- Accessibility considerations, performance techniques, and troubleshooting guidance for common interaction issues.

The implementation is client-side only: there is no backend form handler. Submissions open a prefilled WhatsApp conversation in a new tab.

## Project Structure
The interactive features live under the frontend component layer:
- Floating WhatsApp handoff: `components/WhatsAppButton.tsx`
- Enquiry section with form: `components/Enquiry.tsx`
- Scroll-reveal hook: `components/useReveal.ts`
- Animation definitions and reduced-motion handling: `app/globals.css`
- Footer sentinel used to hide the floating button near the bottom bar: `components/Footer.tsx`

```mermaid
graph TB
WA["WhatsAppButton.tsx"] --> Footer["Footer.tsx<br/>data-whatsapp-clear sentinel"]
EQ["Enquiry.tsx"] --> UR["useReveal.ts"]
UR --> CSS["globals.css<br/>animations + reduced motion"]
EQ --> CSS
WA --> CSS
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [globals.css:26-48](file://frontend/app/globals.css#L26-L48)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [Footer.tsx:280-306](file://frontend/components/Footer.tsx#L280-L306)

## Core Components
- WhatsAppButton: A floating, route-aware chat trigger that opens a prewritten WhatsApp message or quick reply. It hides itself when the footer’s bottom bar becomes visible.
- Enquiry: A contact section with a controlled form that composes a structured message and sends it via WhatsApp. It also uses scroll-reveal animations.
- useReveal: A reusable hook that reveals elements once they enter the viewport using Intersection Observer, while respecting reduced-motion preferences.

Key responsibilities:
- WhatsAppButton manages its own visibility, keyboard accessibility, and dialog-like behavior.
- Enquiry manages local form state, builds a WhatsApp payload, and integrates with the reveal system.
- useReveal centralizes intersection logic and animation readiness.

**Section sources**
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Enquiry.tsx:87-367](file://frontend/components/Enquiry.tsx#L87-L367)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

## Architecture Overview
The interactive architecture is lightweight and event-driven:
- User interactions (clicks, form submit, keydown) trigger JavaScript handlers.
- Handlers compose URLs for WhatsApp and open them in new tabs.
- Visual feedback and animations are handled by CSS classes toggled by React state.
- Intersection Observer drives reveal states without heavy layout work.

```mermaid
sequenceDiagram
participant U as "User"
participant WA as "WhatsAppButton.tsx"
participant EQ as "Enquiry.tsx"
participant BR as "Browser"
participant WAPP as "WhatsApp App"
U->>WA : Click floating button
WA->>BR : window.open(wa.me link)
BR-->>WAPP : Open WhatsApp with prefilled text
U->>EQ : Submit enquiry form
EQ->>EQ : Compose message from form state
EQ->>BR : window.open(wa.me link)
BR-->>WAPP : Open WhatsApp with prefilled text
```

**Diagram sources**
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

## Detailed Component Analysis

### WhatsApp Button
The floating WhatsApp button provides two entry points:
- Quick replies: predefined messages tailored to common intents.
- Default message: a general introductory message.

Behavior highlights:
- Route awareness: re-evaluates the footer sentinel on route changes.
- Visibility sentinel: observes the footer’s bottom bar; when intersecting, the button fades out and becomes non-interactive.
- Dialog panel: when opened, presents options and closes on Escape.
- Accessibility: uses ARIA labels, expanded state, and aria-hidden when hidden.

```mermaid
flowchart TD
Start(["Mount"]) --> Observe["Find footer sentinel<br/>Observe intersection"]
Observe --> Intersect{"Footer visible?"}
Intersect --> |Yes| Hide["Hide button<br/>aria-hidden=true"]
Intersect --> |No| Show["Show button<br/>interactive"]
Show --> Click["Click button"]
Click --> Panel{"Panel open?"}
Panel --> |No| OpenPanel["Open panel"]
Panel --> |Yes| ClosePanel["Close panel"]
OpenPanel --> Select["Select quick reply or default"]
Select --> OpenWA["Open wa.me URL"]
ClosePanel --> End(["Idle"])
Hide --> End
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [WhatsAppButton.tsx:52-61](file://frontend/components/WhatsAppButton.tsx#L52-L61)
- [WhatsAppButton.tsx:63-161](file://frontend/components/WhatsAppButton.tsx#L63-L161)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

Implementation notes:
- The button uses `window.open` with safe flags (`_blank`, `noopener,noreferrer`).
- The panel is conditionally rendered and includes accessible labels and roles.
- Keyboard support closes the panel on Escape.

**Section sources**
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

### Enquiry Form
The enquiry section combines marketing copy, contact links, and a form. On submit:
- The form prevents default navigation.
- It composes a multi-line message including name, phone, vehicle, service, and requirement.
- It opens WhatsApp with the encoded message.

State management:
- Controlled fields bound to a single form object.
- A generic updater function updates one field at a time.
- Optional `defaultService` prop allows preselection from service pages.

Validation:
- Uses HTML5 required attributes for mandatory fields.
- No custom validation UI; browser-native validation guides users.

```mermaid
flowchart TD
Enter(["User enters data"]) --> Update["Update form state per field"]
Update --> Submit["Submit form"]
Submit --> Prevent["Prevent default"]
Prevent --> Compose["Compose message lines"]
Compose --> Encode["URL-encode message"]
Encode --> OpenWA["Open wa.me link"]
OpenWA --> Done(["Conversation starts in WhatsApp"])
```

**Diagram sources**
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)

Form fields and behavior:
- Name and Phone are required.
- Vehicle and Requirement are optional.
- Service is a select dropdown with a list of services.
- Submit button triggers the WhatsApp flow.

**Section sources**
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)

### Scroll Reveal System
The reveal system uses a custom hook:
- It attaches a ref to a target element.
- It checks if IntersectionObserver is available and respects `prefers-reduced-motion`.
- If already visible, it reveals immediately to avoid flash.
- Otherwise, it observes the element and flips a boolean once it intersects.
- The boolean controls whether the CSS animation class is applied.

```mermaid
flowchart TD
Mount(["Hook mounts"]) --> CheckIO["Check IntersectionObserver availability"]
CheckIO --> Reduced{"Reduced motion?"}
Reduced --> |Yes| AlwaysShow["Always show content"]
Reduced --> |No| CheckVisible["Is element already visible?"]
CheckVisible --> |Yes| AlwaysShow
CheckVisible --> |No| Observe["Create IntersectionObserver"]
Observe --> Intersect{"Intersects?"}
Intersect --> |Yes| Reveal["Set shown=true<br/>Disconnect observer"]
Intersect --> |No| Wait["Wait for intersection"]
Reveal --> Render["Render with animation class"]
AlwaysShow --> Render
```

**Diagram sources**
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

Animation details:
- The hook returns a boolean indicating whether animations should run.
- Components apply `animate-rise` when revealed and start with `opacity-0` before reveal.
- Global CSS defines the rise animation and reduced-motion fallback.

**Section sources**
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Dependency Analysis
- WhatsAppButton depends on:
  - Next navigation for pathname changes.
  - DOM queries and IntersectionObserver to detect the footer sentinel.
  - CSS classes for transitions and animations.
- Enquiry depends on:
  - useReveal for scroll-triggered animations.
  - Browser APIs for form submission and opening WhatsApp.
- useReveal depends on:
  - IntersectionObserver API.
  - prefers-reduced-motion media query.
- Footer provides the sentinel marker used by WhatsAppButton.

```mermaid
graph LR
WA["WhatsAppButton.tsx"] --> IO["IntersectionObserver"]
WA --> CSS["globals.css"]
WA --> Footer["Footer.tsx"]
EQ["Enquiry.tsx"] --> UR["useReveal.ts"]
UR --> IO
UR --> CSS
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [useReveal.ts:35-48](file://frontend/components/useReveal.ts#L35-L48)
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [Footer.tsx:280-306](file://frontend/components/Footer.tsx#L280-L306)

## Performance Considerations
- Client-only interactions: No server calls for form submission reduce latency and complexity.
- Lightweight observers: IntersectionObserver usage is minimal and disconnected after first intersection.
- CSS-driven animations: Motion is handled by CSS classes, minimizing JS layout thrashing.
- Reduced motion support: Animations are disabled for users who prefer reduced motion.
- Safe external links: All external links open in new tabs with security flags.

[No sources needed since this section provides general guidance]

## Accessibility Considerations
- WhatsAppButton:
  - Uses ARIA labels for open/close actions.
  - Exposes expanded state via `aria-expanded`.
  - Hides itself from assistive technology when cleared via `aria-hidden`.
  - Supports closing the panel with the Escape key.
- Enquiry form:
  - Labels are associated with inputs via `htmlFor` and input `id`.
  - Required fields are marked with native validation.
  - Contact links include appropriate `target` and `rel` attributes for external navigation.
- Global reduced motion:
  - CSS media query disables animations for users who prefer reduced motion.

**Section sources**
- [WhatsAppButton.tsx:63-161](file://frontend/components/WhatsAppButton.tsx#L63-L161)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Troubleshooting Guide
Common issues and resolutions:
- Floating WhatsApp button does not appear:
  - Ensure the footer contains the sentinel marker.
  - Verify the page has scrolled enough for the sentinel to be visible.
  - Check that the button is not hidden due to route transitions; the component re-evaluates on pathname change.
- WhatsApp link does not open:
  - Confirm popups are allowed in the browser.
  - Validate that the WhatsApp number and message encoding are correct.
- Enquiry form does not submit:
  - Ensure required fields are filled.
  - Check that the browser allows opening new tabs.
  - Verify that the form’s submit handler is attached and not overridden.
- Animations do not play:
  - Check for `prefers-reduced-motion` enabled in the OS or browser.
  - Confirm that the element is within the viewport or has been observed.
  - Inspect whether the reveal boolean is true and the animation class is applied.

**Section sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [useReveal.ts:20-48](file://frontend/components/useReveal.ts#L20-L48)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Conclusion
The interactive features combine simple, robust client-side patterns:
- WhatsApp integration is achieved through direct URL composition and safe external navigation.
- The enquiry form manages state locally and hands off submissions to WhatsApp.
- Scroll animations are driven by Intersection Observer and CSS, with strong accessibility and performance considerations.
These components provide a responsive, accessible, and maintainable foundation for user engagement.

[No sources needed since this section summarizes without analyzing specific files]