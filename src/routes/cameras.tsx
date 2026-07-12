import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { CatalogImage } from "@/components/site/CatalogImage";
import { CAMERA_REFERENCE, type CameraReference } from "@/lib/referenceCatalog";

export const Route = createFileRoute("/cameras")({
  head: () => ({
    meta: [
      { title: "Cameras Reference Catalog | IOO PRO" },
      {
        name: "description",
        content:
          "Filterable reference examples of industrial machine vision cameras — area-scan, line-scan, SWIR, compact, board-level, and smart cameras. Review and quote only; final selection confirmed by IOO engineering.",
      },
    ],
  }),
  component: CamerasPage,
});

const TYPE_OPTIONS: CameraReference["type"][] = [
  "Area-scan",
  "Line-scan",
  "SWIR",
  "Compact",
  "Board-level",
  "Smart camera",
];

const INTERFACE_OPTIONS: CameraReference["interface"][] = [
  "USB3",
  "GigE",
  "5GigE",
  "10 GigE",
  "CoaXPress",
  "Camera Link",
];

const RESOLUTION_BUCKETS = [
  { label: "1–2 MP", test: (mp: number) => mp <= 2 },
  { label: "3–5 MP", test: (mp: number) => mp >= 3 && mp <= 5 },
  { label: "6–12 MP", test: (mp: number) => mp >= 6 && mp <= 12 },
  { label: "12 MP+", test: (mp: number) => mp > 12 },
] as const;

const SENSOR_OPTIONS: CameraReference["sensorFormat"][] = [
  '1/3"',
  '1/2"',
  '2/3"',
  '1"',
  '1.1"',
  'APS-C',
  'Line',
];

const FRAME_RATE_OPTIONS: CameraReference["frameRateClass"][] = [
  "Standard",
  "High-speed",
  "Ultra-high-speed",
];

const COLOR_OPTIONS: CameraReference["colorMode"][] = ["Mono", "Color"];

const APPLICATION_OPTIONS = [
  "OCR",
  "Measurement",
  "Robotics",
  "Inspection",
  "Low light",
  "High speed",
];

function CamerasPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("");
  const [iface, setIface] = useState<string>("");
  const [res, setRes] = useState<string>("");
  const [sensor, setSensor] = useState<string>("");
  const [frame, setFrame] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [app, setApp] = useState<string>("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return CAMERA_REFERENCE.filter((c) => {
      if (type && c.type !== type) return false;
      if (iface && c.interface !== iface) return false;
      if (sensor && c.sensorFormat !== sensor) return false;
      if (frame && c.frameRateClass !== frame) return false;
      if (color && c.colorMode !== color) return false;
      if (res) {
        const bucket = RESOLUTION_BUCKETS.find((b) => b.label === res);
        if (bucket && !bucket.test(c.resolutionMP)) return false;
      }
      if (app && !c.applications.includes(app)) return false;
      if (ql) {
        const hay = [
          c.model,
          c.name,
          c.sensor,
          c.interface,
          c.resolution,
          c.summary,
          ...c.tags,
          ...c.applications,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(ql)) return false;
      }
      return true;
    });
  }, [q, type, iface, res, sensor, frame, color, app]);

  const activeChips: Array<{ label: string; clear: () => void }> = [];
  if (type) activeChips.push({ label: `Type: ${type}`, clear: () => setType("") });
  if (iface) activeChips.push({ label: `Interface: ${iface}`, clear: () => setIface("") });
  if (res) activeChips.push({ label: `Resolution: ${res}`, clear: () => setRes("") });
  if (sensor) activeChips.push({ label: `Sensor: ${sensor}`, clear: () => setSensor("") });
  if (frame) activeChips.push({ label: `Speed: ${frame}`, clear: () => setFrame("") });
  if (color) activeChips.push({ label: `Color: ${color}`, clear: () => setColor("") });
  if (app) activeChips.push({ label: `Application: ${app}`, clear: () => setApp("") });

  function clearAll() {
    setType("");
    setIface("");
    setRes("");
    setSensor("");
    setFrame("");
    setColor("");
    setApp("");
    setQ("");
  }

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Reference Catalog"
        title="Cameras"
        description="Area-scan, line-scan, SWIR, compact, board-level, and smart camera references. Filter by type, resolution, sensor, interface, speed, color, and application. Review and quote only — final fit is confirmed by IOO engineering."
      />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-6">
        {/* Filter sidebar */}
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
                    placeholder="model, sensor, interface, keyword"
                    className="w-full rounded border border-input bg-background py-1.5 pl-8 pr-2 text-sm"
                  />
                </div>
              </FilterSection>
              <FilterSelect label="Camera type" value={type} onChange={setType} options={TYPE_OPTIONS} />
              <FilterSelect
                label="Resolution"
                value={res}
                onChange={setRes}
                options={RESOLUTION_BUCKETS.map((b) => b.label)}
              />
              <FilterSelect label="Sensor size" value={sensor} onChange={setSensor} options={SENSOR_OPTIONS} />
              <FilterSelect label="Interface" value={iface} onChange={setIface} options={INTERFACE_OPTIONS} />
              <FilterSelect label="Frame rate" value={frame} onChange={setFrame} options={FRAME_RATE_OPTIONS} />
              <FilterSelect label="Color" value={color} onChange={setColor} options={COLOR_OPTIONS} />
              <FilterSelect label="Application" value={app} onChange={setApp} options={APPLICATION_OPTIONS} />
              {activeChips.length > 0 ? (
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

        {/* Results */}
        <section className="min-w-0">
          <div className="mb-4 rounded border border-amber/40 bg-amber/10 p-3 text-xs text-navy">
            Reference catalog — review and quote only. IOO does not publish inventory, pricing, lead
            time, or warranty here. Final camera fit depends on lens, lighting, and defect target.
          </div>

          {activeChips.length > 0 ? (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {activeChips.map((c) => (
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
            {filtered.length} camera reference{filtered.length === 1 ? "" : "s"}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
              No cameras match these filters. Try clearing one — or{" "}
              <Link to="/quote" className="font-semibold text-navy underline">
                request an engineering review
              </Link>
              .
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((c) => (
                <article
                  key={c.id}
                  className="grid grid-cols-1 gap-4 rounded border border-border bg-card p-4 md:grid-cols-[140px_minmax(0,1fr)_170px]"
                >
                  <CatalogImage src={c.imageUrl} alt={c.name} kind="camera" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] text-muted-foreground">{c.model}</span>
                      <Badge tone="default">{c.type}</Badge>
                      <Badge tone="muted">{c.interface}</Badge>
                      <Badge tone="muted">{c.colorMode}</Badge>
                    </div>
                    <h3 className="mt-1.5 break-words text-base font-semibold text-navy">{c.name}</h3>
                    <p className="mt-1 break-words text-sm text-muted-foreground">{c.summary}</p>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-muted-foreground sm:grid-cols-3">
                      <Spec label="Resolution" value={c.resolution} />
                      <Spec label="Sensor" value={c.sensor} />
                      <Spec label="Frame rate" value={c.frameRate} />
                      <Spec label="Shutter" value={c.shutter} />
                      <Spec label="Mount" value={c.mount} />
                    </dl>
                    {c.applications.length ? (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {c.applications.map((a) => (
                          <span key={a} className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-navy">
                            {a}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {c.reviewNote ? (
                      <p className="mt-2 break-words text-[11px] italic text-muted-foreground">
                        Review note: {c.reviewNote}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-2 md:justify-center">
                    <Link
                      to="/quote"
                      search={{ ref: c.model, type: "camera" }}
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
            Final camera fit — sensor size, pixel size, interface, and cabling — depends on lens,
            lighting geometry, and target defect. IOO engineering confirms the full stack.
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
