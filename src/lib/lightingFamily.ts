/**
 * IOO canonical lighting family mapping.
 * Shared between /lighting and /products routes.
 *
 * DB values for shape / illumination_type / subcategory are inconsistent
 * (mixed case, separators, supplier-style labels). This module normalizes
 * them to the 7 canonical UI families used across IOO surfaces.
 */

export type CanonicalFamily =
  | "Bar"
  | "Ring"
  | "Backlight"
  | "Coaxial"
  | "Dome"
  | "Spot"
  | "Custom";

export const CANONICAL_FAMILIES: CanonicalFamily[] = [
  "Bar",
  "Ring",
  "Backlight",
  "Coaxial",
  "Dome",
  "Spot",
  "Custom",
];

export function normalizeToken(input: unknown): string {
  if (input === null || input === undefined) return "";
  return String(input)
    .toLowerCase()
    .replace(/[-_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function includesAny(token: string, keywords: string[]): boolean {
  if (!token) return false;
  return keywords.some((k) => token.includes(k));
}

// Priority: Coaxial > Backlight > Dome > Spot > Ring > Bar > Custom
const RULES: Array<{ family: CanonicalFamily; keywords: string[] }> = [
  { family: "Coaxial", keywords: ["coaxial", "co axial", "coax", "on axis", "on-axis"] },
  {
    family: "Backlight",
    keywords: ["backlight", "back light", "line scan", "linescan", "telecentric back"],
  },
  { family: "Dome", keywords: ["dome", "diffuse dome", "flat dome", "arc dome", "half dome"] },
  { family: "Spot", keywords: ["spot", "spotlight", "point light", "focused"] },
  { family: "Ring", keywords: ["ring", "annular"] },
  { family: "Bar", keywords: ["bar", "linear", "line light", " line", "square bar"] },
];

export function mapToCanonicalFamily(
  shapeRaw: unknown,
  illumRaw: unknown,
  subcategoryRaw?: unknown,
): CanonicalFamily {
  const combined = [shapeRaw, illumRaw, subcategoryRaw]
    .map((v) => normalizeToken(v))
    .filter(Boolean)
    .join(" | ");

  if (!combined) return "Custom";

  for (const rule of RULES) {
    if (includesAny(combined, rule.keywords)) return rule.family;
  }
  return "Custom";
}

export interface FamilyMatchExplanation {
  family: CanonicalFamily;
  reason: string;
  inputs: { shape: string; illumination_type: string; subcategory: string };
}

export function explainFamilyMatch(
  shapeRaw: unknown,
  illumRaw: unknown,
  subcategoryRaw?: unknown,
): FamilyMatchExplanation {
  const inputs = {
    shape: normalizeToken(shapeRaw),
    illumination_type: normalizeToken(illumRaw),
    subcategory: normalizeToken(subcategoryRaw),
  };
  const combined = [inputs.shape, inputs.illumination_type, inputs.subcategory]
    .filter(Boolean)
    .join(" | ");
  for (const rule of RULES) {
    const hit = rule.keywords.find((k) => combined.includes(k));
    if (hit) return { family: rule.family, reason: `matched "${hit}"`, inputs };
  }
  return { family: "Custom", reason: "no rule matched", inputs };
}

/** Parse a URL `?illum=...` value into a canonical family, or null. */
export function parseCanonicalFamilyParam(input: unknown): CanonicalFamily | null {
  const tok = normalizeToken(input);
/**
 * Parse a URL `?illum=...` value into a canonical family.
 * - Exact canonical name (case-insensitive) → that family (including "Custom").
 * - Variant string that matches a keyword rule → mapped family.
 * - Unmappable or empty → null (caller should not prefilter).
 */
export function parseCanonicalFamilyParam(input: unknown): CanonicalFamily | null {
  const tok = normalizeToken(input);
  if (!tok) return null;
  for (const fam of CANONICAL_FAMILIES) {
    if (tok === fam.toLowerCase()) return fam;
  }
  const fam = mapToCanonicalFamily(tok, tok, tok);
  return fam === "Custom" ? null : fam;
}