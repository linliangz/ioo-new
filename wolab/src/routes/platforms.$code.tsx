import { Link, createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { catalogQuoteOption } from "@/data/catalog-filter";
import { productBySlug } from "@/data/catalog-query";
import { pageMeta } from "@/lib/meta";
import { primaryClass, secondaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";

export const Route = createFileRoute("/platforms/$code")({
  loader: ({ params }) => {
    const product = productBySlug(params.code);
    if (product?.section === "platforms") return { product };
    if (/^WO-/i.test(params.code)) {
      throw redirect({ to: "/platforms", statusCode: 301 });
    }
    throw notFound();
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageMeta({
        title: "Platform | WOLAB",
        description: "A WOLAB test platform. Request a quote.",
        path: "/platforms",
      });
    }
    const { product } = loaderData;
    return pageMeta({
      title: `${product.model ? `${product.model} ` : ""}${product.name} | WOLAB`,
      description: product.description,
      path: `/platforms/${product.slug}`,
    });
  },
  component: PlatformDetail,
  notFoundComponent: PlatformMissing,
});

function PlatformMissing() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Platform not found</h1>
      <p className="mt-4 text-lg text-muted">That model is not in the WOLAB catalog.</p>
      <Link to="/platforms" className={`${primaryClass} mt-8`}>
        All platforms
      </Link>
    </div>
  );
}

function PlatformDetail() {
  const { product } = Route.useLoaderData();
  const [index, setIndex] = useState(0);
  const image = product.images[index] ?? product.images[0];
  const tags = [
    ...product.tags.platform,
    ...product.tags.object,
    ...product.tags.motion,
    ...product.tags.parts,
  ];

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">
        <Link to="/platforms" className="hover:underline">
          PLATFORMS
        </Link>
      </p>
      {product.model ? <p className="mt-4 font-mono text-sm text-navy">{product.model}</p> : null}
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        {product.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{product.description}</p>
      <div className="mt-4">
        <CommercialTerms />
      </div>
      {image ? (
        <div className="mt-10 max-w-3xl">
          <div className="bg-wash">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              decoding="async"
              className="aspect-[4/3] w-full object-contain"
            />
          </div>
          {product.images.length > 1 ? (
            <ul className="mt-3 flex gap-3">
              {product.images.map((item, itemIndex) => (
                <li key={item.file}>
                  <button
                    type="button"
                    className={itemIndex === index ? "border border-navy" : "border border-line"}
                    onClick={() => setIndex(itemIndex)}
                  >
                    <img
                      src={item.src}
                      alt=""
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="h-16 w-20 object-contain"
                    />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
      {tags.length > 0 ? <p className="mt-8 max-w-2xl text-sm text-muted">{tags.join(" · ")}</p> : null}
      {product.specs.length > 0 ? (
        <div className="mt-10 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight">Specifications</h2>
          <dl className="mt-4">
            {product.specs.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 border-b border-line py-3 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="text-sm text-muted">{row.label}</dt>
                <dd className="text-sm">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/quote" search={{ model: catalogQuoteOption(product) }} className={primaryClass}>
          Request a quote{product.model ? ` for ${product.model}` : ""}
        </Link>
        <Link to="/platforms" className={secondaryClass}>
          All platforms
        </Link>
      </div>
    </article>
  );
}
