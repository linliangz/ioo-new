import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { getProductSeries, type ProductSeries } from "@/lib/ioo-api";
import { mapToCanonicalFamily, type CanonicalFamily } from "@/lib/lightingFamily";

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

// Heuristic working-distance buckets, derived from illumination geometry.
const WD_BY_TYPE: Record<string, "near" | "mid" | "far"> = {
  Coaxial: "near",
  Backlight: "near",
  Dome: "near",
  Ring: "mid",
  Bar: "mid",
  Spot: "far",
  Custom: "mid",
};
const WD_OPTIONS = ["Any", "< 50 mm", "50–150 mm", "150–300 mm", "> 300 mm"] as const;
function wdMatches(type: string | null, opt: (typeof WD_OPTIONS)[number]): boolean {
  if (opt === "Any") return true;
  const bucket = WD_BY_TYPE[type ?? "Custom"] ?? "mid";
  if (opt === "< 50 mm") return bucket === "near";
  if (opt === "50–150 mm") return bucket === "near" || bucket === "mid";
  if (opt === "150–300 mm") return bucket === "mid" || bucket === "far";
  return bucket === "far";
}

// Difficulty derived from illumination type.
const DIFFICULTY_BY_TYPE: Record<string, "Standard" | "Moderate" | "Hard"> = {
  Bar: "Standard",
  Ring: "Standard",
  Spot: "Standard",
  Backlight: "Moderate",
  Coaxial: "Moderate",
  Dome: "Moderate",
  Custom: "Hard",
};
const DIFFICULTY = ["Any", "Standard", "Moderate", "Hard"] as const;
const GEOMETRY = ["Any", ...CATEGORIES.map((c) => c.key)] as const;

const isDev = import.meta.env.DEV;

function LightingPage() {
  const { data = [], isLoading, isError, error } = useQuery({
    queryKey: ["series"],
    queryFn: async () => {
      if (isDev) console.info("[lighting] lighting_fetch_started");
      try {
        const rows = await getProductSeries();
        if (isDev) {
          const counts: Record<CanonicalFamily, number> = {
            Bar: 0, Ring: 0, Backlight: 0, Coaxial: 0, Dome: 0, Spot: 0, Custom: 0,
          };
          const unmatched: Array<Record<string, unknown>> = [];
          for (const r of rows) {
            const sub = (r as unknown as { subcategory?: string }).subcategory;
            const fam = mapToCanonicalFamily(r.geometry, r.illumination_type, sub);
            counts[fam]++;
            if (fam === "Custom" && unmatched.length < 10) {
              unmatched.push({
                slug: r.slug,
                shape: r.geometry,
                illumination_type: r.illumination_type,
                subcategory: sub ?? null,
              });
            }
          }
          console.info("[lighting] lighting_fetch_success", {
            total: rows.length,
            counts,
            unmatched_sample: unmatched,
          });
        }
        return rows;
      } catch (e) {
        if (isDev) console.error("[lighting] lighting_fetch_failed", e);
        throw e;
      }
    },
  });

  const [geometry, setGeometry] = useState<(typeof GEOMETRY)[number]>("Any");
  const [wd, setWd] = useState<(typeof WD_OPTIONS)[number]>("Any");
  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTY)[number]>("Any");

  // Pre-compute canonical family for each row once.
  const withFamily = useMemo(
    () =>
      data.map((s) => {
        const sub = (s as unknown as { subcategory?: string }).subcategory;
        const family = mapToCanonicalFamily(s.geometry, s.illumination_type, sub);
        return { series: s, family };
      }),
    [data],
  );

  const filtered = useMemo(() => {
    return withFamily.filter(({ family }) => {
      if (geometry !== "Any" && family !== geometry) return false;
      if (!wdMatches(family, wd)) return false;
      if (difficulty !== "Any") {
        const d = DIFFICULTY_BY_TYPE[family] ?? "Standard";
        if (d !== difficulty) return false;
      }
      return true;
    });
  }, [withFamily, geometry, wd, difficulty]);

  const grouped = useMemo(() => {
    const map = new Map<CanonicalFamily, ProductSeries[]>();
    for (const c of CATEGORIES) map.set(c.key as CanonicalFamily, []);
    for (const { series, family } of filtered) {
      if (!map.has(family)) map.set(family, []);
      // Dedupe by series_code (fallback to public_name)
      const arr = map.get(family)!;
      const key = series.public_series_code || series.public_name;
      if (!arr.some((x) => (x.public_series_code || x.public_name) === key)) {
        arr.push(series);
      }
    }
    return map;
  }, [filtered]);

  const totalCount = filtered.length;

  return (
    <div>
      <PageHeader
        eyebrow="Catalog"
        title="Lighting Families"
        description="Bar, Ring, Backlight, Coaxial, Dome, Spot, and Custom geometries. Pick a family to view representative series; final selection is validated by an IOO application engineer."
      />

      {/* Filters */}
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
            <select
              value={wd}
              onChange={(e) => setWd(e.target.value as typeof wd)}
              className="filter-select"
            >
              {WD_OPTIONS.map((g) => <option key={g}>{g}</option>)}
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
            {isLoading ? "Loading catalog…" : `${totalCount} of ${data.length} series match`}
          </div>
        </div>
      </div>

      {/* Error panel */}
      {isError ? (
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
          <div className="rounded-lg border border-amber/40 bg-amber/5 p-6 text-sm">
            <div className="font-semibold text-navy">Data temporarily unavailable</div>
            <p className="mt-1 text-muted-foreground">
              The catalog could not be loaded right now. Please refresh in a moment or contact an IOO application engineer.
            </p>
            {isDev ? (
              <pre className="mt-2 text-[11px] text-muted-foreground">{String((error as Error)?.message ?? error)}</pre>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Empty state */}
      {!isLoading && !isError && data.length === 0 ? (
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
          <div className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
            No catalog rows returned. If this persists, verify the public catalog view is published and accessible.
          </div>
        </div>
      ) : null}

      {/* Category cards */}
      {!isError ? (
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => {
              const items = grouped.get(c.key as CanonicalFamily) ?? [];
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
                  {items.length > 0 ? (
                    <div className="mt-3 text-xs">
                      <div className="font-semibold uppercase tracking-wider text-amber">Representative Series</div>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {items.slice(0, 4).map((s) => (
                          <Link
                            key={s.slug}
                            to="/products/$slug"
                            params={{ slug: s.slug }}
                            className="rounded border border-border px-2 py-0.5 text-[11px] text-navy hover:border-navy"
                          >
                            {s.public_name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 text-xs text-muted-foreground">
                      No series match the current filters.
                    </div>
                  )}
                  <div className="mt-auto pt-4">
                    <Link
                      to="/products"
                      search={{ illum: c.key }}
                      className={`inline-flex items-center gap-1 rounded px-3 py-1.5 text-xs font-semibold ${
                        items.length > 0
                          ? "bg-navy text-navy-foreground hover:bg-navy/90"
                          : "cursor-not-allowed bg-muted text-muted-foreground"
                      }`}
                      aria-disabled={items.length === 0}
                      onClick={(e) => {
                        if (items.length === 0) e.preventDefault();
                      }}
                    >
                      View Specs →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : null}

      <DebugPanel
        state={{
          isLoading,
          isError,
          totalRows: data.length,
          filteredRows: filtered.length,
          filters: { geometry, wd, difficulty },
        }}
      />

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

function DebugPanel({ state }: { state: unknown }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!isDev) return;
    try {
      const flag =
        new URLSearchParams(window.location.search).get("debug") === "1" ||
        window.localStorage.getItem("ioo:debug") === "1";
      setShow(flag);
    } catch {
      /* ignore */
    }
  }, []);
  if (!isDev || !show) return null;
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 lg:px-6">
      <details className="rounded border border-dashed border-border bg-muted/30 p-3 text-[11px]">
        <summary className="cursor-pointer font-semibold text-navy">Debug · lighting</summary>
        <pre className="mt-2 overflow-x-auto text-muted-foreground">{JSON.stringify(state, null, 2)}</pre>
      </details>
    </div>
  );
}
