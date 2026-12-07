import { useState } from "react";
import type { ProductImage } from "@/data/catalog";
import { cx } from "@/lib/cx";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];

  return (
    <div>
      <img
        src={current.src}
        alt={current.alt}
        width={current.width}
        height={current.height}
        loading={index === 0 ? "eager" : "lazy"}
        decoding="async"
        className="mx-auto h-auto max-h-[75vh] w-full"
      />
      {images.length > 1 ? (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="More views">
          {images.map((image, imageIndex) => {
            const selected = imageIndex === index;
            return (
              <li key={image.src}>
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={image.alt}
                  onClick={() => setIndex(imageIndex)}
                  className={cx(
                    "h-16 w-16 overflow-hidden border bg-white sm:h-20 sm:w-20",
                    selected ? "border-navy" : "border-line",
                  )}
                >
                  <img
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
