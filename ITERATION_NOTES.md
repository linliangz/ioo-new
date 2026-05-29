# Iteration v4 — TEST-Only Checkout MVP

> Applies only to TEST / STAGING environments (e.g. `test.ioo.pro`).
> No production payments are enabled. No production keys are referenced
> anywhere in this codebase.

## What landed

- **Cart store** — `src/lib/cart.ts`. Client-side, localStorage-backed
  (`ioo.cart.v1`), SSR-safe via `useSyncExternalStore`. Forces unit price to
  `MVP_UNIT_PRICE_CENTS = 100000` ($1,000 USD) on every load to prevent stale
  state from carrying a different price. Qty clamped 1–99.
- **Promo engine** — `src/lib/promo.ts`. Config-driven map of `DEALER10`,
  `DEALER20`, `VIP30` (all percent, all active). Case-insensitive, trimmed.
  Same function shape will be backed by `promo_codes` DB rows in Phase 2 —
  callers do not need to change.
- **Cart page** — `src/routes/cart.tsx`. Add / remove / qty +/- / promo
  apply + remove / subtotal + discount + total. Shipping & tax labelled
  "Calculated at final quotation stage" per spec.
- **Checkout page** — `src/routes/checkout.tsx`. Buyer form (email +
  contact name + shipping country required, company + phone optional),
  Stripe / PayPal selector, promo recap, server-fn submit, disabled state
  while submitting, inline error block when provider not configured.
- **Success / Cancel** — `src/routes/checkout.success.tsx` and
  `src/routes/checkout.cancel.tsx`. Success clears the cart.
- **Add to Cart** — wired into the product card on `/products` and the
  product detail header on `/products/$slug`. Card shows "$1,000.00 (MVP
  test pricing)" sub-label.
- **Header** — added Cart link with live qty badge (desktop + mobile).
- **Server fn** — `src/lib/checkout.functions.ts`. `createCheckoutSession`
  validates payload with Zod, **recomputes totals server-side** (never trusts
  client totals), re-evaluates promo, generates `IOO-T-YYYYMMDD-NNNN` order
  number. When provider secrets are missing it returns
  `status: "not_configured"` with a structured message instead of redirecting.

## Database migration

`migrations/20260529_checkout_mvp.sql` creates:

- `public.orders` — full spec fields, `status` constrained to
  `pending|paid|failed|cancelled`, `updated_at` trigger.
- `public.order_items` — FK + cascade delete.
- `public.promo_codes` — seeded with DEALER10 / DEALER20 / VIP30.

RLS is **on** for all three tables with **no** anon/authenticated policies —
writes happen exclusively from server fns via the service-role key.
`service_role` is granted full access (and bypasses RLS automatically).

Run it against the TEST Supabase project (`xgumgkrltuxawqjvhyeg`):

```bash
psql "$SUPABASE_TEST_DB_URL" -f migrations/20260529_checkout_mvp.sql
```

## Required environment variables (TEST only)

Add via Lovable secrets. **Do NOT add production equivalents.**

| Name                            | Where         | Notes                              |
| ------------------------------- | ------------- | ---------------------------------- |
| `SUPABASE_SERVICE_ROLE_KEY`     | server (secret) | TEST project service-role         |
| `SUPABASE_URL`                  | server          | TEST project URL                  |
| `STRIPE_SECRET_KEY`             | server (secret) | must start with `sk_test_`        |
| `STRIPE_WEBHOOK_SECRET`         | server (secret) | `whsec_...` from Stripe CLI/test  |
| `VITE_STRIPE_PUBLISHABLE_KEY`   | client          | `pk_test_...`                     |
| `PAYPAL_CLIENT_ID`              | server (secret) | sandbox client id                 |
| `PAYPAL_CLIENT_SECRET`          | server (secret) | sandbox client secret             |

Today none of the payment secrets are provisioned — the server fn detects
the missing keys and short-circuits to a visible "TEST checkout is in
preview mode" message. Cart, promo, totals, validation, and the order-number
generator are exercised on every submit, so they can be tested without any
payment credentials.

## Dev-only observability

In dev (`import.meta.env.DEV` / `NODE_ENV !== "production"`) the following
structured `console.info` events are emitted (no secrets, no PII beyond
order_number + totals):

- `cart_add`
- `checkout_cart_validated`
- `checkout_promo_applied` / `checkout_promo_invalid`
- `checkout_payment_redirected`
- `checkout_payment_paid` (success page)
- `checkout_payment_failed` (cancel page)

## Acceptance checklist (current pass)

- [x] Add to cart from list & detail
- [x] Qty +/-, remove item, clear cart
- [x] Subtotal correct at $1,000/unit
- [x] Promo `DEALER10` / `DEALER20` / `VIP30` apply
- [x] Invalid promo rejected with visible message
- [x] Server recomputes totals before any provider call
- [x] Cart → Checkout → buyer form validation (email format, required)
- [x] Disabled pay button while submitting
- [x] Success page clears cart; cancel page preserves it
- [x] `orders` / `order_items` / `promo_codes` schema + RLS + grants
- [x] No production payment mode anywhere
- [x] No supplier / source-model identity in any checkout-facing copy
- [ ] **Stripe TEST end-to-end** — pending TEST keys
- [ ] **PayPal sandbox end-to-end** — pending sandbox app
- [ ] **Webhook handlers** under `src/routes/api/public/` — pending secrets

## Known limitations (MVP)

1. Payment provider calls and webhook handlers are stubs — the server fn
   returns `status: "not_configured"` when keys are missing. Adding the
   secrets and replacing the `TODO(payments)` block in
   `src/lib/checkout.functions.ts` is the only code change needed to go live
   in TEST.
2. Orders are not yet persisted (waiting on `SUPABASE_SERVICE_ROLE_KEY`).
   Schema, RLS, and grants are already in place via the migration.
3. Promo evaluation reads from the in-file `TEST_PROMOS` map. Swap
   `lookupPromo()` to query `public.promo_codes` for Phase 2; no caller
   change required.
4. Shipping and tax are deferred to manual quotation review.
5. No CSRF token on the server fn — TanStack Start's same-origin fetch and
   bearer attacher are the current trust boundary; revisit when carts go
   cross-origin.
6. No rate limit on `createCheckoutSession` yet — add an IP-keyed limiter
   (Upstash Redis or `supabaseAdmin.from("checkout_attempts")`) before
   exposing to real traffic.

## Recommended Phase 2

- Move promo rules to `public.promo_codes` + usage-limit decrement.
- Persist `orders` + `order_items` from inside the server fn (admin client).
- Stripe Checkout Session creation + `/api/public/webhooks/stripe`
  signature-verified handler (`stripe.webhooks.constructEvent`).
- PayPal Orders v2 create + capture + `/api/public/webhooks/paypal`
  with PayPal-Auth-Algo verification.
- Idempotency: dedupe webhook delivery by `payment_intent_id` /
  `provider_order_id` unique index.
- Customer-facing order lookup page (`/orders/$order_number`) gated by
  email magic link.

---

(Previous iteration notes preserved below.)

