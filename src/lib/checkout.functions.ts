/**
 * IOO Checkout — server functions (TEST/STAGING only).
 *
 * Current MVP status: these are STUBS that validate cart + promo and
 * return a structured "not configured" response when payment provider
 * secrets are missing. They are intentionally written so that swapping
 * the TODO blocks for real Stripe / PayPal SDK calls is a localized change.
 *
 * Required secrets (TEST only) when wiring real providers:
 *   STRIPE_SECRET_KEY            (sk_test_...)
 *   STRIPE_WEBHOOK_SECRET        (whsec_...)
 *   VITE_STRIPE_PUBLISHABLE_KEY  (pk_test_...) — client-visible
 *   PAYPAL_CLIENT_ID             (sandbox)
 *   PAYPAL_CLIENT_SECRET         (sandbox)
 *   SUPABASE_SERVICE_ROLE_KEY    (for orders / order_items writes)
 *
 * Production keys must NOT be configured for this MVP.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { MVP_UNIT_PRICE_CENTS } from "./cart";
import { evaluatePromo } from "./promo";

const CartItemSchema = z.object({
  product_id: z.string().min(1).max(120),
  display_name: z.string().min(1).max(240),
  qty: z.number().int().min(1).max(99),
});

const BuyerSchema = z.object({
  email: z.string().email().max(255),
  contact_name: z.string().min(1).max(120),
  company: z.string().max(160).optional().default(""),
  phone: z.string().max(40).optional().default(""),
  shipping_country: z.string().min(2).max(80),
});

const CheckoutInput = z.object({
  items: z.array(CartItemSchema).min(1).max(50),
  promo_code: z.string().max(40).optional().default(""),
  buyer: BuyerSchema,
  provider: z.enum(["stripe", "paypal"]),
});

export type CheckoutInputT = z.infer<typeof CheckoutInput>;

export interface CheckoutResult {
  ok: boolean;
  order_id?: string;
  order_number?: string;
  redirect_url?: string;
  paypal_order_id?: string;
  totals: {
    subtotal_cents: number;
    discount_cents: number;
    total_cents: number;
    currency: "USD";
  };
  promo: {
    applied: boolean;
    code?: string;
    message: string;
  };
  status: "pending" | "not_configured" | "failed";
  message: string;
}

function genOrderNumber(): string {
  const d = new Date();
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const rand = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
  return `IOO-T-${yyyy}${mm}${dd}-${rand}`;
}

/**
 * Server-side recompute of cart totals — never trusts client totals.
 * All units forced to MVP fixed unit price.
 */
function computeTotalsServer(items: z.infer<typeof CartItemSchema>[], promo_code: string) {
  const normalizedItems = items.map((i) => ({
    ...i,
    unit_price_cents: MVP_UNIT_PRICE_CENTS,
    line_total_cents: i.qty * MVP_UNIT_PRICE_CENTS,
  }));
  const subtotal_cents = normalizedItems.reduce((a, i) => a + i.line_total_cents, 0);
  const promoEval = evaluatePromo(promo_code, subtotal_cents);
  const discount_cents = promoEval.ok ? promoEval.discount_cents : 0;
  const total_cents = Math.max(0, subtotal_cents - discount_cents);
  return { normalizedItems, subtotal_cents, discount_cents, total_cents, promoEval };
}

export const createCheckoutSession = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => CheckoutInput.parse(input))
  .handler(async ({ data }): Promise<CheckoutResult> => {
    const { normalizedItems, subtotal_cents, discount_cents, total_cents, promoEval } =
      computeTotalsServer(data.items, data.promo_code);

    const order_number = genOrderNumber();

    // Provider secret presence check (TEST keys only).
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const paypalId = process.env.PAYPAL_CLIENT_ID;
    const paypalSecret = process.env.PAYPAL_CLIENT_SECRET;
    const supabaseSvc = process.env.SUPABASE_SERVICE_ROLE_KEY;

    // Dev-only structured log (no secrets).
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.info("[ioo] checkout_cart_validated", {
        order_number,
        provider: data.provider,
        items: normalizedItems.length,
        subtotal_cents,
        discount_cents,
        total_cents,
        promo_applied: promoEval.ok,
      });
    }

    const baseTotals = {
      subtotal_cents,
      discount_cents,
      total_cents,
      currency: "USD" as const,
    };
    const promoBlock = {
      applied: promoEval.ok,
      code: promoEval.code,
      message: promoEval.message,
    };

    // TODO(payments): when provider keys + service-role key are configured:
    //   1. Insert orders + order_items via supabaseAdmin (status: pending).
    //   2. Stripe: stripe.checkout.sessions.create({...}) and return session.url.
    //   3. PayPal: create order via REST and return approval link.
    //   4. Webhook handlers (under src/routes/api/public/) verify signatures
    //      and update orders.status to paid / failed / cancelled.
    const missing: string[] = [];
    if (data.provider === "stripe" && !stripeKey) missing.push("STRIPE_SECRET_KEY");
    if (data.provider === "paypal" && (!paypalId || !paypalSecret)) {
      missing.push("PAYPAL_CLIENT_ID/PAYPAL_CLIENT_SECRET");
    }
    if (!supabaseSvc) missing.push("SUPABASE_SERVICE_ROLE_KEY");

    if (missing.length > 0) {
      return {
        ok: false,
        order_number,
        totals: baseTotals,
        promo: promoBlock,
        status: "not_configured",
        message:
          "TEST checkout is in preview mode. Payment provider credentials are not yet configured for this environment. Cart and totals validated successfully — wiring will activate once TEST keys are added.",
      };
    }

    // Placeholder until real provider wiring lands.
    return {
      ok: false,
      order_number,
      totals: baseTotals,
      promo: promoBlock,
      status: "not_configured",
      message: "Provider integration scheduled in next patch.",
    };
  });
