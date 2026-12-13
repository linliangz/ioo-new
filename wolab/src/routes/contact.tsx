import { Link, createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/meta";
import { primaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta({
      title: "Talk to an engineer | WOLAB",
      description:
        "Talk to a WOLAB engineer about a test platform for 2D, line-scan, or 3D laser profiling. New requests go through the quote form.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="max-w-2xl">
        <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">CONTACT</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Talk to an engineer
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Tell us the application and the camera or 3D laser head you already use. A reply goes to
          the work email you submit. A new station request goes through the quote form.
        </p>
        <dl className="mt-12 max-w-xl space-y-8">
          <div>
            <dt className="text-xl font-semibold text-ink">What to include</dt>
            <dd className="mt-2 text-base leading-relaxed text-muted">
              The model, or “Not sure — recommend one”. What you inspect, the quantity, and when
              you need the platform on the bench.
            </dd>
          </div>
          <div>
            <dt className="text-xl font-semibold text-ink">On the quote</dt>
            <dd className="mt-2 space-y-2 text-base leading-relaxed text-muted">
              <CommercialTerms />
              <p>Pricing, delivered to your door in the US, is confirmed on the quote.</p>
            </dd>
          </div>
        </dl>
        <Link to="/quote" className={`${primaryClass} mt-10`}>
          Request a quote
        </Link>
      </div>
    </article>
  );
}
