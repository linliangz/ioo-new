import { resolveCatalogImage, type CatalogImageKind } from "@/lib/catalogImages";

interface Props {
  src?: string | null;
  alt: string;
  kind?: CatalogImageKind;
  className?: string;
  aspect?: "square" | "video" | "auto";
  loading?: "lazy" | "eager";
}

/**
 * Unified catalog image component. Never leaves a broken image — falls back
 * to a clean IOO category thumbnail when no imageUrl is provided.
 */
export function CatalogImage({
  src,
  alt,
  kind = "generic",
  className,
  aspect = "square",
  loading = "lazy",
}: Props) {
  const resolved = resolveCatalogImage(src, kind);
  const aspectClass =
    aspect === "square"
      ? "aspect-square"
      : aspect === "video"
      ? "aspect-video"
      : "";
  return (
    <div
      className={`overflow-hidden rounded border border-border bg-surface ${className ?? ""}`}
    >
      <img
        src={resolved}
        alt={alt}
        loading={loading}
        width={1024}
        height={1024}
        className={`w-full object-cover ${aspectClass}`}
      />
    </div>
  );
}
