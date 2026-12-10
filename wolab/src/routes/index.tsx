import { Link, createFileRoute } from "@tanstack/react-router";
import { FAMILIES, HERO_IMAGE, coverImage, featuredPlatform } from "@/data/catalog";
import { LEAD_TIME, WARRANTY } from "@/data/commercial";
import { CUSTOM_IMAGES } from "@/data/custom";
import { pageMeta } from "@/lib/meta";
import { cx } from "@/lib/cx";
import { bandClass, primaryClass, secondaryClass } from "@/components/site/buttonStyles";
import { ProductPhoto } from "@/components/site/ProductPhoto";
import { SpecTable } from "@/components/site/SpecTable";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta({
      title: "WOLAB — Precision lab hardware",
      description:
        "WOLAB builds ready-to-use motorized optical test platforms for machine-vision and optics engineers. Portable, desktop, floor, and multi-axis stages. Request a quote.",
      path: "/",
    }),
  component: HomePage,
});

const VALUES = [
  {
    title: "Touchscreen control",
    body: "A PLC and touchscreen HMI run the stage from the machine. You do not bring a separate controller rack.",
  },
  {
    title: "Micron repeatability",
    body: "Published on each model. Linear-motor frames are ±1 μm or ±2 μm. Ball-screw portables are ±0.02 mm.",
  },
  {
    title: "No integrator",
    body: "Standard platforms for optics and machine-vision engineers. Set the camera, load the part, and start.",
  },
];

function HomePage() {
  const featured = featuredPlatform();
  const featuredImage = coverImage(featured);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-8 lg:py-20">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">
            PRECISION LAB HARDWARE
          </p>
          <h1 className="mt-4 text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
            Precision lab hardware.
            <span className="mt-1 block">Ready to use.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Self-setup equipment for optics and machine-vision engineers. No integrator required.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/platforms" className={primaryClass}>
              Browse platforms
            </Link>
            <Link to="/quote" className={secondaryClass}>
              Request a Quote
            </Link>
          </div>
        </div>
        <div className="w-full lg:-mr-6 lg:max-w-[714px] lg:justify-self-end">
          <ProductPhoto image={HERO_IMAGE} priority />
        </div>
      </section>

      <section aria-labelledby="values-heading" className="border-t border-line">
        <h2 id="values-heading" className="sr-only">
          Why these platforms
        </h2>
        <ul className="mx-auto grid max-w-6xl md:grid-cols-3">
          {VALUES.map((value, index) => (
            <li
              key={value.title}
              className={cx(
                "px-6 py-12 md:px-10 md:py-16",
                index > 0 && "border-t border-line md:border-l md:border-t-0",
              )}
            >
              <h3 className="text-xl font-semibold text-navy">{value.title}</h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{value.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-wash" aria-labelledby="families-heading">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <h2 id="families-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Platform families
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Four families. Standard hardware you set up yourself, then a quote for the one that fits.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {FAMILIES.map((family) => (
              <Link
                key={family.id}
                to="/platforms"
                search={{ family: family.id }}
                className="group flex h-full flex-col bg-white"
              >
                <div className="bg-white">
                  <ProductPhoto image={family.image} />
                </div>
                <div className="flex flex-1 flex-col px-7 py-7">
                  <h3 className="text-2xl font-semibold tracking-tight text-ink">{family.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{family.summary}</p>
                  <span className="mt-6 text-[15px] font-medium text-navy group-hover:underline">
                    Browse {family.title.toLowerCase()}
                    <span aria-hidden="true"> →</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="bg-white">
          <ProductPhoto image={featuredImage} />
        </div>
        <div>
          <p className="text-[13px] font-semibold tracking-[0.16em] text-navy">FEATURED PLATFORM</p>
          <p className="mt-4 font-mono text-sm text-navy">{featured.code}</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight text-ink">{featured.name}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Published specifications. Pricing, delivered to your door in the US, is confirmed on the
            quote. Lead time: {LEAD_TIME}. {WARRANTY}.
          </p>
          <div className="mt-6">
            <SpecTable platform={featured} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/quote" search={{ model: featured.code }} className={primaryClass}>
              Request a Quote
            </Link>
            <Link to="/platforms/$code" params={{ code: featured.code }} className={secondaryClass}>
              View {featured.code}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="catalog-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <h2 id="catalog-heading" className="text-3xl font-semibold tracking-tight text-ink">
            Lenses, targets, and lighting
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Quoted the same way as the platforms. Lead time: {LEAD_TIME}. {WARRANTY}.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { to: "/lenses" as const, title: "Lenses", body: "Fixed focal length C-mount lenses." },
              { to: "/targets" as const, title: "Calibration targets", body: "Checkerboard targets for camera calibration." },
              { to: "/lighting" as const, title: "Lighting demo kits", body: "VisionLux and TMS-Lite kits." },
              { to: "/rewards" as const, title: "Rewards", body: "How points are earned and redeemed." },
            ].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="block h-full border border-line px-5 py-5 hover:border-navy">
                  <span className="text-lg font-semibold text-ink">{item.title}</span>
                  <span className="mt-2 block text-sm text-muted">{item.body}</span>
                </Link>
              </li>
            ))}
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
            {CUSTOM_IMAGES.slice(0, 4).map((image) => (
              <li key={image.src} className="bg-white">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:py-24">
          <h2 className="text-4xl font-semibold tracking-tight">Ready to equip your lab?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-on-navy">
            Standard platforms, quoted before you buy. Pricing, delivered to your door in the US, is
            confirmed on the quote. Lead time: {LEAD_TIME}. {WARRANTY}.
          </p>
          <Link to="/quote" className={cx(bandClass, "mt-8")}>
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
