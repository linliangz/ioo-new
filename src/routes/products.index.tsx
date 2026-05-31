import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { getProductSeries } from "@/lib/ioo-api";
import { formatGeometry, safeDescription, sanitizeText } from "@/lib/ioo-format";
import { parseCanonicalFamilyParam, mapToCanonicalFamily } from "@/lib/lightingFamily";
import {
  auditDisplayMapping,
  getDisplayModel,
  getDisplayTitle,
  isSyntheticId,
} from "@/lib/productDisplay";
import { BAR_FAMILY_GROUPS, getBarDisplayName } from "@/lib/barFamily";
import { AddToCartButton } from "@/components/site/AddToCartButton";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>) => {
    const canonical = parseCanonicalFamilyParam(search.illum);
    return { illum: canonical ?? "" };
  },

  head: () => ({
    meta: [
      { title: "Product Catalog | IOO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Filterable technical catalog of IOO machine vision lighting series — by geometry, illumination type, and application.",
      },
    ],
  }),
  component: ProductsPage,
});


function unique<T>(arr: (T | null | undefined)[]): T[] {
  return [...new Set(arr.filter((x): x is T => Boolean(x)))];
}

function ProductsPage() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["series"],
    queryFn: getProductSeries,
  });

  const { illum: illumInit } = Route.useSearch();
  const [q, setQ] = useState("");
  const [illum, setIllum] = useState<string>(illumInit ?? "");
  const [geom, setGeom] = useState<string>("");
  const [app, setApp] = useState<string>("");
  // Dev-only one-shot audit per fetch.
  const audited = useRef<unknown>(null);
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    if (!data.length || audited.current === data) return;
    audited.current = data;
    const summary = auditDisplayMapping(data as unknown as Record<string, unknown>[]);
    // eslint-disable-next-line no-console
    console.info("[ioo] product display audit", summary);
  }, [data]);

  const illumOpts = useMemo(() => unique(data.map((d) => d.illumination_type)), [data]);
  const geomOpts = useMemo(() => unique(data.map((d) => d.geometry)), [data]);
  const appOpts = useMemo(
    () => unique(data.flatMap((d) => d.application_tags ?? [])),
    [data],
  );

  const filtered = data.filter((s) => {
    if (illum) {
      // illum is canonical when set via URL; raw DB value when chosen via sidebar.
      const sub = (s as unknown as { subcategory?: string }).subcategory;
      const fam = mapToCanonicalFamily(s.geometry, s.illumination_type, sub);
      if (fam !== illum && s.illumination_type !== illum) return false;
    }
    if (geom && s.geometry !== geom) return false;
    if (app && !(s.application_tags ?? []).includes(app)) return false;
    if (q) {
      const rec = s as unknown as Record<string, unknown>;
      const extras = [
        rec.model_number,
        rec.series_code,
        rec.name_en,
        rec.series_name,
        getDisplayTitle(rec),
        getDisplayModel(rec),
      ]
        .filter((v) => typeof v === "string")
        .join(" ");
      const blob =
        `${s.public_name} ${s.description_public ?? ""} ${extras}`.toLowerCase();
      if (!blob.includes(q.toLowerCase())) return false;
    }
    return true;
  });


  return (
    <div>
      <PageHeader
        eyebrow="Catalog"
        title="Product Catalog"
        description="Filter by lighting family, geometry, and application. All recommendations require manual engineering review before deployment."
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[260px_1fr] lg:px-6">
        {/* Filters */}
        <aside className="space-y-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-navy">
              Search
            </label>
            <div className="relative mt-1">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Series, code, keyword…"
                className="w-full rounded border border-input bg-background py-1.5 pl-8 pr-2 text-sm focus:border-navy focus:outline-none"
              />
            </div>
          </div>
          <FilterGroup
            label="Illumination Type"
            value={illum}
            onChange={setIllum}
            options={illumOpts}
          />
          <FilterGroup
            label="Geometry"
            value={geom}
            onChange={setGeom}
            options={geomOpts}
            formatLabel={formatGeometry}
          />
          <FilterGroup
            label="Application"
            value={app}
            onChange={setApp}
            options={appOpts}
            formatLabel={(o) => sanitizeText(o) || o}
          />
          <button
            onClick={() => {
              setQ("");
              setIllum("");
              setGeom("");
              setApp("");
            }}
            className="text-xs font-semibold uppercase tracking-wider text-amber hover:underline"
          >
            Clear filters
          </button>
        </aside>

        {/* Results */}
        <div>
          {illum === "Bar" ? (
            <BarCategoryHeader
              slugs={new Set(filtered.map((s) => s.slug.toLowerCase()))}
            />
          ) : null}
          <div className="mb-3 text-xs text-muted-foreground">
            {isLoading ? "Loading…" : `${filtered.length} series`}
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((s) => {
              const rec = s as unknown as Record<string, unknown>;
              const displayTitle = getDisplayTitle(rec);
              const displayModel = getDisplayModel(rec);
              return (
              <article
                key={s.slug}
                className="flex flex-col rounded border border-border bg-card p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[11px] text-muted-foreground"
                    title={isSyntheticId(s.public_series_code) ? "Internal reference" : undefined}
                  >
                    {displayModel}
                  </span>
                  {s.illumination_type ? (
                    <Badge tone="default">{s.illumination_type}</Badge>
                  ) : null}
                </div>
                <h3 className="mt-2 text-sm font-semibold text-navy">{displayTitle}</h3>
                <div className="mt-1 text-xs font-semibold text-amber">
                  $1,000.00 <span className="text-muted-foreground">(MVP test pricing)</span>
                </div>

                <p className="mt-1 line-clamp-3 flex-1 text-sm text-muted-foreground">
                  {safeDescription(s.description_public)}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {(s.application_tags ?? [])
                    .map((t) => sanitizeText(t))
                    .filter((t) => t.length > 0)
                    .slice(0, 3)
                    .map((t) => (
                      <Badge key={t} tone="muted">
                        {t}
                      </Badge>
                    ))}
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
                  <Link
                    to="/products/$slug"
                    params={{ slug: s.slug }}
                    className="flex-1 rounded border border-navy px-3 py-1.5 text-center text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                  >
                    View Details
                  </Link>
                  <AddToCartButton
                    productId={s.slug}
                    displayName={displayTitle}
                    compact
                  />
                </div>
              </article>


              );
            })}

            {!isLoading && filtered.length === 0 ? (
              <div className="col-span-full rounded border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                No series match the current filters.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  value,
  onChange,
  options,
  formatLabel,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  formatLabel?: (v: string) => string;
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wider text-navy">{label}</div>
      <div className="mt-1 flex flex-col gap-1">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="radio"
            name={label}
            checked={value === ""}
            onChange={() => onChange("")}
          />
          <span className="text-muted-foreground">All</span>
        </label>
        {options.map((o) => (
          <label key={o} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name={label}
              checked={value === o}
              onChange={() => onChange(o)}
            />
            <span>{formatLabel ? formatLabel(o) : o}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function BarCategoryHeader({ slugs }: { slugs: Set<string> }) {
  const [assistant, setAssistant] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="mb-6 space-y-5">
      <section className="rounded border border-border bg-surface p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-amber">
          Bar Light Category
        </div>
        <h2 className="mt-1 text-xl font-bold text-navy">
          Bar Lights for Machine Vision
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Linear LED illumination for edge, surface, angle, and area inspection.
          Final selection is reviewed by IOO application engineering.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Use the filters below to narrow by length, color, voltage, and optical
          role where model data is available.
        </p>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-navy">
          Bar Families
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {BAR_FAMILY_GROUPS.map((g) => {
            const present = g.slugs.filter((s) => slugs.has(s));
            const targetSlug = present[0] ?? g.slugs[0];
            return (
              <article
                key={g.id}
                className="flex flex-col rounded border border-border bg-card p-3"
              >
                <h4 className="text-sm font-semibold text-navy">{g.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  <span className="font-semibold text-navy">Optical role: </span>
                  {g.opticalRole}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <span className="font-semibold text-navy">Applications: </span>
                  {g.applications}
                </p>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Lengths, colors, and voltages confirmed during IOO engineering
                  review.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
                  <Link
                    to="/products/$slug"
                    params={{ slug: targetSlug }}
                    className="rounded border border-navy px-2.5 py-1 text-[11px] font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                  >
                    Configure
                  </Link>
                  <span className="text-[11px] text-muted-foreground">
                    {present.length} matching series
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded border border-border bg-card p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-navy">
          Selection Assistant
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Describe your part, target defect, working distance, preferred color,
          and available mounting space.
        </p>
        <textarea
          value={assistant}
          onChange={(e) => {
            setAssistant(e.target.value);
            setSubmitted(false);
          }}
          rows={3}
          placeholder="e.g. 120 mm aluminum housing, scratch detection at 250 mm WD, white preferred, 40 mm clearance."
          className="mt-2 w-full rounded border border-input bg-background p-2 text-sm focus:border-navy focus:outline-none"
        />
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            disabled={assistant.trim().length === 0}
            onClick={() => setSubmitted(true)}
            className="rounded bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground disabled:opacity-50"
          >
            Submit for Review
          </button>
          {submitted ? (
            <span className="text-xs text-muted-foreground">
              Request captured for IOO engineering review. Candidate families
              and configurations require manual confirmation.
            </span>
          ) : null}
        </div>
      </section>
    </div>
  );
}


