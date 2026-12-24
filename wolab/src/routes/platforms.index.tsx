import { productViews } from "@/data/catalog-media";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { z } from "zod";
import { MOUNTS, mountQuoteOption } from "@/data/catalog";
import {
  EMPTY_FILTERS,
  activeFilterChips,
  catalogQuoteOption,
  facetCounts,
  filterProducts,
  filtersToSearch,
  parseFilters,
  toggleFilter,
} from "@/data/catalog-filter";
import { productsInSection } from "@/data/catalog-query";
import type { CatalogTagGroup } from "@/data/catalog-types";
import { pageMeta } from "@/lib/meta";
import { primaryClass } from "@/components/site/buttonStyles";
import { CatalogFilters } from "@/components/site/CatalogFilters";
import { CommercialTerms } from "@/components/site/CommercialTerms";

const optionalText = z.string().optional().catch("");

const searchSchema = z.object({
  sensor: optionalText,
  part: optionalText,
  motion: optionalText,
  component: optionalText,
});

export const Route = createFileRoute("/platforms/")({
  validateSearch: searchSchema,
  head: () =>
    pageMeta({
      title: "Platforms | WOLAB",
      description:
        "Quote-only WOLAB test platforms for 2D area-scan, line-scan, 3D point laser, and 3D line laser work. Filter by sensor, part, motion, and components.",
      path: "/platforms",
    }),
  component: PlatformsPage,
});

const PLATFORMS = productsInSection("platforms");

function topTags(tags: string[]): string[] {
  return tags.slice(0, 3);
}

function PlatformsPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/platforms/" });
  const selection = parseFilters(search);
  const results = filterProducts(PLATFORMS, selection);
  const chips = activeFilterChips(selection);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    if (!drawer) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  function apply(next: typeof selection) {
    void navigate({ search: filtersToSearch(next), replace: true });
  }

  function onToggle(key: CatalogTagGroup, value: string) {
    const count = facetCounts(PLATFORMS, selection, key).get(value) ?? 0;
    if (count === 0 && !selection[key].includes(value)) return;
    apply(toggleFilter(selection, key, value));
  }

  const filters = (
    <CatalogFilters products={PLATFORMS} selection={selection} onToggle={onToggle} idPrefix="desk" />
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">PLATFORMS</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Test platforms</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Standardized stations, quoted for the application. No list price. Bring your own camera or
        3D laser head.
      </p>
      <div className="mt-4">
        <CommercialTerms />
      </div>

      <div className="mt-10 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">{filters}</div>
        </aside>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="border border-line px-4 py-2 text-sm font-medium text-navy lg:hidden"
              aria-expanded={drawer}
              onClick={() => setDrawer(true)}
            >
              Filter
            </button>
            <p className="text-sm text-muted">
              {results.length} {results.length === 1 ? "platform" : "platforms"}
            </p>
            {chips.length > 0 ? (
              <button
                type="button"
                className="text-sm font-medium text-navy hover:underline"
                onClick={() => apply(EMPTY_FILTERS)}
              >
                Clear all
              </button>
            ) : null}
          </div>
          {chips.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={`${chip.key}-${chip.value}`}>
                  <button
                    type="button"
                    className="border border-line bg-wash px-3 py-1 text-sm text-ink"
                    onClick={() => onToggle(chip.key, chip.value)}
                  >
                    {chip.value}
                    <span className="ml-2 text-muted" aria-hidden="true">
                      ×
                    </span>
                    <span className="sr-only">Remove {chip.value}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((product) => {
              const image = productViews(product)[0];
              const tags = topTags([
                ...product.tags.platform,
                ...product.tags.object,
                ...product.tags.motion,
                ...product.tags.parts,
              ]);
              return (
                <li key={product.id} className="flex h-full flex-col border border-line bg-white">
                  <Link to="/platforms/$code" params={{ code: product.slug }} className="shrink-0 bg-white">
                    {image ? (
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-contain"
                      />
                    ) : null}
                  </Link>
                  <div className="flex flex-1 flex-col px-4 py-4">
                    <p className="min-h-4 font-mono text-xs text-navy">{product.model}</p>
                    <h2 className="mt-1 line-clamp-2 min-h-[3.25rem] text-lg font-semibold leading-snug tracking-tight text-ink">
                      <Link to="/platforms/$code" params={{ code: product.slug }} className="hover:underline">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm text-muted">{tags.join(" · ")}</p>
                    <Link
                      to="/quote"
                      search={{ model: catalogQuoteOption(product) }}
                      className={`${primaryClass} mt-auto`}
                    >
                      Request quote
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <section id="mounts" className="mt-16 border-t border-line pt-10">
            <h2 className="text-2xl font-semibold tracking-tight">Mounts also quoted</h2>
            <p className="mt-3 max-w-2xl text-muted">
              TME mounts, the Swivellink SLM demo case, and a basic 2D camera stand are quoted with
              a station. Dimensions are confirmed on the quote.
            </p>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {MOUNTS.map((item) => (
                <li key={item.code} className="flex h-full flex-col border border-line p-5">
                  <MountMark name={item.name} />
                  <h3 className="mt-4 text-lg font-semibold">{item.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>
                  <Link
                    to="/quote"
                    search={{ model: mountQuoteOption(item) }}
                    className={`${primaryClass} mt-5`}
                  >
                    Request quote
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {drawer
        ? createPortal(
            <div className="fixed inset-0 z-[60] lg:hidden">
              <button
                type="button"
                className="absolute inset-0 bg-ink/40"
                aria-label="Close filters"
                onClick={() => setDrawer(false)}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Filters"
                className="absolute inset-0 flex flex-col bg-white"
              >
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <h2 className="text-lg font-semibold">Filter</h2>
                  <button type="button" className="text-sm font-medium text-navy" onClick={() => setDrawer(false)}>
                    Close
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-5 py-6">
                  <CatalogFilters products={PLATFORMS} selection={selection} onToggle={onToggle} idPrefix="drawer" />
                </div>
                <div className="border-t border-line bg-white px-5 py-4">
                  <button type="button" className={`${primaryClass} w-full`} onClick={() => setDrawer(false)}>
                    Show {results.length} {results.length === 1 ? "result" : "results"}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function MountMark({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 64 40" className="h-10 w-16 text-navy" aria-hidden="true">
      <title>{name}</title>
      <rect x="4" y="28" width="56" height="4" fill="currentColor" />
      <rect x="30" y="8" width="4" height="20" fill="currentColor" />
      <rect x="18" y="8" width="28" height="4" fill="currentColor" />
    </svg>
  );
}
