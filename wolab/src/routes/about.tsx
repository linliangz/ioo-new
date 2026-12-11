import { Link, createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/meta";
import { primaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta({
      title: "About | WOLAB",
      description:
        "WOLAB is ready-to-use lab hardware for engineers who set up their own optical test bench. Standard motorized platforms, quoted before you buy.",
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
          Ready-to-use lab hardware
        </h1>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink">
          <p>
            WOLAB makes motorized optical test platforms for people who set up their own bench. The
            buyers are R&D and test engineers in electronics, semiconductor, automotive, and
            medical-device labs. They want standard equipment: a known travel, a known
            repeatability, and controls on the machine.
          </p>
          <p>
            An integrator is not part of the setup. You place the camera, load the part, and run
            the stage from the panel.
          </p>
          <p>
            WOLAB quotes every product. There is no shopping cart and no list price. A load that
            is not published, and the final mechanical fit, are confirmed on the quote.
          </p>
          <CommercialTerms />
          <p>Pricing, delivered to your door in the US, is confirmed on the quote.</p>
          <p>
            If you know the part size and which axes have to move, that is enough to start. If you
            already know the model, name it.
          </p>
        </div>
        <Link to="/quote" className={`${primaryClass} mt-10`}>
          Request a quote
        </Link>
      </div>
    </article>
  );
}
