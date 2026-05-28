import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { getProductSeries } from "@/lib/ioo-api";
import { safeDescription } from "@/lib/ioo-format";

export const Route = createFileRoute("/lighting")({
  head: () => ({
    meta: [
      { title: "Lighting Families | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Bar, ring, dome, backlight, coaxial, and spot machine vision lighting families in the IOO catalog.",
      },
    ],
  }),
  component: LightingPage,
});

function LightingPage() {
  const { data, isLoading } = useQuery({ queryKey: ["series"], queryFn: getProductSeries });

  const groups = new Map<string, typeof data>();
  for (const s of data ?? []) {
    const key = s.illumination_type ?? "Other";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(s);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Catalog"
        title="Lighting Families"
        description="Geometries supported in the IOO catalog. Each family lists representative series. Final selection should be validated by an IOO application engineer."
      />
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        {isLoading ? (
          <div className="text-sm text-muted-foreground">Loading catalog…</div>
        ) : (
          <div className="space-y-8">
            {[...groups.entries()].map(([family, items]) => (
              <section key={family}>
                <div className="mb-3 flex items-center gap-2">
                  <h2 className="text-base font-bold text-navy">{family}</h2>
                  <Badge tone="muted">{items?.length ?? 0} series</Badge>
                </div>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {items?.map((s) => (
                    <Link
                      key={s.slug}
                      to="/products/$slug"
                      params={{ slug: s.slug }}
                      className="rounded border border-border bg-card p-4 hover:border-navy"
                    >
                      <div className="font-mono text-[11px] text-muted-foreground">
                        {s.public_series_code}
                      </div>
                      <div className="mt-1 font-semibold text-navy">{s.public_name}</div>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                        {safeDescription(s.description_public)}
                      </p>
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
