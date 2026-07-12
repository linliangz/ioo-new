import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Database,
  ImagePlus,
  Tags,
  ClipboardCheck,
  ShieldCheck,
  Workflow,
  FileSearch,
  Package,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/data-services")({
  head: () => ({
    meta: [
      { title: "Data Services | IOO PRO" },
      {
        name: "description",
        content:
          "IOO data services — OK/NG image collection, defect labels and taxonomy, annotation scope review, dataset review, and privacy handling for machine vision and AI workflows.",
      },
    ],
  }),
  component: DataServicesPage,
});

const SERVICES = [
  {
    icon: ImagePlus,
    title: "OK / NG image collection",
    body: "Coordinate representative OK and NG capture across parts, defects, lighting states, and camera geometry so the model can learn the decision boundary.",
  },
  {
    icon: Tags,
    title: "Defect labels & taxonomy",
    body: "Consistent class definitions, naming, and annotation guidelines aligned to the inspection goal and downstream model.",
  },
  {
    icon: FileSearch,
    title: "Annotation scope review",
    body: "Scope, class balance, and edge-case coverage reviewed before annotation begins to keep effort focused.",
  },
  {
    icon: ClipboardCheck,
    title: "Dataset review",
    body: "Coverage, distribution, duplication, and gap review of an existing dataset before training or handoff.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & data handling",
    body: "Scoped access, restricted transfer, and controlled retention. Sensitive fields, faces, and identifiers are handled per project agreement.",
  },
  {
    icon: Package,
    title: "What IOO needs from you",
    body: "Part description, defect classes, existing OK/NG counts, sample images, inspection goal, and target environment (camera, lens, lighting if known).",
  },
] as const;

const WORKFLOW = [
  {
    title: "Submit context",
    body: "Share application, defect classes, and any existing image samples via the dataset review request form.",
  },
  {
    title: "IOO reviews scope",
    body: "Application engineering reviews coverage, class definitions, and data quality assumptions.",
  },
  {
    title: "Dataset plan",
    body: "A written scope covering capture plan, labeling guidelines, and dataset structure is proposed for discussion.",
  },
  {
    title: "Manual confirmation",
    body: "Scope, timing, and deliverables are confirmed manually before any work begins.",
  },
] as const;

function DataServicesPage() {
  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Data Services"
        title="Image data for vision and AI workflows"
        description="Structured OK/NG image collection, defect labels and taxonomy, annotation scope review, dataset review, and privacy handling. All scopes and timing are confirmed after IOO engineering review."
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
        {/* Service grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="flex min-w-0 max-w-full flex-col rounded border border-border bg-card p-5"
              >
                <Icon className="h-5 w-5 shrink-0 text-amber" />
                <h3 className="mt-3 break-words text-sm font-semibold text-navy">{s.title}</h3>
                <p className="mt-1 break-words text-sm text-muted-foreground">{s.body}</p>
              </article>
            );
          })}
        </div>

        {/* Workflow */}
        <section className="mt-10 rounded border border-border bg-surface p-5">
          <div className="flex min-w-0 max-w-full items-start gap-3">
            <Workflow className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
            <div className="min-w-0">
              <h2 className="break-words text-base font-bold text-navy">
                Typical review workflow
              </h2>
              <p className="mt-1 break-words text-sm text-muted-foreground">
                Every project moves through the same manual-review path. No dataset work begins
                before scope confirmation.
              </p>
            </div>
          </div>
          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-2">
            {WORKFLOW.map((w, i) => (
              <>
                <li
                  key={w.title}
                  className="min-w-0 rounded border border-border bg-background p-4"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber">
                    Step {i + 1}
                  </div>
                  <div className="mt-1 break-words text-sm font-semibold text-navy">
                    {w.title}
                  </div>
                  <p className="mt-1 break-words text-xs text-muted-foreground">{w.body}</p>
                </li>
                {i < WORKFLOW.length - 1 ? (
                  <li
                    key={`${w.title}-sep`}
                    aria-hidden
                    className="hidden items-center justify-center lg:flex"
                  >
                    <ArrowRight className="h-4 w-4 text-navy/40" />
                  </li>
                ) : null}
              </>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <section className="mt-10 rounded border border-border bg-card p-5">
          <div className="flex min-w-0 max-w-full items-start gap-3">
            <Database className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
            <div className="min-w-0">
              <h2 className="break-words text-base font-bold text-navy">
                Request a dataset review
              </h2>
              <p className="mt-2 break-words text-sm text-muted-foreground">
                Share your part, defect classes, current OK/NG counts, and inspection goal. IOO
                reviews scope and coverage before any commitment.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <Link
                  to="/quote"
                  search={{ type: "data-services" }}
                  className="inline-flex w-full items-center justify-center rounded bg-amber px-4 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90 sm:w-auto"
                >
                  Request dataset review
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center rounded border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-navy-foreground sm:w-auto"
                >
                  Contact IOO
                </Link>
              </div>
            </div>
          </div>
        </section>

        <p className="mt-6 break-words text-xs text-muted-foreground">
          IOO does not commit to model accuracy, throughput, delivery timing, or guaranteed AI
          performance from this page. All commitments are confirmed manually after engineering
          review.
        </p>
      </div>
    </div>
  );
}
