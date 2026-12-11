import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  FAMILIES,
  FAMILY_IDS,
  PLATFORMS,
  coverImage,
  platformsInFamily,
  type FamilyId,
} from "@/data/catalog";
import { pageMeta } from "@/lib/meta";
import { cx } from "@/lib/cx";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { PageIntro } from "@/components/site/PageIntro";
import { ProductPhoto } from "@/components/site/ProductPhoto";

const searchSchema = z.object({
  family: z.enum(FAMILY_IDS).optional().catch(undefined),
});

export const Route = createFileRoute("/platforms/")({
  validateSearch: searchSchema,
  head: () =>
    pageMeta({
      title: "Platforms | WOLAB",
      description:
        "WOLAB motorized optical test platforms: portable cases, desktop frames, a floor frame, and multi-axis stations. Travel, repeatability, load, and envelope for each model.",
      path: "/platforms",
    }),
  component: PlatformsPage,
});

const FILTERS: Array<{ id?: FamilyId; label: string }> = [
  { label: "All" },
  ...FAMILIES.map((family) => ({ id: family.id, label: family.title })),
];

function PlatformsPage() {
  const { family } = Route.useSearch();
  const groups = family ? FAMILIES.filter((item) => item.id === family) : FAMILIES;
  const active = groups.length === 1 ? groups[0] : undefined;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <PageIntro
        eyebrow="PLATFORMS"
        title={active ? active.title : "Platforms"}
        lede={
          active
            ? active.summary
            : `${PLATFORMS.length} motorized platforms in ${FAMILIES.length} families. Figures below are the published specs. Where a load is not published, the model says Confirm on quote.`
        }
      />
      <div className="mt-4">
        <CommercialTerms />
      </div>

      <nav aria-label="Filter by family" className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
        {FILTERS.map((filter) => {
          const selected = filter.id === family || (!filter.id && !family);
          return (
            <Link
              key={filter.label}
              to="/platforms"
              search={filter.id ? { family: filter.id } : {}}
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

      <div className="mt-6">
        {groups.map((group) => {
          const models = platformsInFamily(group.id);
          return (
            <section key={group.id} className="mt-12">
              {family ? null : (
                <h2 className="text-2xl font-semibold tracking-tight text-ink">{group.title}</h2>
              )}
              <div className={family ? "" : "mt-2"}>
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
                      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                        {platform.name}
                      </h3>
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
            </section>
          );
        })}
      </div>
    </div>
  );
}
