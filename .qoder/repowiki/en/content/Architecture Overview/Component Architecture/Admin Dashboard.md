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
</cite>

## Update Summary
**Changes Made**   
- Added comprehensive Product Manager component documentation with real-time form validation
- Updated Products section to reflect new product management capabilities
- Added image upload functionality documentation
- Enhanced status management features (Draft/Published/Archived)
- Added Indian Rupees currency formatting documentation
- Integrated optimistic UI updates and backend API integration
- Updated navigation to show Products as fully functional rather than placeholder

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Product Management System](#product-management-system)
7. [Dependency Analysis](#dependency-analysis)
8. [Performance Considerations](#performance-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document explains the current Admin Dashboard implementation for the Hunterz Car Accessories platform. The dashboard is a staff-only Next.js shell backed by an Express API with Prisma, Supabase Postgres, and Supabase Storage. At this stage, the admin panel provides authentication, session handling, role checks, and a comprehensive product management system with real-time form validation, image uploads, and status management.

The PRD defines the long-term goal: let staff manage products, categories, orders, stock, and store settings without touching code or the database directly, while customers browse a shop, pay through Razorpay, and collect fitted orders at the store.

**Section sources**
- [PRD.md:10-79](file://docs/PRD.md#L10-L79)
- [PRD.md:80-141](file://docs/PRD.md#L80-L141)

## Project Structure
The repository is split into two main parts relevant to the admin dashboard:

- Frontend (`frontend/`): A Next.js application that renders marketing pages, customer auth, and the protected `/admin` route group with full product management capabilities.
- Backend (`backend/`): An Express service exposing `/api/v1`, including authentication, uploads, and complete product/order endpoints.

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
- Products navigation is now fully functional with comprehensive CRUD operations.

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
| Admin chrome | Sidebar, logo, user badge, sign out, navigation | Implemented |
| Admin login page | Staff sign-in UI with allowed roles | Implemented |
| Auth form | Email/password and Google sign-in flow | Implemented |
| Auth shell | Shared branded frame for sign-in surfaces | Implemented |
| Sign-out button | Clears session and navigates back to login | Implemented |
| Product manager | Full product CRUD with validation, uploads, status management | **Enhanced** |
| API client | Normalised fetch wrapper and error type | Implemented |
| Server auth helper | Fetches current user and enforces staff role | Implemented |
| Backend auth routes | Login, signup, logout, session, Google OAuth | Implemented |
| Backend auth service | Password hashing, audit logging, Google linking | Implemented |
| Backend middleware | Session loading, auth, role guards | Implemented |
| Token helpers | JWT signing, verification, cookie options | Implemented |
| Environment config | Zod-validated configuration and feature flags | Implemented |
| Data model | Users, OAuth accounts, settings, audit log | Implemented |

**Section sources**
- [layout.tsx:1-38](file://frontend/app/admin/(protected)/layout.tsx#L1-L38)
- [admin-chrome.tsx:88-204](file://frontend/components/admin/admin-chrome.tsx#L88-L204)
- [login page.tsx:1-47](file://frontend/app/admin/login/page.tsx#L1-L47)
- [auth-form.tsx:16-118](file://frontend/components/auth/auth-form.tsx#L16-L118)
- [auth-shell.tsx:16-145](file://frontend/components/auth/auth-shell.tsx#L16-L145)
- [sign-out-button.tsx:9-48](file://frontend/components/admin/sign-out-button.tsx#L9-L48)
- [product-manager.tsx:1-514](file://frontend/components/admin/product-manager.tsx#L1-L514)
- [api.ts:7-97](file://frontend/lib/api.ts#L7-L97)
- [auth-server.ts:7-53](file://frontend/lib/auth-server.ts#L7-L53)
- [auth.routes.ts:26-109](file://backend/src/modules/auth/auth.routes.ts#L26-L109)
- [auth.service.ts:9-96](file://backend/src/modules/auth/auth.service.ts#L9-L96)
- [auth.ts:7-71](file://backend/src/middleware/auth.ts#L7-L71)
- [tokens.ts:7-72](file://backend/src/lib/tokens.ts#L7-L72)
- [env.ts:4-108](file://backend/src/config/env.ts#L4-L108)
- [schema.prisma:22-93](file://backend/prisma/schema.prisma#L22-L93)

## Architecture Overview
The admin dashboard follows a layered architecture:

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
Next-->>Visitor : Render AdminChrome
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

**Section sources**
- [tokens.ts:18-72](file://backend/src/lib/tokens.ts#L18-L72)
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

**Section sources**
- [layout.tsx:5-23](file://frontend/app/admin/(protected)/layout.tsx#L5-L23)
- [auth-server.ts:44-53](file://frontend/lib/auth-server.ts#L44-L53)

### Admin Chrome Shell
`AdminChrome` provides the sidebar, branding, user badge, role label, sign-out control, and navigation items. It assumes the user is already validated as staff.

Key responsibilities:
- Display the active "Overview" link.
- Show Products, Orders, Categories, and Settings as functional navigation items.
- Render the logged-in user's name, email, and role.
- Provide a link back to the storefront.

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
- [auth.ts:7-71](file://backend/src/middleware/auth.ts#L7-L71)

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
- [product-manager.tsx:83-87](file://frontend/components/admin/product-manager.tsx#L83-L87)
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
AdminChrome --> ProductManager["Product Manager"]
ProductManager --> ProductAPI["Product API"]
ProductAPI --> ProductService["Product Service"]
ProductService --> Storage["Supabase Storage"]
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
- [product-manager.tsx:1-514](file://frontend/components/admin/product-manager.tsx#L1-L514)

Coupling observations:
- The frontend admin layout is tightly coupled to `requireStaff` and `AdminChrome`.
- The backend auth routes depend on environment configuration, rate limiting, validation, and token helpers.
- The auth service depends on Prisma and the logger but isolates business rules from HTTP concerns.
- The admin chrome is intentionally decoupled from data fetching; it receives a validated user object.
- **Enhanced**: Product Manager is now fully integrated with backend product APIs and Supabase storage.

Potential risks:
- If the backend is unreachable, server components treat the user as signed out rather than crashing the route.
- If Google credentials are missing, the Google button is hidden, but the rest of the auth flow remains usable.
- **Updated**: Product management features are now fully functional, eliminating placeholder navigation issues.

**Section sources**
- [auth-server.ts:28-41](file://frontend/lib/auth-server.ts#L28-L41)
- [auth.routes.ts:120-153](file://backend/src/modules/auth/auth.routes.ts#L120-L153)
- [admin-chrome.tsx:25-77](file://frontend/components/admin/admin-chrome.tsx#L25-L77)
- [product-manager.tsx:1-514](file://frontend/components/admin/product-manager.tsx#L1-L514)

## Performance Considerations
Current performance considerations for the admin dashboard:

- Use the existing Next.js rewrite so the browser sends one origin request and keeps the session cookie first-party.
- Keep admin routes dynamic where they read cookies or call the backend; avoid assuming static prerendering semantics.
- Cache the current user lookup per request using React's cache helper.
- Avoid unnecessary re-fetches in the admin shell; pass the user object through the layout.
- Defer heavy UI work behind `Suspense` boundaries where appropriate.
- Plan for shop and admin performance targets defined in the PRD: fast initial load, paginated grids, and responsive layouts.
- **Enhanced**: Product manager uses optimistic UI updates to provide immediate feedback while maintaining data consistency.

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

**Section sources**
- [auth-server.ts:28-41](file://frontend/lib/auth-server.ts#L28-L41)
- [auth.routes.ts:120-153](file://backend/src/modules/auth/auth.routes.ts#L120-L153)
- [auth.routes.ts:219-231](file://backend/src/modules/auth/auth.routes.ts#L219-L231)
- [env.ts:78-92](file://backend/src/config/env.ts#L78-L92)
- [admin-chrome.tsx:25-77](file://frontend/components/admin/admin-chrome.tsx#L25-L77)
- [product-manager.tsx:178-200](file://frontend/components/admin/product-manager.tsx#L178-L200)

## Conclusion
The Admin Dashboard now provides a secure, role-gated entry point into the Hunterz commerce platform with comprehensive product management capabilities. Staff can sign in with email/password or Google, receive a first-party session cookie, and access a fully functional product management system with real-time validation, image uploads, status management, and Indian Rupees currency formatting.

The enhanced Product Manager component represents a significant advancement over the previous placeholder implementation, providing:
- Complete CRUD operations for products
- Real-time form validation with immediate feedback
- Image upload capabilities with Supabase storage integration
- Three-state product status management (Draft/Published/Archived)
- Proper Indian Rupees currency handling
- Optimistic UI updates for improved user experience
- Seamless backend API integration

The backend validates environment configuration, manages sessions, audits authentication events, supports Google OAuth, and provides robust product management APIs. The next steps align with the PRD: implement category management, order lifecycle management, invoices, and dashboard statistics. The foundation is now solid for adding those capabilities without changing the authentication and layout contract.