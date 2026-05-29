/**
 * IOO Promo Engine — TEST MVP
 * Config-driven discount evaluation. Designed so the same function shape
 * can later be backed by a `promo_codes` DB table without changing callers.
 *
 * RULES
 * - Case-insensitive, whitespace trimmed.
 * - One code at a time (enforced at call site).
 * - Authoritative discount must always be recomputed on the server before
 *   creating a payment session (see src/lib/checkout.functions.ts).
 */

export type PromoType = "percent" | "fixed";

export interface PromoRule {
  code: string;            // canonical uppercase
  type: PromoType;
  value: number;           // percent: 0-100  |  fixed: cents
  active: boolean;
  notes?: string;
}

export interface PromoEvaluation {
  ok: boolean;
  code?: string;
  type?: PromoType;
  value?: number;
  discount_cents: number;
  message: string;
}

const TEST_PROMOS: Record<string, PromoRule> = {
  DEALER10: { code: "DEALER10", type: "percent", value: 10, active: true, notes: "Dealer 10% (TEST)" },
  DEALER20: { code: "DEALER20", type: "percent", value: 20, active: true, notes: "Dealer 20% (TEST)" },
  VIP30:    { code: "VIP30",    type: "percent", value: 30, active: true, notes: "VIP 30% (TEST)" },
};

export function normalizeCode(input: string | null | undefined): string {
  return String(input ?? "").trim().toUpperCase();
}

export function lookupPromo(input: string | null | undefined): PromoRule | null {
  const code = normalizeCode(input);
  if (!code) return null;
  const rule = TEST_PROMOS[code];
  return rule && rule.active ? rule : null;
}

export function evaluatePromo(
  input: string | null | undefined,
  subtotal_cents: number,
): PromoEvaluation {
  const code = normalizeCode(input);
  if (!code) {
    return { ok: false, discount_cents: 0, message: "" };
  }
  const rule = lookupPromo(code);
  if (!rule) {
    return {
      ok: false,
      discount_cents: 0,
      message: `Promo code "${code}" is not valid.`,
    };
  }
  let discount = 0;
  if (rule.type === "percent") {
    discount = Math.floor((subtotal_cents * rule.value) / 100);
  } else {
    discount = Math.min(rule.value, subtotal_cents);
  }
  // Never discount below zero
  discount = Math.max(0, Math.min(discount, subtotal_cents));
  return {
    ok: true,
    code: rule.code,
    type: rule.type,
    value: rule.value,
    discount_cents: discount,
    message:
      rule.type === "percent"
        ? `Promo "${rule.code}" applied — ${rule.value}% off subtotal.`
        : `Promo "${rule.code}" applied — flat discount.`,
  };
}
