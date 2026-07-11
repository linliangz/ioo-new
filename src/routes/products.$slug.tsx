import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge, ManualReviewBadge } from "@/components/site/Badges";
import { getProductBySlug, getProductModels } from "@/lib/ioo-api";
import {
  dash,
  fmtArray,
  fmtNum,
  fmtRange,
  formatGeometry,
  safeDescription,
  sanitizeText,
} from "@/lib/ioo-format";
import { getDisplayModel, getDisplayTitle, isSyntheticId } from "@/lib/productDisplay";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import { pickCategoryImage } from "@/lib/categoryImages";



export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params }) => {
    const product = await getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.product.public_name} | IOO`
          : "Product | IOO",
      },
      {
        name: "description",
        content: loaderData
          ? safeDescription(loaderData.product.description_public)
          : "IOO machine vision lighting product detail.",
      },
    ],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-navy">Product not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        That series isn't in the IOO catalog.
      </p>
      <Link
        to="/products"
        className="mt-6 inline-flex rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground"
      >
        Browse catalog
      </Link>
    </div>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const { data: models = [] } = useQuery({
    queryKey: ["models", product.id ?? product.slug],
    queryFn: () => getProductModels(product.id),
  });

  const description = safeDescription(product.description_public);
  const geometry = formatGeometry(product.geometry);
  const tags = (product.application_tags ?? [])
    .map((t: string) => sanitizeText(t))
    .filter((t: string) => t.length > 0);
  const productRec = product as unknown as Record<string, unknown>;
  const displayTitle = getDisplayTitle(productRec);
  const displayModel = getDisplayModel(productRec);
  const seriesCodeIsSynthetic = isSyntheticId(product.public_series_code);

  const heroImage = pickCategoryImage(product.illumination_type, product.geometry);

  return (
    <div>
      <PageHeader
        eyebrow={dash(product.illumination_type)}
        title={displayTitle}
        description={description}
        actions={
          <>
            <Link
              to="/quote"
              search={{ ref: product.public_series_code }}
              className="rounded bg-amber px-4 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
            >
              Request Quote
            </Link>
            <AddToCartButton
              productId={product.slug}
              displayName={displayTitle}
              className="rounded border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
            />
          </>
        }
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-3 lg:px-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Media + summary */}
          <section className="grid grid-cols-1 gap-4 rounded border border-border bg-card p-4 md:grid-cols-[minmax(0,320px)_1fr]">
            <div className="overflow-hidden rounded border border-border bg-surface">
              <img
                src={heroImage}
                alt={displayTitle}
                width={1024}
                height={768}
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="font-mono text-[11px] text-muted-foreground"
                  title={seriesCodeIsSynthetic ? "Internal reference" : undefined}
                >
                  {displayModel}
                </span>
                {product.illumination_type ? (
                  <Badge tone="default">{product.illumination_type}</Badge>
                ) : null}
                {product.geometry ? <Badge tone="muted">{geometry}</Badge> : null}
              </div>
              <p className="mt-3 text-sm text-foreground/85">{description}</p>
              {tags.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-1">
                  {tags.map((t: string) => (
                    <Badge key={t} tone="muted">
                      {t}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>
          </section>

          {/* Specifications */}
          <section className="rounded border border-border bg-card">
            <header className="border-b border-border px-4 py-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                Specifications
              </h2>
            </header>
            <dl className="grid grid-cols-1 divide-y divide-border text-sm md:grid-cols-2 md:divide-y-0">
              <SpecRow
                label={seriesCodeIsSynthetic ? "Family" : "Series Code"}
                value={seriesCodeIsSynthetic ? displayTitle : displayModel}
                mono={!seriesCodeIsSynthetic}
              />
              <SpecRow label="Illumination Type" value={dash(product.illumination_type)} />
              <SpecRow label="Geometry" value={geometry} />
              <SpecRow label="Color / Wavelength" value={dash(product.color_wavelength)} />
              <SpecRow label="Input Voltage" value={dash(product.voltage)} />
              <SpecRow
                label="Applications"
                value={tags.length > 0 ? tags.join(", ") : "—"}
              />
            </dl>
          </section>

          {/* Compatible controllers / accessories */}
          <section className="rounded border border-border bg-card p-4 text-sm text-muted-foreground">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy">
              Compatible controllers &amp; accessories
            </div>
            <p className="mt-1">
              Controller, cabling, and accessory pairing are confirmed during IOO engineering
              review to match voltage, current, trigger mode, and mounting.
            </p>
          </section>

          {/* Configure */}
          <ConfigureSection
            models={models}
            seriesRef={product.public_series_code}
          />

          {/* Drawings & Documents */}
          <section className="rounded border border-border bg-card">
            <header className="border-b border-border px-4 py-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                Drawings &amp; Documents
              </h2>
            </header>
            <ul className="divide-y divide-border text-sm">
              {[
                { label: "Datasheet" },
                { label: "2D Drawing" },
                { label: "3D STEP" },
                { label: "Wiring Diagram" },
              ].map((d) => (
                <li
                  key={d.label}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-navy">{d.label}</span>
                    <Badge tone="warning">Available on request</Badge>
                  </div>
                  <Link
                    to="/quote"
                    search={{
                      ref: product.public_series_code,
                      type: "documents",
                    }}
                    className="rounded border border-navy px-3 py-1 text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                  >
                    Request documents
                  </Link>
                </li>
              ))}
            </ul>
            <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              Document delivery requires IOO engineering review — no automatic file delivery.
            </p>
          </section>
        </div>

        {/* Side rail */}
        <aside className="space-y-3">
          <div className="rounded border border-border bg-card p-4 text-sm">
            <ManualReviewBadge />
            <p className="mt-3 text-muted-foreground">
              Final fit, pricing, availability, fulfillment, and warranty require IOO engineering
              review. Nothing on this page is a commitment.
            </p>
          </div>
          <Link
            to="/quote"
            search={{ ref: product.public_series_code }}
            className="block rounded bg-amber px-4 py-3 text-center text-sm font-semibold text-amber-foreground hover:bg-amber/90"
          >
            Request Quote
          </Link>
          <AddToCartButton
            productId={product.slug}
            displayName={displayTitle}
            className="block rounded border border-navy px-4 py-3 text-center text-sm font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
          />
          <Link
            to="/selector"
            className="block rounded border border-border bg-surface p-4 hover:border-navy"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-amber">
              Not sure yet?
            </div>
            <div className="mt-1 text-sm font-semibold text-navy">
              Run the IOO Selector
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Describe part, surface, and inspection goal — get candidate families for manual
              review.
            </p>
          </Link>
        </aside>
      </div>
    </div>
  );
}

function SpecRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border px-4 py-3 md:border-b">
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className={mono ? "font-mono text-xs text-navy" : "text-sm text-navy"}>{value}</dd>
    </div>
  );
}

function toNum(v: unknown): number | null {
  if (v === null || v === undefined || v === "") return null;
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : null;
}

function ConfigureSection({
  models,
  seriesRef,
}: {
  models: import("@/lib/ioo-api").ProductModel[];
  seriesRef: string;
}) {
  const [length, setLength] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [voltage, setVoltage] = useState<string>("");
  const [powerMin, setPowerMin] = useState<string>("");
  const [powerMax, setPowerMax] = useState<string>("");
  const [currentMin, setCurrentMin] = useState<string>("");
  const [currentMax, setCurrentMax] = useState<string>("");

  const lengthOpts = useMemo(
    () =>
      [...new Set(models.map((m) => toNum(m.outer_dim_a_mm)).filter((n): n is number => n !== null))]
        .sort((a, b) => a - b)
        .map((n) => String(n)),
    [models],
  );
  const colorOpts = useMemo(() => {
    const set = new Set<string>();
    for (const m of models) {
      (m.available_colors ?? []).forEach((c) => c && set.add(String(c)));
    }
    return [...set].sort();
  }, [models]);
  const voltageOpts = useMemo(
    () =>
      [...new Set(models.map((m) => toNum(m.voltage_v)).filter((n): n is number => n !== null))]
        .sort((a, b) => a - b)
        .map((n) => String(n)),
    [models],
  );

  const filtered = useMemo(() => {
    return models.filter((m) => {
      if (length) {
        const a = toNum(m.outer_dim_a_mm);
        if (a === null || String(a) !== length) return false;
      }
      if (color) {
        const cols = (m.available_colors ?? []).map((c) => String(c));
        if (!cols.includes(color)) return false;
      }
      if (voltage) {
        const v = toNum(m.voltage_v);
        if (v === null || String(v) !== voltage) return false;
      }
      const pMin = toNum(powerMin);
      const pMax = toNum(powerMax);
      const mpMin = toNum(m.power_w_min);
      const mpMax = toNum(m.power_w_max);
      if (pMin !== null && (mpMax ?? mpMin ?? -Infinity) < pMin) return false;
      if (pMax !== null && (mpMin ?? mpMax ?? Infinity) > pMax) return false;
      const cMin = toNum(currentMin);
      const cMax = toNum(currentMax);
      const mcMin = toNum(m.current_ma_min);
      const mcMax = toNum(m.current_ma_max);
      if (cMin !== null && (mcMax ?? mcMin ?? -Infinity) < cMin) return false;
      if (cMax !== null && (mcMin ?? mcMax ?? Infinity) > cMax) return false;
      return true;
    });
  }, [models, length, color, voltage, powerMin, powerMax, currentMin, currentMax]);

  if (models.length === 0) {
    return (
      <section className="rounded border border-border bg-card">
        <header className="border-b border-border px-4 py-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
            Configure
          </h2>
        </header>
        <div className="space-y-3 px-4 py-4 text-sm text-muted-foreground">
          <p>
            Configuration data for this family is available on request. Share
            your target length, color, voltage, and application details for IOO
            engineering review.
          </p>
          <Link
            to="/quote"
            search={{ ref: seriesRef, type: "configure" }}
            className="inline-flex rounded border border-navy px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
          >
            Request Configuration Review
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded border border-border bg-card">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Configure
        </h2>
        <span className="text-xs text-muted-foreground">
          {filtered.length} of {models.length} models
        </span>
      </header>
      <div className="grid gap-3 border-b border-border bg-surface/40 px-4 py-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
        <SelectFilter
          label="Length (mm)"
          value={length}
          onChange={setLength}
          options={lengthOpts}
        />
        <SelectFilter
          label="Color"
          value={color}
          onChange={setColor}
          options={colorOpts}
        />
        <SelectFilter
          label="Voltage (V)"
          value={voltage}
          onChange={setVoltage}
          options={voltageOpts}
        />
        <RangeFilter
          label="Power (W)"
          min={powerMin}
          max={powerMax}
          onMin={setPowerMin}
          onMax={setPowerMax}
        />
        <RangeFilter
          label="Current (mA)"
          min={currentMin}
          max={currentMax}
          onMin={setCurrentMin}
          onMax={setCurrentMax}
        />
      </div>
      {filtered.length === 0 ? (
        <div className="px-4 py-6 text-sm text-muted-foreground">
          No models match the current filters. Adjust filters or request manual
          IOO engineering review.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2">Model Number</th>
                <th className="px-4 py-2">Voltage</th>
                <th className="px-4 py-2">Power</th>
                <th className="px-4 py-2">Current</th>
                <th className="px-4 py-2">Outer (A × B)</th>
                <th className="px-4 py-2">Inner (C)</th>
                <th className="px-4 py-2">Weight</th>
                <th className="px-4 py-2">Colors</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.public_model_number} className="border-t border-border">
                  <td className="px-4 py-2 font-mono text-xs text-navy">
                    {dash(m.public_model_number)}
                  </td>
                  <td className="px-4 py-2 text-xs">{fmtNum(m.voltage_v, "V")}</td>
                  <td className="px-4 py-2 text-xs">
                    {fmtRange(m.power_w_min, m.power_w_max, "W")}
                  </td>
                  <td className="px-4 py-2 text-xs">
                    {fmtRange(m.current_ma_min, m.current_ma_max, "mA")}
                  </td>
                  <td className="px-4 py-2 text-xs">
                    {fmtNum(m.outer_dim_a_mm) === "—" && fmtNum(m.outer_dim_b_mm) === "—"
                      ? "—"
                      : `${fmtNum(m.outer_dim_a_mm)} × ${fmtNum(m.outer_dim_b_mm)} mm`}
                  </td>
                  <td className="px-4 py-2 text-xs">{fmtNum(m.inner_dim_c_mm, "mm")}</td>
                  <td className="px-4 py-2 text-xs">{fmtNum(m.weight_g, "g")}</td>
                  <td className="px-4 py-2 text-xs">{fmtArray(m.available_colors)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
        All configurations require manual IOO engineering review before
        deployment. No pricing, inventory, lead time, or shipping commitments
        are made through this catalog.
      </p>
    </section>
  );
}

function SelectFilter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-1 text-xs">
      <span className="font-semibold uppercase tracking-wider text-navy">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded border border-input bg-background px-2 py-1 text-sm focus:border-navy focus:outline-none"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function RangeFilter({
  label,
  min,
  max,
  onMin,
  onMax,
}: {
  label: string;
  min: string;
  max: string;
  onMin: (v: string) => void;
  onMax: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1 text-xs">
      <span className="font-semibold uppercase tracking-wider text-navy">
        {label}
      </span>
      <div className="flex items-center gap-1">
        <input
          inputMode="decimal"
          value={min}
          onChange={(e) => onMin(e.target.value)}
          placeholder="min"
          className="w-full rounded border border-input bg-background px-2 py-1 text-sm focus:border-navy focus:outline-none"
        />
        <span className="text-muted-foreground">–</span>
        <input
          inputMode="decimal"
          value={max}
          onChange={(e) => onMax(e.target.value)}
          placeholder="max"
          className="w-full rounded border border-input bg-background px-2 py-1 text-sm focus:border-navy focus:outline-none"
        />
      </div>
    </div>
  );
}

