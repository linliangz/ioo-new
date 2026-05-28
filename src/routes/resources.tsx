import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Engineering resources for machine vision lighting selection — application notes, lighting guide, and IOO selector.",
      },
    ],
  }),
  component: ResourcesPage,
});

const ITEMS: Array<{ to: string; title: string; body: string; tag: string }> = [
  {
    to: "/lighting-guide",
    title: "Machine Vision Lighting Guide",
    body: "Working reference on geometry, wavelength, diffusion, strobing, and environment.",
    tag: "Reference",
  },
  {
    to: "/applications",
    title: "Application Notes",
    body: "Lighting techniques on representative inspection problems.",
    tag: "Engineering",
  },
  {
    to: "/selector",
    title: "Lighting Selector",
    body: "Interactive engineering questionnaire — get candidate lighting families.",
    tag: "Tool",
  },
  {
    to: "/quote",
    title: "Documents on Request",
    body: "Datasheets, 3D models, IES files, and integration drawings — released after engineering review.",
    tag: "Workflow",
  },
];

function ResourcesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Library"
        title="Resources"
        description="Engineering material to support inspection lighting selection and integration."
      />
      <div className="mx-auto grid max-w-5xl gap-3 px-4 py-8 md:grid-cols-2 lg:px-6">
        {ITEMS.map((i) => (
          <Link
            key={i.to}
            to={i.to}
            className="rounded border border-border bg-card p-4 hover:border-navy"
          >
            <Badge tone="amber">{i.tag}</Badge>
            <h2 className="mt-2 font-semibold text-navy">{i.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{i.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
