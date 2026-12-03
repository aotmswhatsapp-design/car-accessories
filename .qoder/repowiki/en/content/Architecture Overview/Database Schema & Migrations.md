# Database Schema & Migrations

<cite>
**Referenced Files in This Document**
- [schema.prisma](file://backend/prisma/schema.prisma)
- [migration.sql](file://backend/prisma/migrations/20261202032646_init_users/migration.sql)
- [migration.sql](file://backend/prisma/migrations/20261202072435_add_products_and_enquiries/migration.sql)
- [migration.sql](file://backend/prisma/migrations/20261202084250_add_orders/migration.sql)
- [migration.sql](file://backend/prisma/migrations/20261202105032_add_categories_coupons_gst/migration.sql)
- [migration.sql](file://backend/prisma/migrations/20261202105457_add_order_item_stock_counted/migration.sql)
- [migration.sql](file://backend/prisma/migrations/20261202135249_link_orders_to_customer/migration.sql)
- [migration.sql](file://backend/prisma/migrations/20261203060110_add_stock_tracking_and_order_notes/migration.sql)
- [prisma.ts](file://backend/src/lib/prisma.ts)
- [seed.ts](file://backend/prisma/seed.ts)
- [auth.service.ts](file://backend/src/modules/auth/auth.service.ts)
- [auth.routes.ts](file://backend/src/modules/auth/auth.routes.ts)
- [auth.ts](file://backend/src/middleware/auth.ts)
- [password.ts](file://backend/src/lib/password.ts)
- [products.service.ts](file://backend/src/modules/products/products.service.ts)
- [orders.service.ts](file://backend/src/modules/orders/orders.service.ts)
- [categories.service.ts](file://backend/src/modules/categories/categories.service.ts)
- [coupons.service.ts](file://backend/src/modules/coupons/coupons.service.ts)
</cite>

## Update Summary
**Changes Made**
- Updated to reflect complete e-commerce database schema with 8 sequential migrations covering all business entities
- Added comprehensive coverage of Products, Orders, OrderItems, Categories, Coupons, Customers, Enquiries, and Settings tables
- Enhanced architecture diagrams to show complete e-commerce data model with all relationships
- Updated component analysis to cover stock tracking, GST calculations, coupon systems, and customer order relationships
- Documented the evolution from basic authentication to full inventory management system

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
This document explains the relational database schema and migration strategy for the car accessories e-commerce backend. The system uses Prisma with a PostgreSQL datasource hosted on Supabase. It covers the complete data model including users, products, orders, categories, coupons, enquiries, and audit logs, along with generated migrations, seeding behavior, and how the application consumes the database through a shared Prisma client.

The schema has evolved through eight sequential migrations to support a full e-commerce platform with inventory management, discount systems, GST calculations, customer order tracking, and comprehensive product catalog management.

## Project Structure
The database-related code is organized under the backend package:
- Prisma configuration and schema live under `backend/prisma`.
- Generated SQL migrations are stored under `backend/prisma/migrations` with 8 sequential migrations.
- Application code accesses the database via a singleton Prisma client exported from `backend/src/lib/prisma.ts`.
- Authentication and session logic read and write user records and audit logs.
- A seed script initializes default settings, admin account, product catalogue, and categories.

```mermaid
graph TB
subgraph "Backend"
A["Prisma Schema<br/>schema.prisma"]
B["Migration SQL<br/>8 migrations"]
C["Prisma Client Singleton<br/>prisma.ts"]
D["Auth Service<br/>auth.service.ts"]
E["Auth Routes<br/>auth.routes.ts"]
F["Session Middleware<br/>auth.ts"]
G["Seed Script<br/>seed.ts"]
H["Products Service<br/>products.service.ts"]
I["Orders Service<br/>orders.service.ts"]
J["Categories Service<br/>categories.service.ts"]
K["Coupons Service<br/>coupons.service.ts"]
L["Settings Service<br/>settings.service.ts"]
M["Enquiries Service<br/>enquiries.service.ts"]
N["Customers Service<br/>customers.service.ts"]
end
A --> B
C --> D
C --> E
C --> F
C --> G
C --> H
C --> I
C --> J
C --> K
C --> L
C --> M
C --> N
D --> C
E --> C
F --> C
G --> C
H --> C
I --> C
J --> C
K --> C
L --> C
M --> C
N --> C
```

**Diagram sources**
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)
- [seed.ts:1-232](file://backend/prisma/seed.ts#L1-L232)
- [products.service.ts:1-313](file://backend/src/modules/products/products.service.ts#L1-L313)
- [orders.service.ts:1-616](file://backend/src/modules/orders/orders.service.ts#L1-L616)
- [categories.service.ts:1-191](file://backend/src/modules/categories/categories.service.ts#L1-L191)
- [coupons.service.ts:1-231](file://backend/src/modules/coupons/coupons.service.ts#L1-L231)

**Section sources**
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)

## Core Components
- **Data model**: Users, OAuth accounts, store settings, audit logs, products, categories, orders, order items, coupons, and enquiries.
- **Enums**: Role, AuthProvider, ProductStatus, OrderStatus, DiscountType, EnquiryStatus.
- **Migrations**: Eight sequential migrations building up from basic authentication to full e-commerce functionality.
- **Seeding**: Idempotent setup of default settings, admin user, product catalogue, and categories.
- **Client**: A process-scoped Prisma client instance with environment-aware logging.

Key responsibilities:
- schema.prisma defines types, models, relations, and indexes for the complete e-commerce platform.
- Migration files reflect the evolutionary development of the schema through 8 distinct phases.
- prisma.ts provides a single reusable client to avoid connection leaks.
- auth.service.ts performs user operations and writes audit entries.
- products.service.ts manages product catalogues with stock tracking.
- orders.service.ts handles order processing with GST calculations and coupon redemption.
- categories.service.ts manages product categorization vocabulary.
- coupons.service.ts implements discount validation and redemption tracking.

**Section sources**
- [schema.prisma:22-295](file://backend/prisma/schema.prisma#L22-L295)
- [seed.ts:1-232](file://backend/prisma/seed.ts#L1-L232)
- [products.service.ts:1-313](file://backend/src/modules/products/products.service.ts#L1-L313)
- [orders.service.ts:1-616](file://backend/src/modules/orders/orders.service.ts#L1-L616)
- [categories.service.ts:1-191](file://backend/src/modules/categories/categories.service.ts#L1-L191)
- [coupons.service.ts:1-231](file://backend/src/modules/coupons/coupons.service.ts#L1-L231)

## Architecture Overview
The database layer supports a complete e-commerce platform with the following core patterns:
- User-centric authentication with optional Google-linked accounts and role-based access control.
- Product catalog with status management, stock tracking, and category organization.
- Order processing with line items, coupon discounts, GST calculations, and stock reservation.
- Customer relationship tracking through order history and enquiry management.
- Store-level key-value settings for configuration and tax rates.
- Append-only audit log for security-relevant actions across all modules.

```mermaid
erDiagram
USER {
string id PK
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
string summary
string description
string category
int price
int fittingCharge
int stock
boolean trackStock
string[] images
enum status
boolean featured
string createdById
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
string handledById
string userId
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
string handledById
datetime contactedAt
datetime createdAt
datetime updatedAt
}
USER ||--o{ OAUTH_ACCOUNT : "has many"
USER ||--o{ AUDIT_LOG : "produces"
USER ||--o{ PRODUCT : "creates"
USER ||--o{ ENQUIRY : "handles"
USER ||--o{ ORDER : "places"
USER ||--o{ ORDER : "handles"
CATEGORY ||--o{ PRODUCT : "categorizes"
PRODUCT ||--o{ ORDER_ITEM : "referenced by"
ORDER ||--o{ ORDER_ITEM : "contains"
COUPON ||--o{ ORDER : "applied to"
```

**Diagram sources**
- [schema.prisma:22-295](file://backend/prisma/schema.prisma#L22-L295)

## Detailed Component Analysis

### Data Model and Relationships

#### Core Identity and Security Models
- **User**
  - Primary key: UUID string.
  - Unique email; optional password hash for local sign-in.
  - Role controls access (ADMIN, STAFF, CUSTOMER).
  - isActive and tokenVersion support immediate session revocation.
  - Timestamps track lifecycle and last login.
  - Indexes on role for efficient filtering.
  - Relations to products created, enquiries handled, and orders placed/handled.
- **OAuthAccount**
  - Links external identities to a user.
  - Unique constraint on provider + providerAccountId prevents duplicates.
  - Cascading delete when the user is removed.
- **Setting**
  - Key-value store for store configuration.
  - JSONB values allow flexible settings without schema changes.
- **AuditLog**
  - Append-only trail of security events.
  - Optional user reference; deleting a user sets the reference to NULL.
  - Composite indexes optimize queries by user and action over time.

#### Product Catalog Management
- **Category**
  - Vocabulary table for product categorization.
  - Unique name and slug constraints.
  - Manual sort order for storefront display.
  - No foreign key to products - products store category names directly for snapshot integrity.
- **Product**
  - Sellable accessory with pricing, stock tracking, and status management.
  - Price and fitting charge in paise to avoid floating-point errors.
  - Stock tracking with boolean flag for made-to-order services.
  - Status enum (DRAFT, PUBLISHED, ARCHIVED) for workflow management.
  - Featured flag for landing page showcase.
  - Created by user relation for attribution.
  - Indexes on status, category, and featured fields.

#### Order Processing and Inventory
- **Order**
  - Complete booking record with customer details and vehicle information.
  - Financial fields: subtotal, fitting charges, discount, tax rate, tax amount, total.
  - Status enum (NEW, CONFIRMED, READY, COMPLETED, CANCELLED) for workflow.
  - Stock reservation tracking with boolean flag.
  - Customer and handler user relations.
  - Internal notes for staff communication.
  - Indexes on status, creation date, and customer relationship.
- **OrderItem**
  - Line items with product snapshots for historical accuracy.
  - Individual stock counting flags for precise inventory management.
  - Foreign keys to order and optional product references.

#### Discount and Promotion System
- **Coupon**
  - Code-based discount system with validation rules.
  - Support for percentage and flat amount discounts.
  - Minimum subtotal requirements and redemption limits.
  - Date-based activation and expiration.
  - Usage tracking with counter field.
  - Active/inactive status for campaign management.

#### Customer Engagement
- **Enquiry**
  - Lead capture from website forms without requiring user accounts.
  - Contact details copied to row for persistence.
  - Status workflow (NEW, CONTACTED, QUOTED, WON, LOST).
  - Staff assignment and contact tracking.
  - Source attribution for marketing analytics.

```mermaid
classDiagram
class User {
+string id
+string email
+string? passwordHash
+string name
+string? avatarUrl
+string? phone
+Role role
+DateTime? emailVerifiedAt
+boolean isActive
+int tokenVersion
+DateTime? lastLoginAt
+DateTime createdAt
+DateTime updatedAt
}
class OAuthAccount {
+string id
+string userId
+AuthProvider provider
+string providerAccountId
+string? email
+DateTime createdAt
}
class Setting {
+string key
+Json value
+DateTime updatedAt
}
class AuditLog {
+string id
+string? userId
+string action
+string? ip
+string? userAgent
+Json? meta
+DateTime createdAt
}
class Category {
+string id
+string name
+string slug
+int sortOrder
+DateTime createdAt
+DateTime updatedAt
}
class Product {
+string id
+string slug
+string name
+string? summary
+string? description
+string? category
+int price
+int fittingCharge
+int stock
+boolean trackStock
+string[] images
+ProductStatus status
+boolean featured
+string? createdById
+DateTime createdAt
+DateTime updatedAt
}
class Coupon {
+string id
+string code
+string? description
+DiscountType type
+int? percentOff
+int? amountOff
+int minSubtotal
+int? maxRedemptions
+int usedCount
+DateTime? startsAt
+DateTime? expiresAt
+boolean active
+DateTime createdAt
+DateTime updatedAt
}
class Order {
+string id
+string code
+string name
+string phone
+string? email
+string? vehicle
+string? notes
+string? internalNotes
+int subtotal
+int fitting
+string? couponCode
+int discount
+int taxRate
+int tax
+int total
+OrderStatus status
+boolean stockReduced
+string? handledById
+string? userId
+DateTime createdAt
+DateTime updatedAt
}
class OrderItem {
+string id
+string orderId
+string? productId
+string name
+string? image
+int price
+int fittingCharge
+int quantity
+boolean stockCounted
}
class Enquiry {
+string id
+string name
+string phone
+string? email
+string? vehicle
+string service
+string? requirement
+string? source
+EnquiryStatus status
+string? notes
+string? handledById
+DateTime? contactedAt
+DateTime createdAt
+DateTime updatedAt
}
User "1" --> "many" OAuthAccount : "userId FK"
User "1" --> "many" AuditLog : "userId FK"
User "1" --> "many" Product : "createdById FK"
User "1" --> "many" Enquiry : "handledById FK"
User "1" --> "many" Order : "handledById FK"
User "1" --> "many" Order : "userId FK"
Category "1" --> "many" Product : "category name"
Product "1" --> "many" OrderItem : "productId FK"
Order "1" --> "many" OrderItem : "orderId FK"
Coupon "1" --> "many" Order : "couponCode"
```

**Diagram sources**
- [schema.prisma:22-295](file://backend/prisma/schema.prisma#L22-L295)

**Section sources**
- [schema.prisma:22-295](file://backend/prisma/schema.prisma#L22-L295)

### Migration Strategy
The schema evolved through eight sequential migrations, each adding significant functionality:

1. **Initial Users** (`20261202032646_init_users`)
   - Core authentication tables: User, OAuthAccount, Setting, AuditLog
   - Basic enums: Role, AuthProvider
   - Foundation for secure user management

2. **Products and Enquiries** (`20261202072435_add_products_and_enquiries`)
   - Product catalog with status management
   - Enquiry lead capture system
   - ProductStatus and EnquiryStatus enums

3. **Orders** (`20261202084250_add_orders`)
   - Order processing with line items
   - OrderStatus enum for workflow management
   - Featured products capability

4. **Categories, Coupons, and GST** (`20261202105032_add_categories_coupons_gst`)
   - Category vocabulary table
   - Coupon discount system with DiscountType enum
   - GST calculation fields on orders
   - Stock reservation tracking

5. **Order Item Stock Counting** (`20261202105457_add_order_item_stock_counted`)
   - Granular stock tracking per order item
   - Precise inventory management

6. **Customer Order Linking** (`20261202135249_link_orders_to_customer`)
   - Customer relationship tracking
   - Order history per user account

7. **Stock Tracking and Order Notes** (`20261203060110_add_stock_tracking_and_order_notes`)
   - Made-to-order product support
   - Staff-only internal notes
   - Backfill for existing products

```mermaid
flowchart TD
Start(["Schema Changes"]) --> Gen1["Generate Migration SQL"]
Gen1 --> Review1["Review migration.sql"]
Review1 --> Apply1["Apply to Target Database"]
Apply1 --> Verify1["Verify Tables, Indexes, Constraints"]
Verify1 --> Next{"More Changes?"}
Next --> |Yes| Gen1
Next --> |No| Done(["Ready for App Usage"])
```

**Section sources**
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)
- [migration.sql:1-67](file://backend/prisma/migrations/20261202072435_add_products_and_enquiries/migration.sql#L1-L67)
- [migration.sql:1-67](file://backend/prisma/migrations/20261202084250_add_orders/migration.sql#L1-L67)
- [migration.sql:1-57](file://backend/prisma/migrations/20261202105032_add_categories_coupons_gst/migration.sql#L1-L57)
- [migration.sql:1-3](file://backend/prisma/migrations/20261202105457_add_order_item_stock_counted/migration.sql#L1-L3)
- [migration.sql:1-9](file://backend/prisma/migrations/20261202135249_link_orders_to_customer/migration.sql#L1-L9)
- [migration.sql:1-10](file://backend/prisma/migrations/20261203060110_add_stock_tracking_and_order_notes/migration.sql#L1-L10)

### Seeding Behavior
The seed script provides comprehensive initialization:
- Ensures an admin user exists or updates their password and role if already present.
- Upserts default store settings including GST configuration and inventory thresholds.
- Creates a realistic product catalogue with various categories and stock levels.
- Automatically creates categories referenced by products.
- Designed to be idempotent and safe to run repeatedly.

```mermaid
sequenceDiagram
participant CLI as "CLI"
participant Seed as "seed.ts"
participant DB as "PostgreSQL"
participant PW as "password.ts"
participant CatSvc as "categories.service.ts"
CLI->>Seed : Run seed
Seed->>DB : Find user by email
alt User exists
Seed->>DB : Update passwordHash, role, isActive
else User missing
Seed->>PW : Hash password
Seed->>DB : Create admin user
end
loop For each setting
Seed->>DB : Upsert setting by key
end
loop For each product
Seed->>DB : Upsert product by slug
Seed->>CatSvc : ensureCategory(product.category)
end
CatSvc->>DB : Create category if not exists
Seed-->>CLI : Summary and exit
```

**Diagram sources**
- [seed.ts:1-232](file://backend/prisma/seed.ts#L1-L232)
- [password.ts:1-17](file://backend/src/lib/password.ts#L1-L17)
- [categories.service.ts:86-100](file://backend/src/modules/categories/categories.service.ts#L86-L100)

**Section sources**
- [seed.ts:1-232](file://backend/prisma/seed.ts#L1-L232)
- [password.ts:1-17](file://backend/src/lib/password.ts#L1-L17)

### Prisma Client Usage
- A singleton PrismaClient is created per process.
- In development, the instance is cached on globalThis to prevent connection leaks during hot reloads.
- Logging is tuned: production logs only errors; development logs warnings and errors.

```mermaid
flowchart TD
Init(["Process Start"]) --> CheckGlobal{"globalThis.prisma?"}
CheckGlobal --> |Yes| UseExisting["Reuse existing client"]
CheckGlobal --> |No| NewClient["Create new PrismaClient"]
NewClient --> LogConfig["Configure log level"]
LogConfig --> CacheDev{"isProd?"}
CacheDev --> |No| Cache["Cache on globalThis"]
CacheDev --> |Yes| SkipCache["Do not cache"]
UseExisting --> Ready(["Ready for Queries"])
Cache --> Ready
SkipCache --> Ready
```

**Diagram sources**
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)

**Section sources**
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)

### Authentication Flow and Database Interactions
- Login verifies credentials, updates last login, and records audit events.
- Registration enforces uniqueness and creates a customer account.
- Session middleware re-validates the user on every request to honor deactivation and token version changes.
- Public endpoints return a sanitized user shape.

```mermaid
sequenceDiagram
participant Client as "Client"
participant Routes as "auth.routes.ts"
participant Service as "auth.service.ts"
participant MW as "middleware/auth.ts"
participant DB as "PostgreSQL"
Client->>Routes : POST /auth/login
Routes->>Service : login(input, meta)
Service->>DB : findUserByEmail(email)
DB-->>Service : User
Service->>Service : verifyPassword()
Service->>DB : update lastLoginAt
Service->>DB : create auditLog entry
Service-->>Routes : PublicUser + tokenVersion
Routes-->>Client : Response
Client->>Routes : GET /auth/session
Routes->>MW : loadSession()
MW->>DB : findUnique(id) select role, tokenVersion, isActive
DB-->>MW : User fields
MW-->>Routes : req.user or continue unauthenticated
Routes->>DB : findUnique(id)
DB-->>Routes : User
Routes-->>Client : { user : PublicUser | null }
```

**Diagram sources**
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)

**Section sources**
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)

### Product Management and Stock Tracking
- Products support status workflow (DRAFT, PUBLISHED, ARCHIVED).
- Stock tracking with boolean flag distinguishes physical inventory from made-to-order services.
- Category management with automatic slug generation and product count tracking.
- Low stock alerts based on configurable thresholds.
- Featured products for landing page showcase.

```mermaid
flowchart TD
ProductCreate["Create Product"] --> SlugGen["Generate Unique Slug"]
SlugGen --> EnsureCategory["Ensure Category Exists"]
EnsureCategory --> SaveProduct["Save Product with Status"]
SaveProduct --> Audit["Record Audit Entry"]
Audit --> ReturnDTO["Return Product DTO"]
ProductList["List Products"] --> ApplyFilters["Apply Status/Category/Stock Filters"]
ApplyFilters --> QueryDB["Query with Indexes"]
QueryDB --> MapDTO["Map to DTO"]
MapDTO --> ReturnList["Return Paginated List"]
```

**Section sources**
- [products.service.ts:1-313](file://backend/src/modules/products/products.service.ts#L1-L313)
- [categories.service.ts:1-191](file://backend/src/modules/categories/categories.service.ts#L1-L191)

### Order Processing with GST and Coupons
- Orders include complete financial breakdown with GST calculations.
- Coupon validation and redemption within transactional boundaries.
- Stock reservation system with precise tracking per order item.
- Customer relationship tracking for order history.
- Status workflow with stock holding implications.

```mermaid
sequenceDiagram
participant Cart as "Shopping Cart"
participant OrderSvc as "orders.service.ts"
participant CouponSvc as "coupons.service.ts"
participant DB as "PostgreSQL"
Cart->>OrderSvc : placeOrder(items, couponCode)
OrderSvc->>DB : Validate products exist
OrderSvc->>CouponSvc : priceCoupon(code, base)
CouponSvc->>DB : Validate coupon rules
CouponSvc-->>OrderSvc : Applied discount
OrderSvc->>DB : Calculate GST
OrderSvc->>DB : Create order + items (transaction)
OrderSvc->>CouponSvc : redeemCoupon()
OrderSvc-->>Cart : Order confirmation
```

**Section sources**
- [orders.service.ts:1-616](file://backend/src/modules/orders/orders.service.ts#L1-L616)
- [coupons.service.ts:1-231](file://backend/src/modules/coupons/coupons.service.ts#L1-L231)

## Dependency Analysis
- schema.prisma drives the generated Prisma client and the migration SQL.
- Application modules depend on the shared prisma client rather than instantiating clients directly.
- Authentication service depends on password hashing utilities and writes audit logs.
- Session middleware depends on tokens and re-checks the database for active status and token version.
- Product and order services coordinate through shared settings and category management.
- Coupon system integrates with order processing for discount validation and redemption.

```mermaid
graph LR
Schema["schema.prisma"] --> Gen["Prisma Client"]
Gen --> App["App Modules"]
App --> Client["prisma.ts"]
Client --> DB["PostgreSQL"]
AuthSvc["auth.service.ts"] --> Client
AuthRoutes["auth.routes.ts"] --> Client
SessionMW["middleware/auth.ts"] --> Client
Seed["seed.ts"] --> Client
ProductsSvc["products.service.ts"] --> Client
OrdersSvc["orders.service.ts"] --> Client
CategoriesSvc["categories.service.ts"] --> Client
CouponsSvc["coupons.service.ts"] --> Client
OrdersSvc --> CouponsSvc
ProductsSvc --> CategoriesSvc
```

**Diagram sources**
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)
- [seed.ts:1-232](file://backend/prisma/seed.ts#L1-L232)
- [products.service.ts:1-313](file://backend/src/modules/products/products.service.ts#L1-L313)
- [orders.service.ts:1-616](file://backend/src/modules/orders/orders.service.ts#L1-L616)
- [categories.service.ts:1-191](file://backend/src/modules/categories/categories.service.ts#L1-L191)
- [coupons.service.ts:1-231](file://backend/src/modules/coupons/coupons.service.ts#L1-L231)

**Section sources**
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)
- [seed.ts:1-232](file://backend/prisma/seed.ts#L1-L232)
- [products.service.ts:1-313](file://backend/src/modules/products/products.service.ts#L1-L313)
- [orders.service.ts:1-616](file://backend/src/modules/orders/orders.service.ts#L1-L616)
- [categories.service.ts:1-191](file://backend/src/modules/categories/categories.service.ts#L1-L191)
- [coupons.service.ts:1-231](file://backend/src/modules/coupons/coupons.service.ts#L1-L231)

## Performance Considerations
- Connection pooling: The Prisma client is reused per process to avoid connection leaks, especially important with Supabase's pooler.
- Selective reads: Session middleware selects only required fields to minimize payload size.
- Index usage:
  - User.role index supports role-based queries.
  - AuditLog(userId, createdAt) and AuditLog(action, createdAt) enable efficient time-bounded scans.
  - OAuthAccount(provider, providerAccountId) unique index prevents duplicate linking.
  - Product(status, createdAt), Product(category), Product(featured) optimize catalog queries.
  - Order(status, createdAt), Order(userId, createdAt) support order management.
  - Category(sortOrder) enables efficient dropdown sorting.
  - Coupon(active) supports active campaign filtering.
- Avoid unnecessary writes: Seeding uses upserts to avoid overwriting existing configuration.
- Transaction optimization: Order placement uses extended transaction timeouts for complex operations.
- Snapshot design: Order items store product snapshots to preserve historical accuracy without joins.

## Troubleshooting Guide
- Duplicate email on registration:
  - The service checks for an existing user before creating one and returns a conflict error.
- Invalid credentials:
  - Verification failure triggers an audit entry and returns an unauthorized error.
- Session revoked immediately:
  - Deactivating a user or bumping tokenVersion invalidates sessions on the next request due to the database-backed check.
- Missing admin after deployment:
  - Run the seed script to ensure the admin account and default settings exist.
- Product out of stock errors:
  - Check trackStock flag and current stock levels; made-to-order products never show stock shortages.
- Coupon validation failures:
  - Verify coupon is active, within date range, meets minimum subtotal, and hasn't exceeded redemption limits.
- Order stock reservation issues:
  - Check stockReduced flag and individual item stockCounted flags to understand reservation state.
- GST calculation discrepancies:
  - Verify taxRate setting and ensure calculations use whole percentages to avoid rounding errors.

**Section sources**
- [auth.service.ts:60-120](file://backend/src/modules/auth/auth.service.ts#L60-L120)
- [auth.ts:14-44](file://backend/src/middleware/auth.ts#L14-L44)
- [seed.ts:24-232](file://backend/prisma/seed.ts#L24-L232)
- [products.service.ts:113-164](file://backend/src/modules/products/products.service.ts#L113-L164)
- [coupons.service.ts:67-112](file://backend/src/modules/coupons/coupons.service.ts#L67-L112)
- [orders.service.ts:355-399](file://backend/src/modules/orders/orders.service.ts#L355-L399)

## Conclusion
The database design centers on a comprehensive e-commerce platform with secure, auditable user management, optional Google integration, flexible store configuration, and complete product catalog management. The eight sequential migrations establish a solid foundation with appropriate constraints and indexes for high-performance operations. The application uses a shared Prisma client to maintain performance and reliability, while authentication flows validate sessions against the database to enforce security policies in real time.

The schema evolution demonstrates careful consideration of business requirements, from basic authentication to full inventory management, discount systems, GST compliance, and customer relationship tracking. Each entity serves a specific purpose in supporting the car accessories business model, with particular attention to data integrity through snapshots and audit trails.