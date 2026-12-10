import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { pageMeta } from "@/lib/meta";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { QuoteForm } from "@/components/site/QuoteForm";

const searchSchema = z.object({
  model: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/quote")({
  validateSearch: searchSchema,
  head: () =>
    pageMeta({
      title: "Request a quote | WOLAB",
      description:
        "Request a quote for a WOLAB platform, lens, calibration target, or lighting demo kit. No list prices.",
      path: "/quote",
    }),
  component: QuotePage,
});

function QuotePage() {
  const { model } = Route.useSearch();

  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:py-24">
      <header>
        <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">QUOTE</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Request a quote
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          No list price. Tell us the model and the application, and we reply to your work email.
        </p>
        <ul className="mt-8 space-y-4 text-[15px] leading-relaxed text-ink">
          <li>Price and any load marked Confirm on quote are settled on the quote.</li>
          <li>If you are not sure of the model, say so and describe what you need.</li>
          <li>Pricing, delivered to your door in the US, is confirmed on the quote.</li>
        </ul>
        <div className="mt-6">
          <CommercialTerms />
        </div>
      </header>
      <QuoteForm initialModel={model} />
    </div>
  );
}
