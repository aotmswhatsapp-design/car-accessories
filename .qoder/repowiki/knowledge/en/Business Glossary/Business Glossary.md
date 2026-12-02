---
kind: business_term
name: Business Glossary
category: business_term
scope:
    - '**'
---

### Hunterz Commerce Platform
- Definition：The project's product name for the e-commerce extension being added to the existing Hunterz Car Accessories marketing site. It comprises the Next.js storefront/admin plus the new Express/Prisma backend and Razorpay checkout flow.

### fitting charge
- Definition：A per-product amount (stored in paise) charged in addition to the unit price for installation/fitment work at the Vijayawada store. Admin sets it per item; `0` means no fitting is required. It is included in the GST-inclusive total and appears as a badge on product cards when non-zero.

### paise
- Definition：The smallest currency unit used internally for all monetary values (₹1 = 100 paise). Every monetary column is an integer in paise; floats are forbidden. Prices shown to customers are GST-inclusive rupees derived from these integers.

### GST-inclusive pricing
- Definition：Customer-facing prices already contain GST. The invoice back-calculates tax as `round(totalInPaise × 18 / 118)` and splits it into CGST 9% + SGST 9%, rather than adding tax on top of the displayed price.

### accessToken
- Definition：A UUIDv4 token generated per order and returned once at order creation. Together with the `orderNumber`, it is the only way a guest can view their order page without creating an account.

### OrderStatusHistory
- Definition：Audit table recording every order lifecycle transition (`fromStatus`/`toStatus`), who changed it (`changedByAdminId`), and an optional note. Every admin status change writes a row.

### PaymentEvent
- Definition：Webhook idempotency ledger keyed on Razorpay `eventId`. Duplicate deliveries become no-ops; the raw payload is retained for forensics.

### StockIssue
- Definition：Flag on an Order set to true when stock decrement failed at capture. The payment is kept but the order surfaces in the admin as 'needs attention' for manual resolution.

### StorageAdapter
- Definition：Abstraction over media storage behind which the current implementation is local disk under `backend/uploads`. Designed so production can swap to S3 by changing one file.

### WhatsApp enquiry funnel
- Definition：The legacy lead-generation channel where every call-to-action on the marketing site redirects to WhatsApp. It remains untouched alongside the new commerce flow; the Enquire on WhatsApp button is preserved on product pages.

### verify-*.mjs
- Definition：Headless-Chrome CDP verification scripts (e.g. `verify-nav.mjs`, `verify-accessories.mjs`, `verify-sound.mjs`, `verify-thar.mjs`, `verify-whatsapp.mjs`) that drive the browser and write JSON reports (`*-report.json`). New end-to-end checks extend this convention rather than replacing it.
