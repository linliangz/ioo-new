import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "IOO — Industrial Optics Online — is a North American machine vision lighting catalog and engineering selection platform operated by Ronisens Inc.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Company"
        title="About IOO"
        description="Operated by Ronisens Inc. Built for engineers selecting lighting for inspection, measurement, and automation."
      />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 text-sm lg:px-6">
        <section>
          <h2 className="text-base font-bold text-navy">What IOO is</h2>
          <p className="mt-1 text-foreground/90">
            IOO — Industrial Optics Online — is a technical catalog and engineering selection
            platform for machine vision lighting. It serves North American system integrators,
            OEMs, automation engineers, and technical sourcing teams that need lighting matched to
            inspection requirements, not generic ecommerce shelf items.
          </p>
        </section>
        <section>
          <h2 className="text-base font-bold text-navy">How we work</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-foreground/90">
            <li>Catalog reads expose engineering-relevant product attributes only.</li>
            <li>The lighting selector returns candidate families, not guaranteed SKUs.</li>
            <li>Samples, quotes, documents, and partner inquiries are reviewed manually.</li>
            <li>No pricing, inventory, shipping, or warranty commitments are made online.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-base font-bold text-navy">Operator</h2>
          <p className="mt-1 text-foreground/90">
            IOO is operated by <strong>Ronisens Inc.</strong> All commercial relationships and
            legal agreements are with Ronisens Inc.
          </p>
        </section>
        <div className="flex flex-wrap gap-2 pt-2">
          <Link
            to="/contact"
            className="rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
          >
            Contact IOO
          </Link>
          <Link
            to="/partners"
            className="rounded border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-secondary"
          >
            Partner Program
          </Link>
        </div>
      </div>
    </div>
  );
}
