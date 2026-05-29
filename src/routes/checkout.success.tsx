import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { cart } from "@/lib/cart";

const search = z.object({
  order: z.string().optional(),
});

export const Route = createFileRoute("/checkout/success")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Order Received | IOO — Industrial Optics Online" },
      { name: "description", content: "TEST order received." },
    ],
  }),
  component: SuccessPage,
});

function SuccessPage() {
  const { order } = Route.useSearch();
  useEffect(() => {
    cart.clear();
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info("[ioo] checkout_payment_paid", { order_number: order });
    }
  }, [order]);

  return (
    <div>
      <PageHeader eyebrow="Checkout" title="Order Received" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-amber" />
        <h2 className="mt-4 text-xl font-bold text-navy">Thank you — payment received</h2>
        {order ? (
          <p className="mt-2 font-mono text-sm text-muted-foreground">
            Order reference: <span className="text-navy">{order}</span>
          </p>
        ) : null}
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          Your TEST order has been recorded. Final application suitability and commercial
          terms — including shipping, taxes, and lead time — are confirmed by IOO
          engineering and sales review before fulfillment.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link
            to="/products"
            className="rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
          >
            Continue browsing
          </Link>
          <Link
            to="/contact"
            className="rounded border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-secondary"
          >
            Contact engineering
          </Link>
        </div>
      </div>
    </div>
  );
}
