import { Link, createFileRoute } from "@tanstack/react-router";
import { productsInSection } from "@/data/catalog-query";
import { pageMeta } from "@/lib/meta";
import { primaryClass } from "@/components/site/buttonStyles";
import { CommercialTerms } from "@/components/site/CommercialTerms";

export const Route = createFileRoute("/custom")({
  head: () =>
    pageMeta({
      title: "Custom builds and exhibition stands | WOLAB",
      description:
        "WOLAB builds custom demo, exhibition, and lab stands to your specification. Quote only.",
      path: "/custom",
    }),
  component: CustomPage,
});

function CustomPage() {
  const products = productsInSection("customized");

  return (
    <article className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">CUSTOM</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Custom builds and exhibition stands
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        WOLAB builds custom demo, exhibition, and lab stands to your specification. Each one is
        quoted. There is no list price.
      </p>
      <div className="mt-4">
        <CommercialTerms />
      </div>
      <Link to="/quote" search={{ model: "custom" }} className={`${primaryClass} mt-8`}>
        Request a custom build
      </Link>
      <ul className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2">
        {products.map((product) => {
          const image = product.images[0];
          return (
            <li key={product.id} className="border border-line bg-white">
              {image ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full bg-wash object-contain"
                />
              ) : null}
              <div className="px-5 py-5">
                {product.model ? <p className="font-mono text-xs text-navy">{product.model}</p> : null}
                <h2 className="mt-1 text-xl font-semibold tracking-tight">{product.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>
                {product.specs.length > 0 ? (
                  <dl className="mt-4 space-y-2">
                    {product.specs.map((row) => (
                      <div key={row.label}>
                        <dt className="text-xs text-muted">{row.label}</dt>
                        <dd className="text-sm">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
