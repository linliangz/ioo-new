import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { CatalogImage } from "@/components/site/CatalogImage";
import { LENS_REFERENCE, type LensReference } from "@/lib/referenceCatalog";

export const Route = createFileRoute("/lenses")({
  head: () => ({
    meta: [
      { title: "Lenses Reference Catalog | IOO PRO" },
      {
        name: "description",
        content:
          "Filterable reference examples of industrial machine vision lenses — fixed focal length, telecentric, macro, zoom, line scan, and SWIR. Review and quote only; final selection confirmed by IOO engineering.",
      },
    ],
  }),
  component: LensesPage,
});

const TYPE_OPTIONS: LensReference["type"][] = [
  "Fixed focal length",
  "Telecentric",
  "Macro",
  "Zoom",
  "Line scan",
  "SWIR",
];

const FOCAL_OPTIONS = ["6mm", "8mm", "12mm", "16mm", "25mm", "35mm", "50mm", "70mm", "Custom / N-A"];

function focalMatch(focal: string, mm: number | null): boolean {
  if (focal === "Custom / N-A") return mm === null;
  const n = parseInt(focal.replace(/[^0-9]/g, ""), 10);
  return mm !== null && n === mm;
}

const MOUNT_OPTIONS: LensReference["mount"][] = [
  "C-mount",
  "CS-mount",
  "F-mount",
  "M12",
  "M42",
  "M58",
  "M72",
];

const FORMAT_OPTIONS: LensReference["sensorFormat"][] = [
  '1/2"',
  '2/3"',
  '1"',
  '1.1"',
  'APS-C',
  'Line scan',
];

const WD_OPTIONS: LensReference["workingDistanceClass"][] = [
  "Short",
  "Medium",
  "Long",
  "Telecentric",
];

const APPLICATION_OPTIONS = [
  "Measurement",
  "OCR",
  "Defect inspection",
  "Low distortion",
  "Large FOV",
  "Inspection",
];

function LensesPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [focal, setFocal] = useState("");
  const [mount, setMount] = useState("");
  const [format, setFormat] = useState("");
  const [wd, setWd] = useState("");
  const [app, setApp] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return LENS_REFERENCE.filter((l) => {
      if (type && l.type !== type) return false;
      if (mount && l.mount !== mount) return false;
      if (format && l.sensorFormat !== format) return false;
      if (wd && l.workingDistanceClass !== wd) return false;
      if (focal && !focalMatch(focal, l.focalLengthMM)) return false;
      if (app && !l.applications.includes(app)) return false;
      if (ql) {
        const hay = [l.model, l.name, l.mount, l.focalLength, l.summary, ...l.tags, ...l.applications]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(ql)) return false;
      }
      return true;
    });
  }, [q, type, focal, mount, format, wd, app]);

  const chips: Array<{ label: string; clear: () => void }> = [];
  if (type) chips.push({ label: `Type: ${type}`, clear: () => setType("") });
  if (focal) chips.push({ label: `Focal: ${focal}`, clear: () => setFocal("") });
  if (mount) chips.push({ label: `Mount: ${mount}`, clear: () => setMount("") });
  if (format) chips.push({ label: `Format: ${format}`, clear: () => setFormat("") });
  if (wd) chips.push({ label: `WD: ${wd}`, clear: () => setWd("") });
  if (app) chips.push({ label: `Application: ${app}`, clear: () => setApp("") });

  function clearAll() {
    setType("");
    setFocal("");
    setMount("");
    setFormat("");
    setWd("");
    setApp("");
    setQ("");
  }

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Reference Catalog"
        title="Lenses"
        description="Fixed focal length, telecentric, macro, zoom, line-scan, and SWIR lens references. Filter by type, focal length, mount, sensor format, working distance, and application. Review and quote only — final fit is confirmed by IOO engineering."
      />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-6">
        <aside className="min-w-0">
          <div className="lg:sticky lg:top-20">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="mb-3 inline-flex w-full items-center justify-center gap-2 rounded border border-navy px-3 py-2 text-sm font-semibold text-navy lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {filtersOpen ? "Hide filters" : "Show filters"}
            </button>
            <div className={`${filtersOpen ? "block" : "hidden"} space-y-4 lg:block`}>
              <FilterSection label="Search">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="model, focal, mount, keyword"
                    className="w-full rounded border border-input bg-background py-1.5 pl-8 pr-2 text-sm"
                  />
                </div>
              </FilterSection>
              <FilterSelect label="Lens type" value={type} onChange={setType} options={TYPE_OPTIONS} />
              <FilterSelect label="Focal length" value={focal} onChange={setFocal} options={FOCAL_OPTIONS} />
              <FilterSelect label="Mount" value={mount} onChange={setMount} options={MOUNT_OPTIONS} />
              <FilterSelect label="Sensor format" value={format} onChange={setFormat} options={FORMAT_OPTIONS} />
              <FilterSelect label="Working distance" value={wd} onChange={setWd} options={WD_OPTIONS} />
              <FilterSelect label="Application" value={app} onChange={setApp} options={APPLICATION_OPTIONS} />
              {chips.length > 0 ? (
                <button
                  type="button"
                  onClick={clearAll}
                  className="w-full rounded border border-border px-3 py-1.5 text-xs font-semibold text-navy hover:bg-secondary"
                >
                  Clear all filters
                </button>
              ) : null}
            </div>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 rounded border border-amber/40 bg-amber/10 p-3 text-xs text-navy">
            Reference catalog — review and quote only. IOO does not publish inventory, pricing, lead
            time, or warranty here. Final lens fit depends on camera sensor and inspection target.
          </div>

          {chips.length > 0 ? (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {chips.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={c.clear}
                  className="inline-flex items-center gap-1 rounded-full border border-navy/40 bg-navy/5 px-2.5 py-0.5 text-[11px] font-semibold text-navy hover:bg-navy/10"
                >
                  {c.label}
                  <X className="h-3 w-3" />
                </button>
              ))}
            </div>
          ) : null}

          <div className="mb-3 text-xs text-muted-foreground">
            {filtered.length} lens reference{filtered.length === 1 ? "" : "s"}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
              No lenses match these filters.{" "}
              <Link to="/quote" className="font-semibold text-navy underline">
                Request an engineering review
              </Link>
              .
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((l) => (
                <article
                  key={l.id}
                  className="grid grid-cols-1 gap-4 rounded border border-border bg-card p-4 md:grid-cols-[140px_minmax(0,1fr)_170px]"
                >
                  <CatalogImage src={l.imageUrl} alt={l.name} kind="lens" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] text-muted-foreground">{l.model}</span>
                      <Badge tone="default">{l.type}</Badge>
                      <Badge tone="muted">{l.mount}</Badge>
                      <Badge tone="muted">{l.sensorFormat}</Badge>
                    </div>
                    <h3 className="mt-1.5 break-words text-base font-semibold text-navy">{l.name}</h3>
                    <p className="mt-1 break-words text-sm text-muted-foreground">{l.summary}</p>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-muted-foreground sm:grid-cols-3">
                      <Spec label="Focal" value={l.focalLength} />
                      <Spec label="Image circle" value={l.imageCircle} />
                      <Spec label="Working distance" value={l.workingDistance} />
                      <Spec label="Mount" value={l.mount} />
                    </dl>
                    {l.applications.length ? (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {l.applications.map((a) => (
                          <span key={a} className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-navy">
                            {a}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {l.reviewNote ? (
                      <p className="mt-2 break-words text-[11px] italic text-muted-foreground">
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
                      Review &amp; Quote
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
          )}

          <p className="mt-8 text-xs text-muted-foreground">
            Final lens fit — FOV, working distance, image circle, and telecentricity — depends on
            camera sensor and inspection target. IOO engineering confirms the full stack.
          </p>
        </section>
      </div>
    </div>
  );
}

function FilterSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-navy">{label}</div>
      {children}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
}) {
  return (
    <FilterSection label={label}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-input bg-background px-2 py-1.5 text-sm"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FilterSection>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="min-w-0 break-words">
      <dt className="inline font-semibold text-navy/70">{label}: </dt>
      <dd className="inline">{value}</dd>
    </div>
  );
}
