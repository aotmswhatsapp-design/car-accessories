# Interactive Features

<cite>
**Referenced Files in This Document**
- [WhatsAppButton.tsx](file://frontend/components/WhatsAppButton.tsx)
- [Enquiry.tsx](file://frontend/components/Enquiry.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
- [cart.tsx](file://frontend/lib/cart.tsx)
- [cart-button.tsx](file://frontend/components/shop/cart-button.tsx)
- [cart-view.tsx](file://frontend/components/shop/cart-view.tsx)
- [add-to-cart.tsx](file://frontend/components/shop/add-to-cart.tsx)
- [globals.css](file://frontend/app/globals.css)
- [Footer.tsx](file://frontend/components/Footer.tsx)
- [enquiries.routes.ts](file://backend/src/modules/enquiries/enquiries.routes.ts)
- [enquiries.service.ts](file://backend/src/modules/enquiries/enquiries.service.ts)
- [enquiries.schema.ts](file://backend/src/modules/enquiries/enquiries.schema.ts)
</cite>

## Update Summary
**Changes Made**
- Added comprehensive shopping cart functionality documentation including add/remove operations, quantity management, and checkout flow
- Updated enquiry form handling to reflect new backend integration for customer inquiries
- Enhanced architecture overview to include cart state management and API communication
- Added new sections for cart components and backend enquiry processing
- Updated troubleshooting guide with cart-related issues

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Shopping Cart System](#shopping-cart-system)
7. [Enhanced Enquiry Form Backend Integration](#enhanced-enquiry-form-backend-integration)
8. [Dependency Analysis](#dependency-analysis)
9. [Performance Considerations](#performance-considerations)
10. [Accessibility Considerations](#accessibility-considerations)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Conclusion](#conclusion)

## Introduction
This document explains the interactive features that drive user engagement on the site:
- WhatsApp integration through a floating button and an enquiry form.
- Comprehensive shopping cart functionality with add/remove operations, quantity management, and checkout flow.
- Enhanced enquiry form handling with backend integration for customer inquiries.
- Scroll-triggered reveal animations powered by Intersection Observer.
- Accessibility considerations, performance techniques, and troubleshooting guidance for common interaction issues.

The implementation combines client-side interactions with backend API integration for persistent data storage and order processing.

## Project Structure
The interactive features live under the frontend component layer with backend support:
- Floating WhatsApp handoff: `components/WhatsAppButton.tsx`
- Enhanced enquiry section with form: `components/Enquiry.tsx`
- Shopping cart system: `lib/cart.tsx`, `components/shop/cart-button.tsx`, `components/shop/cart-view.tsx`, `components/shop/add-to-cart.tsx`
- Scroll-reveal hook: `components/useReveal.ts`
- Animation definitions and reduced-motion handling: `app/globals.css`
- Footer sentinel used to hide the floating button near the bottom bar: `components/Footer.tsx`
- Backend enquiry processing: `backend/src/modules/enquiries/`

```mermaid
graph TB
WA["WhatsAppButton.tsx"] --> Footer["Footer.tsx<br/>data-whatsapp-clear sentinel"]
EQ["Enquiry.tsx"] --> UR["useReveal.ts"]
EQ --> API["Backend API<br/>POST /api/v1/enquiries"]
UR --> CSS["globals.css<br/>animations + reduced motion"]
WA --> CSS
CART["Cart System<br/>cart.tsx"] --> CARTVIEW["cart-view.tsx"]
CART --> CARTBTN["cart-button.tsx"]
CART --> ADDTOCART["add-to-cart.tsx"]
CARTVIEW --> APIORDERS["POST /api/v1/orders"]
CARTVIEW --> APICOUpons["POST /api/v1/coupons/validate"]
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)
- [Enquiry.tsx:87-124](file://frontend/components/Enquiry.tsx#L87-L124)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)
- [cart.tsx:170-192](file://frontend/lib/cart.tsx#L170-L192)
- [cart-view.tsx:159-203](file://frontend/components/shop/cart-view.tsx#L159-L203)
- [enquiries.routes.ts:14-26](file://backend/src/modules/enquiries/enquiries.routes.ts#L14-L26)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [Enquiry.tsx:1-349](file://frontend/components/Enquiry.tsx#L1-L349)
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-L198)
- [cart-button.tsx:1-39](file://frontend/components/shop/cart-button.tsx#L1-L39)
- [cart-view.tsx:1-683](file://frontend/components/shop/cart-view.tsx#L1-L683)
- [add-to-cart.tsx:1-83](file://frontend/components/shop/add-to-cart.tsx#L1-L83)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [Footer.tsx:280-306](file://frontend/components/Footer.tsx#L280-L306)

## Core Components
- **WhatsAppButton**: A floating, route-aware chat trigger that opens a prewritten WhatsApp message or quick reply. It hides itself when the footer's bottom bar becomes visible.
- **Enhanced Enquiry**: A contact section with a controlled form that composes a structured message, submits to backend API, and sends via WhatsApp. It also uses scroll-reveal animations.
- **Shopping Cart System**: Complete cart functionality with localStorage persistence, quantity management, coupon validation, and checkout flow.
- **useReveal**: A reusable hook that reveals elements once they enter the viewport using Intersection Observer, while respecting reduced-motion preferences.

Key responsibilities:
- WhatsAppButton manages its own visibility, keyboard accessibility, and dialog-like behavior.
- Enhanced Enquiry manages local form state, submits to backend API, builds WhatsApp payload, and integrates with the reveal system.
- Cart system provides shared state management across components with localStorage persistence.
- useReveal centralizes intersection logic and animation readiness.

**Section sources**
- [WhatsAppButton.tsx:24-161](file://frontend/components/WhatsAppButton.tsx#L24-L161)
- [Enquiry.tsx:87-349](file://frontend/components/Enquiry.tsx#L87-L349)
- [cart.tsx:170-192](file://frontend/lib/cart.tsx#L170-L192)
- [useReveal.ts:12-51](file://frontend/components/useReveal.ts#L12-L51)

## Architecture Overview
The interactive architecture combines lightweight client-side patterns with robust backend integration:
- User interactions (clicks, form submit, keydown) trigger JavaScript handlers.
- Cart operations persist to localStorage and sync across tabs using storage events.
- Enquiry forms submit to backend API for record keeping while maintaining WhatsApp handoff.
- Checkout flow validates products, applies coupons, and creates orders through API calls.
- Visual feedback and animations are handled by CSS classes toggled by React state.
- Intersection Observer drives reveal states without heavy layout work.

```mermaid
sequenceDiagram
participant U as "User"
participant WA as "WhatsAppButton.tsx"
participant EQ as "Enquiry.tsx"
participant CART as "Cart System"
participant API as "Backend API"
participant BR as "Browser"
participant WAPP as "WhatsApp App"
U->>WA : Click floating button
WA->>BR : window.open(wa.me link)
BR-->>WAPP : Open WhatsApp with prefilled text
U->>EQ : Submit enquiry form
EQ->>API : POST /api/v1/enquiries
API-->>EQ : {id : enquiryId}
EQ->>BR : window.open(wa.me link)
BR-->>WAPP : Open WhatsApp with prefilled text
U->>CART : Add product to cart
CART->>CART : Persist to localStorage
CART-->>U : Update UI with count
U->>CART : Proceed to checkout
CART->>API : POST /api/v1/orders
API-->>CART : {order : Order}
CART->>BR : Navigate to /booking/{code}
```

**Diagram sources**
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)
- [Enquiry.tsx:96-113](file://frontend/components/Enquiry.tsx#L96-L113)
- [cart.tsx:118-136](file://frontend/lib/cart.tsx#L118-L136)
- [cart-view.tsx:159-203](file://frontend/components/shop/cart-view.tsx#L159-L203)
- [enquiries.routes.ts:14-26](file://backend/src/modules/enquiries/enquiries.routes.ts#L14-L26)

## Detailed Component Analysis

### WhatsApp Button
The floating WhatsApp button provides two entry points:
- Quick replies: predefined messages tailored to common intents.
- Default message: a general introductory message.

Behavior highlights:
- Route awareness: re-evaluates the footer sentinel on route changes.
- Visibility sentinel: observes the footer's bottom bar; when intersecting, the button fades out and becomes non-interactive.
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

### Enhanced Enquiry Form
The enquiry section now combines marketing copy, contact links, and a form with backend integration. On submit:
- The form prevents default navigation.
- It submits data to the backend API for record keeping.
- It composes a multi-line message including name, phone, vehicle, service, and requirement.
- It opens WhatsApp with the encoded message for immediate conversation.

State management:
- Controlled fields bound to a single form object.
- A generic updater function updates one field at a time.
- Optional `defaultService` prop allows preselection from service pages.

Validation:
- Uses HTML5 required attributes for mandatory fields.
- Backend validation ensures data integrity.
- No custom validation UI; browser-native validation guides users.

```mermaid
flowchart TD
Enter(["User enters data"]) --> Update["Update form state per field"]
Update --> Submit["Submit form"]
Submit --> Prevent["Prevent default"]
Prevent --> API["POST /api/v1/enquiries"]
API --> Compose["Compose message lines"]
Compose --> Encode["URL-encode message"]
Encode --> OpenWA["Open wa.me link"]
OpenWA --> Done(["Conversation starts in WhatsApp<br/>Record saved to database"])
```

**Diagram sources**
- [Enquiry.tsx:96-113](file://frontend/components/Enquiry.tsx#L96-L113)
- [enquiries.routes.ts:14-26](file://backend/src/modules/enquiries/enquiries.routes.ts#L14-L26)

Form fields and behavior:
- Name and Phone are required.
- Vehicle and Requirement are optional.
- Service is a select dropdown with a list of services.
- Submit button triggers both API submission and WhatsApp flow.

**Section sources**
- [Enquiry.tsx:96-113](file://frontend/components/Enquiry.tsx#L96-L113)
- [Enquiry.tsx:218-342](file://frontend/components/Enquiry.tsx#L218-L342)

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

## Shopping Cart System

### Cart State Management
The shopping cart system provides comprehensive e-commerce functionality with persistent storage and real-time synchronization:

**Core Features:**
- **localStorage Persistence**: Cart data survives page refreshes and browser restarts
- **Cross-tab Synchronization**: Changes in one tab update all other tabs automatically
- **Quantity Management**: Add/remove items with quantity controls and stock limits
- **Price Calculation**: Automatic subtotal, fitting charges, and total calculations
- **Stock Validation**: Real-time availability checking against backend inventory

**Data Structure:**
```typescript
type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  price: number;
  fittingCharge: number;
  quantity: number;
  maxQuantity: number;
};
```

**Key Operations:**
- `add()`: Add products to cart with automatic quantity merging
- `setQuantity()`: Update item quantities with bounds checking
- `remove()`: Remove individual items from cart
- `clear()`: Empty entire cart
- `useCart()`: React hook for accessing cart state and operations

```mermaid
flowchart TD
Add["Add Product"] --> Normalize["Normalize & Validate"]
Normalize --> Existing{"Product Exists?"}
Existing --> |Yes| Merge["Merge Quantities"]
Existing --> |No| Create["Create New Item"]
Merge --> Cap["Apply Stock Cap"]
Create --> Cap
Cap --> Persist["Save to localStorage"]
Persist --> Emit["Notify Subscribers"]
Emit --> UpdateUI["Update All Components"]
```

**Diagram sources**
- [cart.tsx:118-136](file://frontend/lib/cart.tsx#L118-L136)
- [cart.tsx:138-158](file://frontend/lib/cart.tsx#L138-L158)

**Section sources**
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-L198)

### Cart Components

#### Add to Cart Button
Provides intuitive product addition with visual feedback:
- Single-click add functionality
- "Added" confirmation state with auto-reset
- Stock-out detection and disabled state
- Smooth visual transitions and accessibility support

#### Cart Button (Navbar)
Displays cart count badge in navigation:
- Real-time count updates from shared cart store
- Accessible label with item count
- Active state styling based on current route
- Hydration-safe server rendering

#### Cart View
Complete checkout experience with:
- Product listing with quantity controls
- Coupon code validation and application
- GST calculation and tax display
- Customer information form
- Order placement with authentication check
- Booking confirmation and redirect

```mermaid
flowchart TD
CartView["Cart View"] --> Items["Product List"]
Items --> Quantity["Quantity Controls"]
Quantity --> SetQty["setQuantity()"]
SetQty --> Update["Update Store"]
Update --> Recalc["Recalculate Totals"]
Recalc --> Display["Display Updated Prices"]
CartView --> Coupon["Coupon Section"]
Coupon --> Validate["Validate Code"]
Validate --> Apply["Apply Discount"]
Apply --> Recalc
CartView --> Checkout["Checkout Form"]
Checkout --> Submit["Submit Order"]
Submit --> API["POST /api/v1/orders"]
API --> Success["Booking Created"]
Success --> Redirect["Navigate to /booking/{code}"]
```

**Diagram sources**
- [cart-view.tsx:159-203](file://frontend/components/shop/cart-view.tsx#L159-L203)
- [cart-view.tsx:123-152](file://frontend/components/shop/cart-view.tsx#L123-L152)

**Section sources**
- [add-to-cart.tsx:1-83](file://frontend/components/shop/add-to-cart.tsx#L1-L83)
- [cart-button.tsx:1-39](file://frontend/components/shop/cart-button.tsx#L1-L39)
- [cart-view.tsx:1-683](file://frontend/components/shop/cart-view.tsx#L1-L683)

## Enhanced Enquiry Form Backend Integration

### Backend API Endpoints
The enquiry system now includes full backend integration for lead management:

**Public Endpoints:**
- `POST /api/v1/enquiries`: Create new enquiry with validation and rate limiting
- Returns `{ id: enquiryId }` for client-side tracking

**Admin Endpoints:**
- `GET /api/v1/admin/enquiries`: List enquiries with filtering and pagination
- `PATCH /api/v1/admin/enquiries/:id`: Update enquiry status and notes

### Data Flow
1. **Client Submission**: Form data validated client-side and submitted to backend
2. **Server Processing**: Backend validates input, creates database record, and audits the action
3. **Response Handling**: Client receives enquiry ID and proceeds with WhatsApp handoff
4. **Dashboard Integration**: Admin can view and manage enquiries in the dashboard

### Validation Schema
The backend enforces strict validation:
- Name: 2-80 characters, trimmed
- Phone: 7-20 digits with optional country code
- Email: Valid email format, optional
- Vehicle: Up to 80 characters, optional
- Service: Must match predefined service list
- Requirement: Up to 1000 characters, optional
- Source: Track form origin, up to 120 characters

```mermaid
sequenceDiagram
participant Client as "Enquiry Form"
participant API as "Backend API"
participant DB as "Database"
participant Audit as "Audit Log"
Client->>API : POST /api/v1/enquiries
API->>API : Validate Input
API->>DB : Create Enquiry Record
DB-->>API : {id, ...fields}
API->>Audit : Log 'enquiry.created'
API-->>Client : {id : enquiryId}
Client->>Client : Open WhatsApp with message
```

**Diagram sources**
- [enquiries.routes.ts:14-26](file://backend/src/modules/enquiries/enquiries.routes.ts#L14-L26)
- [enquiries.service.ts:51-72](file://backend/src/modules/enquiries/enquiries.service.ts#L51-L72)

**Section sources**
- [enquiries.routes.ts:1-26](file://backend/src/modules/enquiries/enquiries.routes.ts#L1-L26)
- [enquiries.service.ts:1-121](file://backend/src/modules/enquiries/enquiries.service.ts#L1-L121)
- [enquiries.schema.ts:1-63](file://backend/src/modules/enquiries/enquiries.schema.ts#L1-L63)

## Dependency Analysis
- **WhatsAppButton** depends on:
  - Next navigation for pathname changes.
  - DOM queries and IntersectionObserver to detect the footer sentinel.
  - CSS classes for transitions and animations.
- **Enhanced Enquiry** depends on:
  - useReveal for scroll-triggered animations.
  - Browser APIs for form submission and opening WhatsApp.
  - Backend API for enquiry record creation.
- **Cart System** depends on:
  - localStorage for persistence.
  - Storage events for cross-tab synchronization.
  - Backend API for product availability and order creation.
- **useReveal** depends on:
  - IntersectionObserver API.
  - prefers-reduced-motion media query.
- **Footer** provides the sentinel marker used by WhatsAppButton.

```mermaid
graph LR
WA["WhatsAppButton.tsx"] --> IO["IntersectionObserver"]
WA --> CSS["globals.css"]
WA --> Footer["Footer.tsx"]
EQ["Enquiry.tsx"] --> UR["useReveal.ts"]
EQ --> API["Backend API"]
UR --> IO
UR --> CSS
CART["Cart System"] --> LS["localStorage"]
CART --> API
CART --> STORE["Storage Events"]
```

**Diagram sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [useReveal.ts:35-48](file://frontend/components/useReveal.ts#L35-L48)
- [cart.tsx:160-168](file://frontend/lib/cart.tsx#L160-L168)
- [globals.css:26-58](file://frontend/app/globals.css#L26-L58)
- [Footer.tsx:291-302](file://frontend/components/Footer.tsx#L291-L302)

**Section sources**
- [WhatsAppButton.tsx:1-162](file://frontend/components/WhatsAppButton.tsx#L1-L162)
- [Enquiry.tsx:1-349](file://frontend/components/Enquiry.tsx#L1-L349)
- [cart.tsx:1-198](file://frontend/lib/cart.tsx#L1-L198)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [globals.css:1-360](file://frontend/app/globals.css#L1-L360)
- [Footer.tsx:280-306](file://frontend/components/Footer.tsx#L280-L306)

## Performance Considerations
- **Client-only interactions**: WhatsApp integration reduces latency and complexity.
- **Lightweight observers**: IntersectionObserver usage is minimal and disconnected after first intersection.
- **CSS-driven animations**: Motion is handled by CSS classes, minimizing JS layout thrashing.
- **Reduced motion support**: Animations are disabled for users who prefer reduced motion.
- **Safe external links**: All external links open in new tabs with security flags.
- **Efficient cart state**: Shared cart store avoids unnecessary re-renders across components.
- **localStorage optimization**: Cart data normalized and validated before persistence.
- **Cross-tab sync**: Efficient storage event handling without polling.
- **API request batching**: Product availability checks batch multiple IDs into single requests.
- **Debounced operations**: Coupon validation and API calls prevent excessive requests.

## Accessibility Considerations
- **WhatsAppButton**:
  - Uses ARIA labels for open/close actions.
  - Exposes expanded state via `aria-expanded`.
  - Hides itself from assistive technology when cleared via `aria-hidden`.
  - Supports closing the panel with the Escape key.
- **Enhanced Enquiry form**:
  - Labels are associated with inputs via `htmlFor` and input `id`.
  - Required fields are marked with native validation.
  - Contact links include appropriate `target` and `rel` attributes for external navigation.
- **Shopping Cart**:
  - Cart buttons have descriptive aria-labels with item counts.
  - Quantity controls provide clear feedback for add/remove actions.
  - Error states use role="alert" for screen reader announcements.
  - Form fields include proper validation feedback.
- **Global reduced motion**:
  - CSS media query disables animations for users who prefer reduced motion.

**Section sources**
- [WhatsAppButton.tsx:63-161](file://frontend/components/WhatsAppButton.tsx#L63-L161)
- [Enquiry.tsx:218-342](file://frontend/components/Enquiry.tsx#L218-L342)
- [cart-button.tsx:13-38](file://frontend/components/shop/cart-button.tsx#L13-L38)
- [cart-view.tsx:293-330](file://frontend/components/shop/cart-view.tsx#L293-L330)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Troubleshooting Guide
Common issues and resolutions:

**WhatsApp Button Issues:**
- Floating WhatsApp button does not appear:
  - Ensure the footer contains the sentinel marker.
  - Verify the page has scrolled enough for the sentinel to be visible.
  - Check that the button is not hidden due to route transitions; the component re-evaluates on pathname change.
- WhatsApp link does not open:
  - Confirm popups are allowed in the browser.
  - Validate that the WhatsApp number and message encoding are correct.

**Enquiry Form Issues:**
- Enquiry form does not submit:
  - Ensure required fields are filled.
  - Check that the browser allows opening new tabs.
  - Verify that the form's submit handler is attached and not overridden.
  - Check network connectivity for backend API calls.
- Backend API errors:
  - Verify backend server is running on port 4000.
  - Check API endpoint configuration in next.config.ts.
  - Review validation error messages for field-specific issues.

**Shopping Cart Issues:**
- Cart items not persisting:
  - Check browser localStorage permissions.
  - Verify storage quota is not exceeded.
  - Clear browser cache and try again.
- Cross-tab synchronization problems:
  - Ensure storage events are supported in the browser.
  - Check for conflicting extensions blocking storage access.
- Product availability errors:
  - Verify backend API is responding correctly.
  - Check product IDs match between cart and database.
  - Review network requests in browser dev tools.

**Checkout Issues:**
- Order placement fails:
  - Verify user authentication status.
  - Check that all required fields are filled.
  - Review API error responses for specific validation failures.
- Coupon validation errors:
  - Ensure coupon codes are valid and active.
  - Check that cart total meets minimum requirements.
  - Verify coupon discount calculations.

**Animation Issues:**
- Animations do not play:
  - Check for `prefers-reduced-motion` enabled in the OS or browser.
  - Confirm that the element is within the viewport or has been observed.
  - Inspect whether the reveal boolean is true and the animation class is applied.

**Section sources**
- [WhatsAppButton.tsx:37-50](file://frontend/components/WhatsAppButton.tsx#L37-L50)
- [WhatsAppButton.tsx:29-35](file://frontend/components/WhatsAppButton.tsx#L29-L35)
- [Enquiry.tsx:96-113](file://frontend/components/Enquiry.tsx#L96-L113)
- [cart.tsx:160-168](file://frontend/lib/cart.tsx#L160-L168)
- [cart-view.tsx:159-203](file://frontend/components/shop/cart-view.tsx#L159-L203)
- [useReveal.ts:20-48](file://frontend/components/useReveal.ts#L20-L48)
- [globals.css:351-359](file://frontend/app/globals.css#L351-L359)

## Conclusion
The interactive features combine simple, robust client-side patterns with comprehensive backend integration:
- **WhatsApp integration** is achieved through direct URL composition and safe external navigation.
- **Enhanced enquiry form** manages state locally, submits to backend API for record keeping, and hands off submissions to WhatsApp.
- **Shopping cart system** provides complete e-commerce functionality with persistent storage, quantity management, coupon validation, and checkout flow.
- **Scroll animations** are driven by Intersection Observer and CSS, with strong accessibility and performance considerations.
- **Backend integration** ensures data persistence, validation, and audit logging for business-critical operations.

These components provide a responsive, accessible, and maintainable foundation for user engagement while supporting complex business workflows like order processing and lead management.