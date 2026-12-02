# Form Handling and State Management

<cite>
**Referenced Files in This Document**
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
- [paint-protection-film/page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [ceramic-coating/page.tsx](file://frontend/app/services/ceramic-coating/page.tsx)
- [Services.tsx](file://frontend/components/Services.tsx)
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
This document explains the form handling system and state management patterns used across the application, focusing on:
- The Enquiry component’s client-side form handling and WhatsApp integration.
- Service preselection from URL context through page-level props.
- Contact information display within the enquiry section.
- The centralized services configuration in `lib/services.ts`.
- Validation patterns, error handling, and external API integration via WhatsApp.
- Practical guidance for extending the form system to new services and customizing contact workflows.

The system is intentionally lightweight: there is no backend submission. Instead, the form composes a structured message and opens WhatsApp with prefilled content.

## Project Structure
The relevant parts of the frontend are organized around reusable components and Next.js service pages:
- `components/Enquiry.tsx` implements the shared enquiry form and contact block.
- `components/WhatsAppButton.tsx` provides a floating WhatsApp entry point.
- `app/layout.tsx` mounts the global WhatsApp button.
- `app/services/*` contains dedicated service pages that render `Enquiry` with a preselected service.
- `lib/services.ts` centralizes navigation links for the eight service categories.
- `components/Services.tsx` renders the services wall and anchors to the enquiry section.

```mermaid
graph TB
subgraph "Next.js App"
Layout["Root layout<br/>mounts WhatsAppButton"]
PPFPage["PPF service page<br/>renders Enquiry with defaultService"]
CeramicPage["Ceramic Coating page<br/>renders Enquiry with defaultService"]
end
subgraph "Shared Components"
Enquiry["Enquiry component<br/>form + contact info"]
WAButton["WhatsAppButton<br/>floating chat entry"]
ServicesWall["Services wall<br/>anchors to #enquiry"]
end
Config["services.ts<br/>serviceLinks config"]
Layout --> WAButton
PPFPage --> Enquiry
CeramicPage --> Enquiry
ServicesWall --> Enquiry
ServicesWall -.-> Config
```

**Diagram sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [ceramic-coating/page.tsx:67-86](file://frontend/app/services/ceramic-coating/page.tsx#L67-L86)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [WhatsAppButton.tsx:24-35](file://frontend/components/WhatsAppButton.tsx#L24-L35)
- [Services.tsx:235-254](file://frontend/components/Services.tsx#L235-L254)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

**Section sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [WhatsAppButton.tsx:24-35](file://frontend/components/WhatsAppButton.tsx#L24-L35)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)
- [Services.tsx:235-254](file://frontend/components/Services.tsx#L235-L254)

## Core Components
- **Enquiry**: A client-side React component that manages form state, validates required fields using HTML attributes, and submits by opening WhatsApp with a prefilled message. It also displays contact details (phone, WhatsApp, email, address).
- **WhatsAppButton**: A floating UI element present on every route that opens WhatsApp with quick-reply messages or a default greeting.
- **services.ts**: Centralized configuration for service navigation links, ensuring consistency between the navbar and services wall.
- **Service Pages**: Dedicated pages under `app/services/*` that compose content sections and render `Enquiry` with a preselected service.

Key responsibilities:
- Enquiry owns local form state and composes the outbound WhatsApp payload.
- WhatsAppButton owns global chat access and keyboard accessibility.
- services.ts owns canonical service labels and routes.
- Service pages own routing context and pass the selected service into Enquiry.

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [WhatsAppButton.tsx:24-35](file://frontend/components/WhatsAppButton.tsx#L24-L35)
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [ceramic-coating/page.tsx:67-86](file://frontend/app/services/ceramic-coating/page.tsx#L67-L86)

## Architecture Overview
The form flow is entirely client-side and integrates with an external messaging platform through URL-based handoff.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "Service Page"
participant Enquiry as "Enquiry Component"
participant Browser as "Browser"
participant WhatsApp as "WhatsApp Web/App"
User->>Page : Navigate to service page
Page->>Enquiry : Render with defaultService prop
User->>Enquiry : Fill form fields
User->>Enquiry : Submit form
Enquiry->>Enquiry : Compose prefilled message
Enquiry->>Browser : Open wa.me link with encoded text
Browser->>WhatsApp : Launch WhatsApp with prefilled message
```

**Diagram sources**
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [ceramic-coating/page.tsx:67-86](file://frontend/app/services/ceramic-coating/page.tsx#L67-L86)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

## Detailed Component Analysis

### Enquiry Component
The Enquiry component encapsulates:
- Local form state for name, phone, vehicle, service, and requirement.
- Controlled inputs bound to a single state object.
- Client-side validation via HTML attributes (`required`, `type="tel"`, `inputMode`).
- Submission handler that builds a multi-line message and opens WhatsApp.
- Contact information rows with icons, labels, values, and optional links.
- Optional service preselection through the `defaultService` prop.

```mermaid
flowchart TD
Start(["Form Mount"]) --> InitState["Initialize form state<br/>with defaultService"]
InitState --> Input["User edits controlled fields"]
Input --> Validate["HTML validation on submit"]
Validate --> Valid{"All required fields valid?"}
Valid --> |No| ShowNativeError["Browser shows native validation"]
Valid --> |Yes| Compose["Compose prefilled message"]
Compose --> OpenWA["Open https://wa.me/?text=..."]
OpenWA --> End(["Conversation starts in WhatsApp"])
```

**Diagram sources**
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [Enquiry.tsx:235-359](file://frontend/components/Enquiry.tsx#L235-L359)

#### State Management Pattern
- Single source of truth: a `form` state object updated by a generic `update(key)` helper.
- Controlled inputs ensure consistent rendering and predictable submission payloads.
- No server calls; all processing happens before invoking the external WhatsApp URL.

#### Validation Patterns
- Required fields: Name and Phone use `required`.
- Phone input uses `type="tel"` and `inputMode="tel"` for mobile keyboards.
- Service selection uses a disabled placeholder option to force user choice.
- Native browser validation prevents submission when required fields are empty.

#### Error Handling
- There is no explicit try/catch around `window.open`; failures are handled by the browser or WhatsApp app.
- If the user cancels or the browser blocks popups, the user remains on the page.
- For robustness, consider adding a fallback notification if popup blocking is detected.

#### Contact Information Display
- Contact entries include phone, WhatsApp, email, and physical address.
- External links open in new tabs with appropriate security attributes.
- Address row is non-clickable and spans wider layout.

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Enquiry.tsx:126-206](file://frontend/components/Enquiry.tsx#L126-L206)
- [Enquiry.tsx:235-359](file://frontend/components/Enquiry.tsx#L235-L359)

### WhatsAppButton Component
The floating WhatsApp button:
- Is mounted globally in the root layout.
- Opens WhatsApp with quick-reply templates or a default greeting.
- Uses IntersectionObserver to hide itself when the footer’s sentinel becomes visible.
- Provides keyboard support (Escape to close) and accessible dialog semantics.

```mermaid
classDiagram
class WhatsAppButton {
+pathname
+clear
+open
+openWhatsApp(message)
+useEffect()
}
```

**Diagram sources**
- [WhatsAppButton.tsx:24-35](file://frontend/components/WhatsAppButton.tsx#L24-L35)
- [WhatsAppButton.tsx:37-61](file://frontend/components/WhatsAppButton.tsx#L37-L61)
- [WhatsAppButton.tsx:63-161](file://frontend/components/WhatsAppButton.tsx#L63-L161)

**Section sources**
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [WhatsAppButton.tsx:24-35](file://frontend/components/WhatsAppButton.tsx#L24-L35)
- [WhatsAppButton.tsx:37-61](file://frontend/components/WhatsAppButton.tsx#L37-L61)
- [WhatsAppButton.tsx:63-161](file://frontend/components/WhatsAppButton.tsx#L63-L161)

### Services Configuration in lib/services.ts
The centralized configuration defines:
- A type `ServiceLink` describing index, label, category, and href.
- An ordered array `serviceLinks` representing the eight service categories.
- Canonical labels and routes used by navigation and services wall.

```mermaid
classDiagram
class ServiceLink {
+string index
+string label
+string category
+string href
}
class services_ts {
+ServiceLink[] serviceLinks
}
services_ts --> ServiceLink : "exports"
```

**Diagram sources**
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)

**Section sources**
- [services.ts:1-22](file://frontend/lib/services.ts#L1-L22)

### Service Pages and Preselection
Each service page composes its content and renders `Enquiry` with a matching `defaultService` value. Examples:
- Paint Protection Film page passes `"Paint Protection Film (PPF)"`.
- Ceramic Coating page passes `"Ceramic Coating"`.

This ensures the form’s service field reflects the current page context without requiring URL parsing.

```mermaid
sequenceDiagram
participant Router as "Next.js Router"
participant PPFPage as "PPF Page"
participant CeramicPage as "Ceramic Page"
participant Enquiry as "Enquiry"
Router->>PPFPage : Load /services/paint-protection-film
PPFPage->>Enquiry : defaultService="Paint Protection Film (PPF)"
Router->>CeramicPage : Load /services/ceramic-coating
CeramicPage->>Enquiry : defaultService="Ceramic Coating"
```

**Diagram sources**
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [ceramic-coating/page.tsx:67-86](file://frontend/app/services/ceramic-coating/page.tsx#L67-L86)
- [Enquiry.tsx:87-95](file://frontend/components/Enquiry.tsx#L87-L95)

**Section sources**
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [ceramic-coating/page.tsx:67-86](file://frontend/app/services/ceramic-coating/page.tsx#L67-L86)
- [Enquiry.tsx:87-95](file://frontend/components/Enquiry.tsx#L87-L95)

### Integration Points and External APIs
- WhatsApp integration is performed via `https://wa.me/<number>?text=<encoded_message>`.
- Both Enquiry and WhatsAppButton use the same number and encoding strategy.
- No authentication or API keys are required; the integration relies on the public WhatsApp URL scheme.

```mermaid
flowchart TD
A["Client-side form data"] --> B["Compose message string"]
B --> C["URL-encode message"]
C --> D["Open wa.me link"]
D --> E["WhatsApp receives prefilled message"]
```

**Diagram sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)

## Dependency Analysis
The following diagram maps key dependencies among components and configuration:

```mermaid
graph LR
ServicesWall["Components/Services.tsx"] --> Enquiry["Components/Enquiry.tsx"]
ServicesWall --> ServicesConfig["Lib/services.ts"]
Layout["App/layout.tsx"] --> WAButton["Components/WhatsAppButton.tsx"]
PPFPage["App/services/paint-protection-film/page.tsx"] --> Enquiry
CeramicPage["App/services/ceramic-coating/page.tsx"] --> Enquiry
```

**Diagram sources**
- [Services.tsx:235-254](file://frontend/components/Services.tsx#L235-L254)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [ceramic-coating/page.tsx:67-86](file://frontend/app/services/ceramic-coating/page.tsx#L67-L86)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

**Section sources**
- [Services.tsx:235-254](file://frontend/components/Services.tsx#L235-L254)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)
- [layout.tsx:35-47](file://frontend/app/layout.tsx#L35-L47)
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [ceramic-coating/page.tsx:67-86](file://frontend/app/services/ceramic-coating/page.tsx#L67-L86)
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)

## Performance Considerations
- The form has no network requests until the user submits, at which point it only opens a URL. This keeps initial load fast and avoids unnecessary server overhead.
- Using controlled inputs with a single state object minimizes re-renders and keeps logic simple.
- The floating WhatsApp button uses IntersectionObserver to adjust visibility efficiently without polling.
- Avoid heavy computations inside event handlers; composing a short message string is negligible.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- **Pop-up blocked**: If the browser blocks `window.open`, instruct users to allow pop-ups for the site or try again.
- **Invalid phone number**: Ensure the user enters a valid phone number; HTML validation helps but may not validate format strictly.
- **Service mismatch**: Verify that the service page passes the exact label used in the Enquiry component’s service list.
- **WhatsApp not launching**: Confirm the device supports the WhatsApp URL scheme and that the number is correct.

Operational checks:
- Confirm the WhatsApp number is consistent across Enquiry and WhatsAppButton.
- Ensure the service labels in the page match those in the Enquiry component’s service list.
- Validate that the anchor target `#enquiry` exists when linking from other sections.

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)
- [Services.tsx:235-254](file://frontend/components/Services.tsx#L235-L254)

## Conclusion
The application uses a simple, effective pattern for lead capture:
- Client-side form state managed in a single component.
- HTML-driven validation for reliability and simplicity.
- WhatsApp integration via URL handoff, avoiding backend complexity.
- Centralized service configuration to keep navigation and content aligned.
- Service pages preselect the relevant service for better user experience.

This approach is easy to extend: add new services by updating configuration and pages, and customize contact workflows by editing the Enquiry component’s contact list and message composition.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Extending the Form System for New Services
Steps:
1. Add the new service to the Enquiry component’s service list.
2. Create or update the service page to render `Enquiry` with the matching `defaultService`.
3. Update `lib/services.ts` with the new service link if it should appear in navigation.
4. Test that the service appears correctly in the dropdown and is preselected on the page.

**Section sources**
- [Enquiry.tsx:8-17](file://frontend/components/Enquiry.tsx#L8-L17)
- [paint-protection-film/page.tsx:59-73](file://frontend/app/services/paint-protection-film/page.tsx#L59-L73)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

### Customizing Contact Workflows
Options:
- Add or remove contact entries in the Enquiry component’s contact array.
- Change the WhatsApp number or default message in both Enquiry and WhatsAppButton.
- Introduce additional channels (e.g., SMS, email templates) by adding new contact rows and handlers.

**Section sources**
- [Enquiry.tsx:21-31](file://frontend/components/Enquiry.tsx#L21-L31)
- [WhatsAppButton.tsx:6-13](file://frontend/components/WhatsAppButton.tsx#L6-L13)