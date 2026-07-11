import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { cart, useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Review List | IOO PRO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Your engineering shortlist for IOO review. Application fit, configuration, pricing, availability, and warranty are confirmed after IOO engineering review.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ReviewListPage,
});

function ReviewListPage() {
  const { items } = useCart();

  return (
    <div>
      <PageHeader
        eyebrow="Review List"
        title="Your Engineering Shortlist"
        description="Items selected for IOO engineering review. Application suitability, configuration, pricing, availability, warranty, and fulfillment are confirmed manually — no instant purchase or commitment is implied."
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
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <Link
                  to="/products"
                  className="inline-flex rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
                >
                  Browse lighting
                </Link>
                <Link
                  to="/selector"
                  className="inline-flex rounded border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                >
                  Open AI Selector
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((it) => (
                <li
                  key={it.product_id}
                  className="grid grid-cols-[1fr_auto] gap-3 px-4 py-4 sm:grid-cols-[1fr_140px_36px] sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-navy">{it.display_name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      ref: {it.product_id}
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
                      max={999}
                      value={it.qty}
                      onChange={(e) =>
                        cart.setQty(it.product_id, Number(e.target.value) || 1)
                      }
                      className="w-14 rounded border border-input bg-background px-1 py-0.5 text-center text-sm"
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
              Next step
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Submit this shortlist for engineering review. IOO confirms configuration, pricing,
              availability, delivery, and warranty in the response — nothing is auto-approved.
            </p>
            <Link
              to="/quote"
              search={{ from: "review-list" }}
              aria-disabled={items.length === 0}
              className={`mt-4 block rounded px-4 py-3 text-center text-sm font-semibold ${
                items.length === 0
                  ? "pointer-events-none bg-muted text-muted-foreground"
                  : "bg-amber text-amber-foreground hover:bg-amber/90"
              }`}
            >
              Request Engineering Review
            </Link>
            <Link
              to="/products"
              className="mt-3 block text-center text-xs font-semibold uppercase tracking-wider text-navy hover:underline"
            >
              ← Continue browsing
            </Link>
          </section>

          <section className="rounded border border-border bg-surface p-4 text-xs text-muted-foreground">
            <div className="font-semibold text-navy">What IOO confirms</div>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Application fit and geometry</li>
              <li>Configuration and controller pairing</li>
              <li>Availability and lead time</li>
              <li>Pricing, delivery, and warranty terms</li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
