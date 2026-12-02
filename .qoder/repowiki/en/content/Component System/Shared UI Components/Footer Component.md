# Footer Component

<cite>
**Referenced Files in This Document**
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [paint-protection-film page.tsx](file://frontend/app/services/paint-protection-film/page.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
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
This document explains the Footer component used to provide consistent footer information across all pages. It covers layout structure, contact information display, social media links, copyright and location text, responsive design patterns, link organization, accessibility considerations, interactive elements, external link handling, styling customization options, content modification guidelines, and integration patterns with other components.

## Project Structure
The Footer is a reusable Next.js component rendered at the bottom of each page. Pages import and render it after their main content. The root layout defines global fonts and metadata but does not include the Footer directly; instead, each page includes it explicitly.

```mermaid
graph TB
subgraph "Pages"
Home["app/page.tsx"]
PPF["app/services/paint-protection-film/page.tsx"]
end
subgraph "Components"
Footer["components/Footer.tsx"]
WA["components/WhatsAppButton.tsx"]
end
RootLayout["app/layout.tsx"]
Home --> Footer
PPF --> Footer
RootLayout --> WA
```

**Diagram sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [paint-protection-film page.tsx:1-82](file://frontend/app/services/paint-protection-film/page.tsx#L1-L82)
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)

## Core Components
- Footer: Provides brand identity, navigation columns (Explore, Services), contact details, social links, a closing call-to-action, decorative wordmark, and a bottom bar with copyright and back-to-top link.
- WhatsAppButton: Floating chat widget that integrates with the Footer’s bottom bar using a sentinel marker.

Key responsibilities:
- Centralize site-wide footer content and links.
- Ensure accessible, responsive presentation.
- Coordinate with the floating WhatsApp button for visibility behavior.

**Section sources**
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)

## Architecture Overview
The Footer is included by each page after the main content. It uses Tailwind CSS classes for layout and styling, Next.js Link for internal navigation, and standard anchor tags for external destinations. A sentinel attribute on the bottom bar allows the floating WhatsApp button to detect when to hide itself.

```mermaid
sequenceDiagram
participant Page as "Page Component"
participant Footer as "Footer.tsx"
participant WA as "WhatsAppButton.tsx"
Page->>Footer : Render Footer at bottom
Footer-->>WA : Bottom bar has data-whatsapp-clear
WA->>WA : Observe sentinel via IntersectionObserver
WA->>WA : Hide floating button when footer visible
```

**Diagram sources**
- [Footer.tsx:292-302](file://frontend/components/Footer.tsx#L292-L302)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Detailed Component Analysis

### Layout Structure
The Footer is organized into distinct sections:
- Closing CTA section: Encourages booking an appointment or calling directly.
- Columns grid: Brand description, Explore links, Services links, and Visit & Contact details.
- Decorative oversized wordmark.
- Bottom bar: Copyright, location, and Back to top link.

Responsive behavior:
- On small screens, the columns stack in two columns; on large screens, they span up to 12 columns with specific spans for brand, explore, services, and contact.
- Typography scales using clamp-based sizing for headings.
- The bottom bar stacks vertically on small screens and switches to a row on medium screens.

```mermaid
flowchart TD
Start(["Footer Entry"]) --> CTA["Closing CTA Section"]
CTA --> Grid["Columns Grid<br/>Brand | Explore | Services | Contact"]
Grid --> Wordmark["Decorative Wordmark"]
Wordmark --> BottomBar["Bottom Bar<br/>Copyright · Location · Back to Top"]
BottomBar --> End(["Footer Exit"])
```

**Diagram sources**
- [Footer.tsx:110-138](file://frontend/components/Footer.tsx#L110-L138)
- [Footer.tsx:141-282](file://frontend/components/Footer.tsx#L141-L282)
- [Footer.tsx:284-302](file://frontend/components/Footer.tsx#L284-L302)

**Section sources**
- [Footer.tsx:98-306](file://frontend/components/Footer.tsx#L98-L306)

### Contact Information Display
Contact details are presented under “Visit & Contact”:
- Address with map icon.
- Clickable phone number using tel protocol.
- Clickable email using mailto protocol.
- “Get Directions” link opens Google Maps in a new tab with proper security attributes.

Accessibility:
- Icons are decorative and marked aria-hidden.
- Links have descriptive labels where needed.
- Email address wraps safely on narrow screens.

External link handling:
- External links use target="_blank" and rel="noopener noreferrer".

**Section sources**
- [Footer.tsx:232-281](file://frontend/components/Footer.tsx#L232-L281)

### Social Media Links
Social icons for Instagram and Facebook are provided alongside a WhatsApp quick action:
- Each social link opens in a new tab with security attributes.
- Icons are inline SVGs with aria-hidden.
- WhatsApp link includes a pulsing indicator and accessible label.

Customization:
- Update href values to point to official profiles.
- Add additional social platforms by extending the social block and Icon usage.

**Section sources**
- [Footer.tsx:163-192](file://frontend/components/Footer.tsx#L163-L192)

### Navigation and Link Organization
Two primary link groups:
- Explore: Internal anchors to sections on the home page.
- Services: Service-specific routes using Next.js Link for internal navigation and anchor tags for external URLs.

Link styling:
- Consistent hover effects with a subtle underline animation.
- Grouped list items with spacing.

Best practices:
- Use Next.js Link for internal routes to benefit from client-side navigation.
- Use anchor tags for external destinations.

**Section sources**
- [Footer.tsx:195-230](file://frontend/components/Footer.tsx#L195-L230)

### Interactive Elements
- “Book an Appointment” CTA scrolls to the enquiry section on the same page.
- Phone number triggers device dialer via tel protocol.
- “Back to top” scrolls to the top anchor.
- Hover animations on buttons and links.

Accessibility:
- Buttons and links are keyboard navigable.
- Decorative elements use aria-hidden.
- Focus states rely on default browser styles; consider adding focus-visible styles if needed.

**Section sources**
- [Footer.tsx:121-137](file://frontend/components/Footer.tsx#L121-L137)
- [Footer.tsx:298-301](file://frontend/components/Footer.tsx#L298-L301)

### Integration With WhatsAppButton
The floating WhatsApp button hides itself when the Footer’s bottom bar becomes visible:
- Footer’s bottom bar includes data-whatsapp-clear.
- WhatsAppButton observes this sentinel and toggles visibility based on intersection.

```mermaid
sequenceDiagram
participant Footer as "Footer.tsx"
participant WA as "WhatsAppButton.tsx"
Footer->>Footer : Render bottom bar with data-whatsapp-clear
WA->>WA : Query sentinel element
WA->>WA : Observe intersection
WA->>WA : Hide floating button when intersecting
```

**Diagram sources**
- [Footer.tsx:292-302](file://frontend/components/Footer.tsx#L292-L302)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

**Section sources**
- [WhatsAppButton.tsx:15-23](file://frontend/components/WhatsAppButton.tsx#L15-L23)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

### Responsive Design Patterns
- Grid columns adapt from stacked layouts on small screens to multi-column layouts on larger screens.
- Typography scales fluidly using clamp.
- Spacing and alignment adjust via Tailwind breakpoints.
- Bottom bar switches from column to row layout on medium screens.

Recommendations:
- Maintain semantic grouping with nav elements and lists for links.
- Keep touch targets adequately sized for mobile users.

**Section sources**
- [Footer.tsx:141-141](file://frontend/components/Footer.tsx#L141-L141)
- [Footer.tsx:292-302](file://frontend/components/Footer.tsx#L292-L302)

### Accessibility Considerations
- Semantic HTML: footer, nav, ul/li for link lists.
- Descriptive aria-labels on social links and floating dialog.
- Decorative icons marked aria-hidden.
- Keyboard-friendly interactions for buttons and links.
- External links open in new tabs with security attributes.

Guidelines:
- Avoid relying solely on color for meaning; ensure contrast and hover states are clear.
- Provide meaningful alt text for images (already present).
- Ensure focus management for any future modals or dialogs.

**Section sources**
- [Footer.tsx:163-192](file://frontend/components/Footer.tsx#L163-L192)
- [WhatsAppButton.tsx:71-123](file://frontend/components/WhatsAppButton.tsx#L71-L123)

### Styling Customization Options
- Colors: Uses custom theme tokens like flame and ink; update Tailwind config to change palette.
- Typography: Uses display font variables defined in root layout; adjust font weights and sizes in Footer classes.
- Spacing: Tailwind utilities control padding, margins, and gaps; modify breakpoints as needed.
- Animations: Hover transitions and pulse indicators can be adjusted or extended.

Caution:
- Do not remove aria attributes when customizing.
- Preserve external link security attributes.

**Section sources**
- [layout.tsx:6-19](file://frontend/app/layout.tsx#L6-L19)
- [Footer.tsx:98-306](file://frontend/components/Footer.tsx#L98-L306)

### Content Modification Guidelines
To keep consistency across the application:
- Edit centralized arrays for Explore and Services links within Footer.
- Update contact details in one place.
- Keep social links aligned with brand channels.
- Ensure new service pages add corresponding entries in the Services array.

Examples:
- Adding a new service: Add an object to the services array with label and href.
- Updating phone/email/address: Modify the relevant lines in the contact section.
- Changing social profiles: Update href values for Instagram and Facebook.

**Section sources**
- [Footer.tsx:5-25](file://frontend/components/Footer.tsx#L5-L25)
- [Footer.tsx:236-267](file://frontend/components/Footer.tsx#L236-L267)
- [Footer.tsx:163-192](file://frontend/components/Footer.tsx#L163-L192)

### Integration Patterns With Other Components
- Pages import Footer and render it after main content blocks.
- Enquiry component anchors to #enquiry; Footer’s CTA scrolls there.
- WhatsAppButton coordinates with Footer’s bottom bar sentinel.

Patterns:
- Prefer importing Footer in each page rather than wrapping in layout to maintain explicit inclusion.
- Use anchor IDs consistently across pages for smooth scrolling.

**Section sources**
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [paint-protection-film page.tsx:59-80](file://frontend/app/services/paint-protection-film/page.tsx#L59-L80)
- [WhatsAppButton.tsx:15-23](file://frontend/components/WhatsAppButton.tsx#L15-L23)

## Dependency Analysis
The Footer depends on:
- Next.js Image for logo rendering.
- Next.js Link for internal navigation.
- Tailwind CSS for styling.
- React for component composition.

It is consumed by multiple pages and interacts with the floating WhatsAppButton through a DOM sentinel.

```mermaid
graph LR
Footer["components/Footer.tsx"] --> NextImage["next/image"]
Footer --> NextLink["next/link"]
Footer --> Tailwind["Tailwind CSS"]
Pages["Pages"] --> Footer
WA["components/WhatsAppButton.tsx"] --> Sentinel["data-whatsapp-clear"]
Footer --> Sentinel
```

**Diagram sources**
- [Footer.tsx:1-3](file://frontend/components/Footer.tsx#L1-L3)
- [Footer.tsx:292-302](file://frontend/components/Footer.tsx#L292-L302)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

**Section sources**
- [Footer.tsx:1-3](file://frontend/components/Footer.tsx#L1-L3)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Performance Considerations
- Footer is a server component with caching enabled; avoid heavy computations inside it.
- Use Next.js Link for internal routes to reduce full-page reloads.
- External links open in new tabs; ensure minimal overhead.
- Images should remain optimized; the logo uses fixed dimensions.

Recommendations:
- Keep link arrays static and close to the component.
- Avoid unnecessary re-renders by memoizing derived data if needed.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Links not navigating internally: Ensure internal routes use Next.js Link; external routes use anchor tags.
- WhatsApp button overlapping footer: Verify the bottom bar retains data-whatsapp-clear and that the observer finds a visible sentinel.
- Social links opening without security attributes: Confirm target="_blank" and rel="noopener noreferrer" are present.
- Contact info not updating: Edit the contact section in Footer only; do not duplicate content elsewhere.

Checklist:
- Validate href values for correctness.
- Test tel and mailto links on devices.
- Inspect console for missing assets or broken imports.
- Confirm Tailwind theme tokens exist for colors used.

**Section sources**
- [Footer.tsx:210-230](file://frontend/components/Footer.tsx#L210-L230)
- [Footer.tsx:292-302](file://frontend/components/Footer.tsx#L292-L302)
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)

## Conclusion
The Footer component centralizes site-wide navigation, contact information, social links, and branding while maintaining accessibility and responsiveness. By editing centralized arrays and contact details, teams can maintain consistency across all pages. Integration with the floating WhatsApp button ensures a smooth user experience, and adherence to the outlined guidelines will help preserve performance and usability.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Examples

- Adding a new footer section:
  - Create a new column div with a ColumnHeading wrapper and a list of links.
  - Adjust the grid spans to accommodate the new column.

- Updating contact information:
  - Change the address, phone, and email lines in the contact section.
  - Update the “Get Directions” URL to reflect the correct location query.

- Maintaining consistency:
  - Keep Explore and Services arrays synchronized with site structure.
  - Ensure all pages import and render Footer identically.

[No sources needed since this section provides general guidance]