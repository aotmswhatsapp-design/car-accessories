# UI Component Library

<cite>
**Referenced Files in This Document**   
- [button.tsx](file://frontend/components/ui/button.tsx)
- [input.tsx](file://frontend/components/ui/input.tsx)
- [label.tsx](file://frontend/components/ui/label.tsx)
- [field-feedback.tsx](file://frontend/components/ui/field-feedback.tsx)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [Services.tsx](file://frontend/components/Services.tsx)
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [auth-form.tsx](file://frontend/components/auth/auth-form.tsx)
- [auth-shell.tsx](file://frontend/components/auth/auth-shell.tsx)
- [account-nav.tsx](file://frontend/components/auth/account-nav.tsx)
- [admin-chrome.tsx](file://frontend/components/admin/admin-chrome.tsx)
- [sign-out-button.tsx](file://frontend/components/admin/sign-out-button.tsx)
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
This document describes the frontend UI component library for the car accessories project. It focuses on reusable primitives, layout shells, page-level components, authentication chrome, and shared interaction utilities. The goal is to help developers understand how small building blocks compose into branded pages such as the hero, navigation, services grid, footer, login/signup forms, and admin panel shell.

The library follows a consistent visual language:
- Dark ink background with flame orange accents.
- Monospaced display typography, uppercase tracking, and subtle shimmer or glow effects.
- Tailwind utility classes combined with `class-variance-authority` for variant-driven components.
- Client-side motion driven by CSS animations and lightweight React hooks rather than heavy animation libraries.

## Project Structure
The UI lives under `frontend/components`. It is organized by responsibility:
- `ui`: low-level primitives (Button, Input, Label, field feedback).
- `auth`: sign-in/sign-up form and shared auth shell.
- `admin`: staff-only chrome and sign-out control.
- Page-level presentation components (`Hero`, `Navbar`, `Services`, `Footer`).
- Shared interaction hook (`useReveal`) used across sections.

```mermaid
graph TB
subgraph "UI Primitives"
Button["Button"]
Input["Input"]
Label["Label"]
Feedback["Field Feedback"]
end
subgraph "Auth"
AuthForm["Auth Form"]
AuthShell["Auth Shell"]
AccountNav["Account Navigation"]
end
subgraph "Admin"
AdminChrome["Admin Chrome"]
SignOutButton["Sign Out Button"]
end
subgraph "Pages"
Hero["Hero"]
Navbar["Navbar"]
Services["Services Grid"]
Footer["Footer"]
end
Hook["useReveal Hook"]
Button --> AuthForm
Input --> AuthForm
Label --> AuthForm
Feedback --> AuthForm
AuthShell --> AuthForm
AccountNav --> Navbar
AdminChrome --> SignOutButton
Hook --> Services
Hook --> Hero
Hook --> Navbar
Hook --> Footer
```

**Diagram sources**
- [button.tsx:1-62](file://frontend/components/ui/button.tsx#L1-L62)
- [input.tsx:1-23](file://frontend/components/ui/input.tsx#L1-L23)
- [label.tsx:1-25](file://frontend/components/ui/label.tsx#L1-L25)
- [field-feedback.tsx:1-63](file://frontend/components/ui/field-feedback.tsx#L1-L63)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-shell.tsx:1-145](file://frontend/components/auth/auth-shell.tsx#L1-L145)
- [account-nav.tsx:1-257](file://frontend/components/auth/account-nav.tsx#L1-L257)
- [admin-chrome.tsx:1-204](file://frontend/components/admin/admin-chrome.tsx#L1-L204)
- [sign-out-button.tsx:1-48](file://frontend/components/admin/sign-out-button.tsx#L1-L48)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-674](file://frontend/components/Navbar.tsx#L1-L674)
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [button.tsx:1-62](file://frontend/components/ui/button.tsx#L1-L62)
- [input.tsx:1-23](file://frontend/components/ui/input.tsx#L1-L23)
- [label.tsx:1-25](file://frontend/components/ui/label.tsx#L1-L25)
- [field-feedback.tsx:1-63](file://frontend/components/ui/field-feedback.tsx#L1-L63)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-674](file://frontend/components/Navbar.tsx#L1-L674)
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-shell.tsx:1-145](file://frontend/components/auth/auth-shell.tsx#L1-L145)
- [account-nav.tsx:1-257](file://frontend/components/auth/account-nav.tsx#L1-L257)
- [admin-chrome.tsx:1-204](file://frontend/components/admin/admin-chrome.tsx#L1-L204)
- [sign-out-button.tsx:1-48](file://frontend/components/admin/sign-out-button.tsx#L1-L48)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Core Components
The core UI layer provides accessible, theme-aware primitives that are reused by forms and page layouts.

### Button
- Purpose: A flexible button supporting variants, sizes, and optional slot composition.
- Key behaviors:
  - Variants include default, outline, secondary, ghost, destructive, and link.
  - Sizes include default, small, large, and icon.
  - Uses Radix Slot so it can render as another element when needed.
  - Focus ring and disabled state follow design tokens.

Usage pattern:
- Import from the UI directory.
- Pass `variant`, `size`, and standard button props.
- Use `asChild` when wrapping an existing interactive element.

**Section sources**
- [button.tsx:1-62](file://frontend/components/ui/button.tsx#L1-L62)

### Input
- Purpose: A styled text input with focus rings, validation styling, and accessibility attributes.
- Key behaviors:
  - Forwarded ref for programmatic access.
  - Applies invalid border/ring styles through `aria-invalid`.
  - Respects disabled state and responsive sizing.

Usage pattern:
- Wrap with a label and pair with field feedback for errors.
- Bind value and change handlers from parent form state.

**Section sources**
- [input.tsx:1-23](file://frontend/components/ui/input.tsx#L1-L23)

### Label
- Purpose: Accessible label primitive built on Radix Label.
- Key behaviors:
  - Uppercase micro-label style.
  - Disabled peer behavior for inputs.
  - Works well with form fields inside auth and admin surfaces.

Usage pattern:
- Associate with an input via `htmlFor`.
- Combine with `aria-describedby` pointing to error elements.

**Section sources**
- [label.tsx:1-25](file://frontend/components/ui/label.tsx#L1-L25)

### Field Feedback
- Purpose: Consistent error messages, success/error banners, and inline check indicators.
- Key components:
  - `FieldError`: small error message with alert icon.
  - `FormBanner`: larger banner with role and live region for screen readers.
  - `FieldCheck`: conditional success indicator with a checkmark.

Usage pattern:
- Show `FieldError` below inputs when validation fails.
- Show `FormBanner` for server notices or OAuth failures.
- Use `FieldCheck` for password strength or requirement hints.

**Section sources**
- [field-feedback.tsx:1-63](file://frontend/components/ui/field-feedback.tsx#L1-L63)

## Architecture Overview
The UI architecture separates concerns between:
- Primitive UI components.
- Feature shells such as authentication and admin panels.
- Page-level presentation components.
- Shared hooks for scroll-triggered reveal and motion.

```mermaid
graph LR
UI["UI Primitives<br/>Button, Input, Label, Feedback"] --> Forms["Auth Forms"]
UI --> Admin["Admin Controls"]
Forms --> Pages["Page Layouts"]
Admin --> Pages
Hook["useReveal"] --> Sections["Sections & Cards"]
Navbar["Navbar"] --> Pages
Hero["Hero"] --> Pages
Services["Services"] --> Pages
Footer["Footer"] --> Pages
```

**Diagram sources**
- [button.tsx:1-62](file://frontend/components/ui/button.tsx#L1-L62)
- [input.tsx:1-23](file://frontend/components/ui/input.tsx#L1-L23)
- [label.tsx:1-25](file://frontend/components/ui/label.tsx#L1-L25)
- [field-feedback.tsx:1-63](file://frontend/components/ui/field-feedback.tsx#L1-L63)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [admin-chrome.tsx:1-204](file://frontend/components/admin/admin-chrome.tsx#L1-L204)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [Navbar.tsx:1-674](file://frontend/components/Navbar.tsx#L1-L674)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

## Detailed Component Analysis

### Authentication Form and Shell
The authentication surface combines a shared shell with a dynamic form that supports login, signup, Google OAuth, and role-based redirection.

Key responsibilities:
- Manage local form state and per-field errors.
- Call API endpoints for login, signup, and provider discovery.
- Display server notices and URL-based OAuth errors without hydration mismatches.
- Restrict admin access based on allowed roles.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "AuthForm"
participant API as "API"
participant Router as "Next Router"
User->>Form : Submit credentials
Form->>API : POST /auth/login or /auth/signup
API-->>Form : User object or error
alt Success
Form->>Router : Replace route to next destination
Form->>API : Refresh session if needed
else Role not allowed
Form->>API : POST /auth/logout
Form->>Form : Show notice
else Validation or network error
Form->>Form : Set field errors or banner
end
```

**Diagram sources**
- [auth-form.tsx:78-170](file://frontend/components/auth/auth-form.tsx#L78-L170)
- [auth-form.tsx:130-170](file://frontend/components/auth/auth-form.tsx#L130-L170)

Important implementation notes:
- The form uses `useSyncExternalStore` to read the URL search safely during SSR/CSR transitions.
- Google sign-in is conditionally shown after checking `/auth/providers`.
- Successful submission navigates using `router.replace` and refreshes the route.
- Errors are normalized into per-field errors and a top-level banner.

**Section sources**
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-shell.tsx:1-145](file://frontend/components/auth/auth-shell.tsx#L1-L145)

### Account Navigation
The account navigation resolves the current user client-side and renders either:
- A sign-in pill for anonymous visitors.
- An admin link for staff users.
- A customer chip with dropdown and sign-out action.

```mermaid
flowchart TD
Start["Mount Account Navigation"] --> Fetch["Fetch /auth/session"]
Fetch --> HasUser{"User resolved?"}
HasUser --> |No| Anonymous["Show Sign In"]
HasUser --> |Yes| IsStaff{"Is staff?"}
IsStaff --> |Yes| AdminLink["Show Admin Link"]
IsStaff --> |No| CustomerChip["Show Customer Chip"]
CustomerChip --> Dropdown["Open Menu"]
Dropdown --> SignOut["Call Logout"]
SignOut --> Refresh["Refresh Server State"]
```

**Diagram sources**
- [account-nav.tsx:21-56](file://frontend/components/auth/account-nav.tsx#L21-L56)
- [account-nav.tsx:79-197](file://frontend/components/auth/account-nav.tsx#L79-L197)
- [account-nav.tsx:205-257](file://frontend/components/auth/account-nav.tsx#L205-L257)

Behavior highlights:
- Session resolution happens on every route change.
- Sign out clears the cookie and triggers a server refresh.
- Desktop and mobile views share the same user logic but differ in layout.

**Section sources**
- [account-nav.tsx:1-257](file://frontend/components/auth/account-nav.tsx#L1-L257)

### Admin Chrome and Sign Out
Admin chrome provides a sidebar layout, user badge, and placeholder navigation items. The sign-out button performs logout and hard navigation.

Key points:
- Sidebar items may be marked as “Soon” instead of links.
- User info shows name, email, and role.
- Sign out calls the logout endpoint and replaces the route to avoid returning to the signed-out admin page.

```mermaid
classDiagram
class AdminChrome {
+user
+children
}
class SignOutButton {
+className
+signOut()
}
AdminChrome --> SignOutButton : "uses"
```

**Diagram sources**
- [admin-chrome.tsx:88-204](file://frontend/components/admin/admin-chrome.tsx#L88-L204)
- [sign-out-button.tsx:9-48](file://frontend/components/admin/sign-out-button.tsx#L9-L48)

**Section sources**
- [admin-chrome.tsx:1-204](file://frontend/components/admin/admin-chrome.tsx#L1-L204)
- [sign-out-button.tsx:1-48](file://frontend/components/admin/sign-out-button.tsx#L1-L48)

### Hero Section
The hero presents brand messaging, CTAs, animated stats, floating spec chips, and service/brand marquee. It also computes a scroll-scrubbed depth variable for parallax-like effects.

Key behaviors:
- Count-up animation respects reduced-motion preferences.
- Scroll listener writes a CSS custom property for depth.
- Multiple decorative layers use CSS animations and gradients.
- Mobile and desktop layouts switch image presentation and overlay content.

```mermaid
flowchart TD
Mount["Mount Hero"] --> CheckMotion{"Reduced motion?"}
CheckMotion --> |Yes| Static["Skip animation setup"]
CheckMotion --> |No| ScrollListener["Attach scroll listener"]
ScrollListener --> UpdateDepth["Compute progress and set --sp"]
UpdateDepth --> Render["Render hero layers"]
Render --> Marquee["Render services and brands marquee"]
```

**Diagram sources**
- [Hero.tsx:54-87](file://frontend/components/Hero.tsx#L54-L87)
- [Hero.tsx:92-121](file://frontend/components/Hero.tsx#L92-L121)
- [Hero.tsx:123-410](file://frontend/components/Hero.tsx#L123-L410)

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)

### Navbar
The navbar provides fixed navigation, active section highlighting, a services dropdown, mobile menu, anchor scrolling with header offset, and account integration.

Key responsibilities:
- Track scroll position to transition from transparent to solid header.
- Highlight the active section only on the home page.
- Open and close the services dropdown with hover, focus, Escape, and pointer-outside handling.
- Smooth-scroll to anchors while respecting reduced motion and mobile scroll lock.
- Integrate account navigation and sign-out flows.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar"
participant DOM as "Document"
participant Router as "Next Router"
User->>Nav : Click anchor link
Nav->>DOM : Find visible section
alt Section found
Nav->>DOM : Unlock body scroll
Nav->>Router : Scroll to target with offset
Nav->>Router : Update hash
else Section missing
Nav-->>User : Let browser handle link
end
```

**Diagram sources**
- [Navbar.tsx:25-33](file://frontend/components/Navbar.tsx#L25-L33)
- [Navbar.tsx:223-251](file://frontend/components/Navbar.tsx#L223-L251)
- [Navbar.tsx:42-206](file://frontend/components/Navbar.tsx#L42-L206)

**Section sources**
- [Navbar.tsx:1-674](file://frontend/components/Navbar.tsx#L1-L674)

### Services Grid
The services grid displays eight service cards with images, categories, indices, hover effects, and reveal-on-scroll animations.

Key behaviors:
- Each card uses `useReveal` to animate entrance.
- Hover adds shine, scale, and accent borders.
- Links navigate to service pages or external routes depending on href type.

```mermaid
flowchart TD
Observe["useReveal observes section"] --> Reveal{"Section revealed?"}
Reveal --> |Yes| Animate["Apply rise animation"]
Reveal --> |No| Wait["Keep hidden until intersection"]
Animate --> CardHover["Card hover effects"]
CardHover --> Navigate["Navigate to service"]
```

**Diagram sources**
- [Services.tsx:7-72](file://frontend/components/Services.tsx#L7-L72)
- [Services.tsx:79-85](file://frontend/components/Services.tsx#L79-L85)
- [Services.tsx:137-231](file://frontend/components/Services.tsx#L137-L231)
- [useReveal.ts:5-52](file://frontend/components/useReveal.ts#L5-L52)

**Section sources**
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

### Footer
The footer provides closing CTAs, explore links, service links, contact information, social icons, and a back-to-top link.

Key behaviors:
- Uses static data arrays for navigation and services.
- Renders inline SVG icons for phone, mail, pin, Instagram, and Facebook.
- Includes WhatsApp link and map directions.

**Section sources**
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

## Dependency Analysis
The following diagram maps component relationships and shared dependencies.

```mermaid
graph TB
Utils["lib/utils<br/>cn helper"] --> Button
Utils --> Input
Utils --> Label
Utils --> AuthShell
Utils --> AccountNav
Utils --> AdminChrome
RadixSlot["@radix-ui/react-slot"] --> Button
RadixLabel["@radix-ui/react-label"] --> Label
CVA["class-variance-authority"] --> Button
NextImage["next/image"] --> Hero
NextImage --> Navbar
NextImage --> Services
NextImage --> Footer
NextImage --> AuthShell
NextImage --> AdminChrome
NextRouter["next/navigation"] --> Navbar
NextRouter --> AuthForm
NextRouter --> AccountNav
NextRouter --> SignOutButton
ApiFetch["lib/api<br/>apiFetch"] --> AuthForm
ApiFetch --> AccountNav
ApiFetch --> SignOutButton
Types["lib/types<br/>PublicUser, Role"] --> AuthForm
Types --> AccountNav
Types --> AdminChrome
Motion["motion/react"] --> AuthForm
Lucide["lucide-react"] --> AuthForm
Lucide --> FieldFeedback
Lucide --> SignOutButton
```

**Diagram sources**
- [button.tsx:1-62](file://frontend/components/ui/button.tsx#L1-L62)
- [input.tsx:1-23](file://frontend/components/ui/input.tsx#L1-L23)
- [label.tsx:1-25](file://frontend/components/ui/label.tsx#L1-L25)
- [field-feedback.tsx:1-63](file://frontend/components/ui/field-feedback.tsx#L1-L63)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-shell.tsx:1-145](file://frontend/components/auth/auth-shell.tsx#L1-L145)
- [account-nav.tsx:1-257](file://frontend/components/auth/account-nav.tsx#L1-L257)
- [admin-chrome.tsx:1-204](file://frontend/components/admin/admin-chrome.tsx#L1-L204)
- [sign-out-button.tsx:1-48](file://frontend/components/admin/sign-out-button.tsx#L1-L48)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-674](file://frontend/components/Navbar.tsx#L1-L674)
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

**Section sources**
- [button.tsx:1-62](file://frontend/components/ui/button.tsx#L1-L62)
- [input.tsx:1-23](file://frontend/components/ui/input.tsx#L1-L23)
- [label.tsx:1-25](file://frontend/components/ui/label.tsx#L1-L25)
- [field-feedback.tsx:1-63](file://frontend/components/ui/field-feedback.tsx#L1-L63)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-shell.tsx:1-145](file://frontend/components/auth/auth-shell.tsx#L1-L145)
- [account-nav.tsx:1-257](file://frontend/components/auth/account-nav.tsx#L1-L257)
- [admin-chrome.tsx:1-204](file://frontend/components/admin/admin-chrome.tsx#L1-L204)
- [sign-out-button.tsx:1-48](file://frontend/components/admin/sign-out-button.tsx#L1-L48)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Navbar.tsx:1-674](file://frontend/components/Navbar.tsx#L1-L674)
- [Services.tsx:1-258](file://frontend/components/Services.tsx#L1-L258)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)

## Performance Considerations
- Prefer CSS animations and transforms over JavaScript-heavy motion where possible. The hero and navbar use `requestAnimationFrame` sparingly and respect `prefers-reduced-motion`.
- Avoid turning shared prerendered pages dynamic by resolving sessions client-side in the navbar.
- Use `IntersectionObserver` once per section for reveal animations and disconnect observers after triggering.
- Keep image assets optimized; the codebase uses Next Image with appropriate sizes and priorities.
- Debounce or throttle scroll listeners; the navbar and hero already use frame guards to prevent excessive updates.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- Hydration mismatch on auth notices:
  - The form reads URL search safely using `useSyncExternalStore`, avoiding server/client differences.
  - Ensure query parameters remain in the URL so notices survive reloads.

- Services dropdown closes unexpectedly:
  - The dropdown uses a short timeout to allow pointer movement into the panel.
  - Verify Escape key and pointer-down-outside handlers are attached.

- Anchor scrolling does not align correctly:
  - The navbar calculates header height and applies a fixed offset before scrolling.
  - Confirm the target section exists and is visible.

- Admin sign out leaves stale UI:
  - The sign-out button calls the logout endpoint and then replaces the route and refreshes server state.
  - If logout fails, the client still navigates away to avoid showing a signed-out admin view.

- Reduced motion breaks animations:
  - Components check `prefers-reduced-motion` and skip animations or set immediate values.
  - Test with reduced motion enabled to ensure graceful fallbacks.

**Section sources**
- [auth-form.tsx:34-76](file://frontend/components/auth/auth-form.tsx#L34-L76)
- [auth-form.tsx:104-118](file://frontend/components/auth/auth-form.tsx#L104-L118)
- [auth-form.tsx:130-170](file://frontend/components/auth/auth-form.tsx#L130-L170)
- [Navbar.tsx:150-179](file://frontend/components/Navbar.tsx#L150-L179)
- [Navbar.tsx:223-251](file://frontend/components/Navbar.tsx#L223-L251)
- [sign-out-button.tsx:17-28](file://frontend/components/admin/sign-out-button.tsx#L17-L28)
- [useReveal.ts:16-49](file://frontend/components/useReveal.ts#L16-L49)

## Conclusion
This UI component library centers around a small set of accessible primitives, a consistent dark-and-flame visual system, and pragmatic client-side interactions. The authentication flow integrates cleanly with the navbar and admin chrome, while page-level components like the hero, services grid, and footer provide rich presentation without overcomplicating the component graph. Developers should extend the library by reusing `Button`, `Input`, `Label`, and `FieldFeedback`, composing them within feature shells, and applying `useReveal` for scroll-triggered reveals.

[No sources needed since this section summarizes without analyzing specific files]