import { Link, createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/meta";
import { primaryClass, secondaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta({
      title: "About | WOLAB",
      description:
        "WOLAB builds application-based test platforms for machine vision. One station works with any brand's camera or 3D laser head. Quoted, not sold from a cart.",
      path: "/about",
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="max-w-2xl">
        <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">ABOUT</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          The demo and test partner
        </h1>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink">
          <p>
            WOLAB sells complete, application-based test platforms. A station is motion, PLC
            control, and, on the published models, a touchscreen. It is for testing with a 2D
            area-scan camera, a line-scan camera, or a 3D laser line profiler.
          </p>
          <p>
            The platform is vendor-neutral. It works with any brand's camera or 3D laser head. You
            keep the head and swap the fixture. WOLAB does not sell cameras, standalone lights, or
            standalone lenses.
          </p>
          <p>
            For a vision brand or a distributor, WOLAB is the demo and test partner. For an end
            user, WOLAB is a one-stop supplier of the test platform. Desktop frames and portable
            rolling-case stations are both quoted.
          </p>
          <p>
            There is no shopping cart and no list price. A load that is not published, and the
            final mechanical fit, are confirmed on the quote.
          </p>
          <CommercialTerms />
          <p>Pricing, delivered to your door in the US, is confirmed on the quote.</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/quote" className={primaryClass}>
            Request a quote
          </Link>
          <Link to="/contact" className={secondaryClass}>
            Talk to an engineer
          </Link>
        </div>
      </div>
    </article>
  );
}
