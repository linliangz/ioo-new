import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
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
          "Bar, ring, backlight, coaxial, dome, spot, and custom machine vision lighting families in the IOO catalog.",
      },
    ],
  }),
  component: LightingPage,
});

interface CategoryMeta {
  key: string;
  useCase: string;
  strengths: string;
}

const CATEGORIES: CategoryMeta[] = [
  { key: "Bar", useCase: "Linear conveyors, edge enhancement, surface scan.", strengths: "Uniform line illumination, easy to array, strobable." },
  { key: "Ring", useCase: "Centered FOV, defect/scratch detection on reflective parts.", strengths: "Compact, low/high-angle variants, dark-field option." },
  { key: "Backlight", useCase: "Dimensional measurement, silhouetting, transparent parts.", strengths: "High edge contrast, telecentric-friendly, very stable." },
  { key: "Coaxial", useCase: "Flat reflective surfaces — wafer, glass, polished metal.", strengths: "Reveals scratches without hotspots, on-axis geometry." },
  { key: "Dome", useCase: "Curved or highly reflective parts, OCR on cylinders.", strengths: "Cloudy-day diffuse field, eliminates specular highlights." },
  { key: "Spot", useCase: "Small FOV, high-speed strobed inspection.", strengths: "High intensity, focused beam, pulse-friendly." },
  { key: "Custom", useCase: "Non-standard geometry, mechanical constraint, OEM integration.", strengths: "Engineered for fixture; manual application review." },
];

const DIFFICULTY = ["Any", "Standard", "Moderate", "Hard"] as const;
const GEOMETRY = ["Any", ...CATEGORIES.map((c) => c.key)] as const;

function LightingPage() {
  const { data = [], isLoading } = useQuery({ queryKey: ["series"], queryFn: getProductSeries });
  const [geometry, setGeometry] = useState<(typeof GEOMETRY)[number]>("Any");
  const [wd, setWd] = useState<string>("Any");
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTY)[number]>("Any");

  const filtered = useMemo(() => {
    return data.filter((s) => {
      if (geometry !== "Any" && (s.illumination_type ?? "Other") !== geometry) return false;
      return true;
    });
  }, [data, geometry]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const c of CATEGORIES) map.set(c.key, []);
    for (const s of filtered) {
      const key = s.illumination_type ?? "Custom";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(s);
    }
    return map;
  }, [filtered]);

  return (
    <div>
      <PageHeader
        eyebrow="Catalog"
        title="Lighting Families"
        description="Bar, Ring, Backlight, Coaxial, Dome, Spot, and Custom geometries. Pick a family for representative series; final selection is validated by an IOO application engineer."
      />

      {/* Filter shell (UI-ready / mock filtering on geometry) */}
      <div className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end gap-3 px-4 py-4 lg:px-6">
          <FilterField label="Geometry">
            <select
              value={geometry}
              onChange={(e) => setGeometry(e.target.value as typeof geometry)}
              className="filter-select"
            >
              {GEOMETRY.map((g) => <option key={g}>{g}</option>)}
            </select>
          </FilterField>
          <FilterField label="Working Distance">
            <select value={wd} onChange={(e) => setWd(e.target.value)} className="filter-select">
              {["Any", "< 50 mm", "50–150 mm", "150–300 mm", "> 300 mm"].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </FilterField>
          <FilterField label="Application Difficulty">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as typeof difficulty)}
              className="filter-select"
            >
              {DIFFICULTY.map((g) => <option key={g}>{g}</option>)}
            </select>
          </FilterField>
          <div className="ml-auto text-xs text-muted-foreground">
            Working distance and difficulty filters are presentation-only in this iteration.
          </div>
        </div>
      </div>

      {/* Category cards */}
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const items = grouped.get(c.key) ?? [];
            return (
              <article key={c.key} className="flex flex-col rounded-lg border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-navy">{c.key}</h2>
                  <Badge tone="muted">{items.length} series</Badge>
                </div>
                <div className="mt-3 text-xs">
                  <div className="font-semibold uppercase tracking-wider text-amber">Typical Use</div>
                  <p className="mt-0.5 text-foreground/90">{c.useCase}</p>
                </div>
                <div className="mt-2 text-xs">
                  <div className="font-semibold uppercase tracking-wider text-amber">Strengths</div>
                  <p className="mt-0.5 text-foreground/90">{c.strengths}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.slice(0, 3).map((s) => (
                    <Link
                      key={s.slug}
                      to="/products/$slug"
                      params={{ slug: s.slug }}
                      className="rounded border border-border px-2 py-0.5 text-[11px] text-navy hover:border-navy"
                      title={safeDescription(s.description_public) ?? ""}
                    >
                      {s.public_name}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pt-4">
                  <Link
                    to="/products"
                    search={{ family: c.key } as never}
                    className="inline-flex items-center gap-1 rounded bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground hover:bg-navy/90"
                  >
                    View Specs →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {isLoading ? (
          <div className="mt-6 text-sm text-muted-foreground">Loading catalog…</div>
        ) : null}
      </div>

      <style>{`
        .filter-select {
          border: 1px solid var(--color-input);
          background: var(--color-background);
          border-radius: 0.375rem;
          padding: 0.35rem 0.55rem;
          font-size: 0.8rem;
          min-width: 160px;
        }
      `}</style>
    </div>
  );
}

function FilterField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-navy">{label}</div>
      <div className="mt-1">{children}</div>
    </label>
  );
}
