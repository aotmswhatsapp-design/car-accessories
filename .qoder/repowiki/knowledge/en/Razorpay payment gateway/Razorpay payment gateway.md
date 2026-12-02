---
kind: external_dependency
name: Razorpay payment gateway
slug: razorpay
category: external_dependency
category_hints:
    - vendor_identity
    - auth_protocol
scope:
    - '**'
source_files:
    - docs/PRD.md
---

### Identity and role
Razorpay is the chosen payment provider for the Hunterz Commerce Platform. It supplies the Orders API (server-side order creation), the Checkout.js widget (client-side payment modal), and a webhook endpoint that reports `payment.captured`, `payment.failed`, and `refund.processed` events.

### Integration points
- Backend creates a Razorpay order via the Orders API and returns `razorpayOrderId` + `razorpayKeyId` to the frontend through `POST /orders`; the key ID is never baked into the frontend env — it is served per-order.
- Frontend opens the Razorpay Checkout modal with the returned order id, prefilled name/phone/email and the brand flame theme.
- Signature verification happens server-side: HMAC-SHA256 of `razorpay_order_id|razorpay_payment_id` compared with `crypto.timingSafeEqual` using `RAZORPAY_KEY_SECRET`; an order is never marked paid from a client claim alone.
- Webhook handler (`POST /payments/webhook`) reads raw body (`express.raw`), verifies `X-Razorpay-Signature`, deduplicates by `PaymentEvent.eventId`, and drives status transitions.

### Stable usage model
- Use test keys (`RAZORPAY_KEY_ID=rzp_test_xxx`) during development; live keys and the webhook secret are supplied at go-live.
- The platform is designed to be provider-agnostic enough to swap providers if the Razorpay account/KYC is not ready (see PRD risk row).
- Verify exact method/params against official Razorpay docs (order creation fields, webhook payload shape, signature header format).

### Environment
Backend `.env`: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`. Frontend `.env.local` does not hold any Razorpay secret.