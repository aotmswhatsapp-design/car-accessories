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
- [auth-panel.tsx](file://frontend/components/auth/auth-panel.tsx)
- [auth-shell.tsx](file://frontend/components/auth/auth-shell.tsx)
- [auth-client.ts](file://frontend/lib/auth-client.ts)
- [account-nav.tsx](file://frontend/components/auth/account-nav.tsx)
- [types.ts](file://frontend/lib/types.ts)
</cite>

## Update Summary
**Changes Made**
- Enhanced role-based access control system supporting ADMIN, STAFF, and CUSTOMER roles throughout the authentication pipeline.
- Updated auth middleware to support new business logic with granular role checking via `requireRole()` function.
- Integrated expanded user model with role enforcement at both backend middleware and frontend guard levels.
- Added comprehensive role validation in login/signup flows ensuring proper role assignment and verification.
- Enhanced OAuth integration with role preservation for existing users linking Google accounts.
- **Updated** Enhanced authentication components with improved auth forms, auth panels, and auth shell with better styling and user experience improvements across auth-form.tsx, auth-panel.tsx, and auth-shell.tsx.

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
This document explains the authentication system for the car accessories application with enhanced role-based access control. The system supports three distinct roles: ADMIN (full administrative access), STAFF (limited administrative access), and CUSTOMER (standard user access). It covers how users sign up, log in with email/password or Google, how sessions are issued and validated with role information, and how role-based access is enforced on both backend routes and frontend pages. The design emphasizes security (timing-safe login, session revocation), auditability (action logging), and a clean separation between public storefront and staff/admin areas. **Updated** to reflect the enhanced role-based access control system with expanded role types and improved middleware integration, plus enhanced authentication components with improved styling and user experience.

## Project Structure
The authentication system spans backend Express modules, middleware, token utilities, Prisma schema, and Next.js server-side helpers plus client components with comprehensive role-based access control and enhanced UI components.

```mermaid
graph TB
subgraph "Frontend (Next.js)"
AF["Auth Form<br/>components/auth/auth-form.tsx"]
AP["Auth Panel<br/>components/auth/auth-panel.tsx"]
AS["Auth Shell<br/>components/auth/auth-shell.tsx"]
AN["Account Navigation<br/>components/auth/account-nav.tsx"]
ASS["Server Session Reader<br/>lib/auth-server.ts"]
SC["Session Cookie Name<br/>lib/session-cookie.ts"]
AC["Auth Client Hooks<br/>lib/auth-client.ts"]
TT["Role Types & Guards<br/>lib/types.ts"]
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
AP --> AR
AS --> AF
AN --> AF
ASS --> AR
SC -.-> AS
AC --> AF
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
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [auth.service.ts:1-212](file://backend/src/modules/auth/auth.service.ts#L1-L212)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [auth-form.tsx:1-338](file://frontend/components/auth/auth-form.tsx#L1-L338)
- [auth-panel.tsx:1-395](file://frontend/components/auth/auth-panel.tsx#L1-L395)
- [auth-shell.tsx:1-153](file://frontend/components/auth/auth-shell.tsx#L1-L153)
- [auth-server.ts:1-45](file://frontend/lib/auth-server.ts#L1-L45)
- [auth-client.ts:1-54](file://frontend/lib/auth-client.ts#L1-L54)
- [account-nav.tsx:1-397](file://frontend/components/auth/account-nav.tsx#L1-L397)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-322](file://frontend/lib/types.ts#L1-L322)

**Section sources**
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [auth.service.ts:1-212](file://backend/src/modules/auth/auth.service.ts#L1-L212)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [auth-form.tsx:1-338](file://frontend/components/auth/auth-form.tsx#L1-L338)
- [auth-panel.tsx:1-395](file://frontend/components/auth/auth-panel.tsx#L1-L395)
- [auth-shell.tsx:1-153](file://frontend/components/auth/auth-shell.tsx#L1-L153)
- [auth-server.ts:1-45](file://frontend/lib/auth-server.ts#L1-L45)
- [auth-client.ts:1-54](file://frontend/lib/auth-client.ts#L1-L54)
- [account-nav.tsx:1-397](file://frontend/components/auth/account-nav.tsx#L1-L397)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-322](file://frontend/lib/types.ts#L1-L322)

## Core Components
- Auth service: business logic for login, signup, Google OAuth, and logout auditing with role preservation.
- Auth routes: HTTP endpoints that validate input, issue/verify sessions with role information, and handle Google redirect flow through first-party proxy.
- Auth middleware: loads session from cookie, validates against DB with role checking, enforces auth and granular role permissions.
- Token utilities: JWT signing/verification with role payload, cookie options, and duration parsing.
- Environment config: typed environment variables, feature flags (Google, storage).
- Prisma schema: User model with Role enum (ADMIN, STAFF, CUSTOMER), OAuthAccount, AuditLog models and relationships.
- Frontend server helper: reads session cookie and fetches current user with role validation on the server.
- **Enhanced Frontend Auth Components**: 
  - Auth form: modern UI with motion animations, password visibility toggle, field-level validation, and role-based access control.
  - Auth panel: full-screen authentication interface with frosted glassmorphism design, brand elements, and enhanced UX.
  - Auth shell: reusable layout component providing consistent branding and visual hierarchy across authentication flows.
  - Account navigation: sophisticated account management with staff/customer differentiation and smooth transitions.
- Auth client hooks: React hooks for managing URL parameter handling and OAuth state without hydration mismatches.
- Role types: shared Role enum, STAFF_ROLES constant, and isStaff utility for role checking.

**Section sources**
- [auth.service.ts:1-212](file://backend/src/modules/auth/auth.service.ts#L1-L212)
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [auth-server.ts:1-45](file://frontend/lib/auth-server.ts#L1-L45)
- [auth-form.tsx:1-338](file://frontend/components/auth/auth-form.tsx#L1-L338)
- [auth-panel.tsx:1-395](file://frontend/components/auth/auth-panel.tsx#L1-L395)
- [auth-shell.tsx:1-153](file://frontend/components/auth/auth-shell.tsx#L1-L153)
- [account-nav.tsx:1-397](file://frontend/components/auth/account-nav.tsx#L1-L397)
- [auth-client.ts:1-54](file://frontend/lib/auth-client.ts#L1-L54)
- [types.ts:1-322](file://frontend/lib/types.ts#L1-L322)

## Architecture Overview
The system uses an HttpOnly, SameSite=Lax session cookie carrying a signed JWT with role information. On each request, middleware re-validates the user against the database to support immediate revocation (deactivation or tokenVersion bump) while preserving role information. Public routes accept optional sessions; protected routes require them with specific role checks. Google OAuth uses a full-page redirect flow through first-party proxy endpoints with a signed state payload for CSRF protection and safe next-path handling. **Updated** to reflect the enhanced role-based access control system with granular permission checking and role preservation across all authentication flows, plus enhanced frontend components with improved user experience and visual design.

```mermaid
sequenceDiagram
participant Client as "Browser"
participant FE as "Next.js Server"
participant API as "Express API"
participant Google as "Google OAuth"
participant DB as "Postgres"
Client->>FE : GET /login
FE-->>Client : HTML page with OAuth hooks
Client->>API : POST /api/v1/auth/login {email,password}
API->>DB : Find user by email
DB-->>API : User row with role
API->>API : Verify password (timing-safe)
API->>DB : Update lastLoginAt
API->>API : Sign session JWT + role + set HttpOnly cookie
API-->>Client : 200 JSON {user with role}
Client->>API : GET /api/v1/auth/me (with cookie)
API->>API : loadSession() verifies cookie, role & DB
API->>DB : Read user by id with role
DB-->>API : User row with role
API-->>Client : 200 JSON {user with role}
Client->>API : GET /api/v1/auth/google/start?next=/admin
API->>API : Validate next, sign state with role context
API-->>Client : 302 Redirect to Google
Client->>Google : Authorize
Google-->>API : GET /api/v1/auth/google/callback?code&state
API->>API : Verify state, exchange code for tokens
API->>API : Verify id_token audience
API->>DB : Find/link user by provider or email (preserve role)
API->>API : Set session cookie with role
API-->>Client : 302 Redirect to next with error handling
```

**Diagram sources**
- [auth.routes.ts:52-89](file://backend/src/modules/auth/auth.routes.ts#L52-L89)
- [auth.service.ts:47-79](file://backend/src/modules/auth/auth.service.ts#L47-L79)
- [auth.ts:20-63](file://backend/src/middleware/auth.ts#L20-L63)
- [tokens.ts:33-48](file://backend/src/lib/tokens.ts#L33-L48)
- [auth-client.ts:5-7](file://frontend/lib/auth-client.ts#L5-L7)

## Detailed Component Analysis

### Backend Auth Service
Responsibilities:
- Normalize and expose a public user shape including role information.
- Perform timing-safe login using a dummy hash when no user exists.
- Enforce account status checks and update last login timestamp.
- Create customers only via signup with default CUSTOMER role; never trust role from request body.
- Link or create accounts via Google OAuth, preserving existing roles for existing users.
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
AuditSuccess --> ReturnUser["Return public user + role + tokenVersion"]
```

**Diagram sources**
- [auth.service.ts:47-79](file://backend/src/modules/auth/auth.service.ts#L47-L79)

Key behaviors:
- Timing-safe login path prevents enumeration of valid emails.
- Account deactivation returns forbidden immediately.
- Successful login updates lastLoginAt and audits success.
- Signup always sets role to CUSTOMER regardless of input.
- Google flow links identities and preserves existing roles for existing users.
- **Updated** Enhanced role preservation ensures admin/staff users maintain their privileges when linking Google accounts.

**Section sources**
- [auth.service.ts:1-212](file://backend/src/modules/auth/auth.service.ts#L1-L212)

### Backend Auth Routes
Endpoints:
- GET /providers: exposes enabled providers (e.g., Google).
- POST /login: validates credentials, issues session cookie with role, returns public user.
- POST /signup: creates customer with CUSTOMER role, issues session cookie, returns public user.
- POST /logout: requires auth, audits logout, clears session cookie.
- GET /me: requires auth, returns public user with role.
- GET /session: non-strict, returns null user if not authenticated.
- GET /google/start: begins Google OAuth with signed state and safe next through first-party proxy.
- GET /google/callback: exchanges code, verifies id_token, links/creates user preserving role, sets session cookie, redirects with error handling.

Security considerations:
- Input validation via Zod schemas.
- Rate limiting per endpoint.
- Safe next-path validation to prevent open redirects.
- Signed state used as CSRF token for OAuth round-trip.
- Immediate session cookie setting via top-level navigation for maximum compatibility.
- **Updated** Enhanced error handling and redirect parameters for OAuth failures with role-aware routing.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant API as "Express API"
participant Google as "Google OAuth"
participant DB as "Postgres"
Browser->>API : GET /api/v1/auth/google/start?next=/admin
API->>API : Validate next, sign state with role context
API-->>Browser : 302 Redirect to Google
Browser->>Google : Authorize
Google-->>API : GET /api/v1/auth/google/callback?code&state
API->>API : Verify state, exchange code for tokens
API->>API : Verify id_token audience
API->>DB : Find/link user by provider or email (preserve role)
API->>API : Set session cookie with role
API-->>Browser : 302 Redirect to next with error params
Note over API,Browser : Error handling with ?error=google_failed&message=...
```

**Diagram sources**
- [auth.routes.ts:100-212](file://backend/src/modules/auth/auth.routes.ts#L100-L212)

**Section sources**
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)

### Backend Auth Middleware
Enhanced with granular role-based access control:
- loadSession: reads session cookie, verifies JWT, re-checks user in DB with role validation, attaches req.user if active and tokenVersion matches.
- requireAuth: short-circuits unauthenticated requests with unauthorized error.
- requireRole: guards routes by specific roles; provides adminOnly (ADMIN, STAFF) and ownerOnly (ADMIN) presets for different access levels.

Design rationale:
- Re-querying the DB ensures deactivation or tokenVersion changes revoke access immediately while preserving role integrity.
- Malformed/expired cookies degrade gracefully to unauthenticated rather than failing the request.
- **Updated** Enhanced role checking allows fine-grained access control where STAFF users can access most admin features but not owner-only operations.

**Section sources**
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)

### Token Utilities
- signSession: signs JWT with HS256, includes role payload, and configured expiry.
- verifySession: verifies JWT and throws unauthorized on failure.
- setSessionCookie/clearSessionCookie: sets HttpOnly, SameSite=Lax, secure in production, with maxAge derived from JWT_EXPIRES_IN.
- durationToSeconds: parses human-friendly durations like "8h".

Security notes:
- Cookie is first-party (SameSite=Lax) to avoid CORS complexity.
- Expiry must match cookie lifetime to avoid drift.
- **Updated** JWT payload now includes role information for client-side role checking.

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
Enhanced with role-based access control:
- User: core identity with Role enum (ADMIN, STAFF, CUSTOMER), isActive, tokenVersion, timestamps.
- OAuthAccount: links external provider identities to users.
- AuditLog: append-only trail of security-relevant actions.

Implications:
- tokenVersion enables instant session revocation across all devices.
- AuditLog supports forensic analysis of login attempts and account changes.
- **Updated** Role enum provides three-tier access control with clear separation between administrative and customer roles.

**Section sources**
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)

### Frontend Server Session Reader
- getCurrentUser: server-side function that forwards the session cookie to the API's /auth/me and caches the result per request.
- requireStaff: guards admin routes with role validation; redirects non-staff users to storefront.

Best practices:
- Use cache() to avoid duplicate API calls within a request.
- Treat API failures as signed-out to keep pages resilient.
- **Updated** Enhanced role checking ensures only ADMIN and STAFF users can access admin routes.

**Section sources**
- [auth-server.ts:1-45](file://frontend/lib/auth-server.ts#L1-L45)

### Enhanced Frontend Auth Components

#### Auth Form Component
Modern authentication form with enhanced user experience:
- Motion animations for smooth entry transitions with staggered animations.
- Password visibility toggle with eye icons for better UX.
- Field-level validation with real-time feedback and error display.
- Google OAuth integration with conditional rendering based on backend configuration.
- Role-based access control with allowedRoles prop for admin panel restrictions.
- Safe next-path handling with proper URL encoding and validation.
- Responsive design with mobile-first approach.

UX enhancements:
- Gradient backgrounds with flame orange accents matching brand identity.
- Frosted glass effects with backdrop blur for modern aesthetic.
- Loading states with animated spinners during form submission.
- Accessible form controls with proper ARIA attributes.
- **Updated** Enhanced error handling with proper message display and role-aware redirect parameters.

**Section sources**
- [auth-form.tsx:1-338](file://frontend/components/auth/auth-form.tsx#L1-L338)

#### Auth Panel Component
Full-screen authentication interface with premium design:
- Complete standalone authentication experience with brand elements.
- Warm charcoal background with grid pattern and flame orange refraction orbs.
- Frosted glass card design with gradient borders and shadow effects.
- Comprehensive form validation with inline error messages.
- Google OAuth button with loading states and disabled states.
- Forgot password functionality with mailto links.
- Brand logo integration with hover effects.

Visual design:
- Consistent typography with display fonts and tracking adjustments.
- Color scheme using flame orange gradients and white/gray tones.
- Responsive layout that works across all screen sizes.
- Smooth transitions and hover effects for interactive elements.
- **Updated** Improved OAuth error messaging and role-based user feedback.

**Section sources**
- [auth-panel.tsx:1-395](file://frontend/components/auth/auth-panel.tsx#L1-L395)

#### Auth Shell Component
Reusable layout component providing consistent branding:
- Two-column layout with brand panel and form area.
- Animated background with floating orbs and grid patterns.
- Customizable content slots for title, description, and bullet points.
- Mobile-responsive design with hidden brand panel on smaller screens.
- Footer with copyright information and location details.
- Consistent spacing and typography across all authentication flows.

Design principles:
- Maintains visual consistency across different authentication contexts.
- Provides flexible customization through props while maintaining defaults.
- Optimized for performance with minimal re-renders.
- **Updated** Enhanced styling with improved animations and visual hierarchy.

**Section sources**
- [auth-shell.tsx:1-153](file://frontend/components/auth/auth-shell.tsx#L1-L153)

#### Account Navigation Component
Sophisticated account management system:
- Module-scoped caching for immediate account chip updates without server round trips.
- Differentiated UI for staff vs customer users with appropriate menu items.
- Desktop dropdown menu with keyboard navigation and accessibility features.
- Mobile-optimized navigation with touch-friendly interactions.
- Sign out functionality with proper session cleanup and route refresh.
- Initials-based avatar generation with fallback handling.

Technical features:
- useSyncExternalStore for URL search state without hydration mismatches.
- Proper cleanup of event listeners and timers.
- Error handling for API failures with graceful degradation.
- **Updated** Enhanced role checking ensures proper menu item display and access control.

**Section sources**
- [account-nav.tsx:1-397](file://frontend/components/auth/account-nav.tsx#L1-L397)

### Auth Client Hooks
- GOOGLE_LINK: generates first-party proxy URLs for Google OAuth start endpoint.
- readNotice: extracts error messages from URL parameters for OAuth failures.
- readNext: retrieves next destination from URL parameters.
- useUrlSearch: React hook using useSyncExternalStore for URL search state without hydration mismatches.

**Updated** New component providing React hooks for OAuth state management and URL parameter handling that prevents hydration mismatches between server and client rendering.

**Section sources**
- [auth-client.ts:1-54](file://frontend/lib/auth-client.ts#L1-L54)

### Role Types and Guards
- Shared Role type mirrors backend enum with ADMIN, STAFF, CUSTOMER values.
- STAFF_ROLES constant defines which roles have administrative access.
- isStaff utility centralizes staff checks for consistent role validation.

Consistency tip:
- Keep frontend types aligned with backend schema to avoid mismatches.
- **Updated** Enhanced role system provides clear separation between administrative and customer access levels.

**Section sources**
- [types.ts:1-322](file://frontend/lib/types.ts#L1-L322)

## Dependency Analysis
High-level dependencies:
- Routes depend on service functions, middleware, token utilities, and env configuration.
- Service depends on Prisma client and password hashing utilities.
- Middleware depends on token verification, Prisma client, and role checking.
- Frontend server reader depends on session cookie name, API endpoints, and role validation.
- **Enhanced Frontend Dependencies**: Auth components depend on UI primitives, motion libraries, and icon libraries for enhanced user experience.
- Frontend form depends on API endpoints, role types, and auth client hooks.
- **Updated** Auth client hooks provide URL parameter handling and OAuth state management with role awareness.

```mermaid
graph LR
AR["auth.routes.ts"] --> ASV["auth.service.ts"]
AR --> AMS["auth.ts"]
AR --> TOK["tokens.ts"]
AR --> ENV["env.ts"]
ASV --> PRIS["schema.prisma"]
AMS --> TOK
AF["auth-form.tsx"] --> AR
AF --> AC["auth-client.ts"]
AF --> AN["account-nav.tsx"]
AP["auth-panel.tsx"] --> AR
AP --> AC
AS["auth-shell.tsx"] --> AF
ASS["auth-server.ts"] --> AR
SC["session-cookie.ts"] --> AS
TT["types.ts"] --> AF
AC --> AF
```

**Diagram sources**
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [auth.service.ts:1-212](file://backend/src/modules/auth/auth.service.ts#L1-L212)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [auth-form.tsx:1-338](file://frontend/components/auth/auth-form.tsx#L1-L338)
- [auth-panel.tsx:1-395](file://frontend/components/auth/auth-panel.tsx#L1-L395)
- [auth-shell.tsx:1-153](file://frontend/components/auth/auth-shell.tsx#L1-L153)
- [auth-server.ts:1-45](file://frontend/lib/auth-server.ts#L1-L45)
- [auth-client.ts:1-54](file://frontend/lib/auth-client.ts#L1-L54)
- [account-nav.tsx:1-397](file://frontend/components/auth/account-nav.tsx#L1-L397)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-322](file://frontend/lib/types.ts#L1-L322)

**Section sources**
- [auth.routes.ts:1-213](file://backend/src/modules/auth/auth.routes.ts#L1-L213)
- [auth.service.ts:1-212](file://backend/src/modules/auth/auth.service.ts#L1-L212)
- [auth.ts:1-93](file://backend/src/middleware/auth.ts#L1-L93)
- [tokens.ts:1-72](file://backend/src/lib/tokens.ts#L1-L72)
- [env.ts:1-108](file://backend/src/config/env.ts#L1-L108)
- [schema.prisma:1-295](file://backend/prisma/schema.prisma#L1-L295)
- [auth-form.tsx:1-338](file://frontend/components/auth/auth-form.tsx#L1-L338)
- [auth-panel.tsx:1-395](file://frontend/components/auth/auth-panel.tsx#L1-L395)
- [auth-shell.tsx:1-153](file://frontend/components/auth/auth-shell.tsx#L1-L153)
- [auth-server.ts:1-45](file://frontend/lib/auth-server.ts#L1-L45)
- [auth-client.ts:1-54](file://frontend/lib/auth-client.ts#L1-L54)
- [account-nav.tsx:1-397](file://frontend/components/auth/account-nav.tsx#L1-L397)
- [session-cookie.ts:1-12](file://frontend/lib/session-cookie.ts#L1-L12)
- [types.ts:1-322](file://frontend/lib/types.ts#L1-L322)

## Performance Considerations
- Login timing safety adds a constant-time bcrypt comparison even for unknown users; this is intentional and expected.
- Session validation includes a DB lookup per request; this is deliberate to support immediate revocation while preserving role integrity.
- Frontend getCurrentUser is wrapped in cache() to avoid repeated API calls within a request.
- Avoid large payloads; the public user shape excludes sensitive fields but includes role information.
- **Enhanced Frontend Performance**: 
  - useSyncExternalStore hook provides efficient URL parameter reading without causing hydration mismatches or unnecessary re-renders.
  - Module-scoped caching in account navigation eliminates redundant API calls for account state.
  - Motion animations use optimized transition properties for smooth performance.
  - Lazy loading of Google OAuth button reduces initial bundle size.
- **Updated** Role checking is performed efficiently with minimal overhead through centralized utility functions.

## Troubleshooting Guide
Common issues and resolutions:
- Google sign-in disabled: ensure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set; the backend will return a 503 otherwise.
- Open redirect protection: next parameters must be relative paths starting with "/"; absolute or protocol-containing values are rejected.
- Session not persisting: confirm the cookie is HttpOnly and SameSite=Lax; ensure the frontend proxies /api/v1/* to the backend.
- Immediate logout after login: check allowedRoles on the admin login page; non-staff users are logged out intentionally.
- Audit logs missing writes: audit failures are logged but do not break requests; investigate logger configuration if you rely on them.
- **Enhanced Frontend Issues**: 
  - OAuth callback errors: check URL parameters for ?error=google_failed&message=... and ensure proper error handling in the auth form.
  - Hydration mismatches: use the provided useUrlSearch hook instead of direct window.location.search access in useEffect.
  - Role access issues: verify that users have appropriate roles (ADMIN/STAFF for admin access, CUSTOMER for storefront); check that role preservation works correctly when linking Google accounts.
  - Animation performance: ensure motion library is properly installed and imported for smooth transitions.
  - Form validation errors: check field-level error handling and ensure proper ARIA attributes for accessibility.
  - Brand styling inconsistencies: verify CSS classes and Tailwind configuration for consistent visual appearance.

**Section sources**
- [auth.routes.ts:100-212](file://backend/src/modules/auth/auth.routes.ts#L100-L212)
- [auth.service.ts:47-79](file://backend/src/modules/auth/auth.service.ts#L47-L79)
- [tokens.ts:55-63](file://backend/src/lib/tokens.ts#L55-L63)
- [auth-form.tsx:146-153](file://frontend/components/auth/auth-form.tsx#L146-L153)
- [auth-client.ts:11-54](file://frontend/lib/auth-client.ts#L11-L54)
- [auth.ts:74-93](file://backend/src/middleware/auth.ts#L74-L93)

## Conclusion
The authentication system combines robust backend validation, secure session handling, and clear frontend integration with enhanced role-based access control. It supports both email/password and Google OAuth, enforces three-tier role-based access (ADMIN, STAFF, CUSTOMER), and maintains an audit trail. Security measures such as timing-safe login, session revocation via tokenVersion, strict next-path validation, and granular role checking protect against common attack vectors while keeping the developer experience straightforward. **Updated** The enhanced role-based access control system provides flexible permission management with clear separation between administrative and customer roles, while maintaining backward compatibility and security best practices throughout the authentication pipeline. Additionally, the enhanced frontend authentication components deliver a premium user experience with modern design patterns, smooth animations, and comprehensive accessibility support, creating a cohesive and professional authentication flow across the entire application.