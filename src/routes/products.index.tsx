import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { getProductSeries } from "@/lib/ioo-api";
import { safeDescription, sanitizeText } from "@/lib/ioo-format";
import { parseCanonicalFamilyParam, mapToCanonicalFamily, CANONICAL_FAMILIES } from "@/lib/lightingFamily";
import {
  auditDisplayMapping,
  getDisplayModel,
  getDisplayTitle,
  isSyntheticId,
} from "@/lib/productDisplay";
import { BAR_FAMILY_GROUPS } from "@/lib/barFamily";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import { pickCategoryImage } from "@/lib/categoryImages";

const ACCESSORY_OPTIONS = [
  "Connector",
  "Extension Cable",
  "Diffuser",
  "Polarizer",
  "Bracket",
];

const MODEL_SERIES_BY_SHAPE: Record<string, string[]> = {
  Bar: BAR_FAMILY_GROUPS.map((g) => g.title),
};

function modelSeriesSlugs(shape: string, seriesTitle: string): Set<string> {
  if (shape === "Bar") {
    const group = BAR_FAMILY_GROUPS.find((g) => g.title === seriesTitle);
    return new Set((group?.slugs ?? []).map((s) => s.toLowerCase()));
  }
  return new Set();
}

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>) => {
    const canonical = parseCanonicalFamilyParam(search.illum);
    return { illum: canonical ?? "" };
  },

  head: () => ({
    meta: [
      { title: "Lighting Catalog | IOO PRO — Industrial Optics Online" },
      {
        name: "description",
        content:
          "Technical catalog of IOO machine vision lighting — filter by geometry, color, voltage, and application. Final fit is subject to IOO engineering review.",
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
    staleTime: 5 * 60 * 1000,
  });

  const { illum: illumInit } = Route.useSearch();
  const [q, setQ] = useState("");
  const [illum, setIllum] = useState<Set<string>>(
    () => new Set(illumInit ? [illumInit] : []),
  );
  const [series, setSeries] = useState<Set<string>>(new Set());
  const [color, setColor] = useState<Set<string>>(new Set());
  const [voltage, setVoltage] = useState<Set<string>>(new Set());
  const [accessories, setAccessories] = useState<Set<string>>(new Set());
  const [app, setApp] = useState<Set<string>>(new Set());
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Lock body scroll while mobile drawer is open.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (mobileFiltersOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileFiltersOpen]);

  const audited = useRef<unknown>(null);
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    if (!data.length || audited.current === data) return;
    audited.current = data;
    const summary = auditDisplayMapping(data as unknown as Record<string, unknown>[]);
    // eslint-disable-next-line no-console
    console.info("[ioo] product display audit", summary);
  }, [data]);

  const illumOpts = useMemo(() => {
    const present = new Set<string>();
    for (const d of data) {
      const sub = (d as unknown as { subcategory?: string }).subcategory;
      const fam = mapToCanonicalFamily(d.geometry, d.illumination_type, sub);
      if (fam) present.add(fam);
    }
    return CANONICAL_FAMILIES.filter((f) => present.has(f));
  }, [data]);
  const colorOpts = useMemo(
    () => unique(data.map((d) => (d as { color_wavelength?: string | null }).color_wavelength ?? null)),
    [data],
  );
  const voltageOpts = useMemo(
    () => unique(data.map((d) => (d as { voltage?: string | null }).voltage ?? null)),
    [data],
  );
  const appOpts = useMemo(
    () => unique(data.flatMap((d) => d.application_tags ?? [])),
    [data],
  );

  // Dynamic Model / Series options based on selected shape(s).
  const seriesOpts = useMemo(() => {
    const opts = new Set<string>();
    for (const shape of illum) {
      for (const s of MODEL_SERIES_BY_SHAPE[shape] ?? []) opts.add(s);
    }
    return [...opts];
  }, [illum]);

  // Reset dependent selections when shape changes so stale series/accessory keywords don't linger.
  useEffect(() => {
    setSeries((prev) => {
      const next = new Set<string>();
      for (const s of prev) if (seriesOpts.includes(s)) next.add(s);
      return next;
    });
  }, [seriesOpts]);

  const filtered = data.filter((s) => {
    if (illum.size > 0) {
      const sub = (s as unknown as { subcategory?: string }).subcategory;
      const fam = mapToCanonicalFamily(s.geometry, s.illumination_type, sub);
      if (!fam || !illum.has(fam)) return false;
    }
    if (series.size > 0) {
      const slug = s.slug.toLowerCase();
      let match = false;
      for (const title of series) {
        const shape = [...illum][0] ?? "Bar";
        if (modelSeriesSlugs(shape, title).has(slug)) {
          match = true;
          break;
        }
      }
      if (!match) return false;
    }
    const rec = s as unknown as { color_wavelength?: string | null; voltage?: string | null };
    if (color.size > 0 && (!rec.color_wavelength || !color.has(rec.color_wavelength))) return false;
    if (voltage.size > 0 && (!rec.voltage || !voltage.has(rec.voltage))) return false;
    if (app.size > 0) {
      const tags = s.application_tags ?? [];
      if (!tags.some((t) => app.has(t))) return false;
    }
    if (accessories.size > 0) {
      const anyRec = s as unknown as Record<string, unknown>;
      const blob = [
        s.public_name,
        s.description_public,
        ...(s.application_tags ?? []),
        anyRec.accessories,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      for (const acc of accessories) {
        if (!blob.includes(acc.toLowerCase())) return false;
      }
    }
    if (q) {
      const anyRec = s as unknown as Record<string, unknown>;
      const extras = [
        anyRec.model_number,
        anyRec.series_code,
        anyRec.name_en,
        anyRec.series_name,
        getDisplayTitle(anyRec),
        getDisplayModel(anyRec),
      ]
        .filter((v) => typeof v === "string")
        .join(" ");
      const blob = `${s.public_name} ${s.description_public ?? ""} ${extras}`.toLowerCase();
      if (!blob.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  const activeChips: Array<{ label: string; onClear: () => void }> = [
    ...[...illum].map((v) => ({ label: `Shape: ${v}`, onClear: () => toggleSet(setIllum, illum, v) })),
    ...[...series].map((v) => ({ label: v, onClear: () => toggleSet(setSeries, series, v) })),
    ...[...color].map((v) => ({ label: v, onClear: () => toggleSet(setColor, color, v) })),
    ...[...voltage].map((v) => ({ label: v, onClear: () => toggleSet(setVoltage, voltage, v) })),
    ...[...accessories].map((v) => ({ label: v, onClear: () => toggleSet(setAccessories, accessories, v) })),
    ...[...app].map((v) => ({ label: v, onClear: () => toggleSet(setApp, app, v) })),
  ];

  const clearAll = () => {
    setQ("");
    setIllum(new Set());
    setSeries(new Set());
    setColor(new Set());
    setVoltage(new Set());
    setAccessories(new Set());
    setApp(new Set());
  };

  const filterPanel = (
    <div className="space-y-5">
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-navy">
          Search
        </label>
        <div className="relative mt-1">
          <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search model, code, color, keyword…"
            className="w-full min-w-0 rounded border border-input bg-background py-1.5 pl-8 pr-2 text-sm focus:border-navy focus:outline-none"
          />
        </div>
      </div>
      <CheckboxGroup label="Shape / Form Factor" value={illum} setValue={setIllum} options={illumOpts} />
      {seriesOpts.length > 0 ? (
        <CheckboxGroup
          label="Model / Series"
          value={series}
          setValue={setSeries}
          options={seriesOpts}
          initialLimit={6}
        />
      ) : null}
      <CheckboxGroup label="Color / Wavelength" value={color} setValue={setColor} options={colorOpts} initialLimit={6} />
      <CheckboxGroup label="Voltage" value={voltage} setValue={setVoltage} options={voltageOpts} />
      <CheckboxGroup
        label="Accessories"
        value={accessories}
        setValue={setAccessories}
        options={[...ACCESSORY_OPTIONS]}
      />
      <CheckboxGroup
        label="Application"
        value={app}
        setValue={setApp}
        options={appOpts}
        formatLabel={(o) => sanitizeText(o) || o}
        initialLimit={6}
      />
      <button
        onClick={clearAll}
        className="text-xs font-semibold uppercase tracking-wider text-amber hover:underline"
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <PageHeader
        eyebrow="Lighting Catalog"
        title="Machine Vision Lighting"
        description="Filter by geometry, color, voltage, and application. Final fit is subject to IOO engineering review."
      />
      <div className="mx-auto grid w-full max-w-7xl min-w-0 gap-6 px-4 py-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-6 lg:py-8">
        {/* Desktop filters */}
        <aside className="hidden min-w-0 lg:block">{filterPanel}</aside>

        {/* Results column */}
        <div className="min-w-0 max-w-full">
          {/* Mobile toolbar: Search + Filters button */}
          <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 lg:hidden">
            <div className="relative min-w-0 max-w-full">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search…"
                className="w-full min-w-0 rounded border border-input bg-background py-1.5 pl-8 pr-2 text-sm focus:border-navy focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded border border-navy px-3 py-1.5 text-xs font-semibold text-navy"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
              {activeChips.length > 0 ? (
                <span className="inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-amber px-1.5 text-[10px] font-bold text-amber-foreground">
                  {activeChips.length}
                </span>
              ) : null}
            </button>
          </div>

          {showBarHeader ? (
            <BarCategoryHeader slugs={new Set(filtered.map((s) => s.slug.toLowerCase()))} />
          ) : null}

          {activeChips.length > 0 ? (
            <div className="mb-3 flex min-w-0 max-w-full flex-wrap items-center gap-1.5">
              {activeChips.map((c) => (
                <button
                  key={c.label}
                  onClick={c.onClear}
                  className="inline-flex max-w-full items-center gap-1 rounded-full border border-navy/20 bg-navy/5 px-2 py-0.5 text-[11px] font-medium text-navy hover:bg-navy/10"
                >
                  <span className="truncate">{c.label}</span>
                  <X className="h-3 w-3 shrink-0" />
                </button>
              ))}
              <button
                onClick={clearAll}
                className="text-[11px] font-semibold uppercase tracking-wider text-amber hover:underline"
              >
                Clear
              </button>
            </div>
          ) : null}

          <div className="mb-3 text-xs text-muted-foreground">
            {isLoading ? "Loading catalog…" : `${filtered.length} series`}
          </div>

          {isLoading ? (
            <div className="min-w-0 max-w-full space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <ProductRowSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="min-w-0 max-w-full space-y-3">
              {filtered.map((s) => {
                const rec = s as unknown as Record<string, unknown>;
                const displayTitle = getDisplayTitle(rec);
                const displayModel = getDisplayModel(rec);
                const image = pickCategoryImage(s.illumination_type, s.geometry);
                const tags = (s.application_tags ?? [])
                  .map((t) => sanitizeText(t))
                  .filter((t) => t.length > 0);
                return (
                  <article
                    key={s.slug}
                    className="grid w-full min-w-0 max-w-full grid-cols-1 gap-4 rounded border border-border bg-card p-4 md:grid-cols-[140px_minmax(0,1fr)_170px]"
                  >
                    <Link
                      to="/products/$slug"
                      params={{ slug: s.slug }}
                      className="block w-full max-w-full overflow-hidden rounded border border-border bg-surface"
                    >
                      <img
                        src={image}
                        alt={displayTitle}
                        loading="lazy"
                        width={1024}
                        height={768}
                        className="aspect-square w-full object-cover"
                      />
                    </Link>

                    <div className="min-w-0">
                      <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
                        <span
                          className="font-mono text-[11px] break-all text-muted-foreground"
                          title={isSyntheticId(s.public_series_code) ? "Internal reference" : undefined}
                        >
                          {displayModel}
                        </span>
                        {s.illumination_type ? (
                          <Badge tone="default">{s.illumination_type}</Badge>
                        ) : null}
                        {s.geometry ? (
                          <Badge tone="muted">{formatGeometry(s.geometry)}</Badge>
                        ) : null}
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold text-navy break-words">
                        <Link
                          to="/products/$slug"
                          params={{ slug: s.slug }}
                          className="hover:text-amber"
                        >
                          {displayTitle}
                        </Link>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground break-words">
                        {safeDescription(s.description_public)}
                      </p>
                      <dl className="mt-2 flex min-w-0 max-w-full flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                        {(s as { color_wavelength?: string | null }).color_wavelength ? (
                          <div className="min-w-0">
                            <dt className="inline font-semibold text-navy/70">Color: </dt>
                            <dd className="inline break-words">{(s as { color_wavelength: string }).color_wavelength}</dd>
                          </div>
                        ) : null}
                        {(s as { voltage?: string | null }).voltage ? (
                          <div className="min-w-0">
                            <dt className="inline font-semibold text-navy/70">Voltage: </dt>
                            <dd className="inline break-words">{(s as { voltage: string }).voltage}</dd>
                          </div>
                        ) : null}
                      </dl>
                      {tags.length > 0 ? (
                        <div className="mt-2 flex min-w-0 max-w-full flex-wrap gap-1">
                          {tags.slice(0, 4).map((t) => (
                            <Badge key={t} tone="muted">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="flex w-full min-w-0 max-w-full flex-col gap-2 md:items-stretch md:justify-center">
                      <Link
                        to="/products/$slug"
                        params={{ slug: s.slug }}
                        className="w-full max-w-full rounded border border-navy px-3 py-1.5 text-center text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                      >
                        View details
                      </Link>
                      <AddToCartButton
                        productId={s.slug}
                        displayName={displayTitle}
                        compact
                      />
                      <Link
                        to="/quote"
                        search={{ ref: s.public_series_code }}
                        className="w-full max-w-full rounded bg-amber px-3 py-1.5 text-center text-xs font-semibold text-amber-foreground hover:bg-amber/90"
                      >
                        Request quote
                      </Link>
                    </div>
                  </article>
                );
              })}

              {filtered.length === 0 ? (
                <div className="rounded border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  No series match the current filters.
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 right-0 flex w-[calc(100vw-2rem)] max-w-sm flex-col bg-background shadow-xl">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="text-sm font-semibold text-navy">Filters</div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded p-1 text-muted-foreground hover:bg-secondary"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-w-0 max-w-full flex-1 overflow-y-auto px-4 py-4">{filterPanel}</div>
            <div className="border-t border-border px-4 py-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded bg-navy px-3 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
              >
                Show {filtered.length} results
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function toggleSet<T>(setter: (s: Set<T>) => void, current: Set<T>, v: T) {
  const next = new Set(current);
  if (next.has(v)) next.delete(v);
  else next.add(v);
  setter(next);
}

function CheckboxGroup({
  label,
  value,
  setValue,
  options,
  formatLabel,
  initialLimit,
}: {
  label: string;
  value: Set<string>;
  setValue: (s: Set<string>) => void;
  options: string[];
  formatLabel?: (v: string) => string;
  initialLimit?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  if (options.length === 0) return null;
  const limit = initialLimit ?? options.length;
  const visible = expanded ? options : options.slice(0, limit);
  const hidden = options.length - visible.length;
  return (
    <div>
      <div className="break-words text-xs font-semibold uppercase tracking-wider text-navy">{label}</div>
      <div className="mt-1 flex flex-col gap-1">
        {visible.map((o) => {
          const checked = value.has(o);
          return (
            <label key={o} className="flex min-w-0 max-w-full cursor-pointer items-start gap-2 text-sm">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleSet(setValue, value, o)}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-border accent-navy"
              />
              <span className={`min-w-0 max-w-full break-words ${checked ? "font-medium text-navy" : "text-foreground/80"}`}>
                {formatLabel ? formatLabel(o) : o}
              </span>
            </label>
          );
        })}
      </div>
      {options.length > (initialLimit ?? Infinity) ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-amber hover:underline"
        >
          {expanded ? "Show less" : `Show ${hidden} more`}
        </button>
      ) : null}
    </div>
  );
}

function ProductRowSkeleton() {
  return (
    <div className="grid w-full min-w-0 max-w-full animate-pulse grid-cols-1 gap-4 rounded border border-border bg-card p-4 md:grid-cols-[140px_minmax(0,1fr)_170px]">
      <div className="aspect-square w-full rounded border border-border bg-surface" />
      <div className="min-w-0 space-y-2">
        <div className="h-3 w-24 rounded bg-secondary" />
        <div className="h-4 w-3/4 rounded bg-secondary" />
        <div className="h-3 w-full rounded bg-secondary" />
        <div className="h-3 w-2/3 rounded bg-secondary" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="h-7 w-full rounded bg-secondary" />
        <div className="h-7 w-full rounded bg-secondary" />
        <div className="h-7 w-full rounded bg-secondary" />
      </div>
    </div>
  );
}

function BarCategoryHeader({ slugs }: { slugs: Set<string> }) {
  return (
    <div className="mb-6 space-y-5">
      <section className="min-w-0 max-w-full rounded border border-border bg-surface p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-amber">
          Bar Light Category
        </div>
        <h2 className="mt-1 break-words text-xl font-bold text-navy">Bar Lights for Machine Vision</h2>
        <p className="mt-2 break-words text-sm text-muted-foreground">
          Linear LED illumination for edge, surface, angle, and area inspection. Final selection is
          reviewed by IOO application engineering.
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
                className="flex min-w-0 flex-col rounded border border-border bg-card p-3"
              >
                <h4 className="text-sm font-semibold text-navy break-words">{g.title}</h4>
                <p className="mt-1 text-xs text-muted-foreground break-words">
                  <span className="font-semibold text-navy">Optical role: </span>
                  {g.opticalRole}
                </p>
                <p className="mt-1 text-xs text-muted-foreground break-words">
                  <span className="font-semibold text-navy">Applications: </span>
                  {g.applications}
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
    </div>
  );
}
