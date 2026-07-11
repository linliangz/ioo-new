import { createFileRoute, Link } from "@tanstack/react-router";
import { Database, ImagePlus, Tags, ClipboardCheck } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/data-services")({
  head: () => ({
    meta: [
      { title: "Data Services | IOO PRO" },
      {
        name: "description",
        content:
          "IOO data services — OK/NG example collection, defect labels, and dataset review for machine vision and AI workflows. All scopes are confirmed after IOO review.",
      },
    ],
  }),
  component: DataServicesPage,
});

const STEPS = [
  {
    icon: ImagePlus,
    title: "OK / NG examples",
    body: "Collect representative OK and NG images across parts, defects, and lighting states so the model can learn the boundary.",
  },
  {
    icon: Tags,
    title: "Defect labels",
    body: "Consistent taxonomy, class definitions, and annotation guidelines aligned with the inspection goal.",
  },
  {
    icon: ClipboardCheck,
    title: "Dataset review",
    body: "Coverage, balance, and edge-case gaps reviewed before training. Scopes and timelines are confirmed after IOO review.",
  },
];

function DataServicesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Data Services"
        title="Image data for vision and AI workflows"
        description="Structured OK/NG example collection, defect labeling, and dataset review to support inspection, measurement, and OCR projects. All scopes and timelines are confirmed after IOO engineering review."
      />
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="grid gap-3 md:grid-cols-3">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="flex flex-col rounded border border-border bg-card p-5"
              >
                <Icon className="h-5 w-5 text-amber" />
                <h3 className="mt-3 text-sm font-semibold text-navy">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
              </article>
            );
          })}
        </div>

        <section className="mt-10 rounded border border-border bg-surface p-5">
          <div className="flex items-start gap-3">
            <Database className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
            <div>
              <h2 className="text-base font-bold text-navy">Dataset review path</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Share a description of the part, defect classes, current OK/NG counts, and
                inspection goal. IOO reviews scope, coverage, and preparation approach before any
                commitment.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to="/quote"
                  search={{ type: "data-services" }}
                  className="rounded bg-amber px-4 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
                >
                  Request dataset review
                </Link>
                <Link
                  to="/contact"
                  className="rounded border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                >
                  Contact IOO
                </Link>
              </div>
            </div>
          </div>
        </section>

        <p className="mt-6 text-xs text-muted-foreground">
          IOO does not commit to accuracy, throughput, delivery timing, or model performance from
          this page. All commitments are confirmed after engineering review.
        </p>
      </div>
    </div>
  );
}
