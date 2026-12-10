import { Link, createFileRoute } from "@tanstack/react-router";
import { CUSTOM_IMAGES } from "@/data/custom";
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
      <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CUSTOM_IMAGES.map((image) => (
          <li key={image.src} className="bg-white">
            <img
              src={image.src}
              alt={image.alt}
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-contain"
            />
          </li>
        ))}
      </ul>
    </article>
  );
}
