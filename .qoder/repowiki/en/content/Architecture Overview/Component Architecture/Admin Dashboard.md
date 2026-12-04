# Admin Dashboard

<cite>
**Referenced Files in This Document**   
- [PRD.md](file://docs/PRD.md)
- [schema.prisma](file://backend/prisma/schema.prisma)
- [env.ts](file://backend/src/config/env.ts)
- [tokens.ts](file://backend/src/lib/tokens.ts)
- [auth.routes.ts](file://backend/src/modules/auth/auth.routes.ts)
- [auth.service.ts](file://backend/src/modules/auth/auth.service.ts)
- [auth.ts](file://backend/src/middleware/auth.ts)
- [api.ts](file://frontend/lib/api.ts)
- [auth-server.ts](file://frontend/lib/auth-server.ts)
- [layout.tsx](file://frontend/app/admin/(protected)/layout.tsx)
- [page.tsx](file://frontend/app/admin/(protected)/page.tsx)
- [login page.tsx](file://frontend/app/admin/login/page.tsx)
- [admin-chrome.tsx](file://frontend/components/admin/admin-chrome.tsx)
- [sign-out-button.tsx](file://frontend/components/admin/sign-out-button.tsx)
- [auth-form.tsx](file://frontend/components/auth/auth-form.tsx)
- [auth-shell.tsx](file://frontend/components/auth/auth-shell.tsx)
- [product-manager.tsx](file://frontend/components/admin/product-manager.tsx)
- [products page.tsx](file://frontend/app/admin/(protected)/products/page.tsx)
- [admin-products.routes.ts](file://backend/src/modules/products/admin-products.routes.ts)
- [uploads.routes.ts](file://backend/src/modules/uploads/uploads.routes.ts)
- [format.ts](file://frontend/lib/format.ts)
- [admin-api.ts](file://frontend/lib/admin-api.ts)
- [category-manager.tsx](file://frontend/components/admin/category-manager.tsx)
- [coupon-manager.tsx](file://frontend/components/admin/coupon-manager.tsx)
- [customer-search.tsx](file://frontend/components/admin/customer-search.tsx)
- [manual-order-form.tsx](file://frontend/components/admin/manual-order-form.tsx)
- [order-status-select.tsx](file://frontend/components/admin/order-status-select.tsx)
- [settings-form.tsx](file://frontend/components/admin/settings-form.tsx)
- [admin-categories.routes.ts](file://backend/src/modules/categories/admin-categories.routes.ts)
- [admin-coupons.routes.ts](file://backend/src/modules/coupons/admin-coupons.routes.ts)
- [admin-orders.routes.ts](file://backend/src/modules/orders/admin-orders.routes.ts)
- [admin-settings.routes.ts](file://backend/src/modules/settings/admin-settings.routes.ts)
- [admin-enquiries.routes.ts](file://backend/src/modules/enquiries/admin-enquiries.routes.ts)
- [AdminShell.module.css](file://frontend/components/admin/AdminShell.module.css)
- [admin-ui.ts](file://frontend/components/admin/admin-ui.ts)
- [admin-refresh-button.tsx](file://frontend/components/admin/admin-refresh-button.tsx)
- [admin-nav.tsx](file://frontend/components/admin/admin-nav.tsx)
- [summary.routes.ts](file://backend/src/modules/admin/summary.routes.ts)
</cite>

## Update Summary
**Changes Made**   
- Major redesign of admin dashboard with new shell architecture featuring glass morphism effects and warm charcoal grey theme
- Added comprehensive AdminShell.module.css for consistent styling across all admin components
- Introduced admin-ui.ts for shared UI constants including glass card styles, buttons, badges, and form elements
- Enhanced KPI tiles with improved visual hierarchy and real-time database connectivity
- Added new refresh button functionality for live data synchronization
- Improved status indicators with color-coded system for orders, enquiries, and inventory alerts
- Updated overview dashboard with enhanced telemetry bar and live database health monitoring

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Category Management System](#category-management-system)
7. [Coupon Management System](#coupon-management-system)
8. [Customer Management System](#customer-management-system)
9. [Order Management System](#order-management-system)
10. [Enquiry Management System](#enquiry-management-system)
11. [Settings Management System](#settings-management-system)
12. [Product Management System](#product-management-system)
13. [Dependency Analysis](#dependency-analysis)
14. [Performance Considerations](#performance-considerations)
15. [Troubleshooting Guide](#troubleshooting-guide)
16. [Conclusion](#conclusion)

## Introduction
This document explains the current Admin Dashboard implementation for the Hunterz Car Accessories platform. The dashboard is a staff-only Next.js shell backed by an Express API with Prisma, Supabase Postgres, and Supabase Storage. At this stage, the admin panel provides authentication, session handling, role checks, and comprehensive management interfaces for products, categories, coupons, customers, orders, enquiries, and settings.

The PRD defines the long-term goal: let staff manage products, categories, orders, stock, and store settings without touching code or the database directly, while customers browse a shop, pay through Razorpay, and collect fitted orders at the store.

**Section sources**
- [PRD.md:10-79](file://docs/PRD.md#L10-L79)
- [PRD.md:80-141](file://docs/PRD.md#L80-L141)

## Project Structure
The repository is split into two main parts relevant to the admin dashboard:

- Frontend (`frontend/`): A Next.js application that renders marketing pages, customer auth, and the protected `/admin` route group with full management capabilities.
- Backend (`backend/`): An Express service exposing `/api/v1`, including authentication, uploads, and complete management endpoints.

```mermaid
graph TB
Browser["Browser"] --> NextJS["Next.js frontend<br/>/:3000"]
NextJS --> Rewrite["Rewrite /api/v1/* → backend"]
Rewrite --> Express["Express backend<br/>/:4000"]
Express --> Prisma["Prisma ORM"]
Prisma --> Postgres["Supabase Postgres"]
Express --> Storage["Supabase Storage"]
```

**Diagram sources**
- [PRD.md:80-141](file://docs/PRD.md#L80-L141)

Key layout decisions:
- `/admin/*` is protected twice: an optimistic gate in the frontend proxy prevents rendering for anonymous users, and the server-side `requireStaff()` guard enforces roles against the API.
- Admin routes use a `Suspense` boundary so the session cookie can be read as request data under Next 16's `cacheComponents`.
- All management navigation is now fully functional with comprehensive CRUD operations.
- **Updated**: New glass morphism shell architecture provides consistent visual styling across all admin components.

**Section sources**
- [PRD.md:73-79](file://docs/PRD.md#L73-L79)
- [PRD.md:492-511](file://docs/PRD.md#L492-L511)
- [layout.tsx:5-23](file://frontend/app/admin/(protected)/layout.tsx#L5-L23)
- [admin-chrome.tsx:25-77](file://frontend/components/admin/admin-chrome.tsx#L25-L77)

## Core Components
The admin dashboard is built from a small set of focused components and services:

| Area | Responsibility | Current state |
|---|---|---|
| Admin layout | Session check, loading shell, staff-only routing | Implemented |
| Admin chrome | Sidebar, logo, user badge, sign out, navigation | **Enhanced** |
| Admin login page | Staff sign-in UI with allowed roles | Implemented |
| Auth form | Email/password and Google sign-in flow | Implemented |
| Auth shell | Shared branded frame for sign-in surfaces | Implemented |
| Sign-out button | Clears session and navigates back to login | Implemented |
| Product manager | Full product CRUD with validation, uploads, status management | **Enhanced** |
| Category manager | Category organization with product filing | **New** |
| Coupon manager | Discount codes with scheduling and usage tracking | **New** |
| Customer search | Customer lookup and profile management | **New** |
| Manual order form | Walk-in booking creation with stock reservation | **New** |
| Order status select | Optimistic order status updates | **New** |
| Settings form | GST, store details, and inventory configuration | **New** |
| API client | Normalised fetch wrapper and error type | Implemented |
| Server auth helper | Fetches current user and enforces staff role | Implemented |
| Backend auth routes | Login, signup, logout, session, Google OAuth | Implemented |
| Backend auth service | Password hashing, audit logging, Google linking | Implemented |
| Backend middleware | Session loading, auth, role guards | Implemented |
| Token helpers | JWT signing, verification, cookie options | Implemented |
| Environment config | Zod-validated configuration and feature flags | Implemented |
| Data model | Users, OAuth accounts, settings, audit log | Implemented |
| **Glass morphism shell** | Consistent styling with frosted glass effects | **New** |
| **UI constants** | Shared design tokens and component classes | **New** |
| **Refresh button** | Live database synchronization control | **New** |

**Section sources**
- [layout.tsx:1-38](file://frontend/app/admin/(protected)/layout.tsx#L1-L38)
- [admin-chrome.tsx:88-204](file://frontend/components/admin/admin-chrome.tsx#L88-L204)
- [login page.tsx:1-47](file://frontend/app/admin/login/page.tsx#L1-L47)
- [auth-form.tsx:16-118](file://frontend/components/auth/auth-form.tsx#L16-L118)
- [auth-shell.tsx:16-145](file://frontend/components/auth/auth-shell.tsx#L16-L145)
- [sign-out-button.tsx:9-48](file://frontend/components/admin/sign-out-button.tsx#L9-L48)
- [product-manager.tsx:1-514](file://frontend/components/admin/product-manager.tsx#L1-L514)
- [category-manager.tsx:1-697](file://frontend/components/admin/category-manager.tsx#L1-L697)
- [coupon-manager.tsx:1-602](file://frontend/components/admin/coupon-manager.tsx#L1-L602)
- [customer-search.tsx:1-55](file://frontend/components/admin/customer-search.tsx#L1-L55)
- [manual-order-form.tsx:1-430](file://frontend/components/admin/manual-order-form.tsx#L1-L430)
- [order-status-select.tsx:1-75](file://frontend/components/admin/order-status-select.tsx#L1-L75)
- [settings-form.tsx:1-313](file://frontend/components/admin/settings-form.tsx#L1-L313)
- [api.ts:7-97](file://frontend/lib/api.ts#L7-L97)
- [auth-server.ts:7-53](file://frontend/lib/auth-server.ts#L7-L53)
- [auth.routes.ts:26-109](file://backend/src/modules/auth/auth.routes.ts#L26-L109)
- [auth.service.ts:9-96](file://backend/src/modules/auth/auth.service.ts#L9-L96)
- [auth.ts:7-71](file://backend/src/middleware/auth.ts#L7-L71)
- [tokens.ts:7-72](file://backend/src/lib/tokens.ts#L7-L72)
- [env.ts:4-108](file://backend/src/config/env.ts#L4-L108)
- [schema.prisma:22-93](file://backend/prisma/schema.prisma#L22-L93)

## Architecture Overview
The admin dashboard follows a layered architecture with a new glass morphism shell:

```mermaid
sequenceDiagram
participant Visitor as "Visitor"
participant Next as "Next.js Admin Layout"
participant Helper as "Server Auth Helper"
participant API as "Backend Auth Routes"
participant Service as "Auth Service"
participant DB as "Postgres"
participant Tokens as "Token Helpers"
Visitor->>Next : Load /admin
Next->>Helper : requireStaff()
Helper->>API : GET /auth/me
API->>Service : loadSession + find user
Service->>DB : Query User row
DB-->>Service : User record
Service-->>API : Public user
API-->>Helper : { user }
Helper-->>Next : Return staff user
Next-->>Visitor : Render AdminChrome with Glass Shell
```

**Diagram sources**
- [layout.tsx:19-23](file://frontend/app/admin/(protected)/layout.tsx#L19-L23)
- [auth-server.ts:23-53](file://frontend/lib/auth-server.ts#L23-L53)
- [auth.routes.ts:76-109](file://backend/src/modules/auth/auth.routes.ts#L76-L109)
- [auth.ts:14-41](file://backend/src/middleware/auth.ts#L14-L41)
- [auth.service.ts:21-32](file://backend/src/modules/auth/auth.service.ts#L21-L32)

The system uses:
- A first-party `hz_session` cookie containing a signed JWT.
- A server-side session re-check against the database so deactivation or token revocation takes effect immediately.
- Role-based guards for admin access.
- A Next.js rewrite so the browser never talks directly to port 4000.
- **Updated**: Glass morphism shell with warm charcoal grey theme and flame orange accents for consistent visual design.

**Section sources**
- [tokens.ts:18-72](file://backend/src/lib/tokens.ts#L18-72)
- [auth.ts:7-71](file://backend/src/middleware/auth.ts#L7-L71)
- [PRD.md:104-116](file://docs/PRD.md#L104-L116)

## Detailed Component Analysis

### Admin Layout and Guard
The protected admin layout wraps every admin route in `Suspense`, calls `requireStaff()`, and renders the shared `AdminChrome` shell. If no valid staff session exists, the user is redirected to `/admin/login`.

```mermaid
flowchart TD
Start(["Render /admin"]) --> Suspense["Enter Suspense boundary"]
Suspense --> RequireStaff["Call requireStaff('/admin')"]
RequireStaff --> HasUser{"Has staff user?"}
HasUser --> |No| Redirect["Redirect to /admin/login?next=/admin"]
HasUser --> |Yes| Chrome["Render AdminChrome with user"]
Chrome --> Children["Render page content"]
```

**Diagram sources**
- [layout.tsx:11-23](file://frontend/app/admin/(protected)/layout.tsx#L11-L23)
- [auth-server.ts:44-53](file://frontend/lib/auth-server.ts#L44-L53)

Implementation notes:
- The guard must run inside `Suspense` because cookies are request data under Next 16's component caching.
- Customers are redirected to the storefront root rather than left on an empty admin page.
- **Updated**: Loading shell now features glass morphism styling with animated spinner and branded typography.

**Section sources**
- [layout.tsx:5-23](file://frontend/app/admin/(protected)/layout.tsx#L5-L23)
- [auth-server.ts:44-53](file://frontend/lib/auth-server.ts#L44-L53)

### Admin Chrome Shell
`AdminChrome` provides the sidebar, branding, user badge, role label, sign-out control, and navigation items. It assumes the user is already validated as staff.

Key responsibilities:
- Display the active "Overview" link.
- Show Products, Orders, Categories, Coupons, Customers, and Settings as functional navigation items.
- Render the logged-in user's name, email, and role.
- Provide a link back to the storefront.
- **Updated**: Integrated with glass morphism shell architecture featuring warm charcoal grey backdrop, ambient light orbs, and frosted glass effects.

**Section sources**
- [admin-chrome.tsx:8-77](file://frontend/components/admin/admin-chrome.tsx#L8-L77)
- [admin-chrome.tsx:88-204](file://frontend/components/admin/admin-chrome.tsx#L88-L204)

### Admin Login Page
The admin login page composes `AuthShell` with an `AuthForm` configured for staff sign-in. It disables the public signup link and restricts successful sign-ins to `ADMIN` and `STAFF` roles.

```mermaid
sequenceDiagram
participant Staff as "Staff Member"
participant LoginPage as "Admin Login Page"
participant Form as "AuthForm"
participant API as "/auth/login"
participant Cookie as "Session Cookie"
Staff->>LoginPage : Open /admin/login
LoginPage->>Form : Render with allowedRoles=[ADMIN, STAFF]
Staff->>Form : Submit email and password
Form->>API : POST /auth/login
API-->>Form : Set hz_session cookie + return user
Form->>Form : Check role against allowedRoles
Form->>LoginPage : Navigate to /admin
```

**Diagram sources**
- [login page.tsx:11-47](file://frontend/app/admin/login/page.tsx#L11-L47)
- [auth-form.tsx:130-170](file://frontend/components/auth/auth-form.tsx#L130-L170)
- [auth.routes.ts:54-60](file://backend/src/modules/auth/auth.routes.ts#L54-L60)

**Section sources**
- [login page.tsx:1-47](file://frontend/app/admin/login/page.tsx#L1-L47)
- [auth-form.tsx:16-25](file://frontend/components/auth/auth-form.tsx#L16-L25)
- [auth-form.tsx:130-170](file://frontend/components/auth/auth-form.tsx#L130-L170)

### Auth Form and Auth Shell
`AuthForm` handles both login and signup flows, field errors, Google availability, and safe redirection. `AuthShell` provides the branded two-panel layout used by all sign-in surfaces.

Important behaviors:
- Google sign-in is only shown when the backend reports it is enabled.
- Failed OAuth redirects surface a notice through the URL search parameters.
- When `allowedRoles` is set, a non-staff user is logged out after signup/login and shown a message.
- The form keeps the original URL query string so error messages survive reloads.

**Section sources**
- [auth-form.tsx:29-76](file://frontend/components/auth/auth-form.tsx#L29-L76)
- [auth-form.tsx:103-118](file://frontend/components/auth/auth-form.tsx#L103-L118)
- [auth-form.tsx:130-170](file://frontend/components/auth/auth-form.tsx#L130-L170)
- [auth-shell.tsx:16-145](file://frontend/components/auth/auth-shell.tsx#L16-L145)

### Sign-Out Button
The sign-out button calls the backend logout endpoint, ignores failures gracefully, and hard-navigates to `/admin/login`.

Design choices:
- Even if the server call fails, the client still clears its authenticated view by navigating away.
- The spinner prevents repeated clicks during the network request.

**Section sources**
- [sign-out-button.tsx:9-48](file://frontend/components/admin/sign-out-button.tsx#L9-L48)

### Frontend API Client and Server Auth Helper
`apiFetch` normalises network errors, JSON parsing errors, and backend error bodies into a typed `ApiRequestError`. `getCurrentUser` forwards the cookie header to the backend's internal API and caches the result per request. `requireStaff` enforces that only staff can enter admin routes.

```mermaid
flowchart TD
Call["apiFetch(path, init)"] --> Fetch["fetch /api/v1/path"]
Fetch --> Response{"Response ok?"}
Response --> |No| Throw["Throw ApiRequestError"]
Response --> |Yes| Parse["Parse JSON"]
Parse --> Return["Return payload"]
```

**Diagram sources**
- [api.ts:40-88](file://frontend/lib/api.ts#L40-L88)

**Section sources**
- [api.ts:1-97](file://frontend/lib/api.ts#L1-L97)
- [auth-server.ts:7-53](file://frontend/lib/auth-server.ts#L7-L53)

### Backend Authentication Routes
The backend exposes:
- `/auth/providers`: tells the frontend whether Google sign-in is available.
- `/auth/login`: validates credentials, sets the session cookie, returns the public user.
- `/auth/signup`: creates a customer account and sets the session cookie.
- `/auth/logout`: marks the user signed out and clears the cookie.
- `/auth/me`: returns the current user or throws unauthorized.
- `/auth/session`: a forgiving version returning null instead of 401 for anonymous callers.
- Google OAuth start and callback endpoints.

```mermaid
sequenceDiagram
participant Client as "Frontend"
participant Router as "Auth Router"
participant Middleware as "loadSession / requireAuth"
participant Service as "Auth Service"
participant DB as "Postgres"
Client->>Router : POST /auth/login
Router->>Middleware : validate + rate limit
Router->>Service : login(email, password)
Service->>DB : Find user by email
DB-->>Service : User row
Service->>Service : Verify password hash
Service->>DB : Update lastLoginAt
Service-->>Router : Public user + tokenVersion
Router->>Client : Set hz_session cookie + JSON response
```

**Diagram sources**
- [auth.routes.ts:54-60](file://backend/src/modules/auth/auth.routes.ts#L54-L60)
- [auth.service.ts:64-96](file://backend/src/modules/auth/auth.service.ts#L64-L96)
- [auth.ts:14-41](file://backend/src/middleware/auth.ts#L14-L41)

**Section sources**
- [auth.routes.ts:26-109](file://backend/src/modules/auth/auth.routes.ts#L26-L109)
- [auth.routes.ts:111-233](file://backend/src/modules/auth/auth.routes.ts#L111-L233)

### Backend Authentication Service
The auth service centralises user creation, login, Google linking, and audit logging. It also defines the public user shape and a dummy bcrypt hash to keep timing consistent between unknown-user and wrong-password paths.

Key points:
- Registration always creates a `CUSTOMER`; roles cannot be escalated through the signup body.
- Google sign-in links to an existing account by email, preserving admin/staff roles.
- Audit writes are best-effort so failures do not break authentication.

**Section sources**
- [auth.service.ts:9-32](file://backend/src/modules/auth/auth.service.ts#L9-L32)
- [auth.service.ts:36-55](file://backend/src/modules/auth/auth.service.ts#L36-L55)
- [auth.service.ts:57-96](file://backend/src/modules/auth/auth.service.ts#L57-L96)
- [auth.service.ts:98-130](file://backend/src/modules/auth/auth.service.ts#L98-L130)
- [auth.service.ts:140-224](file://backend/src/modules/auth/auth.service.ts#L140-L224)

### Backend Middleware and Tokens
`loadSession` reads the cookie, verifies the JWT, and re-checks the user in the database. `requireAuth` rejects unauthenticated requests. `requireRole` enforces role-based access, including dedicated guards for admin and owner-only routes.

Token helpers handle:
- JWT signing and verification.
- Cookie lifetime calculation from a human-readable duration string.
- First-party cookie options with `SameSite=Lax`.

```mermaid
classDiagram
class SessionPayload {
+string sub
+Role role
+number ver
}
class TokenHelpers {
+signSession(payload) string
+verifySession(token) SessionUser
+setSessionCookie(res, token) void
+clearSessionCookie(res) void
}
class AuthMiddleware {
+loadSession(req, res, next)
+requireAuth(req, res, next)
+requireRole(...roles) RequestHandler
}
TokenHelpers --> SessionPayload : "creates"
AuthMiddleware --> TokenHelpers : "verifies"
```

**Diagram sources**
- [tokens.ts:9-72](file://backend/src/lib/tokens.ts#L9-72)
- [auth.ts:7-71](file://backend/src/middleware/auth.ts#L7-71)

**Section sources**
- [auth.ts:7-71](file://backend/src/middleware/auth.ts#L7-L71)
- [tokens.ts:7-72](file://backend/src/lib/tokens.ts#L7-L72)

### Environment Configuration
Environment variables are parsed once at boot using Zod. Missing or malformed values cause the process to exit with a readable list of required configuration.

Relevant configuration areas:
- Database connection and direct migration URL.
- JWT secret and expiry.
- Google OAuth credentials and redirect URI.
- Supabase storage URL, service-role key, bucket, and prefix.
- Upload size limits and image quality.
- Razorpay keys and webhook secret.
- Proxy trust setting.

**Section sources**
- [env.ts:4-108](file://backend/src/config/env.ts#L4-L108)

### Data Model
The current Prisma schema includes:
- `User`: identity, role, activation status, token version, and timestamps.
- `OAuthAccount`: linked external identities.
- `Setting`: key/value store for store-level configuration.
- `AuditLog`: append-only trail of security-relevant actions.

```mermaid
erDiagram
USER {
uuid id PK
string email UK
string passwordHash
string name
string avatarUrl
string phone
enum role
datetime emailVerifiedAt
boolean isActive
int tokenVersion
datetime lastLoginAt
datetime createdAt
datetime updatedAt
}
OAUTH_ACCOUNT {
uuid id PK
string userId FK
enum provider
string providerAccountId UK
string email
datetime createdAt
}
SETTING {
string key PK
json value
datetime updatedAt
}
AUDIT_LOG {
uuid id PK
string userId FK
string action
string ip
string userAgent
json meta
datetime createdAt
}
USER ||--o{ OAUTH_ACCOUNT : "has"
USER ||--o{ AUDIT_LOG : "performs"
```

**Diagram sources**
- [schema.prisma:22-93](file://backend/prisma/schema.prisma#L22-L93)

**Section sources**
- [schema.prisma:22-93](file://backend/prisma/schema.prisma#L22-L93)

## Category Management System

### Category Manager Component
The enhanced Category Manager provides comprehensive category organization with real-time product filing and management capabilities.

**Updated** The category manager now includes:
- Real-time category filtering and search
- Inline product filing within category cards
- Drag-and-drop style ordering with sort numbers
- Stray category detection for orphaned products
- Uncategorised product management
- Direct product editing from category shelves
- **Enhanced**: Glass morphism styling with consistent UI constants from admin-ui.ts

```mermaid
flowchart TD
A["Category List"] --> B["Create/Edit Category"]
B --> C["Filter/Search"]
C --> D["Expand Category Card"]
D --> E["View Products"]
E --> F["Add Product to Category"]
F --> G["Edit Category Settings"]
G --> H["Save Changes"]
H --> A
```

**Diagram sources**
- [category-manager.tsx:42-195](file://frontend/components/admin/category-manager.tsx#L42-L195)

Key features:
- **Real-time Filtering**: Instant search across category names with live results
- **Inline Product Management**: Add and edit products directly within category cards
- **Stray Category Detection**: Identifies products filed under names not in the vocabulary
- **Uncategorised Products**: Dedicated section for products without categories
- **Sort Order Management**: Numeric ordering for display sequence
- **Status Indicators**: Visual feedback for drafts and product counts
- **Visual Design**: Frosted glass cards with hover effects and consistent typography

**Section sources**
- [category-manager.tsx:1-697](file://frontend/components/admin/category-manager.tsx#L1-L697)

### Category Operations
The category system supports comprehensive CRUD operations with validation:

| Operation | Functionality | Validation |
|---|---|---|
| Create | Add new category with name and sort order | Required name (min 2 chars), numeric sort order |
| Read | List all categories with product counts | None |
| Update | Edit category name and sort order | Name validation, sort order range |
| Delete | Remove category (requires empty shelf) | No products in category |

**Section sources**
- [category-manager.tsx:224-330](file://frontend/components/admin/category-manager.tsx#L224-L330)
- [category-manager.tsx:332-628](file://frontend/components/admin/category-manager.tsx#L332-L628)

### Backend API Integration
The category manager integrates seamlessly with backend category APIs:

```mermaid
sequenceDiagram
participant CM as "Category Manager"
participant API as "Category API"
participant Service as "Category Service"
participant DB as "Database"
CM->>API : GET /api/v1/admin/categories
API->>Service : listCategories()
Service->>DB : Query categories
DB-->>Service : Category records
Service-->>API : Formatted categories
API-->>CM : Category list
CM->>API : POST/PUT /api/v1/admin/categories
API->>Service : create/updateCategory()
Service->>DB : Save category
DB-->>Service : Confirmation
Service-->>API : Saved category
API-->>CM : Success response
```

**Diagram sources**
- [category-manager.tsx:233-261](file://frontend/components/admin/category-manager.tsx#L233-L261)
- [admin-categories.routes.ts:22-68](file://backend/src/modules/categories/admin-categories.routes.ts#L22-L68)

API Endpoints:
- `GET /api/v1/admin/categories`: List all categories
- `POST /api/v1/admin/categories`: Create new category
- `PATCH /api/v1/admin/categories/:id`: Update existing category
- `DELETE /api/v1/admin/categories/:id`: Delete category

**Section sources**
- [category-manager.tsx:233-261](file://frontend/components/admin/category-manager.tsx#L233-L261)
- [admin-categories.routes.ts:22-68](file://backend/src/modules/categories/admin-categories.routes.ts#L22-L68)

## Coupon Management System

### Coupon Manager Component
The enhanced Coupon Manager provides comprehensive discount code management with scheduling, usage tracking, and real-time validation.

**Updated** The coupon manager now includes:
- Dual discount types (Percentage and Flat amount)
- Date-based scheduling with timezone support
- Usage limits and redemption tracking
- Real-time validation with immediate feedback
- Active/Paused status management
- Minimum order requirements
- **Enhanced**: Glass morphism styling with consistent UI components

```mermaid
flowchart TD
A["Coupon List"] --> B["Create/Edit Coupon"]
B --> C["Select Discount Type"]
C --> D["Configure Parameters"]
D --> E["Set Schedule"]
E --> F["Validate Input"]
F --> G["Save to Backend"]
G --> H["Update Status"]
H --> A
```

**Diagram sources**
- [coupon-manager.tsx:85-448](file://frontend/components/admin/coupon-manager.tsx#L85-L448)

Key features:
- **Dual Discount Types**: Support for both percentage-based and flat amount discounts
- **Scheduling System**: Start and end dates with IST timezone handling
- **Usage Tracking**: Maximum redemption limits with live usage counters
- **Validation Engine**: Comprehensive input validation with field-specific errors
- **Status Management**: Active/Paused states with visual indicators
- **Minimum Order Requirements**: Configurable minimum subtotal thresholds
- **Visual Design**: Frosted glass cards with hover animations and consistent typography

**Section sources**
- [coupon-manager.tsx:1-602](file://frontend/components/admin/coupon-manager.tsx#L1-L602)

### Coupon Validation Rules
The coupon system implements comprehensive validation rules:

| Field | Validation Rules | Error Handling |
|---|---|---|
| Code | Required, uppercase, unique | Uppercase conversion, uniqueness check |
| Description | Optional, text | Text validation |
| Type | Required, PERCENT or FLAT | Radio button selection |
| Percent Off | Required for PERCENT, numeric | Numeric validation |
| Amount Off | Required for FLAT, decimal | Decimal validation |
| Min Subtotal | Optional, rupees format | Decimal validation |
| Max Redemptions | Optional, numeric | Integer validation |
| Starts At | Optional, date | Date validation |
| Expires At | Optional, date | Date validation |

**Section sources**
- [coupon-manager.tsx:111-194](file://frontend/components/admin/coupon-manager.tsx#L111-L194)

### Backend API Integration
The coupon manager integrates seamlessly with backend coupon APIs:

```mermaid
sequenceDiagram
participant CM as "Coupon Manager"
participant API as "Coupon API"
participant Service as "Coupon Service"
participant DB as "Database"
CM->>API : GET /api/v1/admin/coupons
API->>Service : listCoupons()
Service->>DB : Query coupons
DB-->>Service : Coupon records
Service-->>API : Formatted coupons
API-->>CM : Coupon list
CM->>API : POST/PUT /api/v1/admin/coupons
API->>Service : create/updateCoupon()
Service->>DB : Save coupon
DB-->>Service : Confirmation
Service-->>API : Saved coupon
API-->>CM : Success response
```

**Diagram sources**
- [coupon-manager.tsx:154-194](file://frontend/components/admin/coupon-manager.tsx#L154-L194)
- [admin-coupons.routes.ts:18-47](file://backend/src/modules/coupons/admin-coupons.routes.ts#L18-L47)

API Endpoints:
- `GET /api/v1/admin/coupons`: List all coupons with filtering
- `POST /api/v1/admin/coupons`: Create new coupon
- `PATCH /api/v1/admin/coupons/:id`: Update existing coupon
- `DELETE /api/v1/admin/coupons/:id`: Delete coupon

**Section sources**
- [coupon-manager.tsx:154-194](file://frontend/components/admin/coupon-manager.tsx#L154-L194)
- [admin-coupons.routes.ts:18-47](file://backend/src/modules/coupons/admin-coupons.routes.ts#L18-L47)

## Customer Management System

### Customer Search Component
The enhanced Customer Search provides comprehensive customer lookup and profile management capabilities.

**Updated** The customer search now includes:
- Real-time search across name, email, and phone fields
- Search parameter persistence in URL
- Clear search functionality
- Integration with customer detail pages
- **Enhanced**: Glass morphism styling with consistent UI components

```mermaid
flowchart TD
A["Search Input"] --> B["Submit Search"]
B --> C["Update URL Params"]
C --> D["Load Customer Data"]
D --> E["Display Results"]
E --> F["Click Customer"]
F --> G["View Detail Page"]
```

**Diagram sources**
- [customer-search.tsx:12-55](file://frontend/components/admin/customer-search.tsx#L12-55)

Key features:
- **Multi-field Search**: Searches across name, email, and phone simultaneously
- **URL Persistence**: Search terms preserved in URL for bookmarking and sharing
- **Clear Functionality**: Easy removal of search filters
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Visual Design**: Frosted glass input fields with focus states

**Section sources**
- [customer-search.tsx:1-55](file://frontend/components/admin/customer-search.tsx#L1-L55)

### Customer Profile Management
Customer detail pages provide comprehensive profile information including order history, enquiries, and contact details.

Key features:
- **Order History**: Complete order lifecycle with status tracking
- **Enquiry Management**: Track customer enquiries through their workflow
- **Contact Information**: Store and display customer contact details
- **Lifetime Value**: Calculate total spending across all orders
- **Activity Timeline**: Chronological view of customer interactions

**Section sources**
- [customers page.tsx:1-37](file://frontend/app/admin/(protected)/customers/page.tsx#L1-L37)
- [customers/[id] page.tsx:1-36](file://frontend/app/admin/(protected)/customers/[id]/page.tsx#L1-L36)

## Order Management System

### Manual Order Form
The enhanced Manual Order Form enables staff to create walk-in bookings with comprehensive validation and stock management.

**Updated** The manual order form now includes:
- Multi-line item support with dynamic addition/removal
- Real-time price calculation with GST integration
- Stock validation with overstock warnings
- Status selection (NEW/CONFIRMED) with stock reservation
- Internal notes for staff communication
- Customer information capture
- **Enhanced**: Glass morphism styling with consistent UI components

```mermaid
flowchart TD
A["Customer Info"] --> B["Add Items"]
B --> C["Select Products"]
C --> D["Set Quantities"]
D --> E["Calculate Totals"]
E --> F["Choose Status"]
F --> G["Validate & Save"]
G --> H["Create Booking"]
```

**Diagram sources**
- [manual-order-form.tsx:25-430](file://frontend/components/admin/manual-order-form.tsx#L25-L430)

Key features:
- **Dynamic Line Items**: Add multiple products with individual quantities
- **Real-time Pricing**: Automatic calculation of subtotal, fitting charges, and GST
- **Stock Validation**: Prevents over-ordering with clear warnings
- **Status Management**: Choose between NEW enquiry and CONFIRMED booking
- **Stock Reservation**: CONFIRMED status immediately reserves inventory
- **Internal Notes**: Private staff communication field
- **Visual Design**: Frosted glass form panels with consistent input styling

**Section sources**
- [manual-order-form.tsx:1-430](file://frontend/components/admin/manual-order-form.tsx#L1-L430)

### Order Status Management
The enhanced Order Status Select provides optimistic UI updates for order status changes.

**Updated** The order status system now includes:
- Optimistic UI updates for immediate feedback
- Five-stage order lifecycle (NEW, CONFIRMED, READY, COMPLETED, CANCELLED)
- Color-coded status indicators
- Error handling with rollback capability
- Server-authoritative state management
- **Enhanced**: Glass morphism styling with consistent badge components

```mermaid
sequenceDiagram
participant OS as "Order Status Select"
participant API as "Order API"
participant DB as "Database"
OS->>OS : Set optimistic status
OS->>API : PATCH /admin/orders/ : id
API->>DB : Update order status
DB-->>API : Confirmation
API-->>OS : Success response
OS->>OS : Refresh with server data
```

**Diagram sources**
- [order-status-select.tsx:22-75](file://frontend/components/admin/order-status-select.tsx#L22-L75)

Key features:
- **Optimistic Updates**: Immediate visual feedback before server confirmation
- **Rollback Capability**: Reverts to previous state on failure
- **Color Coding**: Distinct visual indicators for each status
- **Loading States**: Prevents concurrent updates
- **Error Handling**: Graceful error display and recovery
- **Visual Design**: Frosted glass badges with status-specific colors

**Section sources**
- [order-status-select.tsx:1-75](file://frontend/components/admin/order-status-select.tsx#L1-L75)

### Backend API Integration
The order management system integrates seamlessly with backend order APIs:

```mermaid
sequenceDiagram
participant OM as "Order Manager"
participant API as "Order API"
participant Service as "Order Service"
participant DB as "Database"
OM->>API : GET /api/v1/admin/orders
API->>Service : listOrders()
Service->>DB : Query orders
DB-->>Service : Order records
Service-->>API : Formatted orders
API-->>OM : Order list
OM->>API : POST /api/v1/admin/orders
API->>Service : createManualOrder()
Service->>DB : Save order + reserve stock
DB-->>Service : Confirmation
Service-->>API : Created order
API-->>OM : Success response
```

**Diagram sources**
- [manual-order-form.tsx:109-139](file://frontend/components/admin/manual-order-form.tsx#L109-L139)
- [admin-orders.routes.ts:25-89](file://backend/src/modules/orders/admin-orders.routes.ts#L25-L89)

API Endpoints:
- `GET /api/v1/admin/orders`: List orders with filtering and pagination
- `POST /api/v1/admin/orders`: Create manual order with stock reservation
- `GET /api/v1/admin/orders/:id`: Get specific order details
- `PATCH /api/v1/admin/orders/:id`: Update order status and details

**Section sources**
- [manual-order-form.tsx:109-139](file://frontend/components/admin/manual-order-form.tsx#L109-L139)
- [admin-orders.routes.ts:25-89](file://backend/src/modules/orders/admin-orders.routes.ts#L25-L89)

## Enquiry Management System

### Enquiry Management Interface
The Enquiry Management System provides comprehensive enquiry tracking and workflow management for staff.

**Updated** The enquiry system now includes:
- Real-time enquiry status updates with color-coded indicators
- Status progression tracking (NEW, CONTACTED, QUOTED, WON, LOST)
- Integration with the overview dashboard for latest enquiries
- Staff workflow automation with status transitions
- Search and filtering capabilities
- **Enhanced**: Glass morphism styling with consistent UI components

```mermaid
flowchart TD
A["Enquiry Received"] --> B["Status: NEW"]
B --> C["Contact Customer"]
C --> D["Status: CONTACTED"]
D --> E["Send Quote"]
E --> F["Status: QUOTED"]
F --> G{"Customer Decision"}
G --> |Won| H["Status: WON"]
G --> |Lost| I["Status: LOST"]
```

**Diagram sources**
- [admin-enquiries.routes.ts:17-26](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L17-L26)

Key features:
- **Status Workflow**: Complete enquiry lifecycle from initial contact to resolution
- **Dashboard Integration**: Latest enquiries displayed prominently on the overview page
- **Real-time Updates**: Immediate status changes with visual feedback
- **Staff Communication**: Internal notes and customer interaction tracking
- **Analytics**: Enquiry conversion rates and performance metrics
- **Visual Design**: Frosted glass cards with status-specific color coding

**Section sources**
- [admin-enquiries.routes.ts:1-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L1-L46)

### Backend API Integration
The enquiry management system integrates seamlessly with backend enquiry APIs:

```mermaid
sequenceDiagram
participant EM as "Enquiry Manager"
participant API as "Enquiry API"
participant Service as "Enquiry Service"
participant DB as "Database"
EM->>API : GET /api/v1/admin/enquiries
API->>Service : listEnquiries()
Service->>DB : Query enquiries
DB-->>Service : Enquiry records
Service-->>API : Formatted enquiries
API-->>EM : Enquiry list
EM->>API : PATCH /api/v1/admin/enquiries/ : id
API->>Service : updateEnquiry()
Service->>DB : Update enquiry status
DB-->>Service : Confirmation
Service-->>API : Updated enquiry
API-->>EM : Success response
```

**Diagram sources**
- [admin-enquiries.routes.ts:17-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L17-L46)

API Endpoints:
- `GET /api/v1/admin/enquiries`: List enquiries with status filtering
- `PATCH /api/v1/admin/enquiries/:id`: Update enquiry status and details

**Section sources**
- [admin-enquiries.routes.ts:17-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L17-L46)

## Settings Management System

### Settings Form Component
The enhanced Settings Form provides comprehensive store configuration management including GST, store details, and inventory alerts.

**Updated** The settings form now includes:
- GST configuration with rate selection and preview
- Store details management (name, phone, email, GSTIN)
- Inventory alert threshold configuration
- Real-time tax calculation preview
- Field validation with immediate feedback
- **Enhanced**: Glass morphism styling with consistent UI components

```mermaid
flowchart TD
A["GST Settings"] --> B["Store Details"]
B --> C["Inventory Alerts"]
C --> D["Validate Input"]
D --> E["Save Settings"]
E --> F["Update Preview"]
F --> A
```

**Diagram sources**
- [settings-form.tsx:22-313](file://frontend/components/admin/settings-form.tsx#L22-L313)

Key features:
- **GST Management**: Toggle GST on/off with configurable rates (0%, 5%, 12%, 18%, 28%)
- **Tax Preview**: Real-time calculation showing impact on sample orders
- **Store Information**: Centralized management of business contact details
- **Inventory Thresholds**: Configurable low-stock alert levels (1-1000 units)
- **Field Validation**: Comprehensive input validation with user-friendly error messages
- **GSTIN Support**: Indian Goods and Services Tax Identification Number field
- **Visual Design**: Frosted glass form panels with consistent input styling

**Section sources**
- [settings-form.tsx:1-313](file://frontend/components/admin/settings-form.tsx#L1-L313)

### Settings Validation Rules
The settings system implements comprehensive validation rules:

| Section | Field | Validation Rules | Error Handling |
|---|---|---|---|
| GST | Enabled | Boolean toggle | None |
| GST | Rate | Must be 0, 5, 12, 18, or 28 | Dropdown selection |
| Store | Name | Required, trimmed | Required field validation |
| Store | Phone | Optional, phone format | Phone format validation |
| Store | Email | Optional, email format | Email format validation |
| Store | GSTIN | Optional, uppercase | Uppercase conversion |
| Inventory | Threshold | 1-1000, integer | Range validation |

**Section sources**
- [settings-form.tsx:34-72](file://frontend/components/admin/settings-form.tsx#L34-L72)

### Backend API Integration
The settings form integrates seamlessly with backend settings APIs:

```mermaid
sequenceDiagram
participant SF as "Settings Form"
participant API as "Settings API"
participant Service as "Settings Service"
participant DB as "Database"
SF->>API : GET /api/v1/admin/settings
API->>Service : getSettings()
Service->>DB : Query settings
DB-->>Service : Settings records
Service-->>API : Formatted settings
API-->>SF : Settings data
SF->>API : PATCH /api/v1/admin/settings
API->>Service : updateSettings()
Service->>DB : Save settings
DB-->>Service : Confirmation
Service-->>API : Updated settings
API-->>SF : Success response
```

**Diagram sources**
- [settings-form.tsx:34-72](file://frontend/components/admin/settings-form.tsx#L34-L72)
- [admin-settings.routes.ts:11-24](file://backend/src/modules/settings/admin-settings.routes.ts#L11-L24)

API Endpoints:
- `GET /api/v1/admin/settings`: Retrieve current settings
- `PATCH /api/v1/admin/settings`: Update settings configuration

**Section sources**
- [settings-form.tsx:34-72](file://frontend/components/admin/settings-form.tsx#L34-L72)
- [admin-settings.routes.ts:11-24](file://backend/src/modules/settings/admin-settings.routes.ts#L11-L24)

## Product Management System

### Product Manager Component
The enhanced Product Manager component provides a comprehensive product management interface with real-time validation, image uploads, and status management.

**Updated** The product manager now includes:
- Real-time form validation with immediate feedback
- Image upload capabilities with Supabase storage integration
- Status management (Draft/Published/Archived)
- Indian Rupees currency formatting for prices
- Optimistic UI updates for better user experience
- Direct integration with backend product APIs
- **Enhanced**: Glass morphism styling with consistent UI components

```mermaid
flowchart TD
A["Product List"] --> B["New/Edit Product"]
B --> C["Form Validation"]
C --> D["Image Upload"]
D --> E["Status Selection"]
E --> F["Save to Backend"]
F --> G["Optimistic Update"]
G --> H["Success Notification"]
H --> A
```

**Diagram sources**
- [product-manager.tsx:89-514](file://frontend/components/admin/product-manager.tsx#L89-L514)

Key features:
- **Real-time Validation**: HTML5 validation attributes provide immediate feedback for required fields, length constraints, and input formats
- **Image Upload**: Supports both file uploads via Supabase storage and direct URL pasting
- **Status Management**: Three-state status system (Draft, Published, Archived) with visual indicators
- **Currency Formatting**: Automatic conversion between rupees and paise with proper INR formatting
- **Optimistic Updates**: Immediate UI feedback before server confirmation
- **Error Handling**: Comprehensive error display with user-friendly messages
- **Visual Design**: Frosted glass cards with hover effects and consistent typography

**Section sources**
- [product-manager.tsx:1-514](file://frontend/components/admin/product-manager.tsx#L1-L514)

### Product Form Validation
The product form implements comprehensive validation rules:

| Field | Validation Rules | Error Handling |
|---|---|---|
| Name | Required, 2-120 characters | Inline validation with minLength/maxLength |
| Price | Required, numeric, rupees format | Decimal input mode with validation |
| Fitting Charge | Optional, numeric, rupees format | Decimal input mode |
| Stock | Numeric, integer | Numeric input mode |
| Category | Optional, max 80 characters | Text validation |
| Description | Optional, max 4000 characters | Textarea with character limit |
| Image | Optional, URL or file upload | Upload validation with fallback |

**Section sources**
- [product-manager.tsx:340-482](file://frontend/components/admin/product-manager.tsx#L340-L482)

### Image Upload System
The image upload system integrates with the backend's Supabase storage pipeline:

```mermaid
sequenceDiagram
participant User as "Admin User"
participant Form as "Product Form"
participant Upload as "Upload Handler"
participant API as "Upload API"
participant Storage as "Supabase Storage"
User->>Form : Select image file
Form->>Upload : Handle file selection
Upload->>API : POST /api/v1/admin/uploads
API->>Storage : Store and optimize image
Storage-->>API : Return optimized URLs
API-->>Form : Return image URLs
Form->>Form : Update imageUrl field
```

**Diagram sources**
- [product-manager.tsx:178-200](file://frontend/components/admin/product-manager.tsx#L178-L200)
- [uploads.routes.ts:1-38](file://backend/src/modules/uploads/uploads.routes.ts#L1-L38)

Features:
- **File Upload**: Accepts image files with automatic optimization
- **URL Input**: Allows direct pasting of image URLs
- **Storage Integration**: Uses Supabase storage with WebP optimization
- **Fallback Support**: Graceful handling of upload failures
- **Preview**: Shows uploaded images in the form

**Section sources**
- [product-manager.tsx:178-200](file://frontend/components/admin/product-manager.tsx#L178-L200)
- [uploads.routes.ts:1-38](file://backend/src/modules/uploads/uploads.routes.ts#L1-L38)

### Currency Formatting
The system handles Indian Rupees (INR) formatting throughout the product management workflow:

```mermaid
flowchart LR
A["User Input (₹4,499)"] --> B["rupeesToPaise()"]
B --> C["Store as Paise (449900)"]
C --> D["Display as ₹4,499"]
```

**Diagram sources**
- [format.ts:1-47](file://frontend/lib/format.ts#L1-L47)

Key functions:
- `formatPaise()`: Converts paise to formatted INR string
- `rupeesToPaise()`: Converts user input to paise for storage
- `paiseToRupeesInput()`: Converts stored paise to rupees for editing

**Section sources**
- [format.ts:1-47](file://frontend/lib/format.ts#L1-L47)
- [product-manager.tsx:53-60](file://frontend/components/admin/product-manager.tsx#L53-L60)

### Status Management
Products support three distinct statuses with different visibility rules:

| Status | Visibility | Use Case |
|---|---|---|
| Draft | Not visible to customers | Work in progress, testing |
| Published | Visible on storefront | Active products for sale |
| Archived | Hidden but preserved | Discontinued products |

**Section sources**
- [product-manager.tsx:83-87](file://frontend/components/admin/product-manager.tsx#L83-87)
- [product-manager.tsx:443-457](file://frontend/components/admin/product-manager.tsx#L443-L457)

### Backend API Integration
The product manager integrates seamlessly with backend product APIs:

```mermaid
sequenceDiagram
participant PM as "Product Manager"
participant API as "Product API"
participant Service as "Product Service"
participant DB as "Database"
PM->>API : GET /api/v1/admin/products
API->>Service : listProducts()
Service->>DB : Query products
DB-->>Service : Product records
Service-->>API : Formatted products
API-->>PM : Product list
PM->>API : POST/PUT /api/v1/admin/products
API->>Service : create/updateProduct()
Service->>DB : Save product
DB-->>Service : Confirmation
Service-->>API : Saved product
API-->>PM : Success response
```

**Diagram sources**
- [product-manager.tsx:98-156](file://frontend/components/admin/product-manager.tsx#L98-L156)
- [admin-products.routes.ts:34-111](file://backend/src/modules/products/admin-products.routes.ts#L34-L111)

API Endpoints:
- `GET /api/v1/admin/products`: List all products with filtering
- `POST /api/v1/admin/products`: Create new product
- `PATCH /api/v1/admin/products/:id`: Update existing product
- `DELETE /api/v1/admin/products/:id`: Delete product

**Section sources**
- [product-manager.tsx:98-156](file://frontend/components/admin/product-manager.tsx#L98-L156)
- [admin-products.routes.ts:34-111](file://backend/src/modules/products/admin-products.routes.ts#L34-L111)

## Dependency Analysis
The admin dashboard depends on several layers:

```mermaid
graph LR
AdminPage["Admin Pages"] --> ProtectedLayout["Protected Layout"]
ProtectedLayout --> AuthServer["Server Auth Helper"]
AuthServer --> APIBase["API Base + apiFetch"]
APIBase --> AuthRoutes["Backend Auth Routes"]
AuthRoutes --> AuthService["Auth Service"]
AuthService --> Prisma["Prisma Client"]
Prisma --> Postgres["Postgres"]
AuthRoutes --> Tokens["JWT + Cookies"]
ProtectedLayout --> AdminChrome["Admin Chrome"]
AdminChrome --> SignOut["Sign Out Button"]
AdminChrome --> CategoryManager["Category Manager"]
AdminChrome --> CouponManager["Coupon Manager"]
AdminChrome --> CustomerSearch["Customer Search"]
AdminChrome --> ManualOrderForm["Manual Order Form"]
AdminChrome --> OrderStatusSelect["Order Status Select"]
AdminChrome --> SettingsForm["Settings Form"]
AdminChrome --> AdminRefresh["Refresh Button"]
AdminChrome --> GlassShell["Glass Morphism Shell"]
CategoryManager --> CategoryAPI["Category API"]
CouponManager --> CouponAPI["Coupon API"]
ManualOrderForm --> OrderAPI["Order API"]
SettingsForm --> SettingsAPI["Settings API"]
```

**Diagram sources**
- [layout.tsx:1-38](file://frontend/app/admin/(protected)/layout.tsx#L1-L38)
- [auth-server.ts:1-53](file://frontend/lib/auth-server.ts#L1-L53)
- [api.ts:33-97](file://frontend/lib/api.ts#L33-L97)
- [auth.routes.ts:26-109](file://backend/src/modules/auth/auth.routes.ts#L26-L109)
- [auth.service.ts:1-96](file://backend/src/modules/auth/auth.service.ts#L1-L96)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [admin-chrome.tsx:88-204](file://frontend/components/admin/admin-chrome.tsx#L88-L204)
- [sign-out-button.tsx:9-48](file://frontend/components/admin/sign-out-button.tsx#L9-L48)
- [category-manager.tsx:1-697](file://frontend/components/admin/category-manager.tsx#L1-L697)
- [coupon-manager.tsx:1-602](file://frontend/components/admin/coupon-manager.tsx#L1-L602)
- [customer-search.tsx:1-55](file://frontend/components/admin/customer-search.tsx#L1-L55)
- [manual-order-form.tsx:1-430](file://frontend/components/admin/manual-order-form.tsx#L1-L430)
- [order-status-select.tsx:1-75](file://frontend/components/admin/order-status-select.tsx#L1-L75)
- [settings-form.tsx:1-313](file://frontend/components/admin/settings-form.tsx#L1-L313)
- [admin-refresh-button.tsx:1-37](file://frontend/components/admin/admin-refresh-button.tsx#L1-L37)

Coupling observations:
- The frontend admin layout is tightly coupled to `requireStaff` and `AdminChrome`.
- The backend auth routes depend on environment configuration, rate limiting, validation, and token helpers.
- The auth service depends on Prisma and the logger but isolates business rules from HTTP concerns.
- The admin chrome is intentionally decoupled from data fetching; it receives a validated user object.
- **Enhanced**: All management components are now fully integrated with their respective backend APIs.
- **New**: Glass morphism shell provides consistent visual styling across all components.
- **New**: Refresh button provides live database synchronization functionality.

Potential risks:
- If the backend is unreachable, server components treat the user as signed out rather than crashing the route.
- If Google credentials are missing, the Google button is hidden, but the rest of the auth flow remains usable.
- **Updated**: All management features are now fully functional, eliminating placeholder navigation issues.
- **New**: Glass morphism effects may impact performance on lower-end devices.

**Section sources**
- [auth-server.ts:28-41](file://frontend/lib/auth-server.ts#L28-L41)
- [auth.routes.ts:120-153](file://backend/src/modules/auth/auth.routes.ts#L120-L153)
- [admin-chrome.tsx:25-77](file://frontend/components/admin/admin-chrome.tsx#L25-L77)
- [category-manager.tsx:1-697](file://frontend/components/admin/category-manager.tsx#L1-L697)
- [coupon-manager.tsx:1-602](file://frontend/components/admin/coupon-manager.tsx#L1-L602)
- [manual-order-form.tsx:1-430](file://frontend/components/admin/manual-order-form.tsx#L1-L430)
- [settings-form.tsx:1-313](file://frontend/components/admin/settings-form.tsx#L1-L313)
- [admin-refresh-button.tsx:1-37](file://frontend/components/admin/admin-refresh-button.tsx#L1-L37)

## Performance Considerations
Current performance considerations for the admin dashboard:

- Use the existing Next.js rewrite so the browser sends one origin request and keeps the session cookie first-party.
- Keep admin routes dynamic where they read cookies or call the backend; avoid assuming static prerendering semantics.
- Cache the current user lookup per request using React's cache helper.
- Avoid unnecessary re-fetches in the admin shell; pass the user object through the layout.
- Defer heavy UI work behind `Suspense` boundaries where appropriate.
- Plan for shop and admin performance targets defined in the PRD: fast initial load, paginated grids, and responsive layouts.
- **Enhanced**: All management components use optimistic UI updates to provide immediate feedback while maintaining data consistency.
- **New**: Category and coupon managers implement efficient filtering and search algorithms.
- **New**: Order management uses pagination and lazy loading for large datasets.
- **New**: Glass morphism effects use CSS backdrop-filter which may impact performance on older browsers.
- **New**: Refresh button uses React transitions to prevent blocking the main thread during data synchronization.

## Troubleshooting Guide

Common issues and their likely causes:

| Symptom | Likely cause | What to check |
|---|---|---|
| Admin page redirects to login | No valid `hz_session` cookie, expired token, deactivated user, or wrong role | Confirm backend is running, cookie is present, and the user has ADMIN or STAFF role |
| Google sign-in button missing | Google credentials not configured | Check `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` |
| Google sign-in fails | Invalid state, missing code, or failed token verification | Inspect redirect URL parameters and backend logs |
| Admin layout shows loading forever | `requireStaff` called outside `Suspense` or API unreachable | Ensure the guard is inside `Suspense` and `INTERNAL_API_URL` is reachable |
| Sign-out does not clear session | Network failure or stale client state | The button still navigates to login even if the server call fails |
| Environment variable errors at startup | Missing or malformed `.env` values | Review Zod validation output and required variables |
| Product upload fails | Supabase storage not configured or file too large | Check `SUPABASE_STORAGE_*` environment variables and file size limits |
| Product form validation errors | Invalid input format or missing required fields | Check field validation rules and error messages |
| Currency formatting issues | Incorrect paise/rupees conversion | Verify `formatPaise()` and `rupeesToPaise()` usage |
| Product status not updating | Backend API error or invalid status value | Check product status enum and API responses |
| Category operations fail | Category name conflicts or deletion restrictions | Check category uniqueness and product associations |
| Coupon validation errors | Invalid discount type or date format | Verify discount type matches amount fields and date formats |
| Customer search not working | Backend API connectivity issues | Check customer search endpoint and network connectivity |
| Manual order creation fails | Stock validation or customer info validation | Verify stock availability and customer information format |
| Order status updates fail | Network issues or permission problems | Check order permissions and network connectivity |
| Settings save fails | Invalid GSTIN format or threshold range | Verify GSTIN format and threshold values (1-1000) |
| Enquiry status updates fail | Backend API connectivity or validation errors | Check enquiry endpoint and status validation rules |
| **Glass morphism effects not displaying** | Browser compatibility issue | Check browser support for backdrop-filter CSS property |
| **Refresh button not working** | Network connectivity or Next.js router issue | Check network tab and ensure router.refresh() is available |
| **KPI tiles showing incorrect data** | Backend summary API error or stale cache | Check summary API endpoint and clear React cache |
| **Database health indicator offline** | Backend health check failing | Verify database connection and backend service status |

**Section sources**
- [auth-server.ts:28-41](file://frontend/lib/auth-server.ts#L28-L41)
- [auth.routes.ts:120-153](file://backend/src/modules/auth/auth.routes.ts#L120-L153)
- [auth.routes.ts:219-231](file://backend/src/modules/auth/auth.routes.ts#L219-L231)
- [env.ts:78-92](file://backend/src/config/env.ts#L78-L92)
- [admin-chrome.tsx:25-77](file://frontend/components/admin/admin-chrome.tsx#L25-L77)
- [product-manager.tsx:178-200](file://frontend/components/admin/product-manager.tsx#L178-L200)
- [category-manager.tsx:233-261](file://frontend/components/admin/category-manager.tsx#L233-L261)
- [coupon-manager.tsx:111-194](file://frontend/components/admin/coupon-manager.tsx#L111-L194)
- [manual-order-form.tsx:87-139](file://frontend/components/admin/manual-order-form.tsx#L87-L139)
- [settings-form.tsx:34-72](file://frontend/components/admin/settings-form.tsx#L34-L72)
- [admin-enquiries.routes.ts:17-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L17-L46)
- [admin-refresh-button.tsx:1-37](file://frontend/components/admin/admin-refresh-button.tsx#L1-L37)
- [AdminShell.module.css:1-226](file://frontend/components/admin/AdminShell.module.css#L1-L226)

## Conclusion
The Admin Dashboard now provides a secure, role-gated entry point into the Hunterz commerce platform with comprehensive management capabilities across all major business areas. Staff can sign in with email/password or Google, receive a first-party session cookie, and access fully functional management interfaces for products, categories, coupons, customers, orders, enquiries, and settings.

The enhanced management systems represent significant advancements over the previous implementation:

**Category Management**: Complete category organization with real-time product filing, stray category detection, and uncategorised product management.

**Coupon Management**: Comprehensive discount code system with dual discount types, scheduling, usage tracking, and real-time validation.

**Customer Management**: Advanced customer search with multi-field lookup, detailed profiles, and order history tracking.

**Order Management**: Manual order creation with multi-line items, stock reservation, and optimistic status updates.

**Enquiry Management**: Complete enquiry workflow with status tracking, staff communication, and dashboard integration.

**Settings Management**: Centralized store configuration with GST management, store details, and inventory alert thresholds.

**Product Management**: Enhanced product management with real-time validation, image uploads, status management, and Indian Rupees currency formatting.

**Visual Design**: New glass morphism shell architecture with warm charcoal grey theme, frosted glass effects, and consistent UI components.

**Live Telemetry**: Enhanced overview dashboard with real-time KPI tiles, database health monitoring, and refresh functionality.

All components integrate seamlessly with their respective backend APIs, providing robust error handling, optimistic UI updates, and comprehensive validation. The foundation is now solid for additional features like dashboard statistics, reporting, and advanced analytics while maintaining the established authentication and layout contract.

The enhanced admin dashboard transforms the platform from a basic product management tool into a complete business management system with professional visual design, enabling staff to efficiently manage all aspects of the car accessories business without requiring technical expertise or direct database access.