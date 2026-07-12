import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { Badge } from "@/components/site/Badges";
import { CATEGORY_IMAGES } from "@/lib/categoryImages";
import { getProductSeries, type ProductSeries } from "@/lib/ioo-api";
import { mapToCanonicalFamily, type CanonicalFamily } from "@/lib/lightingFamily";

export const Route = createFileRoute("/lighting")({
  head: () => ({
    meta: [
      { title: "Machine Vision Lighting by Geometry | IOO PRO" },
      {
        name: "description",
        content:
          "Bar, ring, backlight, coaxial, dome, spot, and custom machine vision lighting families. Browse by geometry and request an engineering review from IOO.",
      },
    ],
  }),
  component: LightingPage,
});

interface FamilyMeta {
  key: CanonicalFamily;
  title: string;
  tag: string;
  image: string;
  filter: string;
  useCase: string;
  strengths: string;
  /** Safe representative examples used if live data is unavailable. */
  representative: string[];
}

const FAMILIES: FamilyMeta[] = [
  {
    key: "Bar",
    title: "Bar Lights",
    tag: "Linear",
    image: CATEGORY_IMAGES.bar,
    filter: "Bar",
    useCase: "Linear conveyors, edge enhancement, surface scan across a moving web.",
    strengths: "Uniform line illumination, easy to array, strobable, wide length range.",
    representative: [
      "IOO Standard Linear Bar",
      "IOO High-Uniformity Linear Bar",
      "IOO High-Intensity Compact Bar",
      "IOO Square-FOV Multi-Bar",
    ],
  },
  {
    key: "Ring",
    title: "Ring Lights",
    tag: "Circular",
    image: CATEGORY_IMAGES.ring,
    filter: "Ring",
    useCase: "Centered field-of-view, defect and scratch detection on reflective parts.",
    strengths: "Compact, low- and high-angle variants, optional dark-field ring for surface flaws.",
    representative: [
      "IOO High-Angle Ring",
      "IOO Low-Angle Ring",
      "IOO Dark-Field Ring",
      "IOO Diffuse Ring",
    ],
  },
  {
    key: "Backlight",
    title: "Backlights",
    tag: "Silhouette",
    image: CATEGORY_IMAGES.backlight,
    filter: "Backlight",
    useCase: "Dimensional measurement, silhouetting, transparent-part inspection.",
    strengths: "High edge contrast, telecentric-friendly, very stable geometry.",
    representative: [
      "IOO Diffuse Backlight",
      "IOO Collimated Backlight",
      "IOO Telecentric Backlight",
      "IOO Flat Panel Backlight",
    ],
  },
  {
    key: "Coaxial",
    title: "Coaxial Lights",
    tag: "On-axis",
    image: CATEGORY_IMAGES.coaxial,
    filter: "Coaxial",
    useCase: "Flat reflective surfaces — wafer, glass, polished metal, coated substrates.",
    strengths: "Reveals scratches without hotspots, on-axis geometry for even response.",
    representative: [
      "IOO Compact Coaxial",
      "IOO High-Uniformity Coaxial",
      "IOO Extended-FOV Coaxial",
      "IOO Diffuse Coaxial",
    ],
  },
  {
    key: "Dome",
    title: "Dome / Diffuse",
    tag: "Diffuse",
    image: CATEGORY_IMAGES.dome,
    filter: "Dome",
    useCase: "Curved or highly reflective parts, OCR on cylinders, cans, glossy packaging.",
    strengths: "Cloudy-day diffuse field, suppresses specular highlights, stable across geometry.",
    representative: [
      "IOO Full Dome",
      "IOO Flat Dome",
      "IOO Low-Profile Dome",
      "IOO Diffuse On-Axis",
    ],
  },
  {
    key: "Spot",
    title: "Spot / Specialty",
    tag: "Focused",
    image: CATEGORY_IMAGES.spot,
    filter: "Spot",
    useCase: "Small FOV, high-speed strobed inspection, fiber-coupled and pattern projection.",
    strengths: "High intensity, focused beam, pulse-friendly, optional line/pattern optics.",
    representative: [
      "IOO Focused Spot",
      "IOO Line Generator",
      "IOO Fiber-Coupled Illuminator",
      "IOO Pattern Projector",
    ],
  },
  {
    key: "Custom",
    title: "Custom Geometry",
    tag: "Engineered",
    image: CATEGORY_IMAGES.controller,
    filter: "Custom",
    useCase: "Non-standard geometry, tight mechanical fit, fixture and equipment integration.",
    strengths: "Engineered for the fixture and inspection goal; requires application review.",
    representative: [
      "Fixture-Integrated Illuminator",
      "Multi-Angle Illumination Stack",
      "Multi-Wavelength Blended Light",
      "Machine-Integrated Custom Head",
    ],
  },
];

function LightingPage() {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["series"],
    queryFn: getProductSeries,
    staleTime: 5 * 60 * 1000,
  });

  const byFamily = useMemo(() => {
    const map = new Map<CanonicalFamily, ProductSeries[]>();
    for (const f of FAMILIES) map.set(f.key, []);
    for (const s of data) {
      const sub = (s as unknown as { subcategory?: string }).subcategory;
      const fam = mapToCanonicalFamily(s.geometry, s.illumination_type, sub);
      const arr = map.get(fam);
      if (!arr) continue;
      const key = s.public_series_code || s.public_name;
      if (!arr.some((x) => (x.public_series_code || x.public_name) === key)) {
        arr.push(s);
      }
    }
    return map;
  }, [data]);

  return (
    <div className="w-full max-w-full">
      <PageHeader
        eyebrow="Lighting Catalog"
        title="Machine vision lighting by geometry"
        description="Bar, Ring, Backlight, Coaxial, Dome/Diffuse, Spot/Specialty, and Custom families. Browse representative examples; final geometry, color, and controller pairing are confirmed by IOO engineering review."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
        {/* Intro strip */}
        <div className="mb-6 flex min-w-0 max-w-full flex-col items-start gap-3 rounded border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 max-w-full items-start gap-3">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
            <p className="min-w-0 max-w-prose break-words text-xs text-muted-foreground">
              No inventory, price, lead time, delivery, warranty, or dispatch timing is implied on
              this page. Recommendations are confirmed after IOO engineering review.
            </p>
          </div>
          <Link
            to="/products"
            className="w-full shrink-0 rounded border border-navy px-4 py-2 text-center text-xs font-semibold text-navy hover:bg-navy hover:text-navy-foreground sm:w-auto"
          >
            Open full catalog →
          </Link>
        </div>

        {/* Family cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FAMILIES.map((f) => {
            const live = byFamily.get(f.key) ?? [];
            const showLive = live.length > 0;
            const examples = showLive
              ? live.slice(0, 4).map((s) => s.public_name)
              : f.representative;
            return (
              <article
                key={f.key}
                className="flex min-w-0 max-w-full flex-col overflow-hidden rounded border border-border bg-card"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <img
                    src={f.image}
                    alt={`${f.title} — machine vision lighting`}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber">
                        {f.tag}
                      </div>
                      <h2 className="mt-0.5 break-words text-base font-bold text-navy">
                        {f.title}
                      </h2>
                    </div>
                    <Badge tone="muted">
                      {isLoading
                        ? "Loading…"
                        : showLive
                          ? `${live.length} series`
                          : "Review examples"}
                    </Badge>
                  </div>

                  <div className="mt-3 text-xs">
                    <div className="font-semibold uppercase tracking-wider text-amber">
                      Typical use
                    </div>
                    <p className="mt-0.5 break-words text-foreground/90">{f.useCase}</p>
                  </div>
                  <div className="mt-2 text-xs">
                    <div className="font-semibold uppercase tracking-wider text-amber">
                      Strengths
                    </div>
                    <p className="mt-0.5 break-words text-foreground/90">{f.strengths}</p>
                  </div>

                  <div className="mt-3 text-xs">
                    <div className="font-semibold uppercase tracking-wider text-amber">
                      {showLive ? "Representative series" : "Representative examples"}
                    </div>
                    <ul className="mt-1 space-y-0.5 text-foreground/85">
                      {examples.map((e) => (
                        <li key={e} className="break-words">• {e}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row">
                    <Link
                      to="/products"
                      search={{ illum: f.filter }}
                      className="inline-flex w-full items-center justify-center gap-1 rounded bg-navy px-3 py-2 text-xs font-semibold text-navy-foreground hover:bg-navy/90 sm:w-auto"
                    >
                      Browse {f.title} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/quote"
                      search={{ type: "quote", from: `lighting-${f.key}` }}
                      className="inline-flex w-full items-center justify-center rounded border border-navy px-3 py-2 text-xs font-semibold text-navy hover:bg-navy/5 sm:w-auto"
                    >
                      Engineering review
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {isError ? (
          <p className="mt-6 rounded border border-amber/40 bg-amber/5 p-3 text-xs text-muted-foreground">
            Live catalog data is temporarily unavailable — representative family examples are shown
            above. Try again shortly or request an engineering review.
          </p>
        ) : null}

        <p className="mt-8 text-xs text-muted-foreground">
          Family images and representative examples are for engineering discussion only. IOO does
          not guarantee inventory, delivery, warranty, price, or fit from this page.
        </p>
      </div>
    </div>
  );
}
