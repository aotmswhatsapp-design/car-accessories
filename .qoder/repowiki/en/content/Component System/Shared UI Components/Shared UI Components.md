# Shared UI Components

<cite>
**Referenced Files in This Document**
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [page.tsx](file://frontend/app/page.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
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
This document explains the shared user interface components reused across the application: Hero, Navbar, Footer, and WhatsAppButton. It focuses on their responsibilities, internal behavior, styling approach, accessibility considerations, and how they are composed into pages.

Key areas covered:
- Hero: scroll-scrubbed depth effect, animated counters, brand showcase marquee, service ticker, and visual effects.
- Navbar: responsive navigation, active section highlighting, desktop dropdown menu, mobile panel with accordion services, and smooth anchor scrolling.
- Footer: layout structure, contact columns, social links, WhatsApp link, and closing call-to-action.
- WhatsAppButton: floating chat launcher, quick-reply messages, footer sentinel-based hiding, and keyboard handling.

## Project Structure
The shared components live under `frontend/components`. The home page composes them alongside other feature sections, while the root layout injects the global WhatsApp button.

```mermaid
graph TB
Home["app/page.tsx<br/>Home page"] --> Navbar["components/Navbar.tsx"]
Home --> Hero["components/Hero.tsx"]
Home --> Footer["components/Footer.tsx"]
RootLayout["app/layout.tsx<br/>Root layout"] --> WhatsAppButton["components/WhatsAppButton.tsx"]
Navbar --> ServicesData["lib/services.ts<br/>serviceLinks"]
```

**Diagram sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [Navbar.tsx:1-10](file://frontend/components/Navbar.tsx#L1-L10)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)

## Core Components
- Hero: A full-viewport landing hero that renders headline copy, CTAs, stats, a car image, ambient effects, a service ticker, and a brand marquee. It exposes no props; all content is defined inside the component.
- Navbar: A fixed header with transparent-to-solid transition, active-section tracking, a Services dropdown, and a mobile slide-in panel. It has no external props.
- Footer: A server-rendered footer with explore links, service links, contact details, social icons, WhatsApp link, and a closing CTA row. It has no props.
- WhatsAppButton: A client-side floating button that opens a dialog with quick replies and launches WhatsApp. It has no props.

Prop interfaces:
- Hero: No public props.
- Navbar: No public props.
- Footer: No public props.
- WhatsAppButton: No public props.

Styling patterns:
- Tailwind CSS utility classes for layout, spacing, typography, colors, and transitions.
- Custom CSS animations referenced via class names such as `animate-marquee`, `animate-glow`, `animate-drift`, `animate-rise`, `animate-beam`, `animate-orbit`, `animate-sweep`, `animate-scan`, `animate-bracket`, and `animate-pulse-dot`. These are expected to be defined in the project’s global styles.
- Dark theme using semantic color tokens like `ink-950` and accent color `flame-500`.

Accessibility highlights:
- Semantic landmarks (`header`, `nav`, `footer`, `section`).
- Skip-to-content link in Navbar.
- `aria-label`, `aria-expanded`, `aria-controls`, `aria-current`, and `role="dialog"` used where appropriate.
- Decorative elements use `aria-hidden`.
- Keyboard support includes Escape to close menus and dialogs.

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Architecture Overview
The application uses a simple composition model:
- The root layout provides fonts, metadata, and the global WhatsAppButton.
- The home page composes Navbar, Hero, and Footer along with domain-specific sections.
- Navbar consumes a shared service catalog from `lib/services.ts` so the desktop dropdown and mobile sub-list stay synchronized.

```mermaid
graph TB
Layout["Root layout<br/>app/layout.tsx"] --> WA["WhatsAppButton<br/>components/WhatsAppButton.tsx"]
Page["Home page<br/>app/page.tsx"] --> Nav["Navbar<br/>components/Navbar.tsx"]
Page --> Her["Hero<br/>components/Hero.tsx"]
Page --> Foot["Footer<br/>components/Footer.tsx"]
Nav --> Svc["Service catalog<br/>lib/services.ts"]
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [Navbar.tsx:1-10](file://frontend/components/Navbar.tsx#L1-L10)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

## Detailed Component Analysis

### Hero Component
Responsibilities:
- Provide a visually rich landing area with headline, description, CTAs, stats, and imagery.
- Render a reverse-running service ticker and a left-to-right brand marquee.
- Expose a scroll-scrubbed depth variable for downstream effects.
- Include an accessible animated counter for numeric stats.

Scroll-scrubbed depth:
- On mount, the component attaches passive scroll and resize listeners.
- It computes a normalized progress value based on the hero element leaving the viewport and writes it to a CSS custom property `--sp`.
- Motion respects `prefers-reduced-motion`; when reduced motion is enabled, the effect is skipped.

Animated counters:
- Numeric stats animate from zero to the target value using `requestAnimationFrame`.
- Easing uses a cubic ease-out curve.
- Reduced motion bypasses animation and shows the final value immediately.

Brand showcase:
- A list of brands is rendered in a horizontally scrolling marquee.
- Each brand item shows its name and category (hidden on small screens).
- Hover improves contrast for readability.

Service ticker:
- A list of services scrolls right-to-left.
- Hover pauses the animation for readability.

Accessibility:
- Decorative background layers and car image use `aria-hidden`.
- Stats use `dt`/`dd` semantics with screen-reader-only labels.
- CTAs are standard anchor elements with visible text.

Customization options:
- Content arrays (`stats`, `brands`, `services`, `chips`) can be edited to update displayed values.
- Visual effects rely on Tailwind utilities and custom animation classes; changing those classes or adding new ones alters appearance.

```mermaid
flowchart TD
Start(["Mount Hero"]) --> CheckMotion{"Reduced motion?"}
CheckMotion --> |Yes| SkipEffect["Skip scroll effect"]
CheckMotion --> |No| AddListeners["Add scroll + resize listeners"]
AddListeners --> UpdateProgress["Compute --sp from scroll position"]
UpdateProgress --> AnimateCounters["Animate numeric stats"]
AnimateCounters --> RenderTicker["Render service ticker"]
RenderTicker --> RenderBrands["Render brand marquee"]
RenderBrands --> End(["Component ready"])
```

**Diagram sources**
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [Hero.tsx:285-303](file://frontend/components/Hero.tsx#L285-L303)
- [Hero.tsx:357-405](file://frontend/components/Hero.tsx#L357-L405)

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)

### Navbar Component
Responsibilities:
- Provide primary navigation with a transparent-to-solid transition.
- Highlight the active section on the home page.
- Open a Services dropdown on desktop with hover and focus support.
- Show a mobile panel with an inline Services accordion.
- Lock body scroll while the mobile panel is open.
- Smoothly scroll to anchors with a consistent offset.

Responsive navigation system:
- Desktop: horizontal links with underline indicators and a Services dropdown.
- Mobile: hamburger button toggles a full-height panel with accordion-style Services.

Dropdown behavior:
- Opens on pointer enter and focus.
- Closes after a short delay to allow mouse movement into the panel.
- Closes on Escape or pointer-down outside the panel.
- Uses `inert` to disable interaction when closed.

Active section tracking:
- Only active on the home page.
- Uses a probe below the header to determine which section is in view.
- Forces the last link when scrolled near the bottom.

Anchor navigation:
- Intercepts clicks to compute a precise scroll position.
- Respects modifier keys to allow normal link behavior.
- Releases mobile panel scroll lock before scrolling.
- Updates the URL hash without forcing a route change.

Mobile panel:
- Locks `document.body.overflow` while open.
- Closes on Escape.
- Collapses automatically when the viewport becomes desktop-sized.

Accessibility:
- Skip-to-content link.
- `aria-expanded`, `aria-controls`, `aria-label`, and `aria-current` used appropriately.
- Keyboard-friendly dropdown and panel interactions.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar"
participant DOM as "Document"
participant Window as "Window"
User->>Nav : Click Services
Nav->>Nav : setServicesOpen(true)
Nav->>DOM : Focus dropdown trigger
User->>Nav : Move pointer over dropdown
Nav->>Nav : Clear close timer
User->>Nav : Move pointer out
Nav->>Nav : Schedule close after delay
User->>Nav : Press Escape
Nav->>Nav : setServicesOpen(false)
User->>Nav : Click anchor link
Nav->>Nav : goTo(id)
Nav->>DOM : Release body scroll lock
Nav->>Window : scrollTo({ top, behavior })
Nav->>Window : history.replaceState(hash)
```

**Diagram sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)

### Footer Component
Responsibilities:
- Present a closing call-to-action row with appointment booking and phone link.
- Organize navigation into Explore and Services columns.
- Display contact information, social links, and a WhatsApp link.
- Provide a large decorative wordmark and a bottom bar with copyright and back-to-top link.

Structure:
- Closing CTA row.
- Four-column grid: Brand, Explore, Services, Visit & Contact.
- Decorative oversized wordmark.
- Bottom bar with legal text and navigation.

WhatsApp integration:
- A direct WhatsApp link opens a new tab with `wa.me` and the configured number.
- The link is styled consistently with social buttons and includes an accessible label.

Accessibility:
- Social links include descriptive `aria-label` attributes.
- External links use `target="_blank"` with `rel="noopener noreferrer"`.
- Icons are decorative and marked `aria-hidden`.

Customization options:
- Edit the `explore` and `services` arrays to update links.
- Replace social URLs and phone/email addresses.
- Adjust the WhatsApp link to point to the correct business number.

```mermaid
flowchart TD
FooterStart(["Render Footer"]) --> CTA["Render closing CTA row"]
CTA --> Columns["Render columns:<br/>Brand / Explore / Services / Contact"]
Columns --> Social["Render social icons and WhatsApp link"]
Social --> Wordmark["Render decorative wordmark"]
Wordmark --> BottomBar["Render bottom bar with copyright and back-to-top"]
BottomBar --> FooterEnd(["Footer complete"])
```

**Diagram sources**
- [Footer.tsx:93-306](file://frontend/components/Footer.tsx#L93-L306)

**Section sources**
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

### WhatsAppButton Component
Responsibilities:
- Provide a floating action button pinned to the bottom-right corner.
- Open a dialog with quick-reply topics.
- Launch WhatsApp with a prefilled message.
- Hide itself when the footer’s bottom bar becomes visible.

Behavior:
- Uses an IntersectionObserver to detect the sentinel element marked `data-whatsapp-clear`.
- When the sentinel is intersecting, the button fades out and becomes non-interactive.
- Supports Escape to close the dialog.
- Opens WhatsApp in a new tab with safe `noopener,noreferrer`.

Accessibility:
- Dialog uses `role="dialog"` and `aria-label`.
- Toggle button exposes `aria-expanded` and `aria-label`.
- Close button has an explicit label.

Customization options:
- Change the phone number constant.
- Modify default message and quick replies.
- Adjust positioning and visibility thresholds.

```mermaid
flowchart TD
Init(["Mount WhatsAppButton"]) --> Observe["Observe data-whatsapp-clear sentinel"]
Observe --> Visible{"Sentinel visible?"}
Visible --> |Yes| HideBtn["Hide floating button"]
Visible --> |No| ShowBtn["Show floating button"]
ShowBtn --> Toggle["User clicks button"]
Toggle --> Dialog["Open dialog with quick replies"]
Dialog --> SelectReply["User selects reply"]
SelectReply --> OpenWA["Open WhatsApp with message"]
HideBtn --> End(["Idle"])
OpenWA --> End
```

**Diagram sources**
- [WhatsAppButton.tsx:24-50](file://frontend/components/WhatsAppButton.tsx#L24-L50)
- [WhatsAppButton.tsx:52-61](file://frontend/components/WhatsAppButton.tsx#L52-L61)
- [WhatsAppButton.tsx:101-122](file://frontend/components/WhatsAppButton.tsx#L101-L122)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Dependency Analysis
Shared dependencies and relationships:
- Navbar depends on `lib/services.ts` for the canonical list of service categories.
- Home page composes Navbar, Hero, and Footer.
- Root layout injects WhatsAppButton globally.

```mermaid
graph LR
Services["lib/services.ts"] --> Navbar["components/Navbar.tsx"]
Page["app/page.tsx"] --> Navbar
Page --> Hero
Page --> Footer
Layout["app/layout.tsx"] --> WhatsAppButton
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-L23)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)

## Performance Considerations
- Scroll handlers use `requestAnimationFrame` and passive event listeners to avoid jank.
- Hero’s scroll-scrubbed effect is disabled when the user prefers reduced motion.
- Navbar’s active section detection only runs on the home page.
- Images use Next.js optimization with `priority` and appropriate sizing.
- Marquee animations pause on hover to reduce unnecessary work when users are reading.

Recommendations:
- Keep custom animation classes lightweight and GPU-friendly.
- Avoid heavy computations inside scroll callbacks; prefer debounced or rAF-driven updates.
- Ensure images have explicit dimensions and optimized assets to prevent layout shifts.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Animations not appearing:
  - Verify that custom animation classes (e.g., `animate-marquee`, `animate-glow`, `animate-drift`) are defined in global styles.
- Dropdown does not close:
  - Confirm that Escape key handling and pointer-outside-click logic are intact.
- Anchor scroll lands behind the header:
  - Ensure the header height and offset calculation are applied before scrolling.
- WhatsApp button overlaps footer controls:
  - Confirm the sentinel element with `data-whatsapp-clear` exists and is visible.
- Reduced motion experience:
  - Counters should show final values instantly; scroll effects should be skipped.

**Section sources**
- [Navbar.tsx:148-177](file://frontend/components/Navbar.tsx#L148-L177)
- [Navbar.tsx:221-249](file://frontend/components/Navbar.tsx#L221-L249)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)

## Conclusion
These shared components provide a cohesive, accessible, and performant foundation for the site:
- Hero delivers a polished first impression with scroll-driven effects, animated stats, and brand/service showcases.
- Navbar offers robust responsive navigation with clear state management and keyboard support.
- Footer consolidates navigation, contact details, and WhatsApp access.
- WhatsAppButton provides a convenient, context-aware chat entry point.

They are designed to be customized by editing their internal data arrays and relying on Tailwind utilities and global animation classes for visual behavior.