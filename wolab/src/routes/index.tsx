import { productViews } from "@/data/catalog-media";
import { Link, createFileRoute } from "@tanstack/react-router";
import { APPLICATIONS } from "@/data/catalog";
import { CATALOG_PRODUCTS } from "@/data/catalog-products";
import { EMPTY_FILTERS, filtersToSearch } from "@/data/catalog-filter";
import { FEATURED_PLATFORMS } from "@/data/featured";
import { productBySlug, productsInSection } from "@/data/catalog-query";
import { LEAD_TIME, WARRANTY } from "@/data/commercial";
import { pageMeta } from "@/lib/meta";
import { cx } from "@/lib/cx";
import { bandClass, primaryClass, secondaryClass } from "@/components/site/buttonStyles";

const BRANDS = [
  "Cognex",
  "LMI",
  "SICK",
  "SmartRay",
  "Keyence",
  "Basler",
  "Teledyne DALSA",
  "Hikrobot",
  "Micro-Epsilon",
];

const VALUE_PILLARS = [
  {
    title: "Test platform on the go",
    body: "Rolling carry-case stations (16–22 kg) bring repeatable demos to customer plants and trade shows.",
  },
  {
    title: "Micron-level precision",
    body: "Linear-motor and ball-screw stages down to ±0.5 μm–±2 μm repeatability, with PLC/HMI control built in.",
  },
  {
    title: "Zero custom-build delay",
    body: "Skip weeks of sourcing linear stages, wiring controllers, and machining mounts. Mount your sensor and evaluate day one.",
  },
  {
    title: "One station, any brand",
    body: "Vendor-neutral camera and 3D laser fixtures work with Cognex, LMI, SICK, Keyence, Basler, SmartRay, and more.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta({
      title: "WOLAB — Portable, precise test platforms on the go",
      description:
        "Portable, precise test platforms on the go. ±2 μm stations in a rolling carry-case or on the lab bench for 2D, line-scan, and 3D evaluation. Works with any vision brand. Request a quote.",
      path: "/",
    }),
  component: HomePage,
});

const APPLICATION_SENSORS: Record<(typeof APPLICATIONS)[number]["id"], string[]> = {
  area: ["2D Area-Scan Platform"],
  line: ["2D Line-Scan Platform"],
  profile: ["3D Point Laser", "3D Line Laser Platform"],
};

function HomePage() {
  const hero = productBySlug("wl-3dbx180");
  const heroImage = hero ? productViews(hero)[0] : undefined;
  const featured = FEATURED_PLATFORMS.flatMap((feature) => {
    const product = productBySlug(feature.slug);
    return product ? [{ feature, product }] : [];
  });
  const customShots = productsInSection("customized").slice(0, 4);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-8 lg:py-20">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">
            PORTABLE · PRECISE · VENDOR-NEUTRAL
          </p>
          <h1 className="mt-4 text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
            Precision test platforms.
            <span className="mt-1 block">Ready on the go.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Bring micron-level repeatability (±2 μm) in a rolling carry-case straight to customer
            sites and trade shows, or run repeatable 2D, line-scan, and 3D evaluations on your lab
            bench. Works with any vision brand's camera or laser head; swap the fixture, not the
            station.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#featured" className={primaryClass}>
              Explore featured platforms
            </a>
            <Link to="/quote" className={secondaryClass}>
              Request a quote
            </Link>
            <Link to="/contact" className={secondaryClass}>
              Talk to an engineer
            </Link>
          </div>
        </div>
        <figure className="w-full lg:-mr-6 lg:max-w-[714px] lg:justify-self-end">
          {heroImage ? (
            <div className="bg-white">
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                fetchPriority="high"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </div>
          ) : null}
          <figcaption className="mt-3 text-sm text-muted">
            WL-3DBX180 · Product rendering · 180 mm linear motor · ±2 μm repeatability
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line bg-wash" aria-labelledby="why-heading">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
          <h2 id="why-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Why teams choose WOLAB
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PILLARS.map((pillar) => (
              <li key={pillar.title}>
                <h3 className="text-lg font-semibold text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="featured" className="scroll-mt-24 border-t border-line" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 id="featured-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Featured platforms
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Eight flagship US models, from 16 kg carry-on demo cases to a 600 kg ±0.5 μm granite
            metrology station, with 100+ additional configurations in the full catalog.
          </p>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map(({ feature, product }) => {
              const image = productViews(product)[0];
              return (
                <li key={product.id} className="flex h-full">
                  <Link
                    to="/platforms/$code"
                    params={{ code: product.slug }}
                    className="group flex h-full w-full flex-col border border-line bg-white"
                  >
                    {image ? (
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-contain bg-white"
                      />
                    ) : null}
                    <div className="flex flex-1 flex-col px-4 py-4">
                      <p className="inline-flex w-fit max-w-full bg-wash px-2 py-1 text-[11px] font-semibold leading-snug tracking-wide text-navy">
                        {feature.badge}
                      </p>
                      {feature.promoBadge ? (
                        <p className="mt-2 inline-flex w-fit max-w-full bg-navy px-2 py-1 text-[11px] font-semibold leading-snug text-white">
                          {feature.promoBadge}
                        </p>
                      ) : null}
                      {product.model ? (
                        <p className="mt-3 font-mono text-xs text-navy">{product.model}</p>
                      ) : null}
                      <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight text-ink">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-ink">{feature.specs}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{feature.value}</p>
                      {feature.promoNote ? (
                        <p className="mt-2 text-sm leading-relaxed text-navy">{feature.promoNote}</p>
                      ) : null}
                      <span className="mt-auto pt-5 text-[15px] font-medium text-navy group-hover:underline">
                        View specs
                        <span aria-hidden="true"> →</span>
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link to="/platforms" className="mt-10 inline-block text-[15px] font-medium text-navy hover:underline">
            Browse all {CATALOG_PRODUCTS.length} platforms
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </section>

      <section className="border-t border-line bg-wash" aria-labelledby="spie-heading">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 id="spie-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            WOLAB at SPIE
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {["flexible-mounting-solutions", "ai-vision-guided-illumination", "pts5-starter-v1"].map((slug) => {
              const product = productBySlug(slug);
              if (!product) return null;
              const image = productViews(product)[0];
              return (
                <li key={slug}>
                  <Link
                    to="/platforms/$code"
                    params={{ code: slug }}
                    className="group block h-full border border-line bg-white hover:border-navy"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain p-4"
                    />
                    <h3 className="border-t border-line p-5 text-xl font-semibold tracking-tight text-navy group-hover:underline">
                      {product.name}
                    </h3>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="applications-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 id="applications-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Three applications
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            The station is the product. WOLAB does not sell the camera, the laser head, a standalone
            light, or a standalone lens.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {APPLICATIONS.map((application) => (
              <li key={application.id}>
                <Link
                  to="/platforms"
                  search={filtersToSearch({ ...EMPTY_FILTERS, platform: APPLICATION_SENSORS[application.id] })}
                  className="block h-full border border-line px-6 py-7 hover:border-navy"
                >
                  <h3 className="text-xl font-semibold text-ink">{application.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{application.summary}</p>
                  <span className="mt-6 block text-[15px] font-medium text-navy">
                    See stations
                    <span aria-hidden="true"> →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-wash" aria-labelledby="brands-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 id="brands-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Works with your brand
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Cameras and 3D laser heads a WOLAB station accepts. The head stays yours. Swap the
            fixture, not the station.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium text-ink">
            {BRANDS.map((brand) => (
              <li key={brand}>{brand}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            Trademarks belong to their owners. Naming a brand does not imply a partnership or an
            endorsement.
          </p>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="partners-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 id="partners-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            For brands and distributors
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Demo stations, co-branded builds, and a written referral program for vision brands,
            distributors, and end users.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            <li className="border border-line px-6 py-6">
              <h3 className="text-lg font-semibold">Demo stations</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A station your customer can run with the camera or 3D head you already sell.
              </p>
            </li>
            <li className="border border-line px-6 py-6">
              <h3 className="text-lg font-semibold">Co-branding and OEM</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The same platforms, quoted for your name on the station. Tell us the application.
              </p>
            </li>
            <li className="border border-line px-6 py-6">
              <h3 className="text-lg font-semibold">Referral program</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The points terms, including referrals, are written down for people who take part.
              </p>
              <Link to="/rewards" className="mt-4 inline-block text-[15px] font-medium text-navy hover:underline">
                Referral program
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="custom-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:py-24">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">CUSTOM</p>
            <h2 id="custom-heading" className="mt-3 text-4xl font-semibold tracking-tight text-ink">
              Custom builds and exhibition stands
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Custom demo, exhibition, and lab stands, each one quoted to your specification.
            </p>
            <Link to="/custom" className={cx(primaryClass, "mt-8")}>
              See custom builds
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {customShots.map((product) => {
              const image = productViews(product)[0];
              if (!image) return null;
              return (
                <li key={product.id} className="bg-white">
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-contain"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:py-24">
          <h2 className="text-4xl font-semibold tracking-tight">Tell us the application</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-on-navy">
            Platforms are quoted. There is no list price. Pricing, delivered to your door in the
            US, is confirmed on the quote. Lead time: {LEAD_TIME}. {WARRANTY}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/quote" className={bandClass}>
              Request a quote
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-[4px] border border-white px-5 py-3 text-[15px] font-medium text-white hover:bg-white/10"
            >
              Talk to an engineer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
