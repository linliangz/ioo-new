/**
 * Centralized image resolver for the IOO catalog layer.
 *
 * All product / category / reference images are addressed through this module.
 * Callers pass an optional `imageUrl` (from structured catalog data) and get
 * back a usable src, or a clean IOO placeholder when nothing is set.
 *
 * This keeps UI components image-source-agnostic: swapping in real product
 * photos later means editing catalog data, never touching page components.
 */

import { CATEGORY_IMAGES, pickCategoryImage } from "./categoryImages";

export type CatalogImageKind =
  | "lighting"
  | "camera"
  | "lens"
  | "controller"
  | "generic";

// Kind → fallback (uses existing category thumbnails already in the bundle).
const KIND_FALLBACK: Record<CatalogImageKind, string> = {
  lighting: CATEGORY_IMAGES.bar,
  camera: CATEGORY_IMAGES.camera,
  lens: CATEGORY_IMAGES.lens,
  controller: CATEGORY_IMAGES.controller,
  generic: CATEGORY_IMAGES.bar,
};

/**
 * Resolve an image URL for a catalog entry. Priority:
 *   1. Explicit imageUrl from catalog data
 *   2. Kind-based fallback thumbnail
 *   3. Neutral bar thumbnail
 */
export function resolveCatalogImage(
  imageUrl: string | null | undefined,
  kind: CatalogImageKind = "generic",
): string {
  if (imageUrl && imageUrl.trim().length > 0) return imageUrl;
  return KIND_FALLBACK[kind] ?? KIND_FALLBACK.generic;
}

export { CATEGORY_IMAGES, pickCategoryImage };
