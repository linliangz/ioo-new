import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import {
  cart,
  formatUsd,
  lineTotalCents,
  subtotalCents,
  useCart,
} from "@/lib/cart";
import { evaluatePromo } from "@/lib/promo";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Review your IOO machine vision lighting cart. TEST checkout — final commercial terms confirmed by IOO engineering and sales review.",
      },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState("");
  const [promoError, setPromoError] = useState("");

  const subtotal = subtotalCents(items);
  const promo = evaluatePromo(appliedCode, subtotal);
  const total = Math.max(0, subtotal - (promo.ok ? promo.discount_cents : 0));

  function applyPromo() {
    setPromoError("");
    const trial = evaluatePromo(promoInput, subtotal);
    if (!trial.ok) {
      setAppliedCode("");
      setPromoError(trial.message || "Invalid promo code.");
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.info("[ioo] checkout_promo_invalid", { input: promoInput });
      }
      return;
    }
    setAppliedCode(trial.code!);
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info("[ioo] checkout_promo_applied", {
        code: trial.code,
        discount_cents: trial.discount_cents,
      });
    }
  }

  function clearPromo() {
    setAppliedCode("");
    setPromoInput("");
    setPromoError("");
  }

  return (
    <div>
      <PageHeader
        eyebrow="Review List"
        title="Your Review List"
        description="Items selected for IOO engineering review. Application suitability, configuration, and commercial terms are confirmed manually by IOO engineering and sales — no instant purchase, shipping, or approval is implied."
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_360px] lg:px-6">
        <section className="rounded border border-border bg-card">
          <header className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Items ({items.length})
            </h2>
            {items.length > 0 ? (
              <button
                type="button"
                onClick={() => cart.clear()}
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-destructive"
              >
                Clear list
              </button>
            ) : null}
          </header>
          {items.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted-foreground">
              Your review list is empty.
              <div className="mt-4">
                <Link
                  to="/products"
                  className="inline-flex rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
                >
                  Browse catalog
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((it) => (
                <li
                  key={it.product_id}
                  className="grid grid-cols-[1fr_auto] gap-3 px-4 py-4 sm:grid-cols-[1fr_140px_120px_36px] sm:items-center"
                >
                  <div>
                    <div className="text-sm font-semibold text-navy">
                      {it.display_name}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      {it.product_id}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => cart.setQty(it.product_id, it.qty - 1)}
                      className="rounded border border-border p-1 hover:bg-secondary"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={it.qty}
                      onChange={(e) =>
                        cart.setQty(it.product_id, Number(e.target.value) || 1)
                      }
                      className="w-12 rounded border border-input bg-background px-1 py-0.5 text-center text-sm"
                    />
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => cart.setQty(it.product_id, it.qty + 1)}
                      className="rounded border border-border p-1 hover:bg-secondary"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-right text-sm font-semibold text-navy">
                    {formatUsd(lineTotalCents(it))}
                  </div>
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => cart.remove(it.product_id)}
                    className="justify-self-end rounded p-1.5 text-muted-foreground hover:bg-secondary hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="space-y-4">
          <section className="rounded border border-border bg-card p-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Order Summary
            </h2>
            <dl className="mt-4 space-y-2 text-sm">
              <Row label="Subtotal" value={formatUsd(subtotal)} />
              {promo.ok ? (
                <Row
                  label={`Discount (${promo.code})`}
                  value={`− ${formatUsd(promo.discount_cents)}`}
                  tone="amber"
                />
              ) : null}
              <Row label="Shipping" value="Calculated at final quotation stage" muted />
              <Row label="Tax" value="Calculated at final quotation stage" muted />
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                <dt className="text-sm font-semibold text-navy">Total</dt>
                <dd className="text-lg font-bold text-navy">{formatUsd(total)}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded border border-border bg-card p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-navy">
              Promo Code
            </h3>
            {promo.ok ? (
              <div className="mt-2">
                <div className="rounded border border-amber/40 bg-amber/10 px-3 py-2 text-sm text-navy">
                  <div className="font-semibold">{promo.code} applied</div>
                  <div className="text-xs text-muted-foreground">{promo.message}</div>
                </div>
                <button
                  type="button"
                  onClick={clearPromo}
                  className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-destructive"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="mt-2 flex gap-2">
                <input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 rounded border border-input bg-background px-2 py-1.5 text-sm focus:border-navy focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") applyPromo();
                  }}
                />
                <button
                  type="button"
                  onClick={applyPromo}
                  disabled={items.length === 0}
                  className="rounded bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground hover:bg-navy/90 disabled:opacity-50"
                >
                  Apply
                </button>
              </div>
            )}
            {promoError ? (
              <p className="mt-2 text-xs font-medium text-destructive">{promoError}</p>
            ) : null}
          </section>

          <Link
            to="/checkout"
            search={{ promo: appliedCode || undefined }}
            aria-disabled={items.length === 0}
            className={`block rounded px-4 py-3 text-center text-sm font-semibold ${
              items.length === 0
                ? "pointer-events-none bg-muted text-muted-foreground"
                : "bg-amber text-amber-foreground hover:bg-amber/90"
            }`}
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/products"
            className="block text-center text-xs font-semibold uppercase tracking-wider text-navy hover:underline"
          >
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  muted,
  tone,
}: {
  label: string;
  value: string;
  muted?: boolean;
  tone?: "amber";
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className={muted ? "text-xs text-muted-foreground" : "text-sm text-foreground/80"}>
        {label}
      </dt>
      <dd
        className={
          tone === "amber"
            ? "text-sm font-semibold text-amber"
            : muted
              ? "text-xs text-muted-foreground"
              : "text-sm font-medium text-navy"
        }
      >
        {value}
      </dd>
    </div>
  );
}
