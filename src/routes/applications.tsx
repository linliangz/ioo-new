import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { getApplications } from "@/lib/ioo-api";

export const Route = createFileRoute("/applications")({
  head: () => ({
    meta: [
      { title: "Application Center | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Machine vision lighting application guidance for food packaging and electronics manufacturing, plus challenge-based recommendations.",
      },
    ],
  }),
  component: ApplicationsPage,
});

const INDUSTRIES = [
  {
    name: "Food Packaging",
    note: "High-speed lines, glossy films, label OCR on curved containers, fill-level verification, foreign-object detection.",
  },
  {
    name: "Electronics Manufacturing",
    note: "PCB solder joint inspection, connector presence/absence, component polarity, marking OCR on small parts.",
  },
];

const CHALLENGES = [
  {
    title: "Glare on Reflective Surfaces",
    problem:
      "Specular hotspots from polished metal, glass, or glossy plastic mask the actual feature.",
    direction:
      "Diffuse dome to flatten the field, or low-angle dark-field ring to push specular reflections away from the camera. Consider polarizers if geometry is fixed.",
    verification:
      "Capture sample images with all three geometries before committing fixture design.",
  },
  {
    title: "Large Field of View",
    problem:
      "FOV exceeds the uniform area of a single fixture; corners drop in brightness or contrast.",
    direction:
      "Tile multiple bar lights or large-format backlights; consider line-scan with a linear bar; verify uniformity across the full FOV.",
    verification: "Measure intensity falloff across the FOV with a flat reference target.",
  },
  {
    title: "Tight Mechanical Space",
    problem:
      "Standard housings don't fit; cabling, fixturing, or robot envelope blocks conventional placement.",
    direction:
      "Compact spot or thin-profile bar variants; coaxial when the camera axis is constrained; flag as Custom for engineered geometry.",
    verification:
      "Share CAD/envelope with IOO engineering before tooling — fitment review is manual.",
  },
  {
    title: "High-Speed Inspection Lines",
    problem:
      "Motion blur at line speed; ambient strobing or rolling-shutter artifacts.",
    direction:
      "Strobed high-intensity spot or pulsed bar paired with global-shutter cameras; synchronize trigger to encoder.",
    verification:
      "Validate exposure budget at production speed, not lab speed.",
  },
];

function ApplicationsPage() {
  const { data = [], isLoading } = useQuery({ queryKey: ["apps"], queryFn: getApplications });
  return (
    <div>
      <PageHeader
        eyebrow="Engineering"
        title="Application Center"
        description="Industries we focus on, challenge-based lighting direction, and representative application notes. Final implementation is reviewed by an IOO application engineer."
      />

      {/* Industry focus */}
      <section className="mx-auto max-w-7xl px-4 pt-8 lg:px-6">
        <h2 className="text-base font-bold text-navy">Industry Focus</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {INDUSTRIES.map((i) => (
            <div key={i.name} className="rounded-lg border border-border bg-card p-4">
              <Badge tone="amber">{i.name}</Badge>
              <p className="mt-2 text-sm text-foreground/90">{i.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Challenge-based blocks */}
      <section className="mx-auto max-w-7xl px-4 pt-10 lg:px-6">
        <h2 className="text-base font-bold text-navy">Common Challenges</h2>
        <p className="text-sm text-muted-foreground">
          Starting points for recurring inspection problems. Use as input to the Selection Assistant.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {CHALLENGES.map((c) => (
            <article key={c.title} className="rounded-lg border border-border bg-card p-4">
              <h3 className="text-sm font-bold text-navy">{c.title}</h3>
              <Block label="Problem" body={c.problem} />
              <Block label="Suggested Lighting Direction" body={c.direction} />
              <Block label="Verification" body={c.verification} />
              <div className="mt-3">
                <Link
                  to="/selector"
                  className="inline-flex rounded bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground hover:bg-navy/90"
                >
                  Open Selection Assistant →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Application notes */}
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        <h2 className="text-base font-bold text-navy">Application Notes</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {isLoading ? (
            <div className="text-sm text-muted-foreground">Loading…</div>
          ) : (
            data.map((a) => (
              <Link
                key={a.slug}
                to="/applications/$slug"
                params={{ slug: a.slug }}
                className="rounded border border-border bg-card p-4 hover:border-navy"
              >
                <div className="flex items-center justify-between">
                  <Badge tone="amber">{a.industry ?? "Application"}</Badge>
                </div>
                <h3 className="mt-2 font-semibold text-navy">{a.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div className="mt-3 text-xs">
      <div className="font-semibold uppercase tracking-wider text-amber">{label}</div>
      <p className="mt-0.5 text-sm text-foreground/90">{body}</p>
    </div>
  );
}
