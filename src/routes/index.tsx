import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Sparkles, Camera, Aperture, Database, Lightbulb, Cpu } from "lucide-react";
import { getProductSeries } from "@/lib/ioo-api";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IOO.PRO — Your PRO Partner for Machine Vision Imaging" },
      {
        name: "description",
        content:
          "IOO / Industrial Optics Online — machine vision lighting, cameras, lenses, and data services with engineering-reviewed selection and a global support network.",
      },
    ],
  }),
  component: HomePage,
});

const EVENTS = [
  {
    name: "Automate 2026",
    where: "Chicago, IL",
    status: "Attending",
  },
  {
    name: "VISION 2026",
    where: "Stuttgart, Germany",
    status: "Exhibiting — booth details to be announced",
  },
] as const;

const ECOSYSTEM: Array<{
  icon: typeof Lightbulb;
  title: string;
  body: string;
  to: string;
  primary?: boolean;
  tag: string;
}> = [
  {
    icon: Lightbulb,
    title: "Lighting",
    body: "Bar, ring, backlight, coaxial, dome, spot, and custom geometries.",
    to: "/lighting",
    primary: true,
    tag: "Core",
  },
  {
    icon: Camera,
    title: "Cameras",
    body: "Area-scan and line-scan camera selection, reviewed per application.",
    to: "/contact",
    tag: "Ecosystem",
  },
  {
    icon: Aperture,
    title: "Lenses",
    body: "Fixed-focal, telecentric, and macro optics matched to sensor and FOV.",
    to: "/contact",
    tag: "Ecosystem",
  },
  {
    icon: Database,
    title: "Data Services",
    body: "Image annotation and dataset preparation for vision and AI workflows.",
    to: "/contact",
    tag: "Ecosystem",
  },
];

const NETWORK = [
  { country: "United States", cities: ["Cupertino", "Dallas", "Chicago", "Detroit", "Rochester", "Atlanta", "Austin", "Seattle", "Boston", "Phoenix"] },
  { country: "Mexico", cities: ["Monterrey", "Queretaro"] },
  { country: "China", cities: ["Shanghai", "Shenzhen", "Suzhou"] },
  { country: "India", cities: ["Bengaluru", "Chennai"] },
  { country: "Malaysia", cities: ["Penang"] },
  { country: "Singapore", cities: ["Singapore"] },
  { country: "Vietnam", cities: ["Hanoi", "Ho Chi Minh City"] },
  { country: "France", cities: ["Paris"] },
  { country: "Germany", cities: ["Stuttgart"] },
] as const;

const NETWORK_CITY_COUNT = NETWORK.reduce((acc, n) => acc + n.cities.length, 0);
const NETWORK_COUNTRY_COUNT = NETWORK.length;

function HomePage() {
  const { data: series } = useQuery({ queryKey: ["series"], queryFn: getProductSeries });

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-border bg-navy text-navy-foreground">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(var(--amber) 1px, transparent 1px), linear-gradient(90deg, var(--amber) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 lg:px-6 lg:py-20">
          <div className="flex items-baseline gap-3 text-amber">
            <span className="text-sm font-bold tracking-wider">IOO</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-navy-foreground/70">
              Industrial Optics Online · IOO.PRO
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-[1.1] tracking-tight lg:text-5xl">
            Your <span className="text-amber">PRO partner</span> for machine vision imaging.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-navy-foreground/75 lg:text-base">
            Lighting, cameras, lenses, and data services — reviewed by engineering before quote.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/selector"
              className="inline-flex items-center gap-2 rounded bg-amber px-5 py-2.5 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
            >
              <Sparkles className="h-4 w-4" /> AI Selector
            </Link>
            <Link
              to="/lighting"
              className="inline-flex items-center gap-2 rounded border border-navy-foreground/30 px-5 py-2.5 text-sm font-semibold hover:bg-navy-foreground/10"
            >
              Browse Lighting <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded border border-navy-foreground/20 px-5 py-2.5 text-sm font-semibold text-navy-foreground/80 hover:bg-navy-foreground/10"
            >
              Build Review List
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-wider text-navy-foreground/60">
            <span>· Engineering-reviewed selection</span>
            <span>· Bar / Ring / Backlight / Coaxial / Dome / Spot / Custom</span>
            <span>· Global support network</span>
          </div>
          <p className="mt-4 text-xs text-navy-foreground/55">
            All recommendations and quotes are subject to IOO engineering review.
          </p>
        </div>
      </section>

      {/* ============ EVENTS BAND ============ */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 lg:flex-row lg:items-center lg:gap-8 lg:px-6">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
            Industry Events
          </div>
          <div className="flex flex-1 flex-col gap-2 md:flex-row md:gap-6">
            {EVENTS.map((e) => (
              <div key={e.name} className="flex items-baseline gap-2 text-sm">
                <span className="font-semibold text-navy">{e.name}</span>
                <span className="text-muted-foreground">— {e.where}</span>
                <span className="rounded bg-navy/5 px-2 py-0.5 text-[11px] font-medium text-navy">
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRODUCT ECOSYSTEM ============ */}
      <section className="mx-auto max-w-7xl px-4 pt-12 lg:px-6">
        <SectionHeader
          title="Product Ecosystem"
          subtitle="Lighting is the commercial priority. Cameras, lenses, and data services round out an end-to-end imaging package."
        />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM.map((e) => {
            const Icon = e.icon;
            return (
              <Link
                key={e.title}
                to={e.to}
                className={`group flex flex-col rounded border p-5 transition-colors ${
                  e.primary
                    ? "border-navy bg-navy text-navy-foreground hover:bg-navy/95"
                    : "border-border bg-card hover:border-navy"
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`h-5 w-5 ${e.primary ? "text-amber" : "text-navy"}`} />
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      e.primary ? "text-amber" : "text-muted-foreground"
                    }`}
                  >
                    {e.tag}
                  </span>
                </div>
                <h3 className={`mt-4 text-base font-bold ${e.primary ? "" : "text-navy"}`}>
                  {e.title}
                </h3>
                <p
                  className={`mt-1 flex-1 text-sm ${
                    e.primary ? "text-navy-foreground/75" : "text-muted-foreground"
                  }`}
                >
                  {e.body}
                </p>
                <span
                  className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${
                    e.primary ? "text-amber" : "text-navy"
                  }`}
                >
                  {e.primary ? "Browse catalog" : "Inquire"} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============ LIGHTING FAMILIES ============ */}
      <section className="mx-auto max-w-7xl px-4 pt-12 lg:px-6">
        <SectionHeader
          title="Lighting Families"
          subtitle="Geometries supported in the IOO catalog."
          link={{ to: "/lighting", label: "All families" }}
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {(series ?? []).slice(0, 8).map((s) => (
            <Link
              key={s.slug}
              to="/products/$slug"
              params={{ slug: s.slug }}
              className="flex flex-col gap-2 rounded border border-border bg-card p-4 transition-colors hover:border-navy"
            >
              <div className="flex aspect-[4/3] items-center justify-center rounded bg-surface">
                <Lightbulb className="h-8 w-8 text-navy/30" />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-amber">
                {s.illumination_type ?? "Lighting"}
              </div>
              <div className="text-sm font-semibold leading-snug text-navy">{s.public_name}</div>
              <div className="line-clamp-2 text-xs text-muted-foreground">{s.geometry ?? ""}</div>
            </Link>
          ))}
          {/* Support card */}
          <div className="flex flex-col gap-2 rounded border border-dashed border-border bg-surface/50 p-4">
            <div className="flex aspect-[4/3] items-center justify-center rounded bg-surface">
              <Cpu className="h-8 w-8 text-navy/30" />
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Support items
            </div>
            <div className="text-sm font-semibold text-navy">Controllers & Accessories</div>
            <div className="text-xs text-muted-foreground">
              Paired with lighting selections during engineering review.
            </div>
          </div>
        </div>
      </section>

      {/* ============ GLOBAL NETWORK ============ */}
      <section className="mt-14 border-y border-border bg-navy text-navy-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
                Global Network
              </div>
              <h2 className="mt-2 text-2xl font-bold lg:text-3xl">
                Current support coverage.
              </h2>
              <p className="mt-3 max-w-md text-sm text-navy-foreground/75">
                Submit your application and IOO will route it to the closest available engineer or
                support partner. The network is actively expanding.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Stat n={NETWORK_CITY_COUNT.toString()} label="Support cities" />
                <Stat n={`${NETWORK_COUNTRY_COUNT}`} label="Countries / regions" />
                <Stat n="12h" label="Response target" />
                <Stat n="1 day" label="Dispatch target, stocked items" />
                <Stat n="$0" label="Sample loan fee, approved projects" />
              </div>
              <Link
                to="/selector"
                className="mt-6 inline-flex items-center gap-2 rounded bg-amber px-4 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
              >
                <Sparkles className="h-4 w-4" /> Start AI Selector
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {NETWORK.map((n) => (
                <div
                  key={n.country}
                  className="rounded border border-navy-foreground/15 bg-navy-foreground/[0.04] p-3"
                >
                  <div className="text-xs font-bold text-amber">{n.country}</div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {n.cities.map((c) => (
                      <span
                        key={c}
                        className="rounded bg-navy-foreground/10 px-1.5 py-0.5 text-[11px] text-navy-foreground/85"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-[11px] text-navy-foreground/55">
            Coverage shown is a target; routing is subject to IOO engineering review.
          </p>
        </div>
      </section>

      {/* ============ PARTNER PROGRAM ============ */}
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
        <div className="grid gap-8 rounded-lg border border-border bg-card p-6 md:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
              Partner Program
            </div>
            <h2 className="mt-2 text-2xl font-bold text-navy lg:text-3xl">
              Built for integrators, distributors, and repeat buyers.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              The IOO partner model is more flexible than a traditional channel program. Each
              relationship is reviewed manually so terms reflect actual technical fit and pipeline.
            </p>
            <Link
              to="/partners"
              className="mt-6 inline-flex items-center gap-2 rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
            >
              Review partner details <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            <PartnerPoint title="Private pricing review" body="Reviewed pricing for qualified, active partners." />
            <PartnerPoint title="Margin opportunity" body="Project-based margin structures for engineered solutions." />
            <PartnerPoint title="Credits & rewards" body="Repeat-buyer credits and referral-led growth incentives." />
            <PartnerPoint title="Engineering support" body="Application review and configuration help during sales cycles." />
          </ul>
        </div>
        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          Applications are reviewed by IOO. No automatic approval.
        </p>
      </section>
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
  link,
}: {
  title: string;
  subtitle?: string;
  link?: { to: string; label: string };
}) {
  return (
    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-xl font-bold text-navy lg:text-2xl">{title}</h2>
        {subtitle ? <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      {link ? (
        <Link to={link.to} className="text-sm font-semibold text-navy hover:text-amber">
          {link.label} →
        </Link>
      ) : null}
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="rounded border border-navy-foreground/15 bg-navy-foreground/[0.04] px-3 py-2.5">
      <div className="text-xl font-bold text-amber lg:text-2xl">{n}</div>
      <div className="mt-0.5 text-[11px] uppercase tracking-wider text-navy-foreground/65">
        {label}
      </div>
    </div>
  );
}

function PartnerPoint({ title, body }: { title: string; body: string }) {
  return (
    <li className="rounded border border-border bg-surface p-3">
      <div className="text-sm font-semibold text-navy">{title}</div>
      <div className="mt-1 text-xs text-muted-foreground">{body}</div>
    </li>
  );
}
