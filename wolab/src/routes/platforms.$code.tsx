import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { familyById, platformByCode } from "@/data/catalog";
import { specFor } from "@/data/specs";
import { pageMeta } from "@/lib/meta";
import { primaryClass, secondaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";
import { FullSpecTable } from "@/components/site/FullSpecTable";
import { ProductGallery } from "@/components/site/ProductGallery";

export const Route = createFileRoute("/platforms/$code")({
  loader: ({ params }) => {
    const platform = platformByCode(params.code);
    if (!platform) throw notFound();
    return { platform };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageMeta({
        title: "Platform | WOLAB",
        description: "A WOLAB motorized optical test platform.",
        path: "/platforms",
      });
    }
    const { platform } = loaderData;
    return pageMeta({
      title: `${platform.code} ${platform.name} | WOLAB`,
      description: `${platform.code}, ${platform.name}. Drive ${platform.drive}. Travel ${platform.travel}. Repeatability ${platform.repeatability}.`,
      path: `/platforms/${platform.code}`,
    });
  },
  component: PlatformDetail,
  notFoundComponent: PlatformMissing,
});

function PlatformMissing() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Platform not found</h1>
      <p className="mt-4 text-lg text-muted">That model code is not in the WOLAB lineup.</p>
      <Link to="/platforms" className={`${primaryClass} mt-8`}>
        All platforms
      </Link>
    </div>
  );
}

function PlatformDetail() {
  const { platform } = Route.useLoaderData();
  const family = familyById(platform.family);
  const spec = specFor(platform.code);

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">
        <Link to="/platforms" className="hover:underline">
          PLATFORMS
        </Link>
        <span aria-hidden="true"> / </span>
        <Link to="/platforms" search={{ family: family.id }} className="hover:underline">
          {family.title.toUpperCase()}
        </Link>
      </p>
      <p className="mt-4 font-mono text-sm text-navy">{platform.code}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        {platform.name}
      </h1>
      <div className="mt-10 max-w-3xl">
        <ProductGallery key={platform.code} images={platform.images} />
      </div>
      {spec ? (
        <div className="mt-12 max-w-5xl">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Specifications</h2>
          <div className="mt-4">
            <FullSpecTable spec={spec} caption={`Specifications for ${platform.code}`} />
          </div>
        </div>
      ) : null}
      <div className="mt-6 max-w-xl space-y-2">
        <CommercialTerms />
        <p className="text-base text-muted">
          Pricing, delivered to your door in the US, is confirmed on the quote.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/quote" search={{ model: platform.code }} className={primaryClass}>
          Request a quote for {platform.code}
        </Link>
        <Link to="/platforms" search={{ family: family.id }} className={secondaryClass}>
          All {family.title.toLowerCase()} platforms
        </Link>
      </div>
    </article>
  );
}
