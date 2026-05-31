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

  return (
    <div>
      <PageHeader
        eyebrow={dash(product.illumination_type)}
        title={displayTitle}

        description={description}
        actions={
          <>
            <AddToCartButton
              productId={product.slug}
              displayName={displayTitle}
              className="rounded bg-amber px-4 py-2 text-sm font-semibold text-amber-foreground hover:bg-amber/90"
            />
            <Link
              to="/quote"
              search={{ ref: product.public_series_code }}
              className="rounded bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
            >
              Request Quote
            </Link>
            <Link
              to="/contact"
              className="rounded border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-secondary"
            >
              Talk to Engineer
            </Link>
          </>
        }
      />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-3 lg:px-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Specifications */}
          <section className="rounded border border-border bg-card">
            <header className="border-b border-border px-4 py-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                Specifications
              </h2>
            </header>
            <dl className="grid grid-cols-1 divide-y divide-border text-sm md:grid-cols-2 md:divide-y-0">
              <SpecRow
                label={seriesCodeIsSynthetic ? "Model" : "Series Code"}
                value={displayModel}
                mono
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
                    Request Documents
                  </Link>
                </li>
              ))}
            </ul>
            <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
              Document delivery requires manual IOO engineering review. No
              automatic file delivery.
            </p>
          </section>
        </div>


        {/* Side rail */}
        <aside className="space-y-3">
          <div className="rounded border border-border bg-card p-4 text-sm">
            <ManualReviewBadge />
            <p className="mt-3 text-muted-foreground">
              IOO does not publish pricing, inventory status, lead times, shipping commitments, or
              warranty terms through the catalog. All deployment recommendations require manual
              engineering review.
            </p>
          </div>
          <Link
            to="/selector"
            className="block rounded border border-border bg-surface p-4 hover:border-navy"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-amber">
              Not sure yet?
            </div>
            <div className="mt-1 text-sm font-semibold text-navy">
              Run the IOO Lighting Selector
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Describe your part, surface, and inspection goal. Get candidate lighting families for
              manual review.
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
