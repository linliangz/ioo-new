import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { getApplications } from "@/lib/ioo-api";

export const Route = createFileRoute("/applications")({
  head: () => ({
    meta: [
      { title: "Application Notes | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Machine vision lighting application notes covering electronics, packaging, metalwork, and automotive inspection scenarios.",
      },
    ],
  }),
  component: ApplicationsPage,
});

function ApplicationsPage() {
  const { data = [], isLoading } = useQuery({ queryKey: ["apps"], queryFn: getApplications });
  return (
    <div>
      <PageHeader
        eyebrow="Engineering"
        title="Application Notes"
        description="Lighting techniques applied to representative inspection problems. Each note is a starting point — final implementation is reviewed by an IOO application engineer."
      />
      <div className="mx-auto grid max-w-7xl gap-3 px-4 py-8 md:grid-cols-2 lg:px-6">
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
              <h2 className="mt-2 font-semibold text-navy">{a.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
