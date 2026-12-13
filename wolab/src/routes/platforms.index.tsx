import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  APPLICATIONS,
  CATALOG_VIEWS,
  FAMILIES,
  FAMILY_IDS,
  MOUNTS,
  PLATFORMS,
  applicationTitle,
  coverImage,
  mountQuoteOption,
  platformsForApplication,
  platformsInFamily,
  type CatalogView,
} from "@/data/catalog";
import { pageMeta } from "@/lib/meta";
import { cx } from "@/lib/cx";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { PageIntro } from "@/components/site/PageIntro";
import { PhotoSlot } from "@/components/site/PhotoSlot";
import { ProductPhoto } from "@/components/site/ProductPhoto";

const searchSchema = z.object({
  family: z.enum(FAMILY_IDS).optional().catch(undefined),
  application: z.enum(CATALOG_VIEWS).optional().catch(undefined),
});

export const Route = createFileRoute("/platforms/")({
  validateSearch: searchSchema,
  head: () =>
    pageMeta({
      title: "Platforms | WOLAB",
      description:
        "Quote-based WOLAB test platforms for 2D area-scan, line-scan, and 3D laser profiling, plus mounts and test stands. No list prices.",
      path: "/platforms",
    }),
  component: PlatformsPage,
});

const VIEW_FILTERS: Array<{ id?: CatalogView; label: string }> = [
  { label: "All" },
  ...APPLICATIONS.map((item) => ({ id: item.id as CatalogView, label: item.title })),
  { id: "mounts", label: "Mounts & test stands" },
];

function PlatformsPage() {
  const { family, application } = Route.useSearch();
  const view = APPLICATIONS.find((item) => item.id === application);
  const familyInfo = FAMILIES.find((item) => item.id === family);
  const showMounts = application === "mounts" || (!application && !family);
  const models =
    application === "mounts"
      ? []
      : application
        ? platformsForApplication(application).filter((item) => !family || item.family === family)
        : family
          ? platformsInFamily(family)
          : PLATFORMS;

  const title = view
    ? view.title
    : application === "mounts"
      ? "Mounts & test stands"
      : familyInfo
        ? familyInfo.title
        : "Platforms";
  const lede = view
    ? view.summary
    : application === "mounts"
      ? "TME mounts, the Swivellink SLM demo case and modular mounts, and a basic 2D camera test stand. Quoted with the station. No list price."
      : familyInfo
        ? familyInfo.summary
        : `${PLATFORMS.length} motion platforms, grouped here by the uses named in the published notes. A model can appear under more than one application. Where a load is not published, the model says Confirm on quote.`;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <PageIntro eyebrow="PLATFORMS" title={title} lede={lede} />
      <div className="mt-4">
        <CommercialTerms />
      </div>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Request a quote. These are standardized platforms, configured for the application. There is
        no list price and no cart.
      </p>

      <nav aria-label="Filter by application" className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
        {VIEW_FILTERS.map((filter) => {
          const selected = filter.id === application || (!filter.id && !application && !family);
          return (
            <Link
              key={filter.label}
              to="/platforms"
              search={filter.id ? { application: filter.id } : {}}
              className={cx(
                "border-b-2 pb-1 text-lg font-medium",
                selected ? "border-navy text-navy" : "border-transparent text-muted hover:text-navy",
              )}
              aria-current={selected ? "page" : undefined}
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

      {application === "mounts" ? null : (
        <div className="mt-6">
          {models.map((platform) => (
            <Link
              key={platform.code}
              to="/platforms/$code"
              params={{ code: platform.code }}
              className="grid items-center gap-6 border-b border-line py-8 md:grid-cols-[9.5rem_minmax(0,1fr)_16rem]"
            >
              <div className="bg-white md:w-[9.5rem]">
                <ProductPhoto image={coverImage(platform)} />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-sm text-navy">{platform.code}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">{platform.name}</h2>
                <p className="mt-2 text-[15px] text-muted">
                  {FAMILIES.find((item) => item.id === platform.family)?.title}
                  <span aria-hidden="true"> · </span>
                  {platform.applications.map((id) => applicationTitle(id)).join(", ")}
                </p>
                <p className="mt-2 text-[15px] text-muted">
                  {platform.drive}
                  <span aria-hidden="true"> · </span>
                  Load {platform.load}
                </p>
              </div>
              <dl className="min-w-0 break-words font-mono text-sm leading-relaxed text-ink">
                <div className="grid grid-cols-[7.5rem_1fr] gap-2">
                  <dt className="text-muted">Travel</dt>
                  <dd>{platform.travel}</dd>
                </div>
                <div className="mt-1 grid grid-cols-[7.5rem_1fr] gap-2">
                  <dt className="text-muted">Repeatability</dt>
                  <dd>{platform.repeatability}</dd>
                </div>
              </dl>
            </Link>
          ))}
        </div>
      )}

      {showMounts ? (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Mounts & test stands</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Quoted with the station. No published dimensions on this page.
          </p>
          <ul className="mt-6">
            {MOUNTS.map((item) => (
              <li key={item.code} className="grid items-start gap-6 border-b border-line py-8 md:grid-cols-[9.5rem_minmax(0,1fr)]">
                <PhotoSlot label={item.name} />
                <div>
                  <p className="font-mono text-sm text-navy">{item.code}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">{item.name}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{item.summary}</p>
                  <Link
                    to="/quote"
                    search={{ model: mountQuoteOption(item) }}
                    className="mt-4 inline-block text-[15px] font-medium text-navy hover:underline"
                  >
                    Request a quote
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
