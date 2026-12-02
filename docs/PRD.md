# PRD — Hunterz Commerce Platform

**Status:** Draft for review
**Date:** 2026-12-02
**Owners:** Hunterz Car Accessories (business), engineering
**Existing system:** `frontend/` — Next.js 16 marketing site, 8 service pages, WhatsApp enquiry funnel

---

## 1. Problem

Hunterz sells car accessories and fitment out of a single Vijayawada store. Today the
website is purely informational: every call to action ends in a WhatsApp handoff through
the `Enquiry` component. There is no catalogue, no stock record, no price list, no order
record, and no way to take a payment online.

The business consequence is that every sale requires a human to be in the chat, quote a
price from memory, and reconcile the payment manually. Products cannot be browsed, prices
cannot be kept consistent, and there is no history to report on.

## 2. Goal

Add an e-commerce capability to the existing site: the admin maintains a product catalogue
with images, price and fitting charge; customers browse it, add items to a cart, pay
through Razorpay, and collect/fit the order at the store. Sales stop depending on a human
answering WhatsApp.

### Success criteria

- A staff member with no technical training can add a product with photos, price, fitting
  charge and stock, and publish it, without touching code or a database.
- A customer on a phone can go from landing on `/shop` to a confirmed Razorpay payment in
  under three minutes, without creating an account.
- Every paid order appears in the admin panel with the exact items, prices and fitting
  charges at the time of purchase, and cannot be silently altered afterwards.
- No payment is ever recorded as successful without a verified Razorpay signature.

## 3. Non-goals (explicitly out of scope for this release)

These are recorded so they are not quietly assumed:

- Self-service password reset by email. Staff reset a password from the admin panel, and
  the "Forgot password?" link opens a pre-addressed mail to the store, until an email
  provider is added.
- Sign-in providers other than email + password and Google.
- Saved addresses and wishlists.
- Home delivery, courier integration, pincode serviceability, shipping fees.
- Selling services (PPF, ceramic, sound proofing) as bookable, priced packages.
- Vehicle fitment matrix (make/model/variant rows) and "fits my car" filtering.
- Coupons, discount codes, loyalty, referrals, gift cards.
- Reviews and ratings.
- Multi-warehouse, multi-store, multi-currency.
- Editing the eight marketing service pages from the admin panel (no CMS).
- Email or SMS notifications. Order status is visible on the order page; the existing
  WhatsApp button remains the contact channel.
- Returns and refunds workflow (Razorpay refunds are performed in the Razorpay dashboard;
  the platform records only the resulting status).

## 4. Users and roles

| Role | Who | Can |
|---|---|---|
| Visitor | anonymous | Browse the shop, view products, add to a cart, sign up or sign in |
| CUSTOMER | signed-in shopper | Everything a visitor can, plus persistent cart, own order history and fitting records |
| ADMIN | business owner | Everything STAFF can do, plus manage staff accounts and store settings |
| STAFF | shop staff | Products, images, categories, orders, stock. No settings, no user management |

One `User` table holds all three roles; there is no separate admin table. A sign-up — by
email or by Google — always creates a CUSTOMER. STAFF and ADMIN are granted only by the
seed or by an ADMIN. Google sign-in links onto an existing account by email, so an admin
who signs in with Google keeps their role rather than being demoted to customer.

`/admin/*` is gated twice: an optimistic cookie-presence check in `proxy.ts` that stops the
route rendering at all, and the authoritative `requireStaff()` read, which verifies the
session against the API and enforces the role.

An order is still retrievable by its `orderNumber` plus an `accessToken`, so a guest can
complete a checkout without an account, and a customer can share an order link.

## 5. System architecture

```
Browser
  │
  ▼
frontend (Next.js 16, :3000)
  ├── marketing:  /  /services/*                     (unchanged)
  ├── auth:       /login  /signup
  ├── storefront: /shop  /product/[slug]  /cart  /checkout  /order/[orderNumber]
  ├── admin:      /admin/login  /admin  /admin/products  /admin/categories
                  /admin/orders  /admin/settings
  ├── proxy.ts    optimistic /admin gate (cookie presence only)
  └── rewrites (next.config.ts)
        /api/v1/:path*  →  http://127.0.0.1:4000/api/v1/:path*
  │
  ▼
backend (Express 5 + TypeScript, :4000)
  ├── Prisma ORM ──► Supabase Postgres
  │                    pooled :6543 for the app, direct :5432 for migrations
  ├── Supabase Storage (service role key; sharp re-encodes to WebP on upload)
  └── Razorpay Orders API + webhook                        (phase 4)
```

### Why a Next.js rewrite instead of CORS

The browser only ever issues requests to the frontend origin. This makes the session
cookie first-party (`SameSite=Lax`, `HttpOnly`), removes CORS preflight from every admin
call, and collapses two services behind one public domain in production.

Product images are the exception: they are served from `*.supabase.co`, so
`next.config.ts` allows exactly that host in `images.remotePatterns`.

Server-side rendering in the admin reaches the backend directly through
`INTERNAL_API_URL` and forwards the incoming `cookie` header, because a server component
has no browser cookie jar.

### Repository layout

```
car-accessories/
├── docs/PRD.md                 # this document
├── frontend/                   # existing Next.js app (extended)
│   ├── app/(site)/             # marketing + storefront, URL-transparent route group
│   ├── app/login/  app/signup/ # customer auth
│   ├── app/admin/              # admin panel; (protected)/ route group carries the guard
│   ├── proxy.ts                # optimistic /admin gate
│   ├── lib/api.ts              # typed fetch wrappers for the backend
│   ├── lib/auth-server.ts      # getCurrentUser / requireStaff (server only)
│   └── lib/cart.tsx            # localStorage cart provider
└── backend/                    # new service
    ├── prisma/schema.prisma
    ├── prisma/migrations/
    ├── prisma/seed.ts
    ├── src/app.ts              # express app assembly
    ├── src/server.ts           # listen
    ├── src/config/env.ts       # zod-validated env, fails fast at boot
    ├── src/lib/                # prisma, password, tokens, storage, supabase, logger, errors
    ├── src/middleware/         # loadSession, requireAuth, requireRole, validate, errorHandler
    ├── src/modules/            # auth, uploads, then categories, products, catalog,
    │                           # orders, payments, settings
    └── .env.example            # no uploads directory: media lives in Supabase
```

### Tech choices

| Layer | Choice | Reason |
|---|---|---|
| Backend runtime | Node 24, Express 5, TypeScript strict | Explicit request; small surface; deploys anywhere |
| ORM | Prisma | Typed client, real migrations, readable schema |
| Validation | Zod, on every route boundary | One schema per request; no unvalidated input reaches Prisma |
| Auth | Own `User` table + JWT in `HttpOnly` cookie, bcrypt cost 12, Google OAuth redirect flow | Prisma is the stated data layer, so running Supabase Auth alongside it would mean two competing identity stores |
| Payments | Razorpay Orders API + Checkout.js + webhook | Standard Indian retail flow, supports UPI/cards/netbanking |
| Media | Supabase Storage bucket, `sharp` re-encode to WebP + 480px thumbnail | No server disk to lose; the browser gets one modern format at a known size |
| DB | Supabase Postgres (managed) | Managed backups and pooling; no Docker requirement on the developer's machine |
| Tests | Vitest + Supertest, Playwright for one end-to-end path | Unit-test price math and signature verification; prove the flow once |
| Verification | extend the existing headless-Chrome CDP scripts (`verify-*.mjs`) | Matches established repo convention and JSON reporting |

## 6. Data model

All monetary columns are `Int` holding **paise** (₹1 = 100 paise). No floats anywhere.

### User

| Field | Type | Notes |
|---|---|---|
| id | String PK | uuid; rows can be created client-side or backfilled |
| email | String unique | lowercased on write |
| passwordHash | String? | bcrypt cost 12; null for Google-only accounts |
| name | String | |
| avatarUrl / phone | String? | |
| role | enum `ADMIN`, `STAFF`, `CUSTOMER` | default `CUSTOMER` |
| emailVerifiedAt | DateTime? | set by the seed and by Google |
| isActive | Boolean | default true; a false account cannot sign in |
| tokenVersion | Int | bumped on logout and password change to revoke outstanding JWTs |
| lastLoginAt | DateTime? | |
| createdAt / updatedAt | DateTime | |

### OAuthAccount

| Field | Type | Notes |
|---|---|---|
| id | String PK | uuid |
| userId | String FK | cascades on user delete |
| provider | enum `GOOGLE` | |
| providerAccountId | String | Google's stable `sub` |
| email | String? | as reported by the provider |

Unique on `(provider, providerAccountId)`. Also: `Setting` (key PK, JSON value) and an
append-only `AuditLog` (userId?, action, ip, userAgent, JSON meta).

### Category

| Field | Type | Notes |
|---|---|---|
| id | Int PK | |
| name | String | e.g. "Interior" |
| slug | String unique | kebab-case, derived from name, editable |
| description | String? | |
| imagePath | String? | relative media path |
| sortOrder | Int | default 0 |
| isActive | Boolean | default true; inactive hides from shop and blocks new orders |

### Product

| Field | Type | Notes |
|---|---|---|
| id | Int PK | |
| name | String | |
| slug | String unique | derived from name, editable, unique |
| sku | String? unique | optional internal code |
| shortDescription | String? | max 160 chars, shown on cards |
| description | String | long text, plain text with paragraph breaks |
| categoryId | Int FK → Category | `Restrict` on delete |
| brand | String? | |
| vehicleCompatibility | String? | free text, e.g. "Fortuner, Innova Crysta" |
| priceInPaise | Int | GST-inclusive customer-facing price |
| compareAtPriceInPaise | Int? | optional strike-through MRP; must be > price |
| fittingChargeInPaise | Int | default 0; GST-inclusive; 0 = no fitting |
| stock | Int | default 0; must be ≥ 0 |
| lowStockThreshold | Int | default 3; drives admin badge only |
| status | enum `DRAFT`, `ACTIVE`, `ARCHIVED` | only `ACTIVE` is visible to the shop |
| isFeatured | Boolean | default false |
| sortOrder | Int | default 0 |
| createdAt / updatedAt | DateTime | |

### ProductImage

| Field | Type | Notes |
|---|---|---|
| id | Int PK | |
| productId | Int FK → Product | `Cascade` delete |
| path | String | storage key in the bucket, e.g. `products/2026/12/uuid.webp` |
| alt | String? | |
| sortOrder | Int | first image is the card/primary image |

A product must have at least one image before it can be set `ACTIVE`; the API enforces
this so a published product can never render an empty card.

### Order

| Field | Type | Notes |
|---|---|---|
| id | Int PK | |
| orderNumber | String unique | `HZ-YYYYMM-` + zero-padded id, e.g. `HZ-202612-000142` |
| accessToken | String unique | UUIDv4; lets a guest read this order without an account |
| status | enum | see lifecycle below |
| customerName | String | |
| customerPhone | String | normalised to digits, 10–15 |
| customerEmail | String? | |
| notes | String? | customer message |
| subtotalInPaise | Int | Σ unit price × qty |
| fittingTotalInPaise | Int | Σ fitting charge × qty |
| totalInPaise | Int | subtotal + fitting |
| taxInPaise | Int | GST contained in `totalInPaise` |
| currency | String | fixed `INR` |
| razorpayOrderId | String? | current attempt |
| razorpayPaymentId | String? | |
| razorpaySignature | String? | |
| paidAt | DateTime? | |
| stockIssue | Boolean | default false; set when decrement failed at capture |
| createdAt / updatedAt | DateTime | |

### OrderItem

Snapshots, not references. A later price edit or product deletion must never rewrite
order history.

| Field | Type | Notes |
|---|---|---|
| id | Int PK | |
| orderId | Int FK → Order | `Cascade` |
| productId | Int? FK → Product | `SetNull` on delete; kept for reporting only |
| productName | String | snapshot |
| productSlug | String | snapshot |
| imagePath | String? | snapshot |
| unitPriceInPaise | Int | snapshot |
| fittingChargeInPaise | Int | snapshot |
| quantity | Int | 1–20 |
| lineTotalInPaise | Int | (unit + fitting) × quantity |

### OrderStatusHistory

| Field | Type | Notes |
|---|---|---|
| id | Int PK | |
| orderId | Int FK → Order | `Cascade` |
| fromStatus / toStatus | enum? / enum | null `fromStatus` for creation |
| note | String? | |
| changedByAdminId | Int? FK → AdminUser | null for system transitions |
| createdAt | DateTime | |

### PaymentEvent

Webhook idempotency ledger.

| Field | Type | Notes |
|---|---|---|
| id | Int PK | |
| eventId | String unique | Razorpay event id; duplicate deliveries are no-ops |
| type | String | e.g. `payment.captured` |
| orderId | Int? FK → Order | `SetNull` |
| razorpayOrderId | String? | indexed; resolves the order when it cannot be parsed |
| payload | Json | raw body, for forensics |
| createdAt | DateTime | |

### Setting

Key/value store for store-level configuration.

| key | value |
|---|---|
| `store.name` | "Hunterz Car Accessories" |
| `store.phone` | "+91 99598 95500" |
| `store.email` | "hunterzvijaywada@gmail.com" |
| `store.address` | "Siddhartha Nagar, Vijayawada, Andhra Pradesh 520010" |
| `store.gstin` | GSTIN printed on invoices |
| `tax.ratePercent` | `18` |
| `tax.split` | `intra` → CGST 9% + SGST 9% |
| `order.invoicePrefix` | `HZ` |
| `order.fittingNote` | Text shown on the order page, e.g. fitting slot instructions |

## 7. Pricing, tax and order arithmetic

Rules, in the order the server applies them:

1. Prices are **GST-inclusive**. The customer always sees the final number on the
   product card, so the cart total never surprises them.
2. For each cart line: `lineTotal = (unitPriceInPaise + fittingChargeInPaise) × quantity`
3. `subtotalInPaise = Σ (unitPriceInPaise × quantity)`
4. `fittingTotalInPaise = Σ (fittingChargeInPaise × quantity)`
5. `totalInPaise = subtotalInPaise + fittingTotalInPaise`
6. `taxInPaise = round(totalInPaise × 18 / 118)` — the tax *contained* in the total, not
   added to it.
7. `taxableValueInPaise = totalInPaise − taxInPaise`
8. `cgstInPaise = floor(taxInPaise / 2)`; `sgstInPaise = taxInPaise − cgstInPaise` so the
   two halves always sum back to the total tax.

**The client never supplies a price.** The order endpoint accepts only
`{ productId, quantity }` per line and resolves every amount from the database inside the
transaction that creates the order. A tampered cart cannot change what is charged.

Cart expiry: an unpaid order stays payable for 24 hours, after which the order page shows
"expired" and the customer must re-order. Stock was never reserved, so nothing leaks.

## 8. Order lifecycle

```
                 ┌──────────┐
  create order → │ PENDING  │
                 └────┬─────┘
        verified signature │        24h with no payment
                 ┌───────▼──────┐   ┌──────────┐
                 │ PAYMENT_PAID │   │ EXPIRED  │
                 └───────┬──────┘   └──────────┘
   admin confirms        │
                 ┌───────▼──────┐
                 │  CONFIRMED   │
                 └───┬───────┬──┘
        ready for fit│       │customer cancels
              ┌──────▼───┐  ┌▼──────────┐
              │  READY   │  │ CANCELLED │
              └─────┬────┘  └───────────┘
       handed over  │
              ┌─────▼─────┐
              │ COMPLETED │
              └───────────┘

  REFUNDED — reachable from PAID/CONFIRMED/READY/CANCELLED via dashboard refund
```

Transitions the admin may perform: `PAYMENT_PAID → CONFIRMED`, `CONFIRMED → READY`,
`READY → COMPLETED`, `PENDING → CANCELLED`, `CONFIRMED → CANCELLED`.
The API rejects any other transition with `409`. Every transition writes an
`OrderStatusHistory` row.

## 9. API contract

Base path `/api/v1`. All responses are JSON. Errors use
`{ error: { code, message, details? } }` with codes such as `VALIDATION_FAILED`,
`NOT_FOUND`, `UNAUTHORIZED`, `FORBIDDEN`, `CONFLICT`, `INSUFFICIENT_STOCK`,
`PAYMENT_VERIFICATION_FAILED`, `INVALID_TRANSITION`, `RATE_LIMITED`.

### Public

| Method | Path | Purpose |
|---|---|---|
| GET | `/categories` | Active categories with product counts |
| GET | `/products` | Query: `category`, `q`, `min`, `max`, `sort` (`newest`\|`price-asc`\|`price-desc`\|`name`), `page` (1-based), `limit` (≤ 48), `featured`. Returns `{ items, page, limit, total, totalPages }`. Only `ACTIVE` products |
| GET | `/products/:slug` | Product with images, category, and 4 related products from the same category |
| POST | `/orders` | Body `{ customer: { name, phone, email?, notes? }, items: [{ productId, quantity }] }`. Validates, prices server-side, creates `Order` + Razorpay order, returns `{ orderNumber, accessToken, amountInPaise, razorpayOrderId, razorpayKeyId, prefill }` |
| GET | `/orders/:orderNumber` | Requires `?token=` matching `accessToken`. Returns order, items, status timeline, and `razorpayKeyId` when still payable |
| POST | `/orders/:orderNumber/verify` | Body `{ token, razorpay_order_id, razorpay_payment_id, razorpay_signature }`. Verifies HMAC, marks paid, decrements stock. Idempotent: a second call for an already-paid order returns `200` with the same order |
| POST | `/orders/:orderNumber/retry` | Body `{ token }`. Creates a fresh Razorpay order for an unpaid, unexpired order and replaces `razorpayOrderId` |
| POST | `/payments/webhook` | Raw-body Razorpay webhook. Handles `payment.captured`, `payment.failed`, `refund.processed`. Deduplicated by `eventId` |

### Admin (all require a valid `hz_session` cookie with role ADMIN or STAFF)

| Method | Path | Purpose |
|---|---|---|
| POST | `/admin/auth/login` | `{ email, password }` → sets cookie, returns admin |
| POST | `/admin/auth/logout` | Clears cookie |
| GET | `/admin/auth/me` | Current admin, or `401` |
| GET/POST | `/admin/categories` | List all (incl. inactive) / create |
| PATCH/DELETE | `/admin/categories/:id` | Update / delete (blocked with `409` if products reference it) |
| GET | `/admin/products` | Query: `q`, `status`, `category`, `page`, `limit`, `lowStock` |
| POST | `/admin/products` | Create. Body validated by `productCreateSchema` |
| GET | `/admin/products/:id` | Full product incl. images |
| PATCH | `/admin/products/:id` | Partial update. Cannot set `ACTIVE` without ≥ 1 image |
| DELETE | `/admin/products/:id` | Soft-archive if referenced by any order, hard delete otherwise |
| POST | `/admin/products/:id/images` | Multipart, field `files` (1–8). Returns created images |
| PATCH | `/admin/products/:id/images/order` | `{ ids: number[] }` — reorder / set primary |
| DELETE | `/admin/products/:id/images/:imageId` | Remove one image and its file |
| GET | `/admin/orders` | Query: `status`, `q` (order number, name, phone), `from`, `to`, `page`, `limit` |
| GET | `/admin/orders/:id` | Order with items, history, payment events |
| PATCH | `/admin/orders/:id/status` | `{ status, note? }` — validated against allowed transitions |
| GET | `/admin/orders/:id/invoice` | HTML invoice, print-ready, GSTIN + CGST/SGST breakdown |
| GET/PATCH | `/admin/settings` | Store settings (OWNER only for PATCH) |
| GET | `/admin/stats` | Dashboard: today's orders/revenue, pending payments, low stock, total active products |

## 10. Customer flows

### Browse and add to cart

`/shop` renders a server-side page: category chips, search box, sort select, product grid,
pagination. Product cards show primary image, name, brand, price, and a fitting-charge
badge when non-zero. `/product/[slug]` shows an image gallery (thumbnails + main),
description, vehicle compatibility, stock state, quantity stepper, and two actions:
**Add to Cart** (primary) and **Enquire on WhatsApp** (secondary, preserves the existing
conversation channel).

Add to cart opens a cart drawer with the item and a "View cart" link. Cart state lives in
`localStorage` through a React context, hydrating after mount to avoid a server/client
mismatch.

### Cart

`/cart` re-fetches each line's product from the API on mount. If a price changed, the line
shows the new price with a "price updated" note; if stock ran out or the product was
archived, the line is marked unavailable and excluded from the total. The customer can
change quantity (clamped to stock and 20) or remove items. Empty state links back to
`/shop`.

### Checkout

`/checkout` collects name (required), phone (required, validated as Indian mobile),
email (optional), notes (optional), then shows the summary: items, subtotal, fitting total,
GST included line, and total. Stock and prices are re-validated on submit.

Pressing **Pay ₹X** calls `POST /orders`, then opens Razorpay Checkout with the returned
order id, prefilled name/phone/email and the brand flame theme. On handler success it
posts to `/verify` and redirects to `/order/[orderNumber]?token=…`. If the customer closes
the modal, they land on the same order page in `PENDING` state with a **Pay now** button
that calls `/retry` and reopens Checkout.

### Order page

`/order/[orderNumber]?token=…` shows status, a timeline, itemised lines with prices and
fitting charges, totals with the GST note, store address and fitting instructions, and a
WhatsApp link prefilled with the order number. An invalid or missing token shows a plain
"Order not found" page — never a 404 that leaks whether the order exists.

## 11. Admin flows

**Login** → email/password → cookie → `/admin` dashboard.

**Product editor** is the centrepiece and must be usable by non-technical staff:

- Create/edit form: name, slug (auto-derived, editable), category, brand, vehicle
  compatibility, short description, long description, price ₹, MRP ₹ (optional), fitting
  charge ₹, stock, low-stock threshold, featured toggle.
- Rupee inputs accept decimals and are converted to paise on submit; the form shows the
  paise value back so a mistake is visible.
- Image upload: drag-and-drop or file picker, up to 8 images, 5 MB each, JPEG/PNG/WebP.
  Uploads happen immediately and show thumbnails with reorder and delete controls; the
  first image is the primary.
- Actions: **Save draft** and **Publish** (Publish is disabled with an explanatory hint
  while there are no images).
- A live card preview shows what the shop will render.

**Categories** — inline table with name, slug, sort order, active toggle, product count;
create/edit in a side panel; delete blocked while products reference the category.

**Orders** — table with order number, customer, total, status, created time; filters by
status and date range; search by order number, name or phone. Detail page shows items,
payment reference, timeline, and the allowed status transitions as buttons. Invoice opens
in a new tab, print-styled, with GSTIN, taxable value, CGST, SGST, total and a
"prices inclusive of GST" note.

**Stock** — products below `lowStockThreshold` surface as a dashboard list and a table
filter. No email alerts in this release.

## 12. Frontend integration changes

1. **Route group refactor.** `WhatsAppButton` sits in the root layout today, so it would
   float over the admin panel. Move every existing marketing page from `app/` into
   `app/(site)/` (route groups do not change URLs) and move `<WhatsAppButton />` into
   `app/(site)/layout.tsx`. `app/globals.css`, fonts and metadata stay in the root layout.
2. **Navbar.** Add a `Shop` link and a cart button with an item-count badge, in both the
   desktop bar and the mobile panel. Keep the existing section-scroll behaviour on `/`.
3. **`next.config.ts`.** Add the `/api/v1/*` rewrite to the backend and
   `images.remotePatterns` for the Supabase Storage host.
4. **New libs.** `lib/api.ts` (typed fetch with error normalisation), `lib/cart.tsx`
   (context + localStorage), `lib/money.ts` (`paise → ₹1,234` formatting and rupee input
   parsing).
5. **Next 16 specifics.** `cacheComponents: true` and `partialPrefetching: true` are
   enabled, so `cookies()` cannot be read outside a `<Suspense>` boundary. That is why the
   admin guard sits behind one in `app/admin/(protected)/layout.tsx`, and why `proxy.ts`
   exists: a partially prerendered segment is still serialised into the flight payload, so
   only an earlier redirect keeps admin markup away from anonymous visitors. Per
   `frontend/AGENTS.md`, read `node_modules/next/dist/docs/` before writing Next code rather
   than assuming App Router semantics from memory.

## 13. Security

- Passwords: bcrypt cost 12. No plaintext, no reversible hashing.
- Session: JWT (8 h) in an `HttpOnly`, `SameSite=Lax`, `Secure`-in-production cookie
  named `hz_session`. Logout clears it and bumps `tokenVersion` to revoke outstanding
  tokens. Cookie is first-party because of the rewrite.
- CSRF: `SameSite=Lax` plus a backend `Origin`/`Referer` allowlist check on every
  state-changing request.
- Authorisation: `loadSession` then `requireAuth` / `requireRole` on every authenticated
  route; `/admin/*` requires ADMIN or STAFF, and the frontend refuses to render it at all
  without a session cookie.
- Input: Zod schema per endpoint, strict objects (unknown keys rejected).
- Uploads: `sharp` sniffs the real format — never the client's filename or
  `Content-Type` — accepts only JPEG/PNG/WebP/AVIF, re-encodes to WebP at a 1600px maximum
  edge plus a 480px thumbnail, and writes both to Supabase Storage under
  `<prefix>/<folder>/YYYY/MM/`. A failed thumbnail rolls back the main object, so no
  half-stored image is ever recorded. 5 MB per file, 8 files per request.
- Payments: `RAZORPAY_KEY_SECRET` server-only. Signature is HMAC-SHA256 of
  `razorpay_order_id|razorpay_payment_id` compared with `crypto.timingSafeEqual`. An order
  is never marked paid from a client claim alone.
- Webhook: raw body (`express.raw`) mounted **before** the JSON parser; verified with
  `X-Razorpay-Signature`; deduplicated by `eventId`.
- Rate limits: login 10 attempts / 15 min / IP, sign-up 5 / hour / IP, OAuth start
  20 / 15 min / IP; order creation 10 / hour / IP; webhook excluded.
- Headers: Helmet, `express.json({ limit: '100kb' })`, `trust proxy` in production.
- Order access requires the secret `accessToken`; order numbers alone are not enough even
  though they are sequential.

## 14. Error handling

| Situation | Behaviour |
|---|---|
| Add to cart, product went out of stock | Cart line marked unavailable, excluded from total, message shown |
| Price changed since add to cart | Cart shows updated price with a notice; charge uses the new price |
| Stock ran out between checkout open and submit | `409 INSUFFICIENT_STOCK` with the offending product names; cart reopened |
| Razorpay modal dismissed | Order stays `PENDING`; order page offers Pay now |
| Verify call fails but payment succeeded | Customer sees "confirming payment"; webhook settles it; order page refreshes to paid |
| Webhook arrives before the browser returns | Order is already paid when the redirect lands; verify call is idempotent |
| Duplicate webhook delivery | `eventId` unique constraint makes it a no-op |
| Stock decrement fails at capture | Payment kept, `stockIssue = true`, surfaced in the admin as "needs attention" |
| Backend unreachable from the storefront | Shop pages render a friendly retry state; checkout refuses to start rather than pretending |
| Admin session expired mid-edit | `401` → redirected to `/admin/login?next=<path>`; unsaved form state kept in the client until navigation |

## 15. Non-functional requirements

- **Performance:** `/shop` LCP under 2.5 s on a mid-range Android over 4G; product grid
  paginated at 24; images served with explicit dimensions and `sizes`; shop pages
  revalidate at 60 s.
- **Responsiveness:** every new page usable from 360 px to 1920 px; admin usable on a
  tablet, comfortable on desktop.
- **Accessibility:** forms labelled, focus-visible states on every control, keyboard-operable
  image reordering, AA contrast, live-region announcements for cart and payment feedback.
- **Design consistency:** reuse the existing `ink`/`flame` tokens and `font-display`
  Oswald headings. The shop must look like the same brand, not a bolted-on template. The
  admin panel may be denser but must use the same tokens.
- **Data integrity:** no money in floats; all order mutations in transactions; order items
  immutable snapshots.
- **Observability:** structured request logs with method, path, status, duration and
  request id; a single `prisma` query log in development only.

## 16. Configuration

`backend/.env`

```
DATABASE_URL=postgresql://hunterz:hunterz@127.0.0.1:5432/hunterz?schema=public
PORT=4000
NODE_ENV=development
CORS_ORIGINS=http://localhost:3000
JWT_SECRET=<32+ random bytes>
JWT_EXPIRES_IN=8h
UPLOAD_DIR=./uploads
RAZORPAY_KEY_ID=rzp_test_xxx
RAZORPAY_KEY_SECRET=xxx
RAZORPAY_WEBHOOK_SECRET=xxx
SEED_ADMIN_EMAIL=admin@hunterz.local
SEED_ADMIN_PASSWORD=<set locally, never committed>
```

`frontend/.env.local`

```
INTERNAL_API_URL=http://127.0.0.1:4000/api/v1
```

The browser-facing base path is fixed at `/api/v1` because it travels through the Next
rewrite. `RAZORPAY_KEY_ID` reaches the client through the `POST /orders` response, so no
Razorpay key is baked into the frontend env.

Missing or malformed env fails fast at boot with a readable list of what is absent.

## 17. Testing and verification

- **Unit (Vitest):** order math incl. GST rounding and CGST/SGST split, order-number
  formatting, phone normalisation, Razorpay signature verification (valid, tampered,
  wrong-secret), status-transition guard table, rupee↔paise parsing.
- **Integration (Vitest + Supertest, disposable Postgres):** login/logout/cookie, product
  CRUD incl. "cannot publish without image", category delete blocked while referenced,
  order creation rejecting tampered prices, verify idempotency, webhook duplicate delivery,
  stock decrement and the insufficient-stock path, admin route authorisation.
- **End-to-end (Playwright, Razorpay test keys):** admin logs in → creates a product with
  two images → publishes → shop shows it → add to cart → checkout → pay in test mode →
  order page shows paid → admin sees the order and can move it to CONFIRMED.
- **Visual:** extend the existing headless-Chrome CDP scripts — `verify-shop.mjs`,
  `verify-cart-checkout.mjs`, `verify-admin.mjs` — each writing a JSON report alongside the
  existing `*-report.json` files.

## 18. Delivery phases

| Phase | Contents | Exit criterion |
|---|---|---|
| 0 | Backend scaffold, env validation, Prisma schema + migration, seed (admin + store settings) | **Delivered.** `npm run prisma:migrate` then `npm run db:seed`; `/api/v1/health` reports `database: up` |
| 1 | Auth: email + password, Google OAuth, session cookie, `/login`, `/signup`, `/admin/login`, admin shell, `proxy.ts` gate | **Delivered.** Signing in sets `hz_session`; `/admin` redirects when signed out and renders the panel when signed in |
| 2 | Categories + products CRUD API and UI, uploads, publish rules, settings | A staff member can create, photograph and publish a product unaided |
| 3 | Public catalogue API, `/shop`, `/product/[slug]`, Navbar shop link + cart badge, cart provider, cart drawer | Browse → add → cart works end to end |
| 4 | `POST /orders`, Razorpay checkout, verify, webhook, order page, retry | A test-mode payment produces a paid order visible in the admin |
| 5 | Admin orders table + detail, status transitions, invoice, dashboard, stock lists | Full order lifecycle operable from the panel |
| 6 | Tests, rate limits, error states, accessibility pass, verification scripts | Test suite green; scripts produce clean reports |

Each phase ends with the app runnable and the previous phases still working.

## 19. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Razorpay account/KYC not ready | Phase 4 blocked | Build against test keys; the order model is provider-agnostic enough to swap |
| Store has no reliable product photo library | Poor shop quality, the whole value proposition collapses | Seed with existing `/public/services` imagery; the admin uploader is the real fix, so it lands in Phase 2 before any customer sees the shop |
| Staff find the admin too complex | Catalogue goes stale, orders get missed | Product editor is designed around a live card preview and two buttons only (save/publish) |
| Supabase project paused (free tier) or password rotated | API returns `database: down`, sign-in fails with no obvious cause | `/api/v1/health` surfaces `database: up/down` and the admin login page reports it; document password rotation and percent-encoding in `.env.example` |
| Storage bucket missing or service-role key absent | Uploads fail while the rest of the panel works | Storage is validated separately from the database: the API boots, and uploads return 503 `STORAGE_NOT_CONFIGURED` naming the two variables to set |
| GST-inclusive pricing misunderstood | Wrong invoices | Single `tax.ratePercent` setting, invoice states "inclusive of GST", and a unit test locks the arithmetic |
| `cacheComponents` semantics surprise the implementer | Subtle stale-content bugs in shop/admin | Read the bundled Next 16 docs first; admin routes explicitly `no-store` |

## 20. Open questions

1. **GSTIN** — required on the invoice; needs the real number before Phase 5.
2. **Fitting slot** — checkout currently just says "we'll call you for the fitting slot".
   If the business wants date/time selection, that is an additive screen on `/checkout`
   plus two columns on `Order`.
3. **Razorpay credentials** — test keys needed to start Phase 4; live keys and webhook
   secret at go-live.
4. **Production hosting** — one domain with `/api` reverse-proxied to the backend is
   assumed. If the frontend goes to Vercel, the backend needs its own host and the rewrite
   destination becomes an absolute URL.
