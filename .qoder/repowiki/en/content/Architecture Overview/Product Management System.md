# Product Management System

<cite>
**Referenced Files in This Document**
- [PRD.md](file://docs/PRD.md)
- [package.json (backend)](file://backend/package.json)
- [package.json (frontend)](file://frontend/package.json)
- [app.ts](file://backend/src/app.ts)
- [routes.ts](file://backend/src/routes.ts)
- [schema.prisma](file://backend/prisma/schema.prisma)
- [admin-products.routes.ts](file://backend/src/modules/products/admin-products.routes.ts)
- [public-products.routes.ts](file://backend/src/modules/products/public-products.routes.ts)
- [products.service.ts](file://backend/src/modules/products/products.service.ts)
- [products.schema.ts](file://backend/src/modules/products/products.schema.ts)
- [categories.service.ts](file://backend/src/modules/categories/categories.service.ts)
- [categories.routes.ts](file://backend/src/modules/categories/categories.routes.ts)
- [orders.routes.ts](file://backend/src/modules/orders/orders.routes.ts)
- [orders.service.ts](file://backend/src/modules/orders/orders.service.ts)
- [auth.ts](file://backend/src/middleware/auth.ts)
- [layout.tsx (admin protected layout)](file://frontend/app/admin/(protected)/layout.tsx)
- [api.ts](file://frontend/lib/api.ts)
- [product-form.tsx](file://frontend/components/admin/product-form.tsx)
- [types.ts](file://frontend/lib/types.ts)
</cite>

## Update Summary
**Changes Made**
- Enhanced product management with comprehensive categories support and automatic category creation
- Added robust image handling with Supabase storage integration and URL validation
- Implemented full status management (DRAFT, PUBLISHED, ARCHIVED) with state transitions
- Added advanced stock tracking with low/out filtering capabilities and made-to-order service support
- Created public product listing endpoints for storefront display with availability checking
- Updated frontend components to support new features including fitting charges and featured products
- Integrated search functionality across name, slug, and category fields
- Added bulk operations for publish/unpublish/archive/feature/delete actions

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Enhanced Features](#enhanced-features)
7. [Dependency Analysis](#dependency-analysis)
8. [Performance Considerations](#performance-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document describes the enhanced product management system for Hunterz Car Accessories, an e-commerce extension to an existing marketing site. The system adds a staff-managed product catalogue with advanced categorization, image handling, status management, stock tracking, and public shop browsing capabilities. It is implemented as a Next.js frontend communicating with an Express backend that persists data in Supabase Postgres through Prisma.

The enhanced product management surface includes:
- **Public product endpoints**: Catalogue listing, availability checking, and detail pages for published products only.
- **Admin product management**: Full CRUD operations with slug generation, category auto-creation, bulk actions, and audit logging.
- **Categories system**: Managed vocabulary with slugs, sorting, and automatic product count tracking.
- **Image handling**: Secure upload pipeline with validation against Supabase storage URLs.
- **Status management**: DRAFT, PUBLISHED, and ARCHIVED states controlling product visibility.
- **Stock tracking**: Configurable inventory management with low/out filtering and made-to-order service support.
- **Order placement**: Server-side pricing validation, stock holding/release, and order lifecycle management.
- **Authentication**: Session-based authentication with role-gated admin access.

**Section sources**
- [PRD.md:10-58](file://docs/PRD.md#L10-L58)
- [PRD.md:80-156](file://docs/PRD.md#L80-L156)

## Project Structure
The repository contains two main services:

- Frontend: Next.js 16 application providing marketing pages, storefront, cart, and admin panel with enhanced product forms.
- Backend: Express 5 API serving JSON, handling authentication, products with categories and images, orders, categories, coupons, settings, and uploads.

```mermaid
graph TB
subgraph "Frontend"
FE_App["Next.js App<br/>Marketing + Storefront + Admin"]
FE_API["lib/api.ts<br/>Typed fetch wrapper"]
FE_AdminLayout["Admin Protected Layout"]
FE_ProductForm["Product Form<br/>with Images & Categories"]
end
subgraph "Backend"
BE_App["Express App<br/>Middleware + Routes"]
BE_Routes["Route Registry"]
BE_Products["Products Module<br/>+ Categories + Images"]
BE_Categories["Categories Module"]
BE_Orders["Orders Module"]
BE_Auth["Auth Middleware"]
DB["Supabase Postgres"]
end
FE_App --> FE_API
FE_AdminLayout --> FE_API
FE_ProductForm --> FE_API
FE_API --> BE_Routes
BE_Routes --> BE_Products
BE_Routes --> BE_Categories
BE_Routes --> BE_Orders
BE_Routes --> BE_Auth
BE_Products --> DB
BE_Categories --> DB
BE_Orders --> DB
BE_Auth --> DB
```

**Diagram sources**
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [routes.ts:25-84](file://backend/src/routes.ts#L25-L84)
- [api.ts:33-114](file://frontend/lib/api.ts#L33-L114)
- [layout.tsx (admin protected layout):11-23](file://frontend/app/admin/(protected)/layout.tsx#L11-L23)
- [product-form.tsx:30-437](file://frontend/components/admin/product-form.tsx#L30-L437)

**Section sources**
- [package.json (backend):1-50](file://backend/package.json#L1-L50)
- [package.json (frontend):1-37](file://frontend/package.json#L1-L37)
- [PRD.md:117-142](file://docs/PRD.md#L117-L142)

## Core Components
- **Enhanced Product module**: Public catalogue endpoints with status filtering, admin CRUD with categories and images, slug generation, DTO mapping, and bulk operations.
- **Categories module**: Managed vocabulary with automatic slug generation, product count tracking, and safe rename/delete operations.
- **Orders module**: Place order with server-side pricing and stock validation, list customer orders, lookup by code, admin listing, status transitions, and stock holding/release.
- **Authentication middleware**: Session loading, authorization checks, and role guards.
- **Application assembly**: Express setup, middleware ordering, route mounting, error handling.
- **Data model**: Prisma schema defining users, products with status and images, orders, items, categories, and related entities.

Key responsibilities:
- Products expose only PUBLISHED rows publicly; admin routes require authenticated staff.
- Orders validate prices and stock server-side and snapshot item details at purchase time.
- Auth middleware validates sessions against the database and attaches user context.
- Categories provide a managed vocabulary that products reference by name for stability.
- Image URLs are validated to ensure they come from the approved Supabase storage bucket.

**Section sources**
- [admin-products.routes.ts:32-150](file://backend/src/modules/products/admin-products.routes.ts#L32-L150)
- [public-products.routes.ts:11-78](file://backend/src/modules/products/public-products.routes.ts#L11-L78)
- [products.service.ts:15-313](file://backend/src/modules/products/products.service.ts#L15-L313)
- [categories.service.ts:1-191](file://backend/src/modules/categories/categories.service.ts#L1-L191)
- [categories.routes.ts:1-13](file://backend/src/modules/categories/categories.routes.ts#L1-L13)
- [orders.routes.ts:19-65](file://backend/src/modules/orders/orders.routes.ts#L19-L65)
- [orders.service.ts:15-616](file://backend/src/modules/orders/orders.service.ts#L15-L616)
- [auth.ts:20-93](file://backend/src/middleware/auth.ts#L20-L93)
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)

## Architecture Overview
The system follows a layered architecture with enhanced product management capabilities:
- Frontend communicates with the backend via `/api/v1` rewrites.
- Backend mounts routers under `/api/v1`, applies security and logging middleware, and delegates to feature modules.
- Feature modules use Prisma to interact with Postgres.
- Public endpoints filter by PUBLISHED status and provide storefront functionality.
- Admin endpoints enforce authentication and provide full product management capabilities.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Next as "Next.js App"
participant API as "Express /api/v1"
participant Products as "Products Router"
participant Categories as "Categories Router"
participant Orders as "Orders Router"
participant DB as "Postgres"
Browser->>Next : Request /shop or /admin/*
Next->>API : GET /api/v1/products?category=...
API->>Products : Route GET /products (PUBLISHED only)
Products->>DB : Query PUBLISHED products with filters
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
- [public-products.routes.ts:13-31](file://backend/src/modules/products/public-products.routes.ts#L13-L31)
- [orders.routes.ts:21-65](file://backend/src/modules/orders/orders.routes.ts#L21-L65)
- [orders.service.ts:116-230](file://backend/src/modules/orders/orders.service.ts#L116-L230)

## Detailed Component Analysis

### Enhanced Product Management
Public endpoints serve only PUBLISHED products with filtering and pagination. Admin endpoints provide full CRUD, slug uniqueness, category auto-creation, image validation, bulk actions, and status management. Services handle DTO mapping, slug generation, category auto-creation, audit logging, and stock filtering.

```mermaid
classDiagram
class ProductsRouter {
+GET "/" (public)
+GET "/ : slug" (public)
+POST "/availability" (public)
}
class AdminProductsRouter {
+GET "/" (admin)
+POST "/" (admin)
+PATCH("/ : id") (admin)
+DELETE("/ : id") (admin)
+POST("/bulk") (admin)
+POST("/bulk-delete") (admin)
}
class ProductService {
+listProducts(filter)
+createProduct(input, staffId, meta)
+updateProduct(id, input, staffId, meta)
+deleteProduct(id, staffId, meta)
+deleteProducts(ids, staffId, meta)
+bulkUpdateProducts(ids, action, staffId, meta)
}
class CategoryService {
+listCategories()
+ensureCategory(name)
+createCategory(input)
+updateCategory(id, input, staffId, meta)
+deleteCategory(id, staffId, meta)
}
class Schema {
+Product (status, images, stock, trackStock)
+Category (name, slug, sortOrder)
+OrderItem
}
ProductsRouter --> ProductService : "uses"
AdminProductsRouter --> ProductService : "uses"
ProductService --> CategoryService : "ensures"
ProductService --> Schema : "queries"
```

**Diagram sources**
- [public-products.routes.ts:11-78](file://backend/src/modules/products/public-products.routes.ts#L11-L78)
- [admin-products.routes.ts:32-150](file://backend/src/modules/products/admin-products.routes.ts#L32-L150)
- [products.service.ts:108-313](file://backend/src/modules/products/products.service.ts#L108-L313)
- [categories.service.ts:51-191](file://backend/src/modules/categories/categories.service.ts#L51-L191)
- [schema.prisma:123-153](file://backend/prisma/schema.prisma#L123-L153)

**Section sources**
- [admin-products.routes.ts:32-150](file://backend/src/modules/products/admin-products.routes.ts#L32-L150)
- [public-products.routes.ts:11-78](file://backend/src/modules/products/public-products.routes.ts#L11-L78)
- [products.service.ts:15-313](file://backend/src/modules/products/products.service.ts#L15-L313)

### Categories Management
Categories provide a managed vocabulary for product organization. The system supports automatic category creation when products reference new categories, maintains unique slugs for URL stability, tracks product counts per category, and ensures safe deletion only when no products reference the category.

```mermaid
flowchart TD
Start(["Category Operation"]) --> CheckExists{"Category Exists?"}
CheckExists --> |Yes| UseExisting["Use Existing"]
CheckExists --> |No| CreateNew["Create New"]
CreateNew --> GenerateSlug["Generate Unique Slug"]
GenerateSlug --> SaveCategory["Save Category"]
UseExisting --> CountProducts["Count Associated Products"]
SaveCategory --> CountProducts
CountProducts --> ReturnDto["Return Category DTO"]
ReturnDto --> End(["Done"])
```

**Diagram sources**
- [categories.service.ts:86-100](file://backend/src/modules/categories/categories.service.ts#L86-L100)
- [categories.service.ts:51-58](file://backend/src/modules/categories/categories.service.ts#L51-L58)

**Section sources**
- [categories.service.ts:1-191](file://backend/src/modules/categories/categories.service.ts#L1-L191)
- [categories.routes.ts:1-13](file://backend/src/modules/categories/categories.routes.ts#L1-L13)

### Image Handling and Validation
Images are uploaded through a secure pipeline that validates URLs against the approved Supabase storage bucket. The system accepts up to 8 images per product, with the first image serving as the cover photo. All image URLs must originate from the configured storage prefix to prevent external link injection.

```mermaid
flowchart TD
Upload(["Image Upload"]) --> ValidateURL["Validate URL Format"]
ValidateURL --> CheckPrefix["Check Storage Prefix"]
CheckPrefix --> |Valid| Accept["Accept Image"]
CheckPrefix --> |Invalid| Reject["Reject - External Link"]
Accept --> StoreInProduct["Store in Product.images[]"]
StoreInProduct --> LimitCheck{"Under 8 images?"}
LimitCheck --> |Yes| Save["Save Product"]
LimitCheck --> |No| Error["Error: Too many images"]
```

**Diagram sources**
- [products.schema.ts:9-21](file://backend/src/modules/products/products.schema.ts#L9-L21)
- [product-form.tsx:114-138](file://frontend/components/admin/product-form.tsx#L114-L138)

**Section sources**
- [products.schema.ts:1-148](file://backend/src/modules/products/products.schema.ts#L1-L148)
- [product-form.tsx:1-437](file://frontend/components/admin/product-form.tsx#L1-L437)

### Status Management and Stock Tracking
Products support three statuses: DRAFT (not visible), PUBLISHED (visible in shop), and ARCHIVED (hidden but preserved). Stock tracking can be enabled or disabled per product, allowing made-to-order services to bypass inventory management while physical products maintain accurate stock levels.

```mermaid
stateDiagram-v2
[*] --> DRAFT : Create Product
DRAFT --> PUBLISHED : Publish
DRAFT --> ARCHIVED : Archive
PUBLISHED --> DRAFT : Unpublish
PUBLISHED --> ARCHIVED : Archive
ARCHIVED --> DRAFT : Reactivate
PUBLISHED --> [*] : Delete
DRAFT --> [*] : Delete
```

**Diagram sources**
- [schema.prisma:99-103](file://backend/prisma/schema.prisma#L99-L103)
- [products.service.ts:282-312](file://backend/src/modules/products/products.service.ts#L282-L312)

**Section sources**
- [schema.prisma:99-103](file://backend/prisma/schema.prisma#L99-L103)
- [products.service.ts:113-164](file://backend/src/modules/products/products.service.ts#L113-L164)
- [products.service.ts:282-312](file://backend/src/modules/products/products.service.ts#L282-L312)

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
The frontend uses a typed fetch wrapper for consistent error handling and uploads. The admin layout wraps protected routes in a Suspense boundary and enforces staff access before rendering. The product form supports image uploads, category suggestions, status selection, and stock tracking configuration.

```mermaid
flowchart TD
FE_Start(["Admin Page Load"]) --> Suspense["Suspense Boundary"]
Suspense --> Guard["requireStaff()"]
Guard --> |Authorized| Render["Render Admin Chrome + Children"]
Guard --> |Unauthorized| Redirect["Redirect to /admin/login"]
Render --> ProductForm["Product Form with Images & Categories"]
ProductForm --> Upload["Upload Images to Supabase"]
Upload --> Save["Save Product with Metadata"]
```

**Diagram sources**
- [layout.tsx (admin protected layout):11-23](file://frontend/app/admin/(protected)/layout.tsx#L11-L23)
- [api.ts:33-114](file://frontend/lib/api.ts#L33-L114)
- [product-form.tsx:91-160](file://frontend/components/admin/product-form.tsx#L91-L160)

**Section sources**
- [layout.tsx (admin protected layout):11-23](file://frontend/app/admin/(protected)/layout.tsx#L11-L23)
- [api.ts:33-114](file://frontend/lib/api.ts#L33-L114)
- [product-form.tsx:1-437](file://frontend/components/admin/product-form.tsx#L1-L437)

## Enhanced Features

### Public Product Listing Endpoints
The system provides dedicated public endpoints for storefront integration:
- `GET /api/v1/products`: Lists PUBLISHED products with category and featured filtering
- `GET /api/v1/products/:slug`: Retrieves individual PUBLISHED product details
- `POST /api/v1/products/availability`: Validates which products from a cart are still available

These endpoints automatically filter out DRAFT and ARCHIVED products, ensuring customers only see live merchandise.

**Section sources**
- [public-products.routes.ts:1-78](file://backend/src/modules/products/public-products.routes.ts#L1-L78)

### Advanced Stock Filtering
The admin product listing supports sophisticated stock filtering:
- `stock=all`: Show all products regardless of stock level
- `stock=low`: Show products at or below the store's low stock threshold
- `stock=out`: Show products with zero stock (only counted products)

Low stock thresholds are configurable through store settings, and made-to-order services (`trackStock=false`) are never flagged as low or out of stock.

**Section sources**
- [products.service.ts:113-164](file://backend/src/modules/products/products.service.ts#L113-L164)
- [products.schema.ts:70-83](file://backend/src/modules/products/products.schema.ts#L70-L83)

### Bulk Operations
Administrators can perform bulk actions on multiple products simultaneously:
- `publish`: Set selected products to PUBLISHED status
- `unpublish`: Set selected products to DRAFT status  
- `archive`: Set selected products to ARCHIVED status
- `feature`: Mark products for landing page showcase
- `unfeature`: Remove products from landing page showcase
- `delete`: Permanently remove selected products

All bulk operations are logged in the audit trail with detailed information about affected products.

**Section sources**
- [products.service.ts:282-312](file://backend/src/modules/products/products.service.ts#L282-L312)
- [admin-products.routes.ts:113-149](file://backend/src/modules/products/admin-products.routes.ts#L113-L149)

### Category Auto-Creation
When creating or updating products, if a category name doesn't exist, it's automatically created rather than failing the operation. This forgiving approach allows staff to type category names freely while maintaining a clean vocabulary. The system handles race conditions gracefully and ensures unique slugs for URL stability.

**Section sources**
- [categories.service.ts:86-100](file://backend/src/modules/categories/categories.service.ts#L86-L100)
- [products.service.ts:171-174](file://backend/src/modules/products/products.service.ts#L171-L174)

### Search Functionality
The admin product listing includes comprehensive search capabilities:
- Search across product names, slugs (SKUs), and categories
- Case-insensitive matching using database `contains` queries
- Combined with other filters like status, category, and stock levels
- Optimized for performance with proper indexing

**Section sources**
- [products.service.ts:127-135](file://backend/src/modules/products/products.service.ts#L127-L135)
- [products.schema.ts:77-78](file://backend/src/modules/products/products.schema.ts#L77-L78)

### Fitting Charges Support
Products now support separate fitting charges alongside base prices:
- Base price represents the product cost
- Fitting charge covers installation/service fees
- Both values are stored in paise for precision
- Total order calculation includes both components
- Frontend form supports independent editing of both fields

**Section sources**
- [products.schema.ts:44](file://backend/src/modules/products/products.schema.ts#L44)
- [products.service.ts:46](file://backend/src/modules/products/products.service.ts#L46)
- [product-form.tsx:102-106](file://frontend/components/admin/product-form.tsx#L102-L106)

## Dependency Analysis
The backend composes middleware and routers in a strict order to ensure security, logging, and correct request processing. Enhanced product management adds dependencies between products and categories modules.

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
G --> K["Categories Router"]
H --> L["Prisma Client"]
I --> L
J --> L
K --> L
H --> M["Categories Service"]
M --> L
```

**Diagram sources**
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [routes.ts:25-84](file://backend/src/routes.ts#L25-L84)
- [products.service.ts:5](file://backend/src/modules/products/products.service.ts#L5)

**Section sources**
- [app.ts:24-65](file://backend/src/app.ts#L24-L65)
- [routes.ts:25-84](file://backend/src/routes.ts#L25-L84)

## Performance Considerations
- Pagination and selective projections reduce payload size for product listings.
- Transactions include increased timeouts for pooled Postgres connections during multi-step operations.
- Public endpoints filter by PUBLISHED status and limit results.
- Admin queries support sorting and filtering to avoid full scans where possible.
- Category product counts are computed efficiently using groupBy queries.
- Image validation prevents expensive external URL checks by validating prefixes only.
- Stock filtering leverages database indexes on status, category, and stock fields.
- Search queries use case-insensitive contains matching with proper indexing.
- Bulk operations minimize database round trips through batch updates.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and their handling:
- Database unreachable: Health endpoint reports `database: down`; login surfaces connectivity status.
- Unreachable API from storefront: Frontend wrapper distinguishes network errors from API errors and shows friendly messages.
- Invalid or expired session: Cookie cleared automatically; admin redirects to login.
- Insufficient stock: Conflicts returned with field-level details; cart marks unavailable lines.
- Duplicate webhook delivery: Deduplicated by event id; no-op on duplicates.
- Image upload failures: Validation rejects external URLs; only Supabase storage URLs accepted.
- Category conflicts: Safe rename operations update all associated products in transactions.
- Stock filtering issues: Low/out filters respect trackStock flag and store thresholds.
- Search performance: Ensure proper indexing on searchable fields for optimal query performance.
- Bulk operation limits: Maximum 100 products per bulk action to prevent resource exhaustion.

**Section sources**
- [routes.ts:32-51](file://backend/src/routes.ts#L32-L51)
- [api.ts:44-114](file://frontend/lib/api.ts#L44-L114)
- [auth.ts:20-63](file://backend/src/middleware/auth.ts#L20-L63)
- [orders.service.ts:140-153](file://backend/src/modules/orders/orders.service.ts#L140-L153)
- [products.schema.ts:9-21](file://backend/src/modules/products/products.schema.ts#L9-L21)
- [categories.service.ts:138-155](file://backend/src/modules/categories/categories.service.ts#L138-L155)

## Conclusion
The enhanced product management system provides a secure, auditable, and staff-friendly way to manage a car accessories catalogue with advanced categorization, image handling, status management, and stock tracking. Public endpoints expose only PUBLISHED products, while admin routes enforce authentication and roles. The system supports made-to-order services alongside physical inventory, provides robust bulk operations, and maintains data integrity through careful validation and transaction handling. Orders capture accurate pricing and stock states at purchase time, and the frontend integrates cleanly with the backend through typed wrappers and guarded layouts. The addition of fitting charges, search functionality, and comprehensive bulk operations makes this a complete solution for managing automotive accessories inventory.

[No sources needed since this section summarizes without analyzing specific files]