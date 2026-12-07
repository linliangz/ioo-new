import type { ProductImage } from "@/data/catalog";
import { cx } from "@/lib/cx";

export function ProductPhoto({
  image,
  className,
  priority = false,
}: {
  image: ProductImage;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={1600}
      height={1600}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cx("h-full w-full object-contain", className)}
    />
  );
}
