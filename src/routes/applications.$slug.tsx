import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge, ManualReviewBadge } from "@/components/site/Badges";
import { getApplicationBySlug } from "@/lib/ioo-api";

export const Route = createFileRoute("/applications/$slug")({
  loader: async ({ params }) => {
    const note = await getApplicationBySlug(params.slug);
    if (!note) throw notFound();
    return { note };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.note.title} | IOO Applications` : "Application Note | IOO" },
      {
        name: "description",
        content: loaderData?.note.summary ?? "IOO application note.",
      },
    ],
  }),
  component: AppDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-navy">Application note not found</h1>
      <Link
        to="/applications"
        className="mt-6 inline-flex rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
      >
        Browse applications
      </Link>
    </div>
  ),
});

function AppDetail() {
  const { note } = Route.useLoaderData();
  return (
    <div>
      <PageHeader
        eyebrow={note.industry ?? "Application"}
        title={note.title}
        description={note.summary}
        actions={<ManualReviewBadge />}
      />
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-6">
        <article className="prose prose-sm max-w-none text-foreground">
          <h2 className="text-base font-bold text-navy">Background</h2>
          <p className="text-sm text-muted-foreground">
            {note.body ??
              "Detailed engineering write-up available on request. An IOO application engineer can supply a tailored lighting study based on your part and inspection geometry."}
          </p>
          <h2 className="mt-6 text-base font-bold text-navy">Recommended next steps</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            <li>Run the IOO Lighting Selector with your part details.</li>
            <li>Request a sample of the candidate lighting geometry for bench validation.</li>
            <li>Engage IOO application engineering for a formal lighting study.</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="default">Inspection</Badge>
            <Badge tone="default">Lighting study</Badge>
            <Badge tone="amber">Manual review</Badge>
          </div>
        </article>
        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            to="/selector"
            className="rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
          >
            Open Selector
          </Link>
          <Link
            to="/quote"
            className="rounded border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-secondary"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
