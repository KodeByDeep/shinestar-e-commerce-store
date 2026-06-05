---
name: payment-integration
description: Stripe + PayPal payment integration added to ShineStar checkout in June 2025
metadata:
  type: project
---

Stripe and PayPal were integrated into the checkout in June 2025. Both require API keys not yet in .env.local.

**Why:** The original checkout collected raw card details but never processed them — orders always had isPaid: false.

**How to apply:** When the user asks about payments or checkout, remind them they need to add real Stripe/PayPal API keys to .env.local (see .env.local.example for key names).

Key files changed:
- app/checkout/page.tsx — fully rewritten with Stripe Elements + PayPal buttons
- app/api/payments/stripe/route.ts — creates Stripe PaymentIntent (NEW)
- app/api/payments/paypal/create/route.ts — creates PayPal order (NEW)
- app/api/payments/paypal/capture/route.ts — captures PayPal + creates DB order (NEW)
- lib/paypal.ts — PayPal REST API helper (NEW)
- lib/models/Order.ts — added paymentResult and guestEmail fields
- app/api/orders/route.ts — accepts isPaid, paidAt, paymentResult from client
