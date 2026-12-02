# Local Presence and Enquiry Sections

<cite>
**Referenced Files in This Document**   
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [Reach.tsx](file://frontend/components/Reach.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [AccessoriesLocal.tsx](file://frontend/components/accessories/AccessoriesLocal.tsx)
- [CeramicLocal.tsx](file://frontend/components/ceramic/CeramicLocal.tsx)
- [InteriorLocal.tsx](file://frontend/components/interior/InteriorLocal.tsx)
- [OffroadLocal.tsx](file://frontend/components/offroad/OffroadLocal.tsx)
- [SoundLocal.tsx](file://frontend/components/sound/SoundLocal.tsx)
- [TharLocal.tsx](file://frontend/components/thar/TharLocal.tsx)
- [WheelsLocal.tsx](file://frontend/components/wheels/WheelsLocal.tsx)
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
9. [Security Considerations](#security-considerations)
10. [Customization Examples](#customization-examples)
11. [Conclusion](#conclusion)

## Introduction
This document explains the local presence and enquiry sections that drive business conversions for Hunterz Car Accessories. It covers:
- Location showcase components that display service areas, workshop information, and related services.
- The enquiry form that captures customer leads and opens a prefilled WhatsApp conversation.
- Form validation, state management, contact information display, and WhatsApp API integration.
- Customization guidance for service areas, contact details, enquiry forms, and WhatsApp messaging.
- Troubleshooting and security considerations for form handling and WhatsApp message formatting.

The implementation is client-side React code within a Next.js frontend. There is no backend submission; enquiries are sent directly to WhatsApp using a web URL scheme.

## Project Structure
The relevant parts of the project are organized by feature:
- `frontend/components/Enquiry.tsx`: Shared enquiry section with contact information and WhatsApp handoff.
- `frontend/components/Reach.tsx`: Storefront and location copy section.
- `frontend/components/WhatsAppButton.tsx`: Floating WhatsApp button with quick replies.
- `frontend/lib/services.ts`: Centralized service links used across navigation and pages.
- `frontend/components/*Local.tsx`: Per-service local SEO blocks with related services and CTAs pointing to the enquiry section or WhatsApp.

```mermaid
graph TB
subgraph "Frontend Components"
Enquiry["Enquiry.tsx"]
Reach["Reach.tsx"]
WAButton["WhatsAppButton.tsx"]
ServicesConfig["services.ts"]
LocalAcc["AccessoriesLocal.tsx"]
LocalCeramic["CeramicLocal.tsx"]
LocalInterior["InteriorLocal.tsx"]
LocalOffroad["OffroadLocal.tsx"]
LocalSound["SoundLocal.tsx"]
LocalThar["TharLocal.tsx"]
LocalWheels["WheelsLocal.tsx"]
end
LocalAcc --> Enquiry
LocalCeramic --> Enquiry
LocalInterior --> Enquiry
LocalOffroad --> Enquiry
LocalSound --> Enquiry
LocalThar --> Enquiry
LocalWheels --> Enquiry
Enquiry --> WAButton
Reach --> Enquiry
ServicesConfig --> LocalAcc
ServicesConfig --> LocalCeramic
ServicesConfig --> LocalInterior
ServicesConfig --> LocalOffroad
ServicesConfig --> LocalSound
ServicesConfig --> LocalThar
ServicesConfig --> LocalWheels
```

**Diagram sources**
- [Enquiry.tsx:126-367](file://frontend/components/Enquiry.tsx#L126-L367)
- [Reach.tsx:19-166](file://frontend/components/Reach.tsx#L19-L166)
- [WhatsAppButton.tsx:24-162](file://frontend/components/WhatsAppButton.tsx#L24-L162)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)
- [AccessoriesLocal.tsx:34-217](file://frontend/components/accessories/AccessoriesLocal.tsx#L34-L217)
- [CeramicLocal.tsx:34-218](file://frontend/components/ceramic/CeramicLocal.tsx#L34-L218)
- [InteriorLocal.tsx:34-218](file://frontend/components/interior/InteriorLocal.tsx#L34-L218)
- [OffroadLocal.tsx:34-218](file://frontend/components/offroad/OffroadLocal.tsx#L34-L218)
- [SoundLocal.tsx:34-217](file://frontend/components/sound/SoundLocal.tsx#L34-L217)
- [TharLocal.tsx:34-218](file://frontend/components/thar/TharLocal.tsx#L34-L218)
- [WheelsLocal.tsx:34-218](file://frontend/components/wheels/WheelsLocal.tsx#L34-L218)

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Reach.tsx:1-166](file://frontend/components/Reach.tsx#L1-L166)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [AccessoriesLocal.tsx:1-217](file://frontend/components/accessories/AccessoriesLocal.tsx#L1-L217)
- [CeramicLocal.tsx:1-218](file://frontend/components/ceramic/CeramicLocal.tsx#L1-L218)
- [InteriorLocal.tsx:1-218](file://frontend/components/interior/InteriorLocal.tsx#L1-L218)
- [OffroadLocal.tsx:1-218](file://frontend/components/offroad/OffroadLocal.tsx#L1-L218)
- [SoundLocal.tsx:1-217](file://frontend/components/sound/SoundLocal.tsx#L1-L217)
- [TharLocal.tsx:1-218](file://frontend/components/thar/TharLocal.tsx#L1-L218)
- [WheelsLocal.tsx:1-218](file://frontend/components/wheels/WheelsLocal.tsx#L1-L218)

## Core Components
- **Enquiry**: A client-side form that collects name, phone, vehicle, service, and requirement, then opens WhatsApp with a formatted message. It also displays contact rows for call, WhatsApp, email, and physical address.
- **Reach**: A storefront and location section highlighting Vijayawada as the primary service area.
- **WhatsAppButton**: A floating chat button with quick-reply options that open WhatsApp with predefined messages.
- **Service Links**: A shared configuration array defining service categories and routes.
- **Local Sections**: Per-service local SEO blocks that link to the enquiry section and provide WhatsApp and phone CTAs.

Key responsibilities:
- Lead capture through structured fields.
- Client-side validation via HTML attributes.
- WhatsApp integration without server involvement.
- Consistent contact information and location messaging.

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Reach.tsx:19-166](file://frontend/components/Reach.tsx#L19-L166)
- [WhatsAppButton.tsx:24-162](file://frontend/components/WhatsAppButton.tsx#L24-L162)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

## Architecture Overview
The conversion flow is intentionally lightweight:
1. User interacts with a service page’s local block or homepage CTA.
2. Navigation scrolls to the shared `#enquiry` section.
3. User fills the form and submits.
4. The component builds a multi-line message and opens WhatsApp in a new tab.
5. Alternatively, users can use the floating WhatsApp button or direct WhatsApp links.

```mermaid
sequenceDiagram
participant Visitor as "Visitor"
participant ServicePage as "Service Page Local Block"
participant Enquiry as "Enquiry Section"
participant Browser as "Browser"
participant WhatsApp as "WhatsApp Web/App"
Visitor->>ServicePage : Click "Book Consultation"
ServicePage-->>Browser : Navigate to "#enquiry"
Browser-->>Enquiry : Scroll to Enquiry section
Visitor->>Enquiry : Fill Name, Phone, Vehicle, Service, Requirement
Visitor->>Enquiry : Submit
Enquiry->>Enquiry : Compose prefilled message
Enquiry->>Browser : Open https : //wa.me/<number>?text=<encoded-message>
Browser->>WhatsApp : Launch WhatsApp with prefilled text
WhatsApp-->>Visitor : Conversation ready to send
```

**Diagram sources**
- [AccessoriesLocal.tsx:178-210](file://frontend/components/accessories/AccessoriesLocal.tsx#L178-L210)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)

## Detailed Component Analysis

### Enquiry Section
The enquiry section is the central conversion point. It includes:
- Contact information rows for phone, WhatsApp, email, and address.
- A controlled form with fields for name, phone, vehicle, service, and requirement.
- Client-side validation using required attributes and input types.
- WhatsApp integration via a composed message and encoded URL.

State management:
- Uses React state to track form values.
- Provides an updater helper to set individual fields.
- Supports preselecting a service via props.

Validation:
- Required fields: name and phone.
- Input modes and autocomplete improve mobile UX.
- Optional fields: vehicle, service, requirement.

WhatsApp integration:
- Builds a multi-line message with labels and values.
- Encodes the message safely for URL query parameters.
- Opens WhatsApp in a new tab with security attributes.

Contact information:
- Phone number uses tel protocol.
- WhatsApp link uses wa.me URL.
- Email uses mailto protocol.
- Address is displayed as plain text.

```mermaid
flowchart TD
Start(["Form Entry"]) --> Validate["HTML Validation<br/>Required Fields"]
Validate --> Valid{"Valid?"}
Valid --> |No| ShowErrors["Browser Shows Errors"]
Valid --> |Yes| Compose["Compose Message Lines"]
Compose --> Encode["URL-Encode Message"]
Encode --> OpenWA["Open WhatsApp URL"]
OpenWA --> End(["Conversation Ready"])
```

**Diagram sources**
- [Enquiry.tsx:87-119](file://frontend/components/Enquiry.tsx#L87-L119)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)

**Section sources**
- [Enquiry.tsx:6-31](file://frontend/components/Enquiry.tsx#L6-L31)
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Enquiry.tsx:126-367](file://frontend/components/Enquiry.tsx#L126-L367)

### Reach Section
The reach section showcases the storefront image and emphasizes Vijayawada as the service base. It includes:
- Storefront portrait with overlay gradients and location badge.
- Copy describing service coverage and offerings.
- Footer-style tags indicating city and walk-in availability.

It does not handle form data but reinforces local presence and trust.

**Section sources**
- [Reach.tsx:19-166](file://frontend/components/Reach.tsx#L19-L166)

### WhatsApp Button
The floating WhatsApp button provides:
- Quick-reply options for common intents.
- Default greeting message.
- Intersection observer logic to hide when footer content overlaps.
- Keyboard accessibility (Escape to close).

Integration:
- Opens WhatsApp with a prefilled message.
- Uses secure window.open attributes.

**Section sources**
- [WhatsAppButton.tsx:6-13](file://frontend/components/WhatsAppButton.tsx#L6-L13)
- [WhatsAppButton.tsx:24-162](file://frontend/components/WhatsAppButton.tsx#L24-L162)

### Service Links Configuration
The centralized service links define:
- Index numbers, labels, categories, and hrefs.
- Consistency between navigation and service pages.

This file is referenced by navigation and informs how services are presented site-wide.

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

### Local Sections
Each service-specific local section follows a consistent pattern:
- Local SEO heading and description mentioning Vijayawada.
- Related services grid linking to internal pages or anchor targets.
- Closing CTA band with:
  - Link to `#enquiry`.
  - Direct WhatsApp link.
  - Phone link.

These sections reinforce locality, cross-sell related services, and funnel visitors into the enquiry form or WhatsApp.

Examples:
- AccessoriesLocal: Highlights accessories and related services.
- CeramicLocal: Focuses on ceramic coating and protection.
- InteriorLocal: Emphasizes interior upgrades and comfort.
- OffroadLocal: Covers 4x4 modifications and off-road builds.
- SoundLocal: Details soundproofing and acoustic treatments.
- TharLocal: Promotes custom Thar builds.
- WheelsLocal: Focuses on alloy wheels and tyres.

**Section sources**
- [AccessoriesLocal.tsx:34-217](file://frontend/components/accessories/AccessoriesLocal.tsx#L34-L217)
- [CeramicLocal.tsx:34-218](file://frontend/components/ceramic/CeramicLocal.tsx#L34-L218)
- [InteriorLocal.tsx:34-218](file://frontend/components/interior/InteriorLocal.tsx#L34-L218)
- [OffroadLocal.tsx:34-218](file://frontend/components/offroad/OffroadLocal.tsx#L34-L218)
- [SoundLocal.tsx:34-217](file://frontend/components/sound/SoundLocal.tsx#L34-L217)
- [TharLocal.tsx:34-218](file://frontend/components/thar/TharLocal.tsx#L34-L218)
- [WheelsLocal.tsx:34-218](file://frontend/components/wheels/WheelsLocal.tsx#L34-L218)

## Dependency Analysis
Relationships among components:
- Local sections depend on the shared enquiry anchor (`#enquiry`) and WhatsApp links.
- Enquiry depends on React state and browser APIs for form handling and WhatsApp opening.
- WhatsAppButton depends on Next.js router hooks and DOM observers.
- Service links are consumed by navigation and inform service page structure.

```mermaid
graph LR
LocalSections["Local Sections"] --> EnquiryAnchor["#enquiry Anchor"]
LocalSections --> WhatsAppDirect["Direct WhatsApp Links"]
Enquiry["Enquiry.tsx"] --> State["React State"]
Enquiry --> BrowserAPI["window.open + encodeURIComponent"]
WAButton["WhatsAppButton.tsx"] --> RouterHook["usePathname"]
WAButton --> Observer["IntersectionObserver"]
Services["services.ts"] --> Nav["Navigation & Pages"]
```

**Diagram sources**
- [AccessoriesLocal.tsx:178-210](file://frontend/components/accessories/AccessoriesLocal.tsx#L178-L210)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:24-50](file://frontend/components/WhatsAppButton.tsx#L24-L50)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

**Section sources**
- [AccessoriesLocal.tsx:178-210](file://frontend/components/accessories/AccessoriesLocal.tsx#L178-L210)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:24-50](file://frontend/components/WhatsAppButton.tsx#L24-L50)
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

## Performance Considerations
- Client-side form handling avoids server round-trips, reducing latency.
- WhatsApp integration uses native browser behavior, minimizing overhead.
- Use of CSS animations and reveal effects should be balanced with device performance.
- Avoid excessive DOM queries; the WhatsApp button uses a targeted selector and observer cleanup.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- WhatsApp link not opening:
  - Ensure the device has WhatsApp installed or the browser supports wa.me URLs.
  - Check that the number format matches the expected international format.
- Prefilled message truncated:
  - Verify message length and encoding; long messages may be split by WhatsApp.
- Form not submitting:
  - Confirm required fields are filled; browser validation prevents submission otherwise.
- Contact info outdated:
  - Update phone, email, and address in the contact array.
- Floating WhatsApp button overlapping footer:
  - Ensure the sentinel element exists and is visible; the observer hides the button when overlap occurs.

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Security Considerations
- External links:
  - All external links use `target="_blank"` with `rel="noopener noreferrer"` to prevent reverse tabnabbing.
- Message encoding:
  - Messages are URL-encoded before being appended to the WhatsApp URL.
- No server storage:
  - Enquiries are not stored on the website; they are sent directly to WhatsApp.
- Input sanitization:
  - The current implementation relies on browser validation and does not sanitize user input beyond encoding. If server processing is added later, implement strict validation and sanitization.
- Privacy:
  - Be mindful of collecting personal data like phone numbers; ensure compliance with applicable privacy regulations.

**Section sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)

## Customization Examples

### Customize Service Areas
- Update location copy in the reach section to reflect new cities or regions.
- Modify local sections to emphasize additional service areas in headings and descriptions.

**Section sources**
- [Reach.tsx:114-145](file://frontend/components/Reach.tsx#L114-L145)
- [AccessoriesLocal.tsx:52-92](file://frontend/components/accessories/AccessoriesLocal.tsx#L52-L92)
- [CeramicLocal.tsx:52-92](file://frontend/components/ceramic/CeramicLocal.tsx#L52-L92)
- [InteriorLocal.tsx:52-92](file://frontend/components/interior/InteriorLocal.tsx#L52-L92)
- [OffroadLocal.tsx:52-92](file://frontend/components/offroad/OffroadLocal.tsx#L52-L92)
- [SoundLocal.tsx:52-91](file://frontend/components/sound/SoundLocal.tsx#L52-L91)
- [TharLocal.tsx:52-92](file://frontend/components/thar/TharLocal.tsx#L52-L92)
- [WheelsLocal.tsx:52-92](file://frontend/components/wheels/WheelsLocal.tsx#L52-L92)

### Update Contact Information
- Edit the contact array in the enquiry component to change phone, WhatsApp number, email, and address.
- Ensure href values match updated protocols (tel, mailto, wa.me).

**Section sources**
- [Enquiry.tsx:6-31](file://frontend/components/Enquiry.tsx#L6-L31)

### Modify Enquiry Forms
- Add or remove fields by updating the form state and corresponding inputs.
- Adjust validation by adding or removing required attributes and input types.
- Preselect default service by passing the prop to the component.

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Enquiry.tsx:235-360](file://frontend/components/Enquiry.tsx#L235-L360)

### Customize WhatsApp Messaging
- Change the default greeting in the floating button.
- Add or modify quick-reply options.
- Adjust the message composition in the enquiry form to include additional context.

**Section sources**
- [WhatsAppButton.tsx:6-13](file://frontend/components/WhatsAppButton.tsx#L6-L13)
- [WhatsAppButton.tsx:101-122](file://frontend/components/WhatsAppButton.tsx#L101-L122)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

### Extend Service Links
- Add new service categories to the shared service links configuration.
- Ensure consistency across navigation and service pages.

**Section sources**
- [services.ts:13-22](file://frontend/lib/services.ts#L13-L22)

## Conclusion
The local presence and enquiry sections provide a streamlined conversion path:
- Local sections establish geographic relevance and cross-sell services.
- The enquiry form captures structured lead data and hands off to WhatsApp.
- The floating WhatsApp button offers quick access for immediate conversations.
- Centralized service links maintain consistency across the site.

For ongoing maintenance:
- Keep contact information accurate.
- Review WhatsApp message formatting for clarity and length.
- Enhance validation and sanitization if server-side processing is introduced.
- Align local copy with actual service areas and offerings.

[No sources needed since this section summarizes without analyzing specific files]