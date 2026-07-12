import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Camera, Aperture, Database, Lightbulb, Wrench, Cpu, Filter } from "lucide-react";
import { CATEGORY_IMAGES } from "@/lib/categoryImages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IOO PRO — Machine Vision Lighting, Cameras, Lenses & Data Services" },
      {
        name: "description",
        content:
          "IOO / Industrial Optics Online — engineering-reviewed lighting, cameras, lenses, controllers, and image data services for inspection, measurement, OCR, and automation projects.",
      },
      { property: "og:title", content: "IOO PRO — Industrial Optics Online" },
      {
        property: "og:description",
        content:
          "Your PRO partner for machine vision imaging. Lighting, cameras, lenses, controllers, and data services — reviewed by IOO engineering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const ECOSYSTEM = [
  {
    icon: Lightbulb,
    title: "Lighting",
    body: "Geometry, color, controller, diffuser, and polarizer review.",
    to: "/lighting",
    cta: "Browse lighting catalog",
  },
  {
    icon: Camera,
    title: "Cameras",
    body: "Pixels, sensor size, interface, frame rate, and trigger fit.",
    to: "/cameras",
    cta: "Cameras reference catalog",
  },
  {
    icon: Aperture,
    title: "Lenses",
    body: "FA, telecentric, FOV, working distance, image circle.",
    to: "/lenses",
    cta: "Lenses reference catalog",
  },
  {
    icon: Wrench,
    title: "Mounting",
    body: "Optical stands, base plates, camera/light/lens mounts, rails, and fixture kits.",
    to: "/mounting",
    cta: "Mounting reference catalog",
  },
  {
    icon: Cpu,
    title: "Smart Camera Lighting",
    body: "Trigger / strobe / I/O modules coordinated with smart-camera systems.",
    to: "/smart-camera-lighting",
    cta: "Smart camera lighting",
  },
  {
    icon: Filter,
    title: "Optical Accessories",
    body: "Filters, polarizers, diffusers, calibration targets, adapters, and windows.",
    to: "/optical-accessories",
    cta: "Optical accessories",
  },
  {
    icon: Database,
    title: "Data Services",
    body: "OK/NG examples, defect labels, dataset review path.",
    to: "/data-services",
    cta: "Data services overview",
  },
] as const;

const LIGHTING_CATEGORIES = [
  { slug: "bar", title: "Bar Lights", tag: "Linear", image: CATEGORY_IMAGES.bar, filter: "Bar" },
  { slug: "ring", title: "Ring Lights", tag: "Circular", image: CATEGORY_IMAGES.ring, filter: "Ring" },
  { slug: "backlight", title: "Backlights", tag: "Silhouette", image: CATEGORY_IMAGES.backlight, filter: "Backlight" },
  { slug: "coaxial", title: "Coaxial Lights", tag: "On-axis", image: CATEGORY_IMAGES.coaxial, filter: "Coaxial" },
  { slug: "dome", title: "Dome / Diffuse", tag: "Diffuse", image: CATEGORY_IMAGES.dome, filter: "Dome" },
  { slug: "spot", title: "Spot / Specialty", tag: "Focused", image: CATEGORY_IMAGES.spot, filter: "Spot" },
  { slug: "controller", title: "Controllers", tag: "Support", image: CATEGORY_IMAGES.controller, filter: "" },
] as const;

const EVENTS = [
  { name: "Automate 2026", where: "Chicago, IL", status: "Attending" },
  { name: "VISION 2026", where: "Stuttgart, Germany", status: "Exhibiting — booth details to be announced" },
] as const;

function HomePage() {
  return (
    <div className="w-full max-w-full">
      {/* ============ HERO (text-only, no product image, no AI box) ============ */}
      <section className="w-full overflow-hidden border-b border-border bg-navy text-navy-foreground">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 lg:px-6 lg:py-20">
          <div className="max-w-full break-words text-[11px] font-bold uppercase tracking-[0.18em] text-amber">
            IOO · Industrial Optics Online
          </div>
          <h1 className="mt-4 max-w-full break-words text-3xl font-black leading-[1.1] tracking-tight text-white sm:max-w-4xl sm:text-4xl lg:text-6xl">
            Your <span className="text-amber">PRO</span> partner for machine vision imaging.
          </h1>
          <p className="mt-5 max-w-full break-words text-sm text-white/80 sm:max-w-2xl sm:text-base lg:text-lg">
            Lighting, cameras, lenses, controllers, and image data services for inspection,
            measurement, OCR, and automation projects.
          </p>
          <div className="mt-8 flex max-w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/lighting"
              className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded bg-amber px-5 py-2.5 text-center text-sm font-semibold text-amber-foreground hover:bg-amber/90 sm:w-auto"
            >
              Shop lighting categories <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/quote"
              className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded border border-navy-foreground/30 px-5 py-2.5 text-center text-sm font-semibold hover:bg-navy-foreground/10 sm:w-auto"
            >
              Request engineering review
            </Link>
          </div>
          <p className="mt-5 max-w-full break-words text-xs text-navy-foreground/55">
            Availability, pricing, warranty, and delivery are confirmed after IOO engineering review.
          </p>
        </div>
      </section>

      {/* ============ CAPABILITY CARDS ============ */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-12 lg:px-6">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
          {/* 7 categories flow into 2×4 / 4×2 grids cleanly */}
          {ECOSYSTEM.map((e) => {
            const Icon = e.icon;
            return (
              <Link
                key={e.title}
                to={e.to}
                className="group flex min-w-0 max-w-full flex-col rounded border border-border bg-card p-5 transition-colors hover:border-navy"
              >
                <Icon className="h-5 w-5 text-amber" />
                <h3 className="mt-3 break-words text-base font-bold text-navy">{e.title}</h3>
                <p className="mt-1 min-w-0 flex-1 break-words text-sm text-muted-foreground">{e.body}</p>
                <span className="mt-4 inline-flex min-w-0 max-w-full items-center gap-1 break-words text-xs font-semibold text-navy">
                  {e.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============ LIGHTING COLLECTION GRID ============ */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-14 lg:px-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
              Lighting Catalog
            </div>
            <h2 className="mt-1 break-words text-2xl font-bold text-navy lg:text-3xl">
              Machine vision lighting by geometry
            </h2>
            <p className="mt-1 max-w-2xl break-words text-sm text-muted-foreground">
              Bar, ring, backlight, coaxial, dome, spot, and controllers. Final geometry, color,
              and controller pairing are confirmed by IOO engineering review.
            </p>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-navy hover:text-amber"
          >
            All lighting →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {LIGHTING_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/products"
              search={c.filter ? { illum: c.filter } : undefined}
              className="group flex min-w-0 max-w-full flex-col overflow-hidden rounded border border-border bg-card transition-colors hover:border-navy"
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface">
                <img
                  src={c.image}
                  alt={`${c.title} — machine vision`}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber">
                    {c.tag}
                  </div>
                  <div className="mt-0.5 break-words text-sm font-semibold text-navy">{c.title}</div>
                </div>
                <span className="mt-3 inline-flex min-w-0 max-w-full items-center gap-1 break-words text-[11px] font-semibold text-navy/70 group-hover:text-navy">
                  View catalog <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ AI SELECTOR STRIP ============ */}
      <section className="mx-auto mt-14 w-full max-w-7xl px-4 lg:px-6">
        <div className="flex min-w-0 max-w-full flex-col items-start justify-between gap-4 rounded border border-border bg-surface p-5 md:flex-row md:items-center">
          <div className="flex min-w-0 max-w-full items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
            <div className="min-w-0 max-w-full">
              <div className="text-sm font-semibold text-navy">AI Selector</div>
              <p className="break-words text-xs text-muted-foreground">
                Describe part, defect, working distance, and constraints. The selector prepares
                candidate stacks for IOO engineering review.
              </p>
            </div>
          </div>
          <Link
            to="/selector"
            className="w-full max-w-full rounded border border-navy px-4 py-2 text-center text-sm font-semibold text-navy hover:bg-navy hover:text-navy-foreground md:w-auto"
          >
            Open guided selector
          </Link>
        </div>
      </section>

      {/* ============ EVIDENCE / KNOWLEDGE BAND ============ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 lg:px-6">
        <div className="grid gap-3 md:grid-cols-3">
          <Link
            to="/resources"
            className="rounded border border-border bg-card p-5 hover:border-navy"
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber">
              Knowledge Base
            </div>
            <div className="mt-1 text-sm font-semibold text-navy">
              Application notes and lighting guides
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Geometry selection, wavelength choice, polarization, and inspection patterns.
            </p>
          </Link>
          <Link
            to="/selector"
            className="rounded border border-border bg-card p-5 hover:border-navy"
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber">
              Selection Assistant
            </div>
            <div className="mt-1 text-sm font-semibold text-navy">
              Guided lighting intake
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Structured intake for FOV, working distance, surface, and defect.
            </p>
          </Link>
          <Link
            to="/data-services"
            className="rounded border border-border bg-card p-5 hover:border-navy"
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber">
              Data Services
            </div>
            <div className="mt-1 text-sm font-semibold text-navy">
              OK / NG examples and dataset review
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Defect labels, dataset prep, and review path for vision and AI workflows.
            </p>
          </Link>
        </div>
      </section>

      {/* ============ GLOBAL NETWORK — compact expandable ============ */}
      <section className="mx-auto mt-14 max-w-7xl px-4 lg:px-6">
        <details className="group rounded border border-border bg-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
                Global Network
              </div>
              <div className="mt-0.5 text-sm font-semibold text-navy">
                Regional support routing
              </div>
              <p className="mt-1 max-w-xl text-xs text-muted-foreground">
                Support routing starts after application context is submitted for engineering
                review.
              </p>
            </div>
            <span className="text-xs font-semibold text-navy group-open:hidden">Expand</span>
            <span className="hidden text-xs font-semibold text-navy group-open:inline">Collapse</span>
          </summary>
          <div className="border-t border-border px-5 py-4 text-sm text-muted-foreground">
            IOO coordinates support across North America, Latin America, Europe, and Asia through
            regional engineering contacts. Coverage, response, and dispatch depend on the specific
            project and are confirmed after IOO review — no fixed timing is implied.
          </div>
        </details>
      </section>

      {/* ============ INDUSTRY EVENTS — bottom ============ */}
      <section className="mt-14 border-t border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 lg:flex-row lg:items-center lg:gap-8 lg:px-6">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber">
            Industry Events
          </div>
          <div className="flex flex-1 flex-col gap-2 md:flex-row md:gap-6">
            {EVENTS.map((e) => (
              <div key={e.name} className="flex flex-wrap items-baseline gap-2 text-sm">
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
    </div>
  );
}
