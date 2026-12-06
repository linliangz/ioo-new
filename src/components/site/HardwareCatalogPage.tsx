import { Link } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { CatalogImage } from "@/components/site/CatalogImage";
import type { CatalogImageKind } from "@/lib/catalogImages";
import type { HardwareReference } from "@/lib/hardwareCatalog";

export interface FilterGroup {
  key: string; // matches HardwareReference.attrs[key] or "type" / "application"
  label: string;
  options: readonly string[];
  /** How to test a reference for a value. Default: attrs[key] includes value. */
  test?: (ref: HardwareReference, value: string) => boolean;
}

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  boundaryNote: string;
  data: HardwareReference[];
  imageKind?: CatalogImageKind;
  searchPlaceholder: string;
  typeGroup: { label: string; options: readonly string[] }; // filters on ref.productType
  attrGroups: FilterGroup[]; // custom groups
  applicationOptions: readonly string[];
  footerNote?: ReactNode;
}

export function HardwareCatalogPage({
  eyebrow,
  title,
  description,
  boundaryNote,
  data,
  imageKind = "generic",
  searchPlaceholder,
  typeGroup,
  attrGroups,
  applicationOptions,
  footerNote,
}: Props) {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [attrs, setAttrs] = useState<Record<string, string>>({});
  const [app, setApp] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return data.filter((r) => {
      if (type && r.productType !== type) return false;
      if (app && !r.applications.includes(app)) return false;
      for (const g of attrGroups) {
        const v = attrs[g.key];
        if (!v) continue;
        const ok = g.test
          ? g.test(r, v)
          : (r.attrs[g.key] ?? []).includes(v);
        if (!ok) return false;
      }
      if (ql) {
        const hay = [
          r.model,
          r.name,
          r.summary,
          r.productType,
          ...r.tags,
          ...r.applications,
          ...r.specs.flatMap(([l, v]) => [l, v]),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(ql)) return false;
      }
      return true;
    });
  }, [q, type, app, attrs, data, attrGroups]);

  const chips: Array<{ label: string; clear: () => void }> = [];
  if (type) chips.push({ label: `${typeGroup.label}: ${type}`, clear: () => setType("") });
  for (const g of attrGroups) {
    const v = attrs[g.key];
    if (v) {
      chips.push({
        label: `${g.label}: ${v}`,
        clear: () => setAttrs((a) => ({ ...a, [g.key]: "" })),
      });
    }
  }
  if (app) chips.push({ label: `Application: ${app}`, clear: () => setApp("") });

  function clearAll() {
    setQ("");
    setType("");
    setApp("");
    setAttrs({});
  }

  return (
    <div className="w-full max-w-full">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-6">
        <aside className="min-w-0">
          <div className="lg:sticky lg:top-20">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="mb-3 inline-flex w-full items-center justify-center gap-2 rounded border border-navy px-3 py-2 text-sm font-semibold text-navy lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {open ? "Hide filters" : "Show filters"}
            </button>
            <div className={`${open ? "block" : "hidden"} space-y-4 lg:block`}>
              <Section label="Search">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full rounded border border-input bg-background py-1.5 pl-8 pr-2 text-sm"
                  />
                </div>
              </Section>
              <Select label={typeGroup.label} value={type} onChange={setType} options={typeGroup.options} />
              {attrGroups.map((g) => (
                <Select
                  key={g.key}
                  label={g.label}
                  value={attrs[g.key] ?? ""}
                  onChange={(v) => setAttrs((a) => ({ ...a, [g.key]: v }))}
                  options={g.options}
                />
              ))}
              <Select label="Application" value={app} onChange={setApp} options={applicationOptions} />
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
            {boundaryNote}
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
            {filtered.length} reference{filtered.length === 1 ? "" : "s"}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
              No references match these filters.{" "}
              <Link to="/quote" className="font-semibold text-navy underline">
                Request an engineering review
              </Link>
              .
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((r) => (
                <article
                  key={r.id}
                  className="grid grid-cols-1 gap-4 rounded border border-border bg-card p-4 md:grid-cols-[140px_minmax(0,1fr)_170px]"
                >
                  <CatalogImage src={r.imageUrl} alt={r.name} kind={imageKind} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] text-muted-foreground">{r.model}</span>
                      <Badge tone="default">{r.productType}</Badge>
                      {r.tags.slice(0, 2).map((t) => (
                        <Badge key={t} tone="muted">
                          {t}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="mt-1.5 break-words text-base font-semibold text-navy">{r.name}</h3>
                    <p className="mt-1 break-words text-sm text-muted-foreground">{r.summary}</p>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-muted-foreground sm:grid-cols-3">
                      {r.specs.map(([l, v]) => (
                        <div key={l} className="min-w-0 break-words">
                          <dt className="inline font-semibold text-navy/70">{l}: </dt>
                          <dd className="inline">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    {r.applications.length ? (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {r.applications.map((a) => (
                          <span key={a} className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-navy">
                            {a}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-2 md:justify-center">
                    <Link
                      to="/quote"
                      search={{ ref: r.model }}
                      className="rounded bg-amber px-3 py-1.5 text-center text-xs font-semibold text-amber-foreground hover:bg-amber/90"
                    >
                      Review &amp; Quote
                    </Link>
                    <Link
                      to="/quote"
                      search={{ ref: r.model }}
                      className="rounded border border-navy px-3 py-1.5 text-center text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground"
                    >
                      Quote this model
                    </Link>
                    <Link
                      to="/selector"
                      className="rounded border border-border px-3 py-1.5 text-center text-[11px] font-semibold text-navy hover:bg-secondary"
                    >
                      View via Selector
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {footerNote ? (
            <p className="mt-8 text-xs text-muted-foreground">{footerNote}</p>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-navy">{label}</div>
      {children}
    </div>
  );
}

function Select({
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
    <Section label={label}>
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
    </Section>
  );
}
