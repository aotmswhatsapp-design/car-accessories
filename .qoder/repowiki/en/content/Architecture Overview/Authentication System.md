# Authentication System

<cite>
**Referenced Files in This Document**
- [auth.service.ts](file://backend/src/modules/auth/auth.service.ts)
- [auth.routes.ts](file://backend/src/modules/auth/auth.routes.ts)
- [auth.schema.ts](file://backend/src/modules/auth/auth.schema.ts)
- [auth.ts](file://backend/src/middleware/auth.ts)
- [tokens.ts](file://backend/src/lib/tokens.ts)
- [env.ts](file://backend/src/config/env.ts)
- [schema.prisma](file://backend/prisma/schema.prisma)
- [auth-server.ts](file://frontend/lib/auth-server.ts)
- [session-cookie.ts](file://frontend/lib/session-cookie.ts)
- [auth-form.tsx](file://frontend/components/auth/auth-form.tsx)
- [types.ts](file://frontend/lib/types.ts)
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
This document explains the authentication system for the car accessories application. It covers how users sign up, log in with email/password or Google, how sessions are issued and validated, and how role-based access is enforced on both backend routes and frontend pages. The design emphasizes security (timing-safe login, session revocation), auditability (action logging), and a clean separation between public storefront and staff/admin areas.

## Project Structure
The authentication system spans backend Express modules, middleware, token utilities, Prisma schema, and Next.js server-side helpers plus client components.

```mermaid
graph TB
subgraph "Frontend (Next.js)"
AF["Auth Form<br/>components/auth/auth-form.tsx"]
AS["Server Session Reader<br/>lib/auth-server.ts"]
SC["Session Cookie Name<br/>lib/session-cookie.ts"]
TT["Role Types<br/>lib/types.ts"]
end
subgraph "Backend (Express)"
AR["Auth Routes<br/>modules/auth/auth.routes.ts"]
ASV["Auth Service<br/>modules/auth/auth.service.ts"]
AMS["Auth Middleware<br/>middleware/auth.ts"]
TOK["Session Tokens<br/>lib/tokens.ts"]
ENV["Env Config<br/>config/env.ts"]
PRIS["Prisma Schema<br/>prisma/schema.prisma"]
end
AF --> AR
AS --> AR
SC -.-> AS
TT --> AF
AR --> ASV
AR --> AMS
AR --> TOK
AMS --> TOK
ASV --> PRIS
ENV --> AR
ENV --> TOK
```

**Diagram sources**
- [auth.routes.ts:1-233](file://backend/src/modules/auth/auth.routes.ts#L1-L233)
- [auth.service.ts:1-229](file://backend/src/modules/auth/auth.service.ts#L1-L229)
- [auth.ts:1-71](file://backend/src/middleware/auth.ts#L1-L71)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-server.ts:1-53](file://frontend/lib/auth-server.ts#L1-L53)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-20](file://frontend/lib/types.ts#L1-L20)

**Section sources**
- [auth.routes.ts:1-233](file://backend/src/modules/auth/auth.routes.ts#L1-L233)
- [auth.service.ts:1-229](file://backend/src/modules/auth/auth.service.ts#L1-L229)
- [auth.ts:1-71](file://backend/src/middleware/auth.ts#L1-L71)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-server.ts:1-53](file://frontend/lib/auth-server.ts#L1-L53)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-20](file://frontend/lib/types.ts#L1-L20)

## Core Components
- Auth service: business logic for login, signup, Google OAuth, and logout auditing.
- Auth routes: HTTP endpoints that validate input, issue/verify sessions, and handle Google redirect flow.
- Auth middleware: loads session from cookie, validates against DB, enforces auth and roles.
- Token utilities: JWT signing/verification, cookie options, and duration parsing.
- Environment config: typed environment variables, feature flags (Google, storage).
- Prisma schema: User, OAuthAccount, AuditLog models and relationships.
- Frontend server helper: reads session cookie and fetches current user on the server.
- Frontend auth form: UI for login/signup, Google button, validation, and redirects.
- Role types: shared role enum and staff check utility.

**Section sources**
- [auth.service.ts:1-229](file://backend/src/modules/auth/auth.service.ts#L1-L229)
- [auth.routes.ts:1-233](file://backend/src/modules/auth/auth.routes.ts#L1-L233)
- [auth.ts:1-71](file://backend/src/middleware/auth.ts#L1-L71)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [auth-server.ts:1-53](file://frontend/lib/auth-server.ts#L1-L53)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [types.ts:1-20](file://frontend/lib/types.ts#L1-L20)

## Architecture Overview
The system uses an HttpOnly, SameSite=Lax session cookie carrying a signed JWT. On each request, middleware re-validates the user against the database to support immediate revocation (deactivation or tokenVersion bump). Public routes accept optional sessions; protected routes require them. Google OAuth uses a full-page redirect flow with a signed state payload for CSRF protection and safe next-path handling.

```mermaid
sequenceDiagram
participant Client as "Browser"
participant FE as "Next.js Server"
participant API as "Express API"
participant DB as "Postgres"
Client->>FE : GET /login
FE-->>Client : HTML page
Client->>API : POST /api/v1/auth/login {email,password}
API->>DB : Find user by email
DB-->>API : User row
API->>API : Verify password (timing-safe)
API->>DB : Update lastLoginAt
API->>API : Sign session JWT + set HttpOnly cookie
API-->>Client : 200 JSON {user}
Client->>API : GET /api/v1/auth/me (with cookie)
API->>API : loadSession() verifies cookie and DB
API->>DB : Read user by id
DB-->>API : User row
API-->>Client : 200 JSON {user}
```

**Diagram sources**
- [auth.routes.ts:54-85](file://backend/src/modules/auth/auth.routes.ts#L54-L85)
- [auth.service.ts:64-96](file://backend/src/modules/auth/auth.service.ts#L64-L96)
- [auth.ts:14-41](file://backend/src/middleware/auth.ts#L14-L41)
- [tokens.ts:33-48](file://backend/src/lib/tokens.ts#L33-L48)

## Detailed Component Analysis

### Backend Auth Service
Responsibilities:
- Normalize and expose a public user shape.
- Perform timing-safe login using a dummy hash when no user exists.
- Enforce account status checks and update last login timestamp.
- Create customers only via signup; never trust role from request body.
- Link or create accounts via Google OAuth, preserving existing roles.
- Audit key actions without breaking request flow.

```mermaid
flowchart TD
Start([Login Entry]) --> FindUser["Find user by email"]
FindUser --> Exists{"User exists?"}
Exists -- No --> DummyHash["Verify against dummy hash"]
DummyHash --> AuditFail["Audit failed login"]
AuditFail --> Unauthorized["Return unauthorized"]
Exists -- Yes --> Active{"isActive?"}
Active -- No --> AuditBlocked["Audit blocked login"]
AuditBlocked --> Forbidden["Return forbidden"]
Active -- Yes --> CheckPassword["Verify password"]
CheckPassword --> Valid{"Valid?"}
Valid -- No --> AuditFail2["Audit failed login"]
AuditFail2 --> Unauthorized
Valid -- Yes --> UpdateLastLogin["Update lastLoginAt"]
UpdateLastLogin --> AuditSuccess["Audit succeeded"]
AuditSuccess --> ReturnUser["Return public user + tokenVersion"]
```

**Diagram sources**
- [auth.service.ts:64-96](file://backend/src/modules/auth/auth.service.ts#L64-L96)

Key behaviors:
- Timing-safe login path prevents enumeration of valid emails.
- Account deactivation returns forbidden immediately.
- Successful login updates lastLoginAt and audits success.
- Signup always sets role to CUSTOMER regardless of input.
- Google flow links identities and preserves existing roles.

**Section sources**
- [auth.service.ts:1-229](file://backend/src/modules/auth/auth.service.ts#L1-L229)

### Backend Auth Routes
Endpoints:
- GET /providers: exposes enabled providers (e.g., Google).
- POST /login: validates credentials, issues session cookie, returns public user.
- POST /signup: creates customer, issues session cookie, returns public user.
- POST /logout: requires auth, audits logout, clears session cookie.
- GET /me: requires auth, returns public user.
- GET /session: non-strict, returns null user if not authenticated.
- GET /google/start: begins Google OAuth with signed state and safe next.
- GET /google/callback: exchanges code, verifies id_token, links/creates user, sets session cookie, redirects.

Security considerations:
- Input validation via Zod schemas.
- Rate limiting per endpoint.
- Safe next-path validation to prevent open redirects.
- Signed state used as CSRF token for OAuth round-trip.
- Immediate session cookie setting via top-level navigation for maximum compatibility.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant API as "Express API"
participant Google as "Google OAuth"
participant DB as "Postgres"
Browser->>API : GET /auth/google/start?next=/admin
API->>API : Validate next, sign state
API-->>Browser : 302 Redirect to Google
Browser->>Google : Authorize
Google-->>API : GET /auth/google/callback?code&state
API->>API : Verify state, exchange code for tokens
API->>API : Verify id_token audience
API->>DB : Find/link user by provider or email
API->>API : Set session cookie
API-->>Browser : 302 Redirect to next
```

**Diagram sources**
- [auth.routes.ts:120-232](file://backend/src/modules/auth/auth.routes.ts#L120-L232)

**Section sources**
- [auth.routes.ts:1-233](file://backend/src/modules/auth/auth.routes.ts#L1-L233)

### Backend Auth Middleware
- loadSession: reads session cookie, verifies JWT, re-checks user in DB, attaches req.user if active and tokenVersion matches.
- requireAuth: short-circuits unauthenticated requests with unauthorized error.
- requireRole: guards routes by role; adminOnly and ownerOnly presets provided.

Design rationale:
- Re-querying the DB ensures deactivation or tokenVersion changes revoke access immediately.
- Malformed/expired cookies degrade gracefully to unauthenticated rather than failing the request.

**Section sources**
- [auth.ts:1-71](file://backend/src/middleware/auth.ts#L1-L71)

### Token Utilities
- signSession: signs JWT with HS256 and configured expiry.
- verifySession: verifies JWT and throws unauthorized on failure.
- setSessionCookie/clearSessionCookie: sets HttpOnly, SameSite=Lax, secure in production, with maxAge derived from JWT_EXPIRES_IN.
- durationToSeconds: parses human-friendly durations like "8h".

Security notes:
- Cookie is first-party (SameSite=Lax) to avoid CORS complexity.
- Expiry must match cookie lifetime to avoid drift.

**Section sources**
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)

### Environment Configuration
- Validates all required env vars at boot; fails fast with readable errors.
- Provides googleEnabled flag based on presence of client ID and secret.
- Defines JWT_SECRET, JWT_EXPIRES_IN, FRONTEND_URL, and other runtime settings.

Operational tips:
- Ensure JWT_SECRET is strong and unique.
- Keep JWT_EXPIRES_IN consistent with cookie maxAge.
- Configure GOOGLE_REDIRECT_URI to match your deployment.

**Section sources**
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)

### Data Model (Prisma)
- User: core identity with role, isActive, tokenVersion, timestamps.
- OAuthAccount: links external provider identities to users.
- AuditLog: append-only trail of security-relevant actions.

Implications:
- tokenVersion enables instant session revocation across all devices.
- AuditLog supports forensic analysis of login attempts and account changes.

**Section sources**
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)

### Frontend Server Session Reader
- getCurrentUser: server-side function that forwards the session cookie to the API’s /auth/me and caches the result per request.
- requireStaff: guards admin routes; redirects non-staff to storefront.

Best practices:
- Use cache() to avoid duplicate API calls within a request.
- Treat API failures as signed-out to keep pages resilient.

**Section sources**
- [auth-server.ts:1-53](file://frontend/lib/auth-server.ts#L1-L53)

### Frontend Auth Form
- Handles login and signup modes with client-side validation feedback.
- Displays Google button only when backend reports it enabled.
- Supports allowedRoles to restrict admin panel access and logs out if mismatched.
- Uses safe next-path handling and shows notices for OAuth failures.

UX details:
- Password visibility toggle.
- Field-level errors and banners.
- Pending state during submission.

**Section sources**
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)

### Role Types
- Shared Role type mirrors backend enum.
- isStaff utility centralizes staff checks.

Consistency tip:
- Keep frontend types aligned with backend schema to avoid mismatches.

**Section sources**
- [types.ts:1-20](file://frontend/lib/types.ts#L1-L20)

## Dependency Analysis
High-level dependencies:
- Routes depend on service functions, middleware, token utilities, and env configuration.
- Service depends on Prisma client and password hashing utilities.
- Middleware depends on token verification and Prisma client.
- Frontend server reader depends on session cookie name and API endpoints.
- Frontend form depends on API endpoints and role types.

```mermaid
graph LR
AR["auth.routes.ts"] --> ASV["auth.service.ts"]
AR --> AMS["auth.ts"]
AR --> TOK["tokens.ts"]
AR --> ENV["env.ts"]
ASV --> PRIS["schema.prisma"]
AMS --> TOK
AF["auth-form.tsx"] --> AR
AS["auth-server.ts"] --> AR
SC["session-cookie.ts"] --> AS
TT["types.ts"] --> AF
```

**Diagram sources**
- [auth.routes.ts:1-233](file://backend/src/modules/auth/auth.routes.ts#L1-L233)
- [auth.service.ts:1-229](file://backend/src/modules/auth/auth.service.ts#L1-L229)
- [auth.ts:1-71](file://backend/src/middleware/auth.ts#L1-L71)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-server.ts:1-53](file://frontend/lib/auth-server.ts#L1-L53)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-20](file://frontend/lib/types.ts#L1-L20)

**Section sources**
- [auth.routes.ts:1-233](file://backend/src/modules/auth/auth.routes.ts#L1-L233)
- [auth.service.ts:1-229](file://backend/src/modules/auth/auth.service.ts#L1-L229)
- [auth.ts:1-71](file://backend/src/middleware/auth.ts#L1-L71)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-93](file://backend/prisma/schema.prisma#L1-L93)
- [auth-form.tsx:1-362](file://frontend/components/auth/auth-form.tsx#L1-L362)
- [auth-server.ts:1-53](file://frontend/lib/auth-server.ts#L1-L53)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-20](file://frontend/lib/types.ts#L1-L20)

## Performance Considerations
- Login timing safety adds a constant-time bcrypt comparison even for unknown users; this is intentional and expected.
- Session validation includes a DB lookup per request; this is deliberate to support immediate revocation.
- Frontend getCurrentUser is wrapped in cache() to avoid repeated API calls within a request.
- Avoid large payloads; the public user shape excludes sensitive fields.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Google sign-in disabled: ensure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set; the backend will return a 503 otherwise.
- Open redirect protection: next parameters must be relative paths starting with "/"; absolute or protocol-containing values are rejected.
- Session not persisting: confirm the cookie is HttpOnly and SameSite=Lax; ensure the frontend proxies /api/v1/* to the backend.
- Immediate logout after login: check allowedRoles on the admin login page; non-staff users are logged out intentionally.
- Audit logs missing writes: audit failures are logged but do not break requests; investigate logger configuration if you rely on them.

**Section sources**
- [auth.routes.ts:120-232](file://backend/src/modules/auth/auth.routes.ts#L120-L232)
- [auth.service.ts:36-55](file://backend/src/modules/auth/auth.service.ts#L36-L55)
- [tokens.ts:55-63](file://backend/src/lib/tokens.ts#L55-L63)
- [auth-form.tsx:146-153](file://frontend/components/auth/auth-form.tsx#L146-L153)

## Conclusion
The authentication system combines robust backend validation, secure session handling, and clear frontend integration. It supports both email/password and Google OAuth, enforces role-based access, and maintains an audit trail. Security measures such as timing-safe login, session revocation via tokenVersion, and strict next-path validation protect against common attack vectors while keeping the developer experience straightforward.

[No sources needed since this section summarizes without analyzing specific files]