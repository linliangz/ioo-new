import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { z } from "zod";
import { XCircle } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";

const search = z.object({
  order: z.string().optional(),
  reason: z.string().optional(),
});

export const Route = createFileRoute("/checkout/cancel")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Checkout Cancelled | IOO — Industrial Optics Online" },
      { name: "description", content: "Checkout was cancelled." },
    ],
  }),
  component: CancelPage,
});

function CancelPage() {
  const { order, reason } = Route.useSearch();
  useEffect(() => {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info("[ioo] checkout_payment_failed", { order_number: order, reason });
    }
  }, [order, reason]);

  return (
    <div>
      <PageHeader eyebrow="Checkout" title="Checkout Cancelled" />
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <XCircle className="mx-auto h-12 w-12 text-destructive" />
        <h2 className="mt-4 text-xl font-bold text-navy">No payment was taken</h2>
        {order ? (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Reference: {order}
          </p>
        ) : null}
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          Your cart is still saved. You can return to the cart to try a different
          payment method or contact IOO engineering for assistance.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link
            to="/cart"
            className="rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
          >
            Return to cart
          </Link>
          <Link
            to="/contact"
            className="rounded border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-secondary"
          >
            Talk to engineering
          </Link>
        </div>
      </div>
    </div>
  );
}
