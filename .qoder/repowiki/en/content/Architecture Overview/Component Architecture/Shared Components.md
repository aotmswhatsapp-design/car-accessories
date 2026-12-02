# Shared Components

<cite>
**Referenced Files in This Document**
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [services.ts](file://frontend/lib/services.ts)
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
This document explains the shared foundation components used across the Hunterz Car Accessories application: Navbar, Hero, Enquiry, Footer, and WhatsAppButton. These components provide responsive navigation, an animated hero experience, client-side enquiry submission to WhatsApp, a structured footer, and a floating chat entry point. The documentation covers behavior, props, events, accessibility, responsive patterns, integration examples, and code-level diagrams.

## Project Structure
The relevant shared components live under `frontend/components`. Navigation data is centralized in `frontend/lib/services.ts` so the navbar dropdown and mobile menu stay synchronized with the service pages.

```mermaid
graph TB
subgraph "Shared Components"
Navbar["Navbar.tsx"]
Hero["Hero.tsx"]
Enquiry["Enquiry.tsx"]
Footer["Footer.tsx"]
WA["WhatsAppButton.tsx"]
end
Services["lib/services.ts"]
Navbar --> Services
Hero -.->|"CTAs scroll to"| Enquiry
Footer -.->|"Links to services"| Services
WA -.->|"Opens WhatsApp chat"| Enquiry
```

**Diagram sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Core Components
- Navbar: Fixed header with transparent-to-solid transition, scroll-aware active section highlighting, desktop dropdown for services, and a mobile panel with accordion-style services list.
- Hero: Animated car backdrop, ambient effects, orbiting rings, animated counters, and scrolling depth effect.
- Enquiry: Client-side form that composes a message and opens WhatsApp; supports preselecting a service from a parent page.
- Footer: Structured layout with brand, explore links, service links, contact details, social links, and a bottom bar.
- WhatsAppButton: Floating chat widget with quick replies and automatic hiding when the footer’s sentinel becomes visible.

**Section sources**
- [Navbar.tsx:18-40](file://frontend/components/Navbar.tsx#L18-L40)
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Footer.tsx:93-306](file://frontend/components/Footer.tsx#L93-L306)
- [WhatsAppButton.tsx:15-35](file://frontend/components/WhatsAppButton.tsx#L15-L35)

## Architecture Overview
The shared components follow a consistent pattern:
- Client-side state drives UI transitions (scroll position, open panels, reveal animations).
- External integrations are lightweight: Next.js routing, WhatsApp URLs, and CSS animations.
- Data sharing is minimal: service definitions are centralized and consumed by Navbar and Footer.

```mermaid
sequenceDiagram
participant User as "User"
participant Navbar as "Navbar"
participant Hero as "Hero"
participant Enquiry as "Enquiry"
participant WA as "WhatsAppButton"
User->>Navbar : Clicks "Book an Appointment"
Navbar->>Hero : Scrolls to "#enquiry"
Hero-->>User : Shows CTA buttons
User->>Enquiry : Submits form
Enquiry->>WA : Opens WhatsApp with prefilled text
WA-->>User : New tab with WhatsApp chat
```

**Diagram sources**
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Hero.tsx:260-283](file://frontend/components/Hero.tsx#L260-L283)
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)

## Detailed Component Analysis

### Navbar
Responsibilities:
- Fixed header that becomes solid after scrolling or when the mobile panel is open.
- Active section highlighting on the landing page using scroll probing.
- Desktop dropdown for services with hover/focus management and keyboard support.
- Mobile panel with body scroll lock, Escape key handling, and accordion services list.
- Anchor navigation with precise offset and smooth scrolling respecting reduced motion.

Key behaviors:
- Scroll detection uses `requestAnimationFrame` and passive listeners.
- Active section calculation considers header height and viewport probe.
- Dropdown closes on pointer outside and Escape; mobile panel closes on route change and media query breakpoint.
- Anchor clicks prevent default, compute target top, release scroll lock, then scroll and update history hash.

Props and internal state:
- No external props; internal state includes `scrolled`, `open`, `servicesOpen`, `mobileServicesOpen`, `activeId`.
- Uses `usePathname` to conditionally highlight sections only on `/`.

Accessibility:
- Skip-to-content link with focus styles.
- ARIA attributes for expanded states (`aria-expanded`) and controls (`aria-controls`).
- Keyboard support for Escape to close menus.
- Semantic `<header>` and `<nav>` elements with labels.

Responsive behavior:
- Desktop shows primary links and services dropdown.
- Mobile shows hamburger button and full-screen panel with accordion services.

Integration points:
- Links to sections via `/#id`.
- Service routes from `serviceLinks`.
- Phone and email contacts.

```mermaid
flowchart TD
Start(["Scroll or Resize"]) --> UpdateFrame["requestAnimationFrame update()"]
UpdateFrame --> CheckScrolled{"scrollY > 24?"}
CheckScrolled --> |Yes| SetSolid["Set solid header"]
CheckScrolled --> |No| SetTransparent["Keep transparent header"]
SetSolid --> End(["Render"])
SetTransparent --> End
```

**Diagram sources**
- [Navbar.tsx:52-74](file://frontend/components/Navbar.tsx#L52-L74)

**Section sources**
- [Navbar.tsx:18-40](file://frontend/components/Navbar.tsx#L18-L40)
- [Navbar.tsx:52-74](file://frontend/components/Navbar.tsx#L52-L74)
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [Navbar.tsx:261-662](file://frontend/components/Navbar.tsx#L261-L662)

### Hero
Responsibilities:
- Provide a visually rich hero with ambient backgrounds, car imagery, orbiting rings, and animated chips.
- Animate counters for stats.
- Compute a scroll-scrubbed depth variable for parallax-like effects.

Key behaviors:
- `CountUp` animates numeric values with easing and respects reduced motion.
- Scroll listener writes a CSS custom property `--sp` based on hero rect progress.
- Marquee rows for services and brands with hover pause.

Props:
- No external props.

Accessibility:
- Decorative images use `alt=""` and `aria-hidden`.
- Reduced motion respected for animations and counters.

Responsive behavior:
- Desktop shows large car image and floating chips.
- Mobile shows smaller car image with gradient overlays.

Integration points:
- CTAs scroll to `#enquiry` and `#services`.
- Stats and brand/service lists are local constants.

```mermaid
classDiagram
class Hero {
+ref heroRef
+effect scrollDepth()
+render()
}
class CountUp {
+prop to : number
+state value : number
+effect animate()
+render()
}
Hero --> CountUp : "renders"
```

**Diagram sources**
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)
- [Hero.tsx:89-121](file://frontend/components/Hero.tsx#L89-L121)
- [Hero.tsx:123-410](file://frontend/components/Hero.tsx#L123-L410)

**Section sources**
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)
- [Hero.tsx:89-121](file://frontend/components/Hero.tsx#L89-L121)
- [Hero.tsx:123-410](file://frontend/components/Hero.tsx#L123-L410)

### Enquiry
Responsibilities:
- Present contact information and a consultation form.
- On submit, compose a formatted message and open WhatsApp with prefilled text.
- Support preselecting a service via prop.

Props:
- `defaultService?: string`: Preselects the service field.

State:
- Form fields: name, phone, vehicle, service, requirement.

Event handlers:
- `update(key)` updates a single field.
- `onSubmit` prevents default, builds message, and opens WhatsApp URL.

Accessibility:
- Labels associated with inputs via `htmlFor` and `id`.
- Required fields marked.
- Focus-visible outline on submit button.

Responsive behavior:
- Two-column layout on large screens; stacked on small screens.

Integration points:
- Contact links include phone, WhatsApp, email, and address.
- Reveal animation helper provides entrance effects.

```mermaid
flowchart TD
Submit(["Form Submit"]) --> Prevent["preventDefault()"]
Prevent --> Compose["Compose message"]
Compose --> OpenWA["window.open(WhatsApp URL)"]
OpenWA --> Done(["New tab opened"])
```

**Diagram sources**
- [Enquiry.tsx:102-119](file://frontend/components/Enquiry.tsx#L102-L119)

**Section sources**
- [Enquiry.tsx:77-119](file://frontend/components/Enquiry.tsx#L77-L119)
- [Enquiry.tsx:126-367](file://frontend/components/Enquiry.tsx#L126-L367)

### Footer
Responsibilities:
- Provide closing CTA, explore links, service links, contact info, social links, and bottom bar.
- Use semantic navigation landmarks.

Structure:
- Brand column with logo and social links.
- Explore column with anchor links to sections.
- Services column linking to service pages.
- Contact column with address, phone, email, and directions link.
- Bottom bar with copyright, location, and back-to-top link.

Accessibility:
- ARIA labels for social links and navigation regions.
- Semantic `<footer>` and `<nav>` elements.

Responsive behavior:
- Grid adapts from two columns on small screens to twelve-column layout on large screens.

Integration points:
- Service links mirror those in `services.ts`.
- WhatsApp link present in the footer.

```mermaid
graph TB
Footer["Footer.tsx"]
Explore["Explore Links"]
Services["Services Links"]
Contact["Contact Info"]
Social["Social Links"]
Bottom["Bottom Bar"]
Footer --> Explore
Footer --> Services
Footer --> Contact
Footer --> Social
Footer --> Bottom
```

**Diagram sources**
- [Footer.tsx:93-306](file://frontend/components/Footer.tsx#L93-L306)

**Section sources**
- [Footer.tsx:93-306](file://frontend/components/Footer.tsx#L93-L306)

### WhatsAppButton
Responsibilities:
- Floating chat widget pinned to the right edge.
- Opens a dialog with quick replies and a default message.
- Hides automatically when the footer’s sentinel element becomes visible.

Behavior:
- `openWhatsApp(message)` opens WhatsApp with encoded text.
- IntersectionObserver watches `[data-whatsapp-clear]` to set `clear` state.
- Escape key closes the dialog.

Props:
- No external props.

Accessibility:
- Dialog role and label when open.
- Button has dynamic `aria-label` and `aria-expanded`.

Responsive behavior:
- Larger touch targets on medium screens.
- Dialog width constrained to viewport.

Integration points:
- Sentinel element provided by Footer’s bottom bar.
- Shares WhatsApp number and messaging pattern with Enquiry.

```mermaid
sequenceDiagram
participant User as "User"
participant WA as "WhatsAppButton"
participant Footer as "Footer"
participant WAApp as "WhatsApp App"
User->>WA : Clicks floating button
WA->>WA : Show dialog
User->>WA : Select quick reply
WA->>WAApp : Open wa.me with message
WAApp-->>User : Chat window
Footer->>WA : Sentinel observed -> hide widget
```

**Diagram sources**
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

**Section sources**
- [WhatsAppButton.tsx:15-35](file://frontend/components/WhatsAppButton.tsx#L15-L35)
- [WhatsAppButton.tsx:37-61](file://frontend/components/WhatsAppButton.tsx#L37-L61)
- [WhatsAppButton.tsx:63-162](file://frontend/components/WhatsAppButton.tsx#L63-L162)

## Dependency Analysis
Centralized service definitions ensure consistency between navigation and footer.

```mermaid
graph LR
Services["lib/services.ts<br/>ServiceLink[]"]
Navbar["components/Navbar.tsx"]
Footer["components/Footer.tsx"]
Services --> Navbar
Services --> Footer
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:7-16](file://frontend/components/Navbar.tsx#L7-L16)
- [Footer.tsx:16-25](file://frontend/components/Footer.tsx#L16-L25)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [Navbar.tsx:7-16](file://frontend/components/Navbar.tsx#L7-L16)
- [Footer.tsx:16-25](file://frontend/components/Footer.tsx#L16-L25)

## Performance Considerations
- Scroll listeners use `requestAnimationFrame` and passive event listeners to avoid jank.
- Animations respect `prefers-reduced-motion` where applicable.
- Images use Next.js `Image` with priority and appropriate sizes for performance.
- Footer is server-rendered with caching directive to reduce client work.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Dropdown not closing: Ensure pointer outside and Escape handlers are attached; verify no other overlay intercepts events.
- Mobile panel not closing: Confirm body overflow restoration and media query cleanup.
- Section highlighting incorrect: Verify section IDs exist and are visible; check header height calculation and scroll probe threshold.
- WhatsApp not opening: Validate number format and URL encoding; ensure popup is allowed by browser.
- Floating button overlaps content: Confirm sentinel element exists and IntersectionObserver is observing it.

**Section sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:76-104](file://frontend/components/Navbar.tsx#L76-L104)
- [Navbar.tsx:106-146](file://frontend/components/Navbar.tsx#L106-L146)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Conclusion
These shared components provide a cohesive, accessible, and performant foundation for the Hunterz Car Accessories application. They implement robust responsive navigation, engaging hero visuals, client-side enquiry submission to WhatsApp, a structured footer, and a floating chat widget. Centralizing service data ensures consistency, while careful attention to accessibility and performance keeps the user experience smooth across devices.

[No sources needed since this section summarizes without analyzing specific files]