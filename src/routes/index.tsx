import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Lightbulb, FileText, Users } from "lucide-react";
import { getProductSeries, getApplications } from "@/lib/ioo-api";
import { Badge } from "@/components/site/Badges";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IOO — Machine Vision Lighting, Selected for Your Inspection" },
      {
        name: "description",
        content:
          "Technical lighting catalog, application guidance, and engineering review for inspection, measurement, and automation projects.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data: series } = useQuery({ queryKey: ["series"], queryFn: getProductSeries });
  const { data: apps } = useQuery({ queryKey: ["apps"], queryFn: getApplications });

  return (
    <div>
      {/* First viewport */}
      <section className="border-b border-border bg-navy text-navy-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
          <div className="flex items-baseline gap-3">
            <span className="text-sm font-bold tracking-wider">IOO</span>
            <span className="text-xs uppercase tracking-widest text-navy-foreground/70">
              Industrial Optics Online
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight lg:text-5xl">
            Machine Vision Lighting for Real Inspection Challenges
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-navy-foreground/80 lg:text-base">
            Technical catalog + engineering guidance for integrators, distributors, and OEM teams.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/lighting"
              className="inline-flex items-center gap-2 rounded bg-amber px-4 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
            >
              Browse Lighting <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/selector"
              className="inline-flex items-center gap-2 rounded border border-navy-foreground/30 px-4 py-2 text-sm font-semibold hover:bg-navy-foreground/10"
            >
              Describe Your Application
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded border border-amber/60 px-4 py-2 text-sm font-semibold text-amber hover:bg-amber/10"
            >
              Talk to an Engineer
            </Link>
          </div>
          <p className="mt-4 max-w-2xl text-xs text-navy-foreground/70">
            Recommendations are reviewed by IOO engineering before final confirmation.
          </p>
        </div>
      </section>

      </section>

      {/* Role-based entry */}
      <section className="mx-auto max-w-7xl px-4 pt-10 lg:px-6">
        <SectionHeader
          title="Start by Role"
          subtitle="Pick the path that matches how you buy and deploy vision lighting."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <RoleCard
            tag="01 · Priority"
            title="System Integrators"
            body="Specify the right geometry on the first try. Access technical specs, application notes, and engineering review before you commit a BOM."
            cta="Open Selection Assistant"
            to="/selector"
          />
          <RoleCard
            tag="02"
            title="Distributors / Channel Partners"
            body="Add a technical lighting line backed by North American engineering support. Apply to the IOO channel program."
            cta="Apply as Channel Partner"
            to="/partners"
          />
          <RoleCard
            tag="03"
            title="OEM / End Users"
            body="Building inspection into your own machine or line? Get a reviewed lighting direction for your fixture geometry and inspection target."
            cta="Talk to an Engineer"
            to="/contact"
          />
        </div>
      </section>

      {/* Product family navigation */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-10 lg:px-6">
        <SectionHeader
          title="Lighting Families"
          subtitle="Geometries supported in the IOO catalog."
          link={{ to: "/lighting", label: "All families" }}
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {(series ?? []).slice(0, 6).map((s) => (
            <Link
              key={s.slug}
              to="/products/$slug"
              params={{ slug: s.slug }}
              className="flex flex-col gap-1 rounded border border-border bg-card p-3 hover:border-navy"
            >
              <span className="font-mono text-[11px] text-muted-foreground">
                {s.illumination_type ?? "—"}
              </span>
              <span className="text-sm font-semibold text-navy">{s.public_name}</span>
              <span className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                {s.geometry ?? "—"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Three-up entry points */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-10 md:grid-cols-3 lg:px-6">
        <EntryCard
          icon={<Lightbulb className="h-5 w-5" />}
          title="Lighting Selector"
          body="Describe your part, surface, inspection goal, and field of view. Receive a candidate lighting approach for manual engineering review."
          to="/selector"
          cta="Open selector"
        />
        <EntryCard
          icon={<Users className="h-5 w-5" />}
          title="SI / Dealer Partners"
          body="Working as a system integrator or technical distributor in North America? Apply to the IOO partner program."
          to="/partners"
          cta="Partner inquiry"
        />
        <EntryCard
          icon={<FileText className="h-5 w-5" />}
          title="Application Notes"
          body="Lighting techniques used on real inspection problems — solder joints, OCR, dimensional gauging, weld bead, and more."
          to="/applications"
          cta="Read notes"
        />
      </section>

      {/* Applications preview */}
      <section className="mx-auto max-w-7xl px-4 pb-12 lg:px-6">
        <SectionHeader
          title="Application Notes"
          subtitle="Representative inspection scenarios."
          link={{ to: "/applications", label: "All notes" }}
        />
        <div className="grid gap-3 md:grid-cols-2">
          {(apps ?? []).slice(0, 4).map((a) => (
            <Link
              key={a.slug}
              to="/applications/$slug"
              params={{ slug: a.slug }}
              className="flex flex-col rounded border border-border bg-card p-4 hover:border-navy"
            >
              <div className="flex items-center justify-between">
                <Badge tone="amber">{a.industry ?? "Application"}</Badge>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="mt-2 font-semibold text-navy">{a.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">{a.summary}</p>
            </Link>
          ))}
        </div>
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
    <div className="mb-4 flex items-end justify-between">
      <div>
        <h2 className="text-lg font-bold text-navy">{title}</h2>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      {link ? (
        <Link to={link.to} className="text-sm font-medium text-navy hover:text-amber">
          {link.label} →
        </Link>
      ) : null}
    </div>
  );
}

function EntryCard({
  icon,
  title,
  body,
  to,
  cta,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  to: string;
  cta: string;
}) {
  return (
    <div className="flex flex-col rounded border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-navy">
        {icon}
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{body}</p>
      <Link
        to={to}
        className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-semibold text-navy hover:text-amber"
      >
        {cta} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function RoleCard({
  tag,
  title,
  body,
  cta,
  to,
}: {
  tag: string;
  title: string;
  body: string;
  cta: string;
  to: string;
}) {
  return (
    <div className="flex flex-col rounded-lg border border-border bg-card p-5 hover:border-navy">
      <div className="text-[11px] font-mono uppercase tracking-wider text-amber">{tag}</div>
      <h3 className="mt-1 text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{body}</p>
      <Link
        to={to}
        className="mt-4 inline-flex w-fit items-center gap-1 rounded bg-navy px-3 py-1.5 text-xs font-semibold text-navy-foreground hover:bg-navy/90"
      >
        {cta} <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

