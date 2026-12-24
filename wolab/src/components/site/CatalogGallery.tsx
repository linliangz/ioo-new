import { useState } from "react";
import type { CatalogProduct } from "@/data/catalog-types";
import { productViews } from "@/data/catalog-media";

export function CatalogGallery({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [showCAD, setShowCAD] = useState(false);
  const views = productViews(product);
  const view = views[index] ?? views[0];
  if (!view) return null;
  const image = showCAD && view.drawing ? view.drawing : view;
  const label = product.model || product.name;

  return (
    <figure className="bg-white">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[4/3] w-full object-contain"
      />
      {view.drawing ? (
        <figcaption className="flex flex-wrap items-center justify-between gap-x-3 border-t border-line px-4 py-2 text-xs text-muted">
          <span aria-live="polite">{showCAD ? "Original CAD view" : "AI-assisted rendering"}</span>
          <button
            type="button"
            className="min-h-10 font-medium text-navy underline underline-offset-4"
            onClick={() => setShowCAD(!showCAD)}
            aria-label={`${showCAD ? "View rendering" : "View original CAD"} for ${label}`}
          >
            {showCAD ? "View rendering" : "View original CAD"}
          </button>
        </figcaption>
      ) : null}
      {views.length > 1 ? (
        <ul className="flex flex-wrap gap-2 px-4 pb-3">
          {views.map((item, i) => (
            <li key={item.file}>
              <button
                type="button"
                className={i === index ? "block border border-navy" : "block border border-line"}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                aria-label={`${label}, view ${i + 1} of ${views.length}`}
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
    </figure>
  );
}
