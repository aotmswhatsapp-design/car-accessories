# Database Schema & Migrations

<cite>
**Referenced Files in This Document**
- [schema.prisma](file://backend/prisma/schema.prisma)
- [migration.sql](file://backend/prisma/migrations/20261202032646_init_users/migration.sql)
- [prisma.ts](file://backend/src/lib/prisma.ts)
- [seed.ts](file://backend/prisma/seed.ts)
- [auth.service.ts](file://backend/src/modules/auth/auth.service.ts)
- [auth.routes.ts](file://backend/src/modules/auth/auth.routes.ts)
- [auth.ts](file://backend/src/middleware/auth.ts)
- [password.ts](file://backend/src/lib/password.ts)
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
This document explains the relational database schema and migration strategy for the backend. The system uses Prisma with a PostgreSQL datasource hosted on Supabase. It covers the data model, generated migrations, seeding behavior, and how the application consumes the database through a shared Prisma client.

## Project Structure
The database-related code is organized under the backend package:
- Prisma configuration and schema live under `backend/prisma`.
- Generated SQL migrations are stored under `backend/prisma/migrations`.
- Application code accesses the database via a singleton Prisma client exported from `backend/src/lib/prisma.ts`.
- Authentication and session logic read and write user records and audit logs.
- A seed script initializes default settings and an admin account.

```mermaid
graph TB
subgraph "Backend"
A["Prisma Schema<br/>schema.prisma"]
B["Migration SQL<br/>migration.sql"]
C["Prisma Client Singleton<br/>prisma.ts"]
D["Auth Service<br/>auth.service.ts"]
E["Auth Routes<br/>auth.routes.ts"]
F["Session Middleware<br/>auth.ts"]
G["Seed Script<br/>seed.ts"]
end
A --> B
C --> D
C --> E
C --> F
C --> G
D --> C
E --> C
F --> C
G --> C
```

**Diagram sources**
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)
- [seed.ts:1-71](file://backend/prisma/seed.ts#L1-L71)

**Section sources**
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)

## Core Components
- Data model: Users, OAuth accounts, store settings, and audit logs.
- Enums: Role and AuthProvider.
- Migration: One initial migration that creates tables, indexes, constraints, and foreign keys.
- Seeding: Idempotent setup of default settings and an admin user.
- Client: A process-scoped Prisma client instance with environment-aware logging.

Key responsibilities:
- schema.prisma defines types, models, relations, and indexes.
- migration.sql reflects the current state of the schema.
- prisma.ts provides a single reusable client to avoid connection leaks.
- auth.service.ts performs user operations and writes audit entries.
- auth.routes.ts exposes endpoints that query users.
- auth.ts validates sessions by re-checking the database.
- seed.ts ensures operational defaults exist.

**Section sources**
- [schema.prisma:22-92](file://backend/prisma/schema.prisma#L22-L92)
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)
- [seed.ts:1-71](file://backend/prisma/seed.ts#L1-L71)

## Architecture Overview
The database layer is intentionally minimal at this stage:
- User-centric authentication with optional Google-linked accounts.
- Store-level key-value settings for configuration.
- Append-only audit log for security-relevant actions.
- Session validation against the database to enforce deactivation and token version revocation.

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
USER ||--o{ OAUTH_ACCOUNT : "has many"
USER ||--o{ AUDIT_LOG : "produces"
```

**Diagram sources**
- [schema.prisma:22-92](file://backend/prisma/schema.prisma#L22-L92)
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)

## Detailed Component Analysis

### Data Model and Relationships
- User
  - Primary key: UUID string.
  - Unique email; optional password hash for local sign-in.
  - Role controls access (ADMIN, STAFF, CUSTOMER).
  - isActive and tokenVersion support immediate session revocation.
  - Timestamps track lifecycle and last login.
  - Indexes on role for efficient filtering.
- OAuthAccount
  - Links external identities to a user.
  - Unique constraint on provider + providerAccountId prevents duplicates.
  - Cascading delete when the user is removed.
- Setting
  - Key-value store for store configuration.
  - JSONB values allow flexible settings without schema changes.
- AuditLog
  - Append-only trail of security events.
  - Optional user reference; deleting a user sets the reference to NULL.
  - Composite indexes optimize queries by user and action over time.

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
User "1" --> "many" OAuthAccount : "userId FK"
User "1" --> "many" AuditLog : "userId FK"
```

**Diagram sources**
- [schema.prisma:22-92](file://backend/prisma/schema.prisma#L22-L92)
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)

**Section sources**
- [schema.prisma:22-92](file://backend/prisma/schema.prisma#L22-L92)
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)

### Migration Strategy
- Single initial migration creates all tables, enums, indexes, unique constraints, and foreign keys.
- Foreign keys:
  - OAuthAccount.userId references User.id with cascade delete.
  - AuditLog.userId references User.id with set null on delete.
- Indexes:
  - User.email unique index.
  - User.role index.
  - OAuthAccount.provider + providerAccountId unique index.
  - OAuthAccount.userId index.
  - AuditLog.userId + createdAt composite index.
  - AuditLog.action + createdAt composite index.

```mermaid
flowchart TD
Start(["Schema Changes"]) --> Generate["Generate Migration SQL"]
Generate --> Review["Review migration.sql"]
Review --> Apply["Apply to Target Database"]
Apply --> Verify["Verify Tables, Indexes, Constraints"]
Verify --> Done(["Ready for App Usage"])
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

**Section sources**
- [migration.sql:1-83](file://backend/prisma/migrations/20261202032646_init_users/migration.sql#L1-L83)

### Seeding Behavior
- Ensures an admin user exists or updates their password and role if already present.
- Upserts default store settings without overwriting existing values.
- Designed to be idempotent and safe to run repeatedly.

```mermaid
sequenceDiagram
participant CLI as "CLI"
participant Seed as "seed.ts"
participant DB as "PostgreSQL"
participant PW as "password.ts"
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
Seed-->>CLI : Summary and exit
```

**Diagram sources**
- [seed.ts:1-71](file://backend/prisma/seed.ts#L1-L71)
- [password.ts:1-17](file://backend/src/lib/password.ts#L1-L17)

**Section sources**
- [seed.ts:1-71](file://backend/prisma/seed.ts#L1-L71)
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

## Dependency Analysis
- schema.prisma drives the generated Prisma client and the migration SQL.
- Application modules depend on the shared prisma client rather than instantiating clients directly.
- Authentication service depends on password hashing utilities and writes audit logs.
- Session middleware depends on tokens and re-checks the database for active status and token version.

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
```

**Diagram sources**
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)
- [seed.ts:1-71](file://backend/prisma/seed.ts#L1-L71)

**Section sources**
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [prisma.ts:1-18](file://backend/src/lib/prisma.ts#L1-L18)
- [auth.service.ts:1-120](file://backend/src/modules/auth/auth.service.ts#L1-L120)
- [auth.routes.ts:71-112](file://backend/src/modules/auth/auth.routes.ts#L71-L112)
- [auth.ts:1-44](file://backend/src/middleware/auth.ts#L1-L44)
- [seed.ts:1-71](file://backend/prisma/seed.ts#L1-L71)

## Performance Considerations
- Connection pooling: The Prisma client is reused per process to avoid connection leaks, especially important with Supabase’s pooler.
- Selective reads: Session middleware selects only required fields to minimize payload size.
- Index usage:
  - User.role index supports role-based queries.
  - AuditLog(userId, createdAt) and AuditLog(action, createdAt) enable efficient time-bounded scans.
  - OAuthAccount(provider, providerAccountId) unique index prevents duplicate linking.
- Avoid unnecessary writes: Seeding uses upserts to avoid overwriting existing configuration.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Duplicate email on registration:
  - The service checks for an existing user before creating one and returns a conflict error.
- Invalid credentials:
  - Verification failure triggers an audit entry and returns an unauthorized error.
- Session revoked immediately:
  - Deactivating a user or bumping tokenVersion invalidates sessions on the next request due to the database-backed check.
- Missing admin after deployment:
  - Run the seed script to ensure the admin account and default settings exist.

**Section sources**
- [auth.service.ts:60-120](file://backend/src/modules/auth/auth.service.ts#L60-L120)
- [auth.ts:14-44](file://backend/src/middleware/auth.ts#L14-L44)
- [seed.ts:24-71](file://backend/prisma/seed.ts#L24-L71)

## Conclusion
The database design centers on secure, auditable user management with optional Google integration and flexible store configuration. The single initial migration establishes a solid foundation with appropriate constraints and indexes. The application uses a shared Prisma client to maintain performance and reliability, while authentication flows validate sessions against the database to enforce security policies in real time.

[No sources needed since this section summarizes without analyzing specific files]