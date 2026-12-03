# Product Management System

<cite>
**Referenced Files in This Document**
- [PRD.md](file://docs/PRD.md)
- [package.json (backend)](file://backend/package.json)
- [package.json (frontend)](file://frontend/package.json)
- [app.ts](file://backend/src/app.ts)
- [routes.ts](file://backend/src/routes.ts)
- [schema.prisma](file://backend/prisma/schema.prisma)
- [products.routes.ts](file://backend/src/modules/products/products.routes.ts)
- [admin-products.routes.ts](file://backend/src/modules/products/admin-products.routes.ts)
- [public-products.routes.ts](file://backend/src/modules/products/public-products.routes.ts)
- [products.service.ts](file://backend/src/modules/products/products.service.ts)
- [orders.routes.ts](file://backend/src/modules/orders/orders.routes.ts)
- [orders.service.ts](file://backend/src/modules/orders/orders.service.ts)
- [auth.ts](file://backend/src/middleware/auth.ts)
- [layout.tsx (admin protected layout)](file://frontend/app/admin/(protected)/layout.tsx)
- [api.ts](file://frontend/lib/api.ts)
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
This document describes the product management system for Hunterz Car Accessories, an e-commerce extension to an existing marketing site. The system adds a staff-managed product catalogue, public shop browsing, cart and checkout, order lifecycle management, and admin controls. It is implemented as a Next.js frontend communicating with an Express backend that persists data in Supabase Postgres through Prisma.

The product management surface includes:
- Public product listing and detail endpoints used by the storefront.
- Admin product creation, update, bulk actions, and deletion.
- Order placement with server-side pricing and stock validation.
- Session-based authentication and role-gated admin access.

**Section sources**
- [PRD.md:10-58](file://docs/PRD.md#L10-L58)
- [PRD.md:80-156](file://docs/PRD.md#L80-L156)

## Project Structure
The repository contains two main services:

- Frontend: Next.js 16 application providing marketing pages, storefront, cart, and admin panel.
- Backend: Express 5 API serving JSON, handling authentication, products, orders, categories, coupons, settings, and uploads.

```mermaid
graph TB
subgraph "Frontend"
FE_App["Next.js App<br/>Marketing + Storefront + Admin"]
FE_API["lib/api.ts<br/>Typed fetch wrapper"]
FE_AdminLayout["Admin Protected Layout"]
end
subgraph "Backend"
BE_App["Express App<br/>Middleware + Routes"]
BE_Routes["Route Registry"]
BE_Products["Products Module"]
BE_Orders["Orders Module"]
BE_Auth["Auth Middleware"]
DB["Supabase Postgres"]
end
FE_App --> FE_API
FE_AdminLayout --> FE_API
FE_API --> BE_Routes
BE_Routes --> BE_Products
BE_Routes --> BE_Orders
BE_Routes --> BE_Auth
BE_Products --> DB
BE_Orders --> DB
BE_Auth --> DB
```

**Diagram sources**
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [routes.ts:25-84](file://backend/src/routes.ts#L25-L84)
- [api.ts:33-114](file://frontend/lib/api.ts#L33-L114)
- [layout.tsx (admin protected layout):11-23](file://frontend/app/admin/(protected)/layout.tsx#L11-L23)

**Section sources**
- [package.json (backend):1-50](file://backend/package.json#L1-L50)
- [package.json (frontend):1-37](file://frontend/package.json#L1-L37)
- [PRD.md:117-142](file://docs/PRD.md#L117-L142)

## Core Components
- Product module: public catalogue endpoints, admin CRUD, slug generation, DTO mapping, and bulk operations.
- Orders module: place order, list customer orders, lookup by code, admin listing, status transitions, and stock holding/release.
- Authentication middleware: session loading, authorization checks, and role guards.
- Application assembly: Express setup, middleware ordering, route mounting, error handling.
- Data model: Prisma schema defining users, products, orders, items, categories, and related entities.

Key responsibilities:
- Products expose only published rows publicly; admin routes require authenticated staff.
- Orders validate prices and stock server-side and snapshot item details at purchase time.
- Auth middleware validates sessions against the database and attaches user context.

**Section sources**
- [products.routes.ts:89-231](file://backend/src/modules/products/products.routes.ts#L89-L231)
- [admin-products.routes.ts:32-150](file://backend/src/modules/products/admin-products.routes.ts#L32-L150)
- [public-products.routes.ts:11-78](file://backend/src/modules/products/public-products.routes.ts#L11-L78)
- [products.service.ts:15-313](file://backend/src/modules/products/products.service.ts#L15-L313)
- [orders.routes.ts:19-65](file://backend/src/modules/orders/orders.routes.ts#L19-L65)
- [orders.service.ts:15-616](file://backend/src/modules/orders/orders.service.ts#L15-L616)
- [auth.ts:20-93](file://backend/src/middleware/auth.ts#L20-L93)
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)

## Architecture Overview
The system follows a layered architecture:
- Frontend communicates with the backend via `/api/v1` rewrites.
- Backend mounts routers under `/api/v1`, applies security and logging middleware, and delegates to feature modules.
- Feature modules use Prisma to interact with Postgres.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js App"
participant API as "Express /api/v1"
participant Products as "Products Router"
participant Orders as "Orders Router"
participant DB as "Postgres"
Browser->>Next : Request /shop or /admin/*
Next->>API : GET /api/v1/products?category=...
API->>Products : Route GET /products
Products->>DB : Query PUBLISHED products
DB-->>Products : Rows
Products-->>API : { products }
API-->>Next : JSON response
Next-->>Browser : Render storefront
Browser->>Next : POST /api/v1/orders
Next->>API : POST /orders
API->>Orders : Validate + Place Order
Orders->>DB : Create Order + Items (transaction)
DB-->>Orders : Created order
Orders-->>API : { order }
API-->>Next : 201 JSON
Next-->>Browser : Redirect to order page
```

**Diagram sources**
- [routes.ts:53-84](file://backend/src/routes.ts#L53-L84)
- [products.routes.ts:95-121](file://backend/src/modules/products/products.routes.ts#L95-L121)
- [orders.routes.ts:21-65](file://backend/src/modules/orders/orders.routes.ts#L21-L65)
- [orders.service.ts:116-230](file://backend/src/modules/orders/orders.service.ts#L116-L230)

## Detailed Component Analysis

### Product Management
Public endpoints serve only published products with filtering and pagination. Admin endpoints provide full CRUD, slug uniqueness, and bulk actions. Services handle DTO mapping, slug generation, category auto-creation, and audit logging.

```mermaid
classDiagram
class ProductsRouter {
+GET "/"
+GET "/ : slug"
}
class AdminProductsRouter {
+GET "/"
+POST "/"
+PATCH("/ : id")
+DELETE("/ : id")
+POST("/bulk")
+POST("/bulk-delete")
}
class ProductService {
+listProducts(filter)
+createProduct(input, staffId, meta)
+updateProduct(id, input, staffId, meta)
+deleteProduct(id, staffId, meta)
+deleteProducts(ids, staffId, meta)
+bulkUpdateProducts(ids, action, staffId, meta)
}
class Schema {
+Product
+Category
+OrderItem
}
ProductsRouter --> ProductService : "uses"
AdminProductsRouter --> ProductService : "uses"
ProductService --> Schema : "queries"
```

**Diagram sources**
- [public-products.routes.ts:11-78](file://backend/src/modules/products/public-products.routes.ts#L11-L78)
- [admin-products.routes.ts:32-150](file://backend/src/modules/products/admin-products.routes.ts#L32-L150)
- [products.service.ts:108-313](file://backend/src/modules/products/products.service.ts#L108-L313)
- [schema.prisma:123-153](file://backend/prisma/schema.prisma#L123-L153)

**Section sources**
- [products.routes.ts:89-231](file://backend/src/modules/products/products.routes.ts#L89-L231)
- [admin-products.routes.ts:32-150](file://backend/src/modules/products/admin-products.routes.ts#L32-L150)
- [public-products.routes.ts:11-78](file://backend/src/modules/products/public-products.routes.ts#L11-L78)
- [products.service.ts:15-313](file://backend/src/modules/products/products.service.ts#L15-L313)

### Order Placement and Lifecycle
Orders are created with server-resolved prices and validated stock. The service snapshots item details, computes totals, applies coupons, calculates GST, and writes the order within a transaction. Stock holding occurs on confirmation and is released on cancellation.

```mermaid
flowchart TD
Start(["Place Order"]) --> ValidateItems["Validate items and stock"]
ValidateItems --> PriceCalc["Compute subtotal, fitting, discount, tax"]
PriceCalc --> Transaction{"Start Transaction"}
Transaction --> |Success| CreateOrder["Create Order + Items"]
CreateOrder --> Audit["Audit order.placed"]
Audit --> ReturnOrder["Return Order DTO"]
Transaction --> |Conflict| Retry["Retry unique code allocation"]
Retry --> Transaction
ReturnOrder --> End(["Done"])
```

**Diagram sources**
- [orders.service.ts:116-230](file://backend/src/modules/orders/orders.service.ts#L116-L230)

**Section sources**
- [orders.routes.ts:19-65](file://backend/src/modules/orders/orders.routes.ts#L19-L65)
- [orders.service.ts:116-230](file://backend/src/modules/orders/orders.service.ts#L116-L230)

### Authentication and Authorization
Session loading verifies cookies against the database, clears invalid cookies, and attaches user context. Guards enforce authentication and roles for admin routes.

```mermaid
sequenceDiagram
participant Client as "Client"
participant API as "Express"
participant Auth as "loadSession"
participant DB as "Postgres"
Client->>API : Request with cookie
API->>Auth : loadSession(req)
Auth->>DB : Find user by token sub
DB-->>Auth : User row
Auth-->>API : req.user set or clear cookie
API->>API : requireRole("ADMIN","STAFF")
API-->>Client : 200 or 401/403
```

**Diagram sources**
- [auth.ts:20-93](file://backend/src/middleware/auth.ts#L20-L93)

**Section sources**
- [auth.ts:20-93](file://backend/src/middleware/auth.ts#L20-L93)

### Frontend Integration
The frontend uses a typed fetch wrapper for consistent error handling and uploads. The admin layout wraps protected routes in a Suspense boundary and enforces staff access before rendering.

```mermaid
flowchart TD
FE_Start(["Admin Page Load"]) --> Suspense["Suspense Boundary"]
Suspense --> Guard["requireStaff()"]
Guard --> |Authorized| Render["Render Admin Chrome + Children"]
Guard --> |Unauthorized| Redirect["Redirect to /admin/login"]
```

**Diagram sources**
- [layout.tsx (admin protected layout):11-23](file://frontend/app/admin/(protected)/layout.tsx#L11-L23)
- [api.ts:33-114](file://frontend/lib/api.ts#L33-L114)

**Section sources**
- [layout.tsx (admin protected layout):11-23](file://frontend/app/admin/(protected)/layout.tsx#L11-L23)
- [api.ts:33-114](file://frontend/lib/api.ts#L33-L114)

## Dependency Analysis
The backend composes middleware and routers in a strict order to ensure security, logging, and correct request processing.

```mermaid
graph LR
A["Express App"] --> B["Helmet + CORS + Cookies"]
B --> C["Request Logger"]
C --> D["Origin Guard"]
D --> E["JSON Parser"]
E --> F["loadSession"]
F --> G["Routes (/api/v1)"]
G --> H["Products Router"]
G --> I["Orders Router"]
G --> J["Auth Middleware"]
H --> K["Prisma Client"]
I --> K
J --> K
```

**Diagram sources**
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [routes.ts:25-84](file://backend/src/routes.ts#L25-L84)

**Section sources**
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [routes.ts:25-84](file://backend/src/routes.ts#L25-L84)

## Performance Considerations
- Pagination and selective projections reduce payload size for product listings.
- Transactions include increased timeouts for pooled Postgres connections during multi-step operations.
- Public endpoints filter by published status and limit results.
- Admin queries support sorting and filtering to avoid full scans where possible.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and their handling:
- Database unreachable: Health endpoint reports `database: down`; login surfaces connectivity status.
- Unreachable API from storefront: Frontend wrapper distinguishes network errors from API errors and shows friendly messages.
- Invalid or expired session: Cookie cleared automatically; admin redirects to login.
- Insufficient stock: Conflicts returned with field-level details; cart marks unavailable lines.
- Duplicate webhook delivery: Deduplicated by event id; no-op on duplicates.

**Section sources**
- [routes.ts:32-51](file://backend/src/routes.ts#L32-L51)
- [api.ts:44-114](file://frontend/lib/api.ts#L44-L114)
- [auth.ts:20-63](file://backend/src/middleware/auth.ts#L20-L63)
- [orders.service.ts:140-153](file://backend/src/modules/orders/orders.service.ts#L140-L153)

## Conclusion
The product management system provides a secure, auditable, and staff-friendly way to manage a car accessories catalogue and process orders. Public endpoints expose only published products, while admin routes enforce authentication and roles. Orders capture accurate pricing and stock states at purchase time, and the frontend integrates cleanly with the backend through typed wrappers and guarded layouts.

[No sources needed since this section summarizes without analyzing specific files]