# Component System

<cite>
**Referenced Files in This Document**
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [Hero.tsx](file://frontend/components/Hero.tsx)
- [Navbar.tsx](file://frontend/components/Navbar.tsx)
- [SiteNavbar.tsx](file://frontend/components/SiteNavbar.tsx)
- [layout.tsx](file://frontend/app/layout.tsx)
- [page.tsx](file://frontend/app/page.tsx)
- [services.ts](file://frontend/lib/services.ts)
- [cart.tsx](file://frontend/lib/cart.tsx)
- [car-accessories page.tsx](file://frontend/app/services/car-accessories/page.tsx)
- [AccessoriesHero.tsx](file://frontend/components/accessories/AccessoriesHero.tsx)
- [CeramicHero.tsx](file://frontend/components/ceramic/CeramicHero.tsx)
- [WheelsHero.tsx](file://frontend/components/wheels/WheelsHero.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [AccessoriesBenefits.tsx](file://frontend/components/accessories/AccessoriesBenefits.tsx)
- [CeramicBenefits.tsx](file://frontend/components/ceramic/CeramicBenefits.tsx)
- [product-gallery.tsx](file://frontend/components/shop/product-gallery.tsx)
- [cart-view.tsx](file://frontend/components/shop/cart-view.tsx)
- [my-orders.tsx](file://frontend/components/account/my-orders.tsx)
- [product-card.tsx](file://frontend/components/shop/product-card.tsx)
- [add-to-cart.tsx](file://frontend/components/shop/add-to-cart.tsx)
- [cart-button.tsx](file://frontend/components/shop/cart-button.tsx)
- [shop-grid.tsx](file://frontend/components/shop/shop-grid.tsx)
- [shop-section.tsx](file://frontend/components/shop/shop-section.tsx)
- [shop-showcase.tsx](file://frontend/components/shop/shop-showcase.tsx)
</cite>

## Update Summary
**Changes Made**
- Added comprehensive documentation for the new shopping cart system including cart store, product gallery, and checkout components
- Updated navigation system documentation to include SiteNavbar component with account integration
- Added detailed coverage of account management components and order history functionality
- Enhanced shop components documentation covering product cards, grid filtering, and showcase sections
- Expanded architecture diagrams to reflect the new e-commerce capabilities
- Updated component lifecycle patterns to include cart state management and server/client hydration patterns

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Shopping Cart System](#shopping-cart-system)
5. [Account Management](#account-management)
6. [Shop Components](#shop-components)
7. [Architecture Overview](#architecture-overview)
8. [Detailed Component Analysis](#detailed-component-analysis)
9. [Dependency Analysis](#dependency-analysis)
10. [Performance Considerations](#performance-considerations)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Conclusion](#conclusion)

## Introduction
This document explains the component system architecture used across the application. It covers:
- The organization pattern for shared components and service-specific components
- The component lifecycle, prop interfaces, and event handling patterns
- The scroll-triggered animation system built with Intersection Observer
- The comprehensive shopping cart system with localStorage persistence and React state synchronization
- Account management components with order history and authentication integration
- Enhanced navigation system with SiteNavbar and account slot integration
- Guidelines for creating new components following established patterns
- Examples of composition and reusability strategies used throughout the app

The goal is to make the system understandable for both technical and non-technical readers while providing precise references to source files.

## Project Structure
The frontend uses a Next.js App Router layout with:
- Shared UI components under `frontend/components` (e.g., Navbar, Hero, Enquiry, Footer)
- Service-specific sections grouped by feature folders (e.g., `accessories`, `ceramic`, `wheels`)
- Shopping cart components under `frontend/components/shop` for e-commerce functionality
- Account management components under `frontend/components/account` for user profile features
- A single root layout that injects global fonts and the WhatsApp floating button
- A home page that composes shared sections into a long-scrolling landing page
- Dedicated service pages that compose per-service sections and reuse shared components like Navbar and Enquiry

```mermaid
graph TB
subgraph "App Shell"
L["Root Layout<br/>app/layout.tsx"]
H["Home Page<br/>app/page.tsx"]
end
subgraph "Shared Components"
N["Navbar<br/>components/Navbar.tsx"]
SN["SiteNavbar<br/>components/SiteNavbar.tsx"]
HE["Hero<br/>components/Hero.tsx"]
E["Enquiry<br/>components/Enquiry.tsx"]
F["Footer<br/>components/Footer.tsx"]
UR["useReveal hook<br/>components/useReveal.ts"]
end
subgraph "Shopping Cart System"
CS["Cart Store<br/>lib/cart.tsx"]
CB["Cart Button<br/>components/shop/cart-button.tsx"]
AC["Add to Cart<br/>components/shop/add-to-cart.tsx"]
PG["Product Gallery<br/>components/shop/product-gallery.tsx"]
CV["Cart View<br/>components/shop/cart-view.tsx"]
PC["Product Card<br/>components/shop/product-card.tsx"]
SG["Shop Grid<br/>components/shop/shop-grid.tsx"]
SS["Shop Section<br/>components/shop/shop-section.tsx"]
SH["Shop Showcase<br/>components/shop/shop-showcase.tsx"]
end
subgraph "Account Management"
MO["My Orders<br/>components/account/my-orders.tsx"]
end
subgraph "Service Pages"
SP["Car Accessories Page<br/>app/services/car-accessories/page.tsx"]
end
subgraph "Service Sections"
AH["AccessoriesHero<br/>components/accessories/AccessoriesHero.tsx"]
AB["AccessoriesBenefits<br/>components/accessories/AccessoriesBenefits.tsx"]
CH["CeramicHero<br/>components/ceramic/CeramicHero.tsx"]
CB2["CeramicBenefits<br/>components/ceramic/CeramicBenefits.tsx"]
WH["WheelsHero<br/>components/wheels/WheelsHero.tsx"]
end
L --> H
H --> SN
H --> HE
H --> E
H --> F
SP --> N
SP --> AH
SP --> AB
SP --> E
SP --> F
AH --> UR
AB --> UR
CH --> UR
CB2 --> UR
WH --> UR
SN --> CS
CS --> CB
CS --> AC
CS --> CV
PC --> AC
SG --> PC
SS --> SH
SH --> PC
CV --> MO
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-L32)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-L198)
- [cart-button.tsx:1-39](file://frontend/components/shop/cart-button.tsx#L1-L39)
- [add-to-cart.tsx:1-83](file://frontend/components/shop/add-to-cart.tsx#L1-L83)
- [product-gallery.tsx:1-129](file://frontend/components/shop/product-gallery.tsx#L1-129)
- [cart-view.tsx:1-683](file://frontend/components/shop/cart-view.tsx#L1-683)
- [product-card.tsx:1-102](file://frontend/components/shop/product-card.tsx#L1-102)
- [shop-grid.tsx:1-110](file://frontend/components/shop/shop-grid.tsx#L1-110)
- [shop-section.tsx:1-36](file://frontend/components/shop/shop-section.tsx#L1-36)
- [shop-showcase.tsx:1-112](file://frontend/components/shop/shop-showcase.tsx#L1-112)
- [my-orders.tsx:1-345](file://frontend/components/account/my-orders.tsx#L1-345)

**Section sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [page.tsx:1-32](file://frontend/app/page.tsx#L1-32)

## Core Components
Key shared components and their responsibilities:
- Navbar: Fixed navigation with active section detection, services dropdown, mobile panel, and anchor scrolling behavior.
- SiteNavbar: Enhanced navbar with server-rendered account slots and Suspense boundaries for hydration safety.
- Hero: Landing hero with ambient visuals, animated stats, and marquee lists.
- Enquiry: Contact form that composes a message and opens WhatsApp; supports preselecting a service via props.
- Footer: Global footer with explore links, services list, contact details, and social links.
- useReveal: Client-side hook that reveals elements on scroll using Intersection Observer.

Prop interfaces and event patterns:
- Enquiry accepts an optional `defaultService` prop to prefill the service field.
- Event handlers are defined inline or as closures within components, updating local state and triggering side effects (e.g., opening WhatsApp).
- Scroll-driven behaviors use requestAnimationFrame throttling and passive listeners where appropriate.

Accessibility and UX:
- Skip-to-content link in Navbar.
- aria attributes for expanded states, labels, and current location.
- Reduced motion support checked before running animations.

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-L662)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-L41)
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-L410)
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-L367)
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-L306)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Shopping Cart System
The shopping cart system provides a complete e-commerce experience with persistent storage and real-time synchronization:

### Cart Store Architecture
- **localStorage Persistence**: Cart data persists across sessions using localStorage with the key "hunterz-cart-v1"
- **React State Synchronization**: Uses `useSyncExternalStore` for hydration-safe state management
- **Cross-Tab Synchronization**: Storage events keep multiple tabs synchronized
- **Type Safety**: Full TypeScript support with CartItem interface validation

### Key Features
- **Stock Management**: Supports both counted stock (with limits) and made-to-order products
- **Quantity Controls**: Min/max quantity enforcement with fitting charge calculations
- **Real-time Validation**: Product availability checking against live catalog
- **Server/Client Hydration**: Empty cart on server, persisted cart after hydration

### Cart Operations
- `add()`: Add products with automatic quantity capping
- `setQuantity()`: Update quantities with bounds checking
- `remove()`: Remove individual items
- `clear()`: Clear entire cart
- `useCart()`: Hook providing cart state and operations

**Section sources**
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-L198)

## Account Management
Account management components provide customer-facing order history and profile features:

### MyOrders Component
- **Order History Display**: Shows all bookings with status indicators and product details
- **Expandable Order Cards**: Native `<details>` elements for accessible expansion
- **Status Tracking**: Visual status badges (Placed, Confirmed, Ready for fitting, Completed, Cancelled)
- **Pricing Breakdown**: Detailed cost breakdown including products, fitting, coupons, and GST
- **WhatsApp Integration**: Direct communication links for order inquiries

### Authentication Integration
- **Signed-in Detection**: Automatically shows relevant content based on authentication state
- **Form Pre-filling**: Pre-populates booking forms with saved user information
- **Session Handling**: Graceful handling of expired sessions during checkout
- **Redirect Support**: Maintains next URL for post-authentication redirects

**Section sources**
- [my-orders.tsx:1-345](file://frontend/components/account/my-orders.tsx#L1-345)

## Shop Components
The shop components provide a comprehensive product browsing and purchasing experience:

### Product Display Components
- **ProductCard**: Individual product display with image, pricing, stock status, and add-to-cart functionality
- **ProductGallery**: Multi-image product viewer with thumbnail navigation and accessibility features
- **ShopShowcase**: Featured products section for landing page with reveal animations

### Catalog Management
- **ShopGrid**: Filterable product catalog with category chips and responsive grid layout
- **ShopSection**: Server-side featured products loader with skeleton loading states

### Cart Integration
- **AddToCartButton**: One-click add to cart with visual feedback and stock validation
- **CartButton**: Navigation pill showing cart count with accessibility labels
- **CartView**: Complete checkout flow with form validation, coupon application, and order placement

### User Experience Features
- **Stock Indicators**: Visual badges for out-of-stock, low-stock, and made-to-order items
- **Hover Effects**: Smooth transitions and visual feedback throughout the shopping experience
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Accessibility**: Full keyboard navigation and screen reader support

**Section sources**
- [product-card.tsx:1-102](file://frontend/components/shop/product-card.tsx#L1-102)
- [product-gallery.tsx:1-129](file://frontend/components/shop/product-gallery.tsx#L1-129)
- [shop-grid.tsx:1-110](file://frontend/components/shop/shop-grid.tsx#L1-110)
- [shop-section.tsx:1-36](file://frontend/components/shop/shop-section.tsx#L1-36)
- [shop-showcase.tsx:1-112](file://frontend/components/shop/shop-showcase.tsx#L1-112)
- [add-to-cart.tsx:1-83](file://frontend/components/shop/add-to-cart.tsx#L1-83)
- [cart-button.tsx:1-39](file://frontend/components/shop/cart-button.tsx#L1-39)
- [cart-view.tsx:1-683](file://frontend/components/shop/cart-view.tsx#L1-683)

## Architecture Overview
The application follows a layered composition model with enhanced e-commerce capabilities:
- Root layout sets up global fonts and wraps content with a floating WhatsApp button.
- Home page composes shared sections in a fixed order.
- Service pages import per-service sections and compose them alongside shared Navbar, Enquiry, and Footer.
- Shopping cart system provides centralized state management with localStorage persistence.
- Account management integrates seamlessly with the cart and checkout flow.
- Shared hooks and utilities (like useReveal) provide consistent scroll-triggered reveal behavior across sections.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Layout as "Root Layout"
participant SiteNav as "SiteNavbar"
participant CartStore as "Cart Store"
participant CartBtn as "Cart Button"
participant Shop as "Shop Components"
participant Account as "Account Components"
Browser->>Layout : Render app shell
Layout-->>SiteNav : Provide children
SiteNav->>CartStore : Initialize cart subscription
CartStore-->>CartBtn : Emit cart count updates
Shop->>CartStore : Add/remove items
CartStore-->>Shop : Update cart state
Account->>CartStore : Read cart for checkout
CartStore-->>Account : Provide cart data
```

**Diagram sources**
- [layout.tsx:1-48](file://frontend/app/layout.tsx#L1-L48)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-41)
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-198)
- [cart-button.tsx:1-39](file://frontend/components/shop/cart-button.tsx#L1-39)

## Detailed Component Analysis

### SiteNavbar Component (Enhanced Navigation)
**Updated** - New component providing server-rendered account integration

Responsibilities:
- Wraps the base Navbar with Suspense boundaries for account slots
- Provides server-rendered account fallbacks for desktop and mobile views
- Integrates WhatsApp button for public site access
- Handles current path highlighting without blocking prerendering

Hydration Strategy:
- Resolves session on server to prevent sign-in pill flickering
- Each account slot sits in its own Suspense boundary
- Pages stay prerendered while account data streams in

```mermaid
flowchart TD
Start(["Mount SiteNavbar"]) --> CheckPath{"Has currentPath?"}
CheckPath --> |Yes| PassPath["Pass path to Navbar"]
CheckPath --> |No| NoPath["Render without path"]
PassPath --> CreateSuspense["Create Suspense boundaries"]
NoPath --> CreateSuspense
CreateSuspense --> DesktopSlot["Desktop Account Slot"]
CreateSuspense --> MobileSlot["Mobile Account Slot"]
DesktopSlot --> FallbackDesktop["AccountFallbackDesktop"]
MobileSlot --> FallbackMobile["AccountFallbackMobile"]
FallbackDesktop --> RenderNavbar["Render Navbar"]
FallbackMobile --> RenderNavbar
RenderNavbar --> End(["Component Mounted"])
```

**Diagram sources**
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-41)

**Section sources**
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-41)

### Cart Store (Centralized State Management)
**New** - Comprehensive cart management system

Architecture:
- Module-level state with localStorage persistence
- External store pattern using `useSyncExternalStore`
- Type-safe item validation and normalization
- Cross-tab synchronization via storage events

State Management:
- `items`: Array of CartItem objects with validation
- `loaded`: Flag to prevent duplicate localStorage reads
- `listeners`: Set of subscriber functions for state changes

Operations:
- `ensureLoaded()`: Lazy initialization from localStorage
- `normalize()`: Data validation and type coercion
- `commit()`: State update with persistence and notification
- `subscribe()`: Listener registration for reactive updates

**Section sources**
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-198)

### Product Gallery Component
**New** - Multi-image product viewer

Features:
- Cross-faded image transitions without unmounting
- Thumbnail navigation with current frame highlighting
- Keyboard navigation support (previous/next)
- Accessibility features with aria labels and live regions
- Responsive design with optimized image loading

Image Handling:
- First image marked as priority for faster loading
- Stacked images with opacity transitions
- Category badge overlay when available
- Fallback logo display for missing images

**Section sources**
- [product-gallery.tsx:1-129](file://frontend/components/shop/product-gallery.tsx#L1-129)

### Cart View Component
**New** - Complete checkout experience

Checkout Flow:
- Cart item management with quantity controls
- Real-time product availability validation
- Coupon code application with discount calculation
- GST calculation based on admin settings
- Form validation with field-specific error handling
- Order placement with session validation

User Experience:
- Auto-fill form fields for signed-in users
- Clear error messages and loading states
- Removed product notifications with transparency
- Sticky summary panel with pricing breakdown
- WhatsApp integration for customer support

**Section sources**
- [cart-view.tsx:1-683](file://frontend/components/shop/cart-view.tsx#L1-683)

### MyOrders Component
**New** - Customer order history

Order Display:
- Expandable order cards using native `<details>` elements
- Status badges with color-coded visual indicators
- Product thumbnails and quantity displays
- Detailed pricing breakdown in expanded view
- Timestamp formatting and vehicle information

Interactive Features:
- Direct links to booking detail pages
- WhatsApp quick-action buttons for support
- Order status tracking with clear messaging
- Empty state guidance for new customers

**Section sources**
- [my-orders.tsx:1-345](file://frontend/components/account/my-orders.tsx#L1-345)

### useReveal Hook (Scroll-Triggered Reveal)
Purpose:
- Provides a ref and a boolean reveal flag based on Intersection Observer.
- Ensures immediate visibility if already in view or when reduced motion is preferred.
- Disables observer when unsupported or when user prefers reduced motion.

Lifecycle:
- On mount, checks element presence and environment.
- If already visible, sets ready and shown immediately.
- Creates an IntersectionObserver with threshold and rootMargin.
- Sets initial hidden state, observes the element, and disconnects on unmount.

Usage:
- Components pass the returned ref to the root element and conditionally apply CSS classes based on the reveal flag.

```mermaid
flowchart TD
Start(["Mount"]) --> CheckEl["Check element exists"]
CheckEl --> |No| End(["Return null ref"])
CheckEl --> |Yes| CheckEnv{"IntersectionObserver available<br/>and reduced motion off?"}
CheckEnv --> |No| Immediate["Set ready=true, shown=true"]
CheckEnv --> |Yes| InView{"Already in viewport?"}
InView --> |Yes| Immediate
InView --> |No| Observe["Create IntersectionObserver<br/>observe element"]
Observe --> SetHidden["Set ready=true, shown=false"]
SetHidden --> Intersect{"Entry intersects?"}
Intersect --> |Yes| Show["Set shown=true<br/>disconnect observer"]
Intersect --> |No| Wait["Wait for intersection"]
Show --> End
Wait --> Intersect
Immediate --> End
```

**Diagram sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-52)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-52)

### Navbar Component
Responsibilities:
- Fixed header that transitions from transparent to solid on scroll.
- Active section highlighting on the home page.
- Services dropdown with hover/focus management and keyboard support.
- Mobile panel with accordion-style services list and body scroll lock.
- Anchor navigation with exact offset calculation and smooth scrolling respecting reduced motion.

Event Handling:
- Scroll listener updates scrolled state using requestAnimationFrame.
- Escape key closes panels.
- Pointer events manage dropdown open/close with a short delay to allow interaction.
- Route changes close menus and reset scroll position.

Accessibility:
- aria-expanded, aria-controls, aria-current, and skip-to-content link.
- Keyboard navigation for Escape and focus management.

```mermaid
sequenceDiagram
participant User as "User"
participant Nav as "Navbar"
participant Window as "Window"
participant DOM as "DOM Sections"
User->>Nav : Click anchor link
Nav->>Nav : goTo(id)
Nav->>DOM : findSection(id)
DOM-->>Nav : Target element or null
alt Found
Nav->>Window : scrollTo({ top, behavior })
Nav->>Nav : Update URL hash
else Not found
Nav-->>User : Let default link behavior run
end
```

**Diagram sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-662)

**Section sources**
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-662)

### Hero Component
Responsibilities:
- Renders the landing hero with ambient backgrounds, animated sparks, orbiting rings, and text-safe gradients.
- Implements a scroll-scrubbed depth effect by writing a CSS custom property during scroll.
- Includes animated stats with a count-up helper and marquee lists for services and brands.

Animation Patterns:
- Uses CSS animations (`animate-rise`, `animate-marquee`, etc.) with staggered delays.
- Respects `prefers-reduced-motion` for animations and interactions.

Composition:
- Self-contained section with internal helpers (e.g., CountUp) and data arrays.

**Section sources**
- [Hero.tsx:1-410](file://frontend/components/Hero.tsx#L1-410)

### Enquiry Component
Props:
- `defaultService?: string`: Preselects the service field when rendered on a dedicated service page.

Event Handling:
- Form submission prevents default, composes a message, and opens WhatsApp in a new tab with security flags.

Reveal Integration:
- Uses `useReveal` to animate entrance of the entire section and its child elements.

Accessibility:
- Labels, required fields, and clear instructions.

**Section sources**
- [Enquiry.tsx:1-367](file://frontend/components/Enquiry.tsx#L1-367)

### Footer Component
Responsibilities:
- Displays brand info, explore links, services list, contact details, and social links.
- Includes a closing CTA row and back-to-top link.

Data Organization:
- Static arrays define explore and services links.
- Icon component renders SVGs based on name prop.

Caching:
- Marked as server component with cache directive for performance.

**Section sources**
- [Footer.tsx:1-306](file://frontend/components/Footer.tsx#L1-306)

### Service-Specific Components Pattern
Each service folder contains a set of sections following a consistent structure:
- Hero: Above-the-fold introduction with breadcrumb, headline, copy, CTAs, specs grid, and visual card.
- Benefits: Six benefit cards with reveal-on-scroll and hover effects.
- Additional sections (e.g., Process, Compare, Fit, Care, FAQ, Local) follow similar patterns.

Examples:
- AccessoriesHero, CeramicHero, WheelsHero share identical structural patterns but differ in content and imagery.
- AccessoriesBenefits and CeramicBenefits demonstrate the reusable benefits card pattern with useReveal integration.

```mermaid
classDiagram
class AccessoriesHero {
+render()
}
class CeramicHero {
+render()
}
class WheelsHero {
+render()
}
class AccessoriesBenefits {
+render()
}
class CeramicBenefits {
+render()
}
class useReveal {
+ref
+reveal
}
AccessoriesBenefits --> useReveal : "uses"
CeramicBenefits --> useReveal : "uses"
AccessoriesHero <.. AccessoriesBenefits : "composed on page"
CeramicHero <.. CeramicBenefits : "composed on page"
WheelsHero <.. AccessoriesBenefits : "pattern similarity"
```

**Diagram sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-274)
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-159)
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-161)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-52)

**Section sources**
- [AccessoriesHero.tsx:1-272](file://frontend/components/accessories/AccessoriesHero.tsx#L1-272)
- [CeramicHero.tsx:1-273](file://frontend/components/ceramic/CeramicHero.tsx#L1-273)
- [WheelsHero.tsx:1-274](file://frontend/components/wheels/WheelsHero.tsx#L1-274)
- [AccessoriesBenefits.tsx:1-159](file://frontend/components/accessories/AccessoriesBenefits.tsx#L1-159)
- [CeramicBenefits.tsx:1-161](file://frontend/components/ceramic/CeramicBenefits.tsx#L1-161)

### Service Page Composition Example
The Car Accessories service page demonstrates how per-service sections are composed alongside shared components:
- Imports Navbar, Footer, Enquiry, and all Accessories sections.
- Defines metadata and structured data for SEO.
- Composes sections in a logical flow: Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local, then Enquiry.

```mermaid
sequenceDiagram
participant Page as "Car Accessories Page"
participant Navbar as "Navbar"
participant Sections as "Accessories Sections"
participant Enq as "Enquiry"
participant Footer as "Footer"
Page->>Navbar : Mount
Page->>Sections : Mount Hero, Intro, What, Benefits, Services, Standards, Process, Compare, Fit, Care, FAQ, Local
Page->>Enq : Mount with defaultService="Car Accessories"
Page->>Footer : Mount
```

**Diagram sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-95)

**Section sources**
- [car-accessories page.tsx:1-95](file://frontend/app/services/car-accessories/page.tsx#L1-95)

## Dependency Analysis
Centralized service links ensure consistency between the Navbar's dropdown and the Footer's services list:
- `serviceLinks` defines index, label, category, and href for each service.
- Both Navbar and Footer consume this array to avoid drift.

Shopping Cart Dependencies:
- All shop components depend on the central `useCart()` hook
- Cart store manages localStorage persistence independently of React state
- Account components integrate with cart for checkout flow
- SiteNavbar provides cart count through shared store subscription

```mermaid
graph LR
SL["serviceLinks<br/>lib/services.ts"] --> NAV["Navbar<br/>components/Navbar.tsx"]
SL --> FOOT["Footer<br/>components/Footer.tsx"]
CS["Cart Store<br/>lib/cart.tsx"] --> CB["Cart Button<br/>components/shop/cart-button.tsx"]
CS --> AC["Add to Cart<br/>components/shop/add-to-cart.tsx"]
CS --> CV["Cart View<br/>components/shop/cart-view.tsx"]
CS --> SN["SiteNavbar<br/>components/SiteNavbar.tsx"]
```

**Diagram sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-23)
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-198)
- [cart-button.tsx:1-39](file://frontend/components/shop/cart-button.tsx#L1-39)
- [add-to-cart.tsx:1-83](file://frontend/components/shop/add-to-cart.tsx#L1-83)
- [cart-view.tsx:1-683](file://frontend/components/shop/cart-view.tsx#L1-683)
- [SiteNavbar.tsx:1-41](file://frontend/components/SiteNavbar.tsx#L1-41)

**Section sources**
- [services.ts:1-23](file://frontend/lib/services.ts#L1-23)
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-198)

## Performance Considerations
- Use Intersection Observer for scroll-triggered animations to avoid heavy scroll calculations.
- Respect `prefers-reduced-motion` to disable animations for users who prefer reduced motion.
- Throttle scroll handlers with requestAnimationFrame to minimize layout thrashing.
- Prefer CSS animations for visual effects to leverage GPU acceleration.
- Keep above-the-fold animations pure CSS to avoid waiting for observers.
- **New**: Use `useSyncExternalStore` for cart state to avoid unnecessary re-renders.
- **New**: Implement lazy loading for product images with proper sizing hints.
- **New**: Use Suspense boundaries for account components to maintain fast initial render.
- **New**: Persist cart data in localStorage to avoid network requests for cart state.

## Troubleshooting Guide
Common issues and resolutions:
- Elements not revealing: Ensure the root element has the ref from `useReveal` and that the section is scrollable into view.
- Animations not starting: Verify IntersectionObserver availability and that reduced motion is not enabled.
- Navbar anchor jumps to wrong place: Confirm target section exists and that the computed offset accounts for header height.
- Dropdown closes unexpectedly: Check pointerdown and escape handlers; ensure timers are cleared on unmount.
- **New**: Cart not persisting: Check browser storage permissions and verify localStorage API availability.
- **New**: Cart count not updating: Ensure `useCart()` hook is used within a client component.
- **New**: Account slots not rendering: Verify Suspense boundaries are properly configured in SiteNavbar.
- **New**: Product gallery not loading: Check image paths and ensure proper Next.js Image component usage.

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-52)
- [Navbar.tsx:1-662](file://frontend/components/Navbar.tsx#L1-662)
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-198)

## Conclusion
The component system emphasizes:
- Clear separation between shared and service-specific components
- Consistent prop interfaces and event handling patterns
- Robust scroll-triggered animations via Intersection Observer
- Centralized configuration for navigation and services
- Accessible and performant user experiences
- **New**: Comprehensive shopping cart system with persistent state management
- **New**: Seamless account integration with order history and authentication
- **New**: Enhanced navigation with server-rendered account slots
- **New**: Professional e-commerce components with accessibility and performance optimizations

By following these patterns, new components can be added consistently, ensuring maintainability and a cohesive user experience across the application. The addition of shopping cart and account management components transforms the application into a full-featured e-commerce platform while maintaining the established architectural patterns and quality standards.