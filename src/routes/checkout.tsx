import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import {
  formatUsd,
  subtotalCents,
  useCart,
} from "@/lib/cart";
import { evaluatePromo } from "@/lib/promo";
import { createCheckoutSession } from "@/lib/checkout.functions";

const search = z.object({
  promo: z.string().optional(),
});

export const Route = createFileRoute("/checkout")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Checkout | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "TEST checkout for IOO machine vision lighting. Sandbox payments only. Final commercial terms confirmed by IOO engineering and sales review.",
      },
    ],
  }),
  component: CheckoutPage,
});

type FormState = {
  email: string;
  contact_name: string;
  company: string;
  phone: string;
  shipping_country: string;
};

type Provider = "stripe" | "paypal";

function CheckoutPage() {
  const navigate = useNavigate();
  const { items } = useCart();
  const { promo: promoFromQuery } = Route.useSearch();
  const subtotal = subtotalCents(items);
  const [promoCode, setPromoCode] = useState(promoFromQuery ?? "");
  const promo = evaluatePromo(promoCode, subtotal);
  const total = Math.max(0, subtotal - (promo.ok ? promo.discount_cents : 0));

  const [provider, setProvider] = useState<Provider>("stripe");
  const [form, setForm] = useState<FormState>({
    email: "",
    contact_name: "",
    company: "",
    phone: "",
    shipping_country: "United States",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverMsg, setServerMsg] = useState("");

  // Redirect to cart if empty (after hydration)
  useEffect(() => {
    if (items.length === 0 && status === "idle") {
      // do not auto-navigate; show empty-state link instead
    }
  }, [items.length, status]);

  const checkout = useServerFn(createCheckoutSession);

  function update<K extends keyof FormState>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email.";
    if (!form.contact_name.trim()) e.contact_name = "Contact name is required.";
    if (!form.shipping_country.trim()) e.shipping_country = "Shipping country is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (status === "submitting") return;
    if (items.length === 0) return;
    if (!validate()) return;
    setStatus("submitting");
    setServerMsg("");
    try {
      const result = await checkout({
        data: {
          items: items.map((i) => ({
            product_id: i.product_id,
            display_name: i.display_name,
            qty: i.qty,
          })),
          promo_code: promoCode,
          buyer: form,
          provider,
        },
      });
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.info("[ioo] checkout_payment_redirected", {
          order_number: result.order_number,
          status: result.status,
          provider,
        });
      }
      if (result.ok && result.redirect_url) {
        window.location.assign(result.redirect_url);
        return;
      }
      // Not configured / failed path — show inline message, do NOT redirect.
      setStatus("error");
      setServerMsg(result.message);
    } catch (err) {
      setStatus("error");
      setServerMsg(
        err instanceof Error ? err.message : "Checkout failed. Please try again.",
      );
    }
  }

  if (items.length === 0) {
    return (
      <div>
        <PageHeader eyebrow="Checkout" title="Checkout" />
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-sm text-muted-foreground">Your cart is empty.</p>
          <Link
            to="/products"
            className="mt-4 inline-flex rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
          >
            Browse catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Checkout"
        title="Checkout"
        description="TEST / sandbox environment. No production payments will be processed. Final application suitability and commercial terms are confirmed by IOO engineering and sales review."
      />
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_360px] lg:px-6"
        noValidate
      >
        <div className="space-y-6">
          <section className="rounded border border-border bg-card p-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Buyer Details
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field
                label="Email"
                required
                value={form.email}
                onChange={(v) => update("email", v)}
                type="email"
                error={errors.email}
              />
              <Field
                label="Contact Name"
                required
                value={form.contact_name}
                onChange={(v) => update("contact_name", v)}
                error={errors.contact_name}
              />
              <Field
                label="Company"
                value={form.company}
                onChange={(v) => update("company", v)}
              />
              <Field
                label="Phone"
                value={form.phone}
                onChange={(v) => update("phone", v)}
                type="tel"
              />
              <Field
                label="Shipping Country"
                required
                value={form.shipping_country}
                onChange={(v) => update("shipping_country", v)}
                error={errors.shipping_country}
              />
            </div>
          </section>

          <section className="rounded border border-border bg-card p-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Payment Method
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <PaymentChoice
                id="stripe"
                label="Credit / Debit Card"
                hint="Powered by Stripe (test mode)"
                current={provider}
                onSelect={setProvider}
              />
              <PaymentChoice
                id="paypal"
                label="PayPal"
                hint="Sandbox account"
                current={provider}
                onSelect={setProvider}
              />
            </div>
          </section>

          {status === "error" && serverMsg ? (
            <div className="rounded border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {serverMsg}
            </div>
          ) : null}
        </div>

        <aside className="space-y-4">
          <section className="rounded border border-border bg-card p-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Order Summary
            </h2>
            <ul className="mt-3 divide-y divide-border text-sm">
              {items.map((i) => (
                <li
                  key={i.product_id}
                  className="flex items-center justify-between gap-2 py-2"
                >
                  <span className="truncate">
                    {i.display_name}
                    <span className="ml-1 text-xs text-muted-foreground">× {i.qty}</span>
                  </span>
                  <span className="font-mono text-xs text-navy">
                    {formatUsd(i.qty * i.unit_price_cents)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-1.5 border-t border-border pt-3 text-sm">
              <Row label="Subtotal" value={formatUsd(subtotal)} />
              {promo.ok ? (
                <Row
                  label={`Discount (${promo.code})`}
                  value={`− ${formatUsd(promo.discount_cents)}`}
                  tone="amber"
                />
              ) : null}
              <Row
                label="Shipping & Tax"
                value="Calculated at final quotation stage"
                muted
              />
              <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
                <dt className="text-sm font-semibold text-navy">Total</dt>
                <dd className="text-lg font-bold text-navy">{formatUsd(total)}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded border border-border bg-card p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-navy">
              Promo Code
            </h3>
            <div className="mt-2 flex gap-2">
              <input
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Enter code"
                className="flex-1 rounded border border-input bg-background px-2 py-1.5 text-sm"
              />
            </div>
            {promoCode ? (
              promo.ok ? (
                <p className="mt-2 text-xs text-amber">{promo.message}</p>
              ) : (
                <p className="mt-2 text-xs text-destructive">{promo.message}</p>
              )
            ) : null}
          </section>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="block w-full rounded bg-amber px-4 py-3 text-center text-sm font-semibold text-amber-foreground hover:bg-amber/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting"
              ? "Processing…"
              : `Pay ${formatUsd(total)} (TEST)`}
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/cart" })}
            className="block w-full text-center text-xs font-semibold uppercase tracking-wider text-navy hover:underline"
          >
            ← Back to cart
          </button>
        </aside>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-navy">
        {label}
        {required ? <span className="ml-0.5 text-destructive">*</span> : null}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className={`mt-1 w-full rounded border bg-background px-2 py-1.5 text-sm focus:outline-none ${
          error ? "border-destructive" : "border-input focus:border-navy"
        }`}
      />
      {error ? (
        <span className="mt-1 block text-xs font-medium text-destructive">{error}</span>
      ) : null}
    </label>
  );
}

function PaymentChoice({
  id,
  label,
  hint,
  current,
  onSelect,
}: {
  id: Provider;
  label: string;
  hint: string;
  current: Provider;
  onSelect: (p: Provider) => void;
}) {
  const active = current === id;
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`rounded border px-3 py-3 text-left text-sm ${
        active
          ? "border-navy bg-navy/5 ring-1 ring-navy"
          : "border-border bg-background hover:border-navy/40"
      }`}
    >
      <div className="font-semibold text-navy">{label}</div>
      <div className="text-xs text-muted-foreground">{hint}</div>
    </button>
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
