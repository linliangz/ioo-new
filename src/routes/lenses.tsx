import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { CATEGORY_IMAGES } from "@/lib/categoryImages";
import { LENS_REFERENCE } from "@/lib/referenceCatalog";

export const Route = createFileRoute("/lenses")({
  head: () => ({
    meta: [
      { title: "Lenses Reference Catalog | IOO PRO" },
      {
        name: "description",
        content:
          "Reference examples of industrial machine vision lenses — fixed-focal, telecentric, and macro. Quote and review only. Final selection is confirmed by IOO engineering.",
      },
    ],
  }),
  component: LensesPage,
});

function LensesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Reference Catalog"
        title="Lenses"
        description="Fixed-focal, telecentric, and macro lens examples for reference. All selections are quote and review only — final fit is confirmed by IOO engineering."
      />
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="mb-4 rounded border border-amber/40 bg-amber/10 p-3 text-xs text-navy">
          Reference catalog — quote and review only. IOO does not publish inventory, pricing, lead
          time, or warranty here.
        </div>
        <div className="space-y-3">
          {LENS_REFERENCE.map((l) => (
            <article
              key={l.id}
              className="grid grid-cols-1 gap-4 rounded border border-border bg-card p-4 md:grid-cols-[140px_minmax(0,1fr)_170px]"
            >
              <div className="overflow-hidden rounded border border-border bg-surface">
                <img
                  src={CATEGORY_IMAGES.lens}
                  alt={l.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] text-muted-foreground">{l.model}</span>
                  <Badge tone="default">{l.type}</Badge>
                  {l.mount ? <Badge tone="muted">{l.mount}</Badge> : null}
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-navy">{l.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{l.summary}</p>
                <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-muted-foreground sm:grid-cols-3">
                  <Spec label="Focal" value={l.focalLength} />
                  <Spec label="Sensor" value={l.sensorFormat} />
                  <Spec label="Image circle" value={l.imageCircle} />
                  <Spec label="Working distance" value={l.workingDistance} />
                  <Spec label="Mount" value={l.mount} />
                </dl>
                {l.reviewNote ? (
                  <p className="mt-2 text-[11px] italic text-muted-foreground">
                    Review note: {l.reviewNote}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2 md:justify-center">
                <Link
                  to="/quote"
                  search={{ ref: l.model, type: "lens" }}
                  className="rounded bg-amber px-3 py-1.5 text-center text-xs font-semibold text-amber-foreground hover:bg-amber/90"
                >
                  Request lens review
                </Link>
                <Link
                  to="/selector"
                  className="rounded border border-navy px-3 py-1.5 text-center text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                >
                  Add via Selector
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          Final lens fit — FOV, working distance, image circle, and telecentricity — depends on
          camera sensor and inspection target. IOO engineering confirms the full stack.
        </p>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="inline font-semibold text-navy/70">{label}: </dt>
      <dd className="inline">{value}</dd>
    </div>
  );
}
