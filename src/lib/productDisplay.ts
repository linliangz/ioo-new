/**
 * IOO product display helpers.
 *
 * The catalog view exposes a synthetic key `public_series_code` shaped like
 * `IOO-LGT-XXXXXXXX` (8 uppercase hex chars). That value is an internal
 * routing key only and must NEVER be the primary customer-facing label.
 *
 * This module derives human-readable model / title strings from whichever
 * descriptive fields are available on the row, with a deterministic
 * fallback chain.
 */

import { mapToCanonicalFamily } from "./lightingFamily";
import { getBarDisplayName } from "./barFamily";

const SYNTHETIC_RE = /^IOO-LGT-[A-F0-9]{8}$/i;
// Generic opaque-id guard: long all-caps hex blobs, UUID-ish strings.
const OPAQUE_HEX_RE = /^[A-F0-9]{8,}$/i;
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isSyntheticId(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const v = value.trim();
  if (!v) return false;
  return SYNTHETIC_RE.test(v) || UUID_RE.test(v) || OPAQUE_HEX_RE.test(v);
}

function pick(obj: Record<string, unknown>, ...keys: string[]): string {
  for (const k of keys) {
    const raw = obj[k];
    if (typeof raw !== "string") continue;
    const v = raw.trim();
    if (!v) continue;
    if (isSyntheticId(v)) continue;
    return v;
  }
  return "";
}

export type ProductLike = Record<string, unknown>;

/**
 * Human-readable model / code line shown under the title.
 * Falls back through real fields; never returns a synthetic hash.
 */
export function getDisplayModel(product: ProductLike): string {
  const direct = pick(
    product,
    "model_number",
    "public_model_number",
    "model_code",
    "series_code",
    "sku",
  );
  if (direct) return direct;

  const seriesCode = pick(product, "series_code");
  const variant = pick(product, "variant", "variant_code", "model_variant");
  if (seriesCode && variant) return `${seriesCode}-${variant}`;

  // Prefer mapped public Bar family name over a generic "IOO Bar Series" label.
  const slug = typeof product.slug === "string" ? product.slug : "";
  const barName = getBarDisplayName(slug);
  if (barName) return barName;

  const namey = pick(product, "series_name", "name_en", "public_name");
  if (namey) return `IOO ${namey}`;

  const family =
    mapToCanonicalFamily(
      product.geometry as string | null | undefined,
      product.illumination_type as string | null | undefined,
      product.subcategory as string | null | undefined,
    ) ?? "Lighting";
  return `IOO ${family} Light`;
}

/**
 * Primary card / page title.
 */
export function getDisplayTitle(product: ProductLike): string {
  const slug = typeof product.slug === "string" ? product.slug : "";
  const barName = getBarDisplayName(slug);
  if (barName) return barName;

  const name = pick(product, "name_en", "series_name", "public_name");
  if (name) {
    const model = pick(product, "model_number", "public_model_number");
    const seriesName = pick(product, "series_name");
    if (seriesName && model && !name.includes(model)) {
      return `${seriesName} ${model}`;
    }
    return name;
  }

  const family =
    mapToCanonicalFamily(
      product.geometry as string | null | undefined,
      product.illumination_type as string | null | undefined,
      product.subcategory as string | null | undefined,
    ) ?? "Lighting";
  return `IOO ${family} Series`;
}

/**
 * Internal/stable routing key. Synthetic ids are fine here — never rendered.
 */
export function getInternalKey(product: ProductLike): string {
  const id = product.id ?? product.slug ?? product.public_series_code;
  return typeof id === "string" ? id : String(id ?? "");
}

/**
 * Dev-only diagnostic. Returns a one-shot summary of synthetic vs resolved
 * display values for a fetched product list.
 */
export function auditDisplayMapping(products: ProductLike[]): {
  total: number;
  synthetic_ids: number;
  resolved_display: number;
  unresolved: number;
} {
  let synth = 0;
  let resolved = 0;
  let unresolved = 0;
  for (const p of products) {
    const code = p.public_series_code;
    if (isSyntheticId(code)) synth += 1;
    const model = getDisplayModel(p);
    const title = getDisplayTitle(p);
    if (isSyntheticId(model) || isSyntheticId(title)) unresolved += 1;
    else resolved += 1;
  }
  return {
    total: products.length,
    synthetic_ids: synth,
    resolved_display: resolved,
    unresolved,
  };
}
