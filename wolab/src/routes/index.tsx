import { Link, createFileRoute } from "@tanstack/react-router";
import { APPLICATIONS } from "@/data/catalog";
import { EMPTY_FILTERS, filtersToSearch } from "@/data/catalog-filter";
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

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta({
      title: "WOLAB — Test platforms for every machine-vision brand",
      description:
        "Application-based test platforms for 2D area-scan, line-scan, and 3D laser profiling. One station works with any brand's camera or 3D laser head. Swap the fixture. Request a quote.",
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
  const heroImage = hero?.images[0];
  const stationCards = [
    productBySlug("wl-3dbx180"),
    productBySlug("wl-mk3d250-a"),
  ].filter((item) => item != null);
  const customShots = productsInSection("customized").slice(0, 4);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-8 lg:py-20">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">MACHINE VISION</p>
          <h1 className="mt-4 text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
            Complete test platforms.
            <span className="mt-1 block">Any brand.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Application-based stations for 2D area-scan, line-scan, and 3D laser profiling. One
            platform works with any brand's camera or 3D laser head. You only swap the fixture.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className={primaryClass}>
              Request a quote
            </Link>
            <Link to="/contact" className={secondaryClass}>
              Talk to an engineer
            </Link>
          </div>
        </div>
        <div className="w-full bg-wash lg:-mr-6 lg:max-w-[714px] lg:justify-self-end">
          {heroImage ? (
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              width={heroImage.width}
              height={heroImage.height}
              decoding="async"
              className="h-auto w-full object-contain"
            />
          ) : null}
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

      <section className="border-t border-line bg-wash" aria-labelledby="stations-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 id="stations-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Desktop and portable rolling-case stations
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            The same idea in two forms. A desktop frame stays on the bench. A portable station
            packs into a rolling instrument case. Motion, PLC control, and, on the published
            models, a touchscreen. Floor and multi-axis stations are quoted the same way.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {stationCards.map((product) => {
              const image = product.images[0];
              return (
                <Link
                  key={product.id}
                  to="/platforms/$code"
                  params={{ code: product.slug }}
                  className="group flex h-full flex-col bg-white"
                >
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
                  <div className="flex flex-1 flex-col px-7 py-7">
                    {product.model ? <p className="font-mono text-sm text-navy">{product.model}</p> : null}
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight text-ink">{product.name}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{product.description}</p>
                    <span className="mt-6 text-[15px] font-medium text-navy group-hover:underline">
                      View station
                      <span aria-hidden="true"> →</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="brands-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 id="brands-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Works with your brand
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Examples of cameras and 3D laser heads a WOLAB station is built to accept. The head
            stays yours. You change the fixture, not the platform.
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
            WOLAB is the demo and test partner for vision brands and their distributors, and a
            one-stop test platform supplier for end users.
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
              WOLAB builds custom demo, exhibition, and lab stands to your specification. Each one
              is quoted.
            </p>
            <Link to="/custom" className={cx(primaryClass, "mt-8")}>
              See custom builds
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {customShots.map((product) => {
              const image = product.images[0];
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
