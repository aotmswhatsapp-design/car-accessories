# Backend API Modules

<cite>
**Referenced Files in This Document**
- [app.ts](file://backend/src/app.ts)
- [routes.ts](file://backend/src/routes.ts)
- [server.ts](file://backend/src/server.ts)
- [package.json](file://backend/package.json)
- [env.ts](file://backend/src/config/env.ts)
- [auth.ts](file://backend/src/middleware/auth.ts)
- [rateLimit.ts](file://backend/src/middleware/rateLimit.ts)
- [errorHandler.ts](file://backend/src/middleware/errorHandler.ts)
- [validate.ts](file://backend/src/middleware/validate.ts)
- [auth.routes.ts](file://backend/src/modules/auth/auth.routes.ts)
- [public-products.routes.ts](file://backend/src/modules/products/public-products.routes.ts)
- [orders.routes.ts](file://backend/src/modules/orders/orders.routes.ts)
- [admin-orders.routes.ts](file://backend/src/modules/orders/admin-orders.routes.ts)
- [summary.routes.ts](file://backend/src/modules/admin/summary.routes.ts)
- [categories.routes.ts](file://backend/src/modules/categories/categories.routes.ts)
- [admin-categories.routes.ts](file://backend/src/modules/categories/admin-categories.routes.ts)
- [enquiries.routes.ts](file://backend/src/modules/enquiries/enquiries.routes.ts)
- [admin-enquiries.routes.ts](file://backend/src/modules/enquiries/admin-enquiries.routes.ts)
- [coupons.routes.ts](file://backend/src/modules/coupons/coupons.routes.ts)
- [admin-coupons.routes.ts](file://backend/src/modules/coupons/admin-coupons.routes.ts)
- [customers.service.ts](file://backend/src/modules/customers/customers.service.ts)
- [admin-customers.routes.ts](file://backend/src/modules/customers/admin-customers.routes.ts)
- [settings.routes.ts](file://backend/src/modules/settings/settings.routes.ts)
- [admin-settings.routes.ts](file://backend/src/modules/settings/admin-settings.routes.ts)
- [uploads.routes.ts](file://backend/src/modules/uploads/uploads.routes.ts)
- [schema.prisma](file://backend/prisma/schema.prisma)
- [admin-api.ts](file://frontend/lib/admin-api.ts)
</cite>

## Update Summary
**Changes Made**
- Added documentation for the new `/health` endpoint that provides real-time backend and Prisma database connectivity status
- Updated health check section to include DatabaseHealth type and getDatabaseHealth function from frontend admin API
- Enhanced troubleshooting guide with health endpoint diagnostics
- Updated project structure diagram to reflect the health endpoint integration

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
This document explains the backend API modules for the car accessories application. It covers the Express server setup, middleware pipeline, routing layer, and feature modules such as authentication, products, orders, categories, enquiries, coupons, customers, settings, uploads, and comprehensive admin endpoints. The system now includes enhanced security with rate limiting middleware and role-based access control. A dedicated health endpoint provides real-time backend and Prisma database connectivity status for operational monitoring. The goal is to make the system understandable for both developers and non-technical readers by combining clear explanations with diagrams that map directly to source files.

## Project Structure
The backend is an Express 5 application using TypeScript, Prisma, and Supabase Postgres. Configuration is validated at boot, routes are grouped by domain under modules, and shared concerns (security, validation, error handling) live in middleware. A health endpoint provides liveness and readiness checks with database connectivity verification. The system now features a complete admin panel with dedicated endpoints for managing all business entities and comprehensive operational monitoring capabilities.

```mermaid
graph TB
subgraph "Server"
S["server.ts"]
A["app.ts"]
R["routes.ts"]
end
subgraph "Middleware"
M1["middleware/auth.ts"]
M2["middleware/rateLimit.ts"]
M3["middleware/errorHandler.ts"]
M4["middleware/validate.ts"]
end
subgraph "Public Modules"
D1["modules/auth/auth.routes.ts"]
D2["modules/products/public-products.routes.ts"]
D3["modules/orders/orders.routes.ts"]
D4["modules/categories/categories.routes.ts"]
D5["modules/enquiries/enquiries.routes.ts"]
D6["modules/coupons/coupons.routes.ts"]
D7["modules/settings/settings.routes.ts"]
end
subgraph "Admin Modules"
A1["modules/admin/summary.routes.ts"]
A2["modules/orders/admin-orders.routes.ts"]
A3["modules/categories/admin-categories.routes.ts"]
A4["modules/enquiries/admin-enquiries.routes.ts"]
A5["modules/coupons/admin-coupons.routes.ts"]
A6["modules/customers/admin-customers.routes.ts"]
A7["modules/settings/admin-settings.routes.ts"]
A8["modules/uploads/uploads.routes.ts"]
end
subgraph "Config & DB"
C["config/env.ts"]
P["prisma/schema.prisma"]
H["Health Check (/health)"]
end
S --> A --> R
R --> D1
R --> D2
R --> D3
R --> D4
R --> D5
R --> D6
R --> D7
R --> A1
R --> A2
R --> A3
R --> A4
R --> A5
R --> A6
R --> A7
R --> A8
R --> H
A --> M1
A --> M2
A --> M3
A --> M4
A --> C
D1 --> P
D2 --> P
D3 --> P
D4 --> P
D5 --> P
D6 --> P
D7 --> P
A1 --> P
A2 --> P
A3 --> P
A4 --> P
A5 --> P
A6 --> P
A7 --> P
A8 --> P
H --> P
```

**Diagram sources**
- [server.ts:1-48](file://backend/src/server.ts#L1-L48)
- [app.ts:1-66](file://backend/src/app.ts#L1-L66)
- [routes.ts:1-72](file://backend/src/routes.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [rateLimit.ts:1-80](file://backend/src/middleware/rateLimit.ts#L1-L80)
- [errorHandler.ts:1-117](file://backend/src/middleware/errorHandler.ts#L1-L117)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [public-products.routes.ts:1-78](file://backend/src/modules/products/public-products.routes.ts#L1-L78)
- [orders.routes.ts:1-65](file://backend/src/modules/orders/orders.routes.ts#L1-L65)
- [admin-orders.routes.ts:1-89](file://backend/src/modules/orders/admin-orders.routes.ts#L1-L89)
- [summary.routes.ts:1-182](file://backend/src/modules/admin/summary.routes.ts#L1-L182)
- [categories.routes.ts:1-13](file://backend/src/modules/categories/categories.routes.ts#L1-L13)
- [admin-categories.routes.ts:1-68](file://backend/src/modules/categories/admin-categories.routes.ts#L1-L68)
- [enquiries.routes.ts:1-27](file://backend/src/modules/enquiries/enquiries.routes.ts#L1-L27)
- [admin-enquiries.routes.ts:1-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L1-L46)
- [coupons.routes.ts:1-25](file://backend/src/modules/coupons/coupons.routes.ts#L1-L25)
- [admin-coupons.routes.ts:1-71](file://backend/src/modules/coupons/admin-coupons.routes.ts#L1-L71)
- [admin-customers.routes.ts:1-35](file://backend/src/modules/customers/admin-customers.routes.ts#L1-L35)
- [settings.routes.ts:1-13](file://backend/src/modules/settings/settings.routes.ts#L1-L13)
- [admin-settings.routes.ts:1-24](file://backend/src/modules/settings/admin-settings.routes.ts#L1-L24)
- [uploads.routes.ts:1-110](file://backend/src/modules/uploads/uploads.routes.ts#L1-L110)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)

**Section sources**
- [server.ts:1-48](file://backend/src/server.ts#L1-L48)
- [app.ts:1-66](file://backend/src/app.ts#L1-L66)
- [routes.ts:1-72](file://backend/src/routes.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)

## Core Components
- Server bootstrap and lifecycle management
- Application configuration and environment validation
- Enhanced middleware pipeline (security, logging, session loading, validation, error handling, rate limiting)
- Route registry and health check with database connectivity verification
- Comprehensive feature modules (auth, products, orders, categories, enquiries, coupons, customers, settings, uploads)
- Complete admin panel with role-based access control
- Real-time operational monitoring through health endpoint

Key responsibilities:
- server.ts starts the HTTP server, logs startup info, handles graceful shutdown, and registers global unhandled errors.
- app.ts configures Express with helmet, CORS, cookies, request logger, origin guard, body parsing, session loading, route mounting, and terminal error handlers.
- routes.ts mounts all feature routers and exposes a /health endpoint that probes the database for connectivity status.
- env.ts validates all environment variables at boot and exports flags like production mode and storage availability.
- auth.ts provides session loading, authorization guards, and role-based access control with admin/staff permissions.
- rateLimit.ts implements endpoint-specific rate limiting for login, signup, OAuth, enquiries, orders, and coupon validation.
- errorHandler.ts normalizes all errors into a consistent JSON shape and maps transport/database errors to user-friendly codes.
- validate.ts centralizes Zod-based input validation and coerces parsed data back onto the request.

**Section sources**
- [server.ts:1-48](file://backend/src/server.ts#L1-L48)
- [app.ts:1-66](file://backend/src/app.ts#L1-L66)
- [routes.ts:1-72](file://backend/src/routes.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [rateLimit.ts:1-80](file://backend/src/middleware/rateLimit.ts#L1-L80)
- [errorHandler.ts:1-117](file://backend/src/middleware/errorHandler.ts#L1-L117)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

## Architecture Overview
The API follows a layered architecture with enhanced security and operational monitoring:
- Transport layer: Express server with security and parsing middleware including rate limiting.
- Routing layer: Domain routers mounted under /api/v1 with separate public and admin endpoints, plus a health endpoint.
- Service layer: Module-specific logic (not shown here) accessed via services.
- Data layer: Prisma client over Supabase Postgres with health monitoring.

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "Express App"
participant MW as "Middleware"
participant Router as "Routes"
participant Health as "Health Check"
participant Mod as "Module Router"
participant DB as "Prisma/Postgres"
Client->>App : HTTP Request
App->>MW : helmet, cors, cookieParser, requestLogger, originGuard, loadSession
MW-->>App : Parsed req + optional session
App->>Router : Mount under "/api/v1"
alt Health Check
Router->>Health : GET /health
Health->>DB : SELECT 1
DB-->>Health : Query result or error
Health-->>Router : {ok, service, database, uptimeSeconds, time}
else Feature Request
Router->>Mod : Dispatch to module router (with rate limit if needed)
Mod->>DB : Query or mutation
DB-->>Mod : Result
Mod-->>Router : Response payload
end
Router-->>App : JSON response
App-->>Client : HTTP Response
```

**Diagram sources**
- [app.ts:1-66](file://backend/src/app.ts#L1-L66)
- [routes.ts:1-72](file://backend/src/routes.ts#L1-L72)
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [public-products.routes.ts:1-78](file://backend/src/modules/products/public-products.routes.ts#L1-L78)
- [orders.routes.ts:1-65](file://backend/src/modules/orders/orders.routes.ts#L1-L65)
- [admin-orders.routes.ts:1-89](file://backend/src/modules/orders/admin-orders.routes.ts#L1-L89)
- [categories.routes.ts:1-13](file://backend/src/modules/categories/categories.routes.ts#L1-L13)
- [admin-categories.routes.ts:1-68](file://backend/src/modules/categories/admin-categories.routes.ts#L1-L68)
- [enquiries.routes.ts:1-27](file://backend/src/modules/enquiries/enquiries.routes.ts#L1-L27)
- [admin-enquiries.routes.ts:1-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L1-L46)
- [coupons.routes.ts:1-25](file://backend/src/modules/coupons/coupons.routes.ts#L1-L25)
- [admin-coupons.routes.ts:1-71](file://backend/src/modules/coupons/admin-coupons.routes.ts#L1-L71)
- [admin-customers.routes.ts:1-35](file://backend/src/modules/customers/admin-customers.routes.ts#L1-L35)
- [settings.routes.ts:1-13](file://backend/src/modules/settings/settings.routes.ts#L1-L13)
- [admin-settings.routes.ts:1-24](file://backend/src/modules/settings/admin-settings.routes.ts#L1-L24)
- [uploads.routes.ts:1-110](file://backend/src/modules/uploads/uploads.routes.ts#L1-L110)
- [summary.routes.ts:1-182](file://backend/src/modules/admin/summary.routes.ts#L1-L182)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)

## Detailed Component Analysis

### Health Check Endpoint
Provides real-time backend and Prisma database connectivity status. Returns service information, database state, uptime, and timestamp for operational monitoring.

```mermaid
flowchart TD
Start(["GET /health"]) --> Probe["Execute prisma.$queryRaw SELECT 1"]
Probe --> Success{"Query successful?"}
Success --> |Yes| Up["database = 'up'"]
Success --> |No| Down["database = 'down'<br/>log warning"]
Up --> Response["Return 200 { ok: true, service, database, uptimeSeconds, time }"]
Down --> Response2["Return 503 { ok: false, service, database, uptimeSeconds, time }"]
```

**Diagram sources**
- [routes.ts:28-47](file://backend/src/routes.ts#L28-L47)

**Section sources**
- [routes.ts:28-47](file://backend/src/routes.ts#L28-L47)

### Authentication Module
Handles login, signup, logout, session introspection, and Google OAuth redirect flow. It uses rate limiting, schema validation, and session cookies.

```mermaid
sequenceDiagram
participant UI as "Frontend"
participant Auth as "auth.routes.ts"
participant Svc as "auth.service.ts"
participant DB as "Postgres"
participant Cookie as "Session Cookie"
UI->>Auth : POST /api/v1/auth/login
Auth->>Svc : login({email,password}, meta)
Svc->>DB : Find user, verify password
DB-->>Svc : User + tokenVersion
Svc-->>Auth : {user, tokenVersion}
Auth->>Cookie : setSessionCookie(signSession(...))
Auth-->>UI : {user}
UI->>Auth : GET /api/v1/auth/session
Auth-->>UI : {user : req.account ?? null}
```

**Diagram sources**
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)

**Section sources**
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)

### Products Module (Public Catalogue)
Exposes a read-only catalogue of published products, product detail by slug, and an availability check for cart IDs.

```mermaid
flowchart TD
Start(["GET /products"]) --> Validate["Validate query<br/>category, featured, take"]
Validate --> Query["Find many products<br/>status=PUBLISHED"]
Query --> Map["Map to DTO"]
Map --> Return(["Return { products }"])
Start2(["POST /products/availability"]) --> Validate2["Validate body ids"]
Validate2 --> Check{"ids empty?"}
Check --> |Yes| Empty(["Return { available: [] }"])
Check --> |No| Lookup["Find existing published ids"]
Lookup --> Avail(["Return { available: [...] }"])
Start3(["GET /products/:slug"]) --> Validate3["Validate params slug"]
Validate3 --> Fetch["Find by slug"]
Fetch --> Exists{"Published?"}
Exists --> |No| NotFound(["404 NOT_FOUND"])
Exists --> |Yes| Detail(["Return { product }"])
```

**Diagram sources**
- [public-products.routes.ts:1-78](file://backend/src/modules/products/public-products.routes.ts#L1-L78)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [public-products.routes.ts:1-78](file://backend/src/modules/products/public-products.routes.ts#L1-L78)

### Orders Module (Customer Checkout)
Provides order placement, customer order listing, and lookup by reference code. Requires authentication for write/list endpoints; lookup is public.

```mermaid
sequenceDiagram
participant Shopper as "Shopper"
participant Orders as "orders.routes.ts"
participant Svc as "orders.service.ts"
participant DB as "Postgres"
Shopper->>Orders : POST /api/v1/orders (requireAuth, validate)
Orders->>Svc : placeOrder(input, meta, customerId)
Svc->>DB : Create Order + Items, apply coupon/tax
DB-->>Svc : Persisted order
Svc-->>Orders : {order}
Orders-->>Shopper : 201 {order}
Shopper->>Orders : GET /api/v1/orders (requireAuth, validate)
Orders->>Svc : listOrdersForCustomer(customerId, take)
Svc-->>Orders : {orders}
Orders-->>Shopper : {orders}
Any->>Orders : GET /api/v1/orders/ : code (validate)
Orders->>Svc : getOrderByCode(code)
Svc-->>Orders : {order}
Orders-->>Any : {order}
```

**Diagram sources**
- [orders.routes.ts:1-65](file://backend/src/modules/orders/orders.routes.ts#L1-L65)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [orders.routes.ts:1-65](file://backend/src/modules/orders/orders.routes.ts#L1-L65)

### Admin Orders Management
Staff-facing booking queue management with filtering, manual order creation, and status updates. Supports pagination, search, and date range filtering.

```mermaid
flowchart TD
Start(["GET /admin/orders"]) --> Guard["adminOnly + validate"]
Guard --> Filter["Apply filters:<br/>status, q, from, to,<br/>sort, page, perPage"]
Filter --> Query["listOrders(query)"]
Query --> Paginate["Add pages metadata"]
Paginate --> Return(["Return { orders, total, pages }"])
Start2(["POST /admin/orders"]) --> Manual["createManualOrder(input, staffId, meta)"]
Manual --> Created(["Return 201 { order }"])
Start3(["PATCH /admin/orders/:id"]) --> Update["updateOrderDetails(id, input, staffId, meta)"]
Update --> Updated(["Return { order }"])
```

**Diagram sources**
- [admin-orders.routes.ts:1-89](file://backend/src/modules/orders/admin-orders.routes.ts#L1-L89)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [admin-orders.routes.ts:1-89](file://backend/src/modules/orders/admin-orders.routes.ts#L1-L89)

### Categories Module (Public List)
Returns the category list used by storefront filters and admin forms.

```mermaid
sequenceDiagram
participant Client as "Client"
participant Cat as "categories.routes.ts"
participant Svc as "categories.service.ts"
participant DB as "Postgres"
Client->>Cat : GET /api/v1/categories
Cat->>Svc : listCategories()
Svc->>DB : Read categories
DB-->>Svc : Categories
Svc-->>Cat : Categories
Cat-->>Client : { categories }
```

**Diagram sources**
- [categories.routes.ts:1-13](file://backend/src/modules/categories/categories.routes.ts#L1-L13)

**Section sources**
- [categories.routes.ts:1-13](file://backend/src/modules/categories/categories.routes.ts#L1-L13)

### Admin Categories Management
Full CRUD operations for category management. Used to maintain the product categorization system.

```mermaid
flowchart TD
Start(["GET /admin/categories"]) --> Guard["adminOnly"]
Guard --> List["listCategories()"]
List --> Return(["Return { categories }"])
Start2(["POST /admin/categories"]) --> Create["createCategory(input)"]
Create --> Created(["Return 201 { category }"])
Start3(["PATCH /admin/categories/:id"]) --> Update["updateCategory(id, input, staffId, meta)"]
Update --> Updated(["Return { category }"])
Start4(["DELETE /admin/categories/:id"]) --> Delete["deleteCategory(id, staffId, meta)"]
Delete --> Deleted(["Return 204"])
```

**Diagram sources**
- [admin-categories.routes.ts:1-68](file://backend/src/modules/categories/admin-categories.routes.ts#L1-L68)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [admin-categories.routes.ts:1-68](file://backend/src/modules/categories/admin-categories.routes.ts#L1-L68)

### Enquiries Module (Public Intake)
Accepts landing-page enquiries without authentication, protected by per-IP rate limiting and strict validation.

```mermaid
sequenceDiagram
participant Visitor as "Visitor"
participant Enq as "enquiries.routes.ts"
participant Svc as "enquiries.service.ts"
participant DB as "Postgres"
Visitor->>Enq : POST /api/v1/enquiries (rate limit, validate)
Enq->>Svc : createEnquiry(input, meta)
Svc->>DB : Insert enquiry
DB-->>Svc : Created id
Svc-->>Enq : {id}
Enq-->>Visitor : 201 {id}
```

**Diagram sources**
- [enquiries.routes.ts:1-27](file://backend/src/modules/enquiries/enquiries.routes.ts#L1-L27)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [enquiries.routes.ts:1-27](file://backend/src/modules/enquiries/enquiries.routes.ts#L1-L27)

### Admin Enquiries Management
Staff-facing inbox for managing landing-page form submissions with status updates and filtering.

```mermaid
flowchart TD
Start(["GET /admin/enquiries"]) --> Guard["adminOnly + validate"]
Guard --> Filter["Apply status filter and take limit"]
Filter --> List["listEnquiries(query)"]
List --> Return(["Return { enquiries }"])
Start2(["PATCH /admin/enquiries/:id"]) --> Update["updateEnquiry(id, input, staffId, meta)"]
Update --> Updated(["Return { enquiry }"])
```

**Diagram sources**
- [admin-enquiries.routes.ts:1-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L1-L46)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [admin-enquiries.routes.ts:1-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L1-L46)

### Coupons Module (Cart Preview)
Validates a coupon code against a base amount and returns the discount preview. Actual pricing is recomputed on order creation.

```mermaid
sequenceDiagram
participant Cart as "Cart UI"
participant Coup as "coupons.routes.ts"
participant Svc as "coupons.service.ts"
participant DB as "Postgres"
Cart->>Coup : POST /api/v1/coupons/validate (rate limit, validate)
Coup->>Svc : priceCoupon(code, base)
Svc->>DB : Read coupon rules
DB-->>Svc : Coupon details
Svc-->>Coup : {code, description, discount}
Coup-->>Cart : { coupon }
```

**Diagram sources**
- [coupons.routes.ts:1-25](file://backend/src/modules/coupons/coupons.routes.ts#L1-L25)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [coupons.routes.ts:1-25](file://backend/src/modules/coupons/coupons.routes.ts#L1-L25)

### Admin Coupons Management
Complete CRUD operations for discount code management with validation and audit trail.

```mermaid
flowchart TD
Start(["GET /admin/coupons"]) --> Guard["adminOnly + validate"]
Guard --> List["listCoupons(take)"]
List --> Return(["Return { coupons }"])
Start2(["POST /admin/coupons"]) --> Create["createCoupon(input, staffId, meta)"]
Create --> Created(["Return 201 { coupon }"])
Start3(["PATCH /admin/coupons/:id"]) --> Update["updateCoupon(id, input, staffId, meta)"]
Update --> Updated(["Return { coupon }"])
Start4(["DELETE /admin/coupons/:id"]) --> Delete["deleteCoupon(id, staffId, meta)"]
Delete --> Deleted(["Return 204"])
```

**Diagram sources**
- [admin-coupons.routes.ts:1-71](file://backend/src/modules/coupons/admin-coupons.routes.ts#L1-L71)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [admin-coupons.routes.ts:1-71](file://backend/src/modules/coupons/admin-coupons.routes.ts#L1-L71)

### Customer Management Module
Read-only customer directory built from activity across accounts, bookings, and enquiries. Normalizes phone numbers and merges walk-in customers with registered accounts.

```mermaid
flowchart TD
Start(["GET /admin/customers"]) --> Guard["adminOnly + validate"]
Guard --> Gather["Parallel queries:<br/>users, orders, enquiries"]
Gather --> Merge["Merge into buckets by normalized phone"]
Merge --> Filter["Apply search filter and pagination"]
Filter --> Sort["Sort by activity date"]
Sort --> Return(["Return { customers, total, pages }"])
Start2(["GET /admin/customers/:id"]) --> Detail["getCustomer(id)"]
Detail --> Stats["Calculate stats and fetch related data"]
Stats --> Return2(["Return { customer, stats, orders, enquiries }"])
```

**Diagram sources**
- [admin-customers.routes.ts:1-35](file://backend/src/modules/customers/admin-customers.routes.ts#L1-L35)
- [customers.service.ts:1-410](file://backend/src/modules/customers/customers.service.ts#L1-L410)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [admin-customers.routes.ts:1-35](file://backend/src/modules/customers/admin-customers.routes.ts#L1-L35)
- [customers.service.ts:1-410](file://backend/src/modules/customers/customers.service.ts#L1-L410)

### Settings Module (Public Storefront)
Provides GST rate information for the storefront cart. Store details remain in the admin response.

```mermaid
sequenceDiagram
participant Storefront as "Storefront"
participant Settings as "settings.routes.ts"
participant Svc as "settings.service.ts"
participant DB as "Postgres"
Storefront->>Settings : GET /api/v1/settings/storefront
Settings->>Svc : getStorefrontSettings()
Svc->>DB : Read GST settings
DB-->>Svc : Settings
Svc-->>Settings : Storefront settings
Settings-->>Storefront : { gstRate }
```

**Diagram sources**
- [settings.routes.ts:1-13](file://backend/src/modules/settings/settings.routes.ts#L1-L13)

**Section sources**
- [settings.routes.ts:1-13](file://backend/src/modules/settings/settings.routes.ts#L1-L13)

### Admin Settings Management
GST and store details management. Editing these changes what every future cart charges.

```mermaid
flowchart TD
Start(["GET /admin/settings"]) --> Guard["adminOnly"]
Guard --> Get["getSettings()"]
Get --> Return(["Return { inventory, gstRate }"])
Start2(["PATCH /admin/settings"]) --> Update["updateSettings(input, staffId, meta)"]
Update --> Updated(["Return updated settings"])
```

**Diagram sources**
- [admin-settings.routes.ts:1-24](file://backend/src/modules/settings/admin-settings.routes.ts#L1-L24)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [admin-settings.routes.ts:1-24](file://backend/src/modules/settings/admin-settings.routes.ts#L1-L24)

### File Upload Module
Admin media pipeline for product images. Files never touch local disk: multer buffers them in memory, optimizeAndStore re-encodes to WebP (main + thumbnail), and only the resulting Supabase paths reach the client.

```mermaid
flowchart TD
Start(["POST /admin/uploads"]) --> Guard["adminOnly + validate"]
Guard --> Multer["multer.memoryStorage()<br/>limit: MAX_FILES"]
Multer --> Validate["Validate folder parameter"]
Validate --> Process["optimizeAndStore(file.buffer, { folder })"]
Process --> Success(["Return 201 { images }"])
Start2(["DELETE /admin/uploads"]) --> Guard2["adminOnly + validate"]
Guard2 --> Remove["removeStoredImage(path)"]
Remove --> Thumb["Remove thumbnail if exists"]
Thumb --> Deleted(["Return 204"])
```

**Diagram sources**
- [uploads.routes.ts:1-110](file://backend/src/modules/uploads/uploads.routes.ts#L1-L110)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [uploads.routes.ts:1-110](file://backend/src/modules/uploads/uploads.routes.ts#L1-L110)

### Admin Summary Module
Aggregates counts and values across products, enquiries, orders, and inventory for the dashboard. Supports time ranges and low-stock alerts.

```mermaid
flowchart TD
Start(["GET /admin/summary?range"]) --> Guard["adminOnly + validate range"]
Guard --> Compute["Compute range start (IST-aware)"]
Compute --> Gather["Parallel queries:<br/>product/enquiry/order groups,<br/>booked value, stock counts,<br/>low stock items, period totals"]
Gather --> Assemble["Assemble response:<br/>products, enquiries, orders,<br/>inventory, period metrics"]
Assemble --> End(["Return JSON"])
```

**Diagram sources**
- [summary.routes.ts:1-182](file://backend/src/modules/admin/summary.routes.ts#L1-L182)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)

**Section sources**
- [summary.routes.ts:1-182](file://backend/src/modules/admin/summary.routes.ts#L1-L182)

### Frontend Admin API Integration
The frontend admin API includes the DatabaseHealth type and getDatabaseHealth function for consuming the health endpoint. This enables the admin interface to display real-time backend and database connectivity status.

```mermaid
sequenceDiagram
participant AdminUI as "Admin Interface"
participant AdminAPI as "admin-api.ts"
participant Backend as "Backend /health"
participant DB as "Prisma/Postgres"
AdminUI->>AdminAPI : getDatabaseHealth()
AdminAPI->>Backend : GET /health
Backend->>DB : SELECT 1
DB-->>Backend : Query result
Backend-->>AdminAPI : {ok, service, database, uptimeSeconds, time}
AdminAPI-->>AdminUI : DatabaseHealth object
```

**Diagram sources**
- [admin-api.ts:155-167](file://frontend/lib/admin-api.ts#L155-L167)
- [routes.ts:28-47](file://backend/src/routes.ts#L28-L47)

**Section sources**
- [admin-api.ts:155-167](file://frontend/lib/admin-api.ts#L155-L167)

### Database Schema Overview
The Prisma schema defines core entities including users, roles, products, orders, order items, categories, coupons, enquiries, settings, audit log, and OAuth accounts. Money is stored as integer paise to avoid floating-point rounding issues.

```mermaid
erDiagram
USER {
string id PK
string email UK
string name
string phone
enum role
boolean isActive
int tokenVersion
datetime createdAt
datetime updatedAt
}
OAUTH_ACCOUNT {
string id PK
string userId FK
enum provider
string providerAccountId
string email
datetime createdAt
}
SETTING {
string key PK
json value
datetime updatedAt
}
AUDIT_LOG {
string id PK
string userId FK
string action
string ip
string userAgent
json meta
datetime createdAt
}
CATEGORY {
string id PK
string name UK
string slug UK
int sortOrder
datetime createdAt
datetime updatedAt
}
PRODUCT {
string id PK
string slug UK
string name
string category
int price
int fittingCharge
int stock
boolean trackStock
string[] images
enum status
boolean featured
string createdById FK
datetime createdAt
datetime updatedAt
}
COUPON {
string id PK
string code UK
string description
enum type
int percentOff
int amountOff
int minSubtotal
int maxRedemptions
int usedCount
datetime startsAt
datetime expiresAt
boolean active
datetime createdAt
datetime updatedAt
}
ORDER {
string id PK
string code UK
string name
string phone
string email
string vehicle
string notes
string internalNotes
int subtotal
int fitting
string couponCode
int discount
int taxRate
int tax
int total
enum status
boolean stockReduced
string handledById FK
string userId FK
datetime createdAt
datetime updatedAt
}
ORDER_ITEM {
string id PK
string orderId FK
string productId FK
string name
string image
int price
int fittingCharge
int quantity
boolean stockCounted
}
ENQUIRY {
string id PK
string name
string phone
string email
string vehicle
string service
string requirement
string source
enum status
string notes
string handledById FK
datetime contactedAt
datetime createdAt
datetime updatedAt
}
USER ||--o{ OAUTH_ACCOUNT : "has"
USER ||--o{ PRODUCT : "creates"
USER ||--o{ ENQUIRY : "handles"
USER ||--o{ ORDER : "handles"
USER ||--o{ ORDER : "places"
PRODUCT ||--o{ ORDER_ITEM : "contains"
ORDER ||--o{ ORDER_ITEM : "contains"
```

**Diagram sources**
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)

## Dependency Analysis
High-level dependencies between components:
- server.ts depends on app.ts and config/env.ts.
- app.ts wires middleware and mounts routes.ts.
- routes.ts imports all module routers and the Prisma client.
- Module routers depend on middleware (auth, validate, rateLimit), services, and Prisma.
- Environment flags gate features like Google sign-in and storage.

```mermaid
graph LR
Server["server.ts"] --> App["app.ts"]
App --> Routes["routes.ts"]
Routes --> AuthR["auth.routes.ts"]
Routes --> ProdR["public-products.routes.ts"]
Routes --> OrdR["orders.routes.ts"]
Routes --> AdminOrdR["admin-orders.routes.ts"]
Routes --> CatR["categories.routes.ts"]
Routes --> AdminCatR["admin-categories.routes.ts"]
Routes --> EnqR["enquiries.routes.ts"]
Routes --> AdminEnqR["admin-enquiries.routes.ts"]
Routes --> CoupR["coupons.routes.ts"]
Routes --> AdminCoupR["admin-coupons.routes.ts"]
Routes --> AdminCustR["admin-customers.routes.ts"]
Routes --> SetR["settings.routes.ts"]
Routes --> AdminSetR["admin-settings.routes.ts"]
Routes --> UploadR["uploads.routes.ts"]
Routes --> SumR["summary.routes.ts"]
Routes --> Health["Health Check"]
App --> Env["config/env.ts"]
Routes --> Prisma["Prisma Client"]
AuthR --> AuthM["middleware/auth.ts"]
ProdR --> ValM["middleware/validate.ts"]
OrdR --> ValM
EnqR --> ValM
CoupR --> ValM
SumR --> AuthM
SumR --> ValM
AdminOrdR --> AuthM
AdminCatR --> AuthM
AdminEnqR --> AuthM
AdminCoupR --> AuthM
AdminCustR --> AuthM
AdminSetR --> AuthM
UploadR --> AuthM
Health --> Prisma
```

**Diagram sources**
- [server.ts:1-48](file://backend/src/server.ts#L1-L48)
- [app.ts:1-66](file://backend/src/app.ts#L1-L66)
- [routes.ts:1-72](file://backend/src/routes.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [rateLimit.ts:1-80](file://backend/src/middleware/rateLimit.ts#L1-L80)
- [validate.ts:1-46](file://backend/src/middleware/validate.ts#L1-L46)
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [public-products.routes.ts:1-78](file://backend/src/modules/products/public-products.routes.ts#L1-L78)
- [orders.routes.ts:1-65](file://backend/src/modules/orders/orders.routes.ts#L1-L65)
- [admin-orders.routes.ts:1-89](file://backend/src/modules/orders/admin-orders.routes.ts#L1-L89)
- [categories.routes.ts:1-13](file://backend/src/modules/categories/categories.routes.ts#L1-L13)
- [admin-categories.routes.ts:1-68](file://backend/src/modules/categories/admin-categories.routes.ts#L1-L68)
- [enquiries.routes.ts:1-27](file://backend/src/modules/enquiries/enquiries.routes.ts#L1-L27)
- [admin-enquiries.routes.ts:1-46](file://backend/src/modules/enquiries/admin-enquiries.routes.ts#L1-L46)
- [coupons.routes.ts:1-25](file://backend/src/modules/coupons/coupons.routes.ts#L1-L25)
- [admin-coupons.routes.ts:1-71](file://backend/src/modules/coupons/admin-coupons.routes.ts#L1-L71)
- [admin-customers.routes.ts:1-35](file://backend/src/modules/customers/admin-customers.routes.ts#L1-L35)
- [settings.routes.ts:1-13](file://backend/src/modules/settings/settings.routes.ts#L1-L13)
- [admin-settings.routes.ts:1-24](file://backend/src/modules/settings/admin-settings.routes.ts#L1-L24)
- [uploads.routes.ts:1-110](file://backend/src/modules/uploads/uploads.routes.ts#L1-L110)
- [summary.routes.ts:1-182](file://backend/src/modules/admin/summary.routes.ts#L1-L182)

**Section sources**
- [server.ts:1-48](file://backend/src/server.ts#L1-L48)
- [app.ts:1-66](file://backend/src/app.ts#L1-L66)
- [routes.ts:1-72](file://backend/src/routes.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)

## Performance Considerations
- Health endpoint performs a lightweight database probe to report readiness.
- Parallel aggregation in admin summary reduces round trips for dashboard metrics.
- Validation middleware coerces inputs once, avoiding repeated parsing downstream.
- Rate limiting protects sensitive endpoints (login, signup, OAuth, enquiries, coupons, orders).
- Body size limits prevent oversized payloads from consuming resources.
- Session verification re-checks the database to revoke access immediately when needed.
- Customer directory uses in-memory merging for efficient phone number normalization and deduplication.
- File uploads buffer in memory and process batch operations atomically to prevent orphaned files.

## Troubleshooting Guide
Common error mappings and diagnostics:
- Invalid JSON or unsupported encoding returns explicit codes and messages.
- File upload limits surface as structured errors with descriptive messages.
- Unique constraint violations return 409 with a human-readable message.
- Missing records return 404 with a consistent error shape.
- Unhandled exceptions are logged and return a safe message in production.
- Use /api/v1/health to confirm service and database reachability.

Operational tips:
- Verify environment variables at boot; invalid configuration exits early with clear messages.
- Ensure CORS_ORIGINS includes your frontend URL.
- Confirm JWT_SECRET meets minimum length requirements.
- For Google sign-in failures, check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET presence and validity.
- Check rate limiting headers when debugging throttling issues.
- Verify trust proxy configuration for correct IP resolution behind proxies.
- Monitor the health endpoint response for database connectivity issues - a 503 status indicates database problems while the service itself is running.
- Use the DatabaseHealth type from the frontend admin API to programmatically check backend status in admin interfaces.

**Section sources**
- [errorHandler.ts:1-117](file://backend/src/middleware/errorHandler.ts#L1-L117)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [routes.ts:1-72](file://backend/src/routes.ts#L1-L72)
- [rateLimit.ts:1-80](file://backend/src/middleware/rateLimit.ts#L1-L80)
- [admin-api.ts:155-167](file://frontend/lib/admin-api.ts#L155-L167)

## Conclusion
The backend API is organized around clear separation of concerns: secure transport, robust middleware with rate limiting, modular feature routers with comprehensive admin capabilities, and a well-defined data model. Consistent validation and error handling simplify client integration, while health checks and structured logs aid operations. The enhanced security model with role-based access control and endpoint-specific rate limiting provides protection against abuse while maintaining performance. The addition of the health endpoint with real-time database connectivity monitoring provides critical operational visibility for administrators. The design supports extensibility for future features such as payments and advanced analytics.