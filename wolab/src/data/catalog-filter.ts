import type { CatalogProduct, CatalogTagGroup } from "./catalog-types.ts";

export const FACET_GROUPS: Array<{
  key: CatalogTagGroup;
  param: "sensor" | "part" | "motion" | "component";
  label: string;
  values: string[];
}> = [
  {
    key: "platform",
    param: "sensor",
    label: "Sensor / Application",
    values: [
      "2D Area-Scan Platform",
      "2D Line-Scan Platform",
      "3D Point Laser",
      "3D Line Laser Platform",
      "Confocal Point Sensor Platform",
      "Robot Cell",
      "Custom Automation Equipment",
      "Custom Demo Stand",
    ],
  },
  {
    key: "object",
    param: "part",
    label: "Part Type",
    values: ["Flat Parts", "Cylindrical Parts"],
  },
  {
    key: "motion",
    param: "motion",
    label: "Motion",
    values: ["Linear (1-axis)", "XY (2-axis)", "XYZ (3-axis)", "UVW Alignment", "5-Axis"],
  },
  {
    key: "parts",
    param: "component",
    label: "Components",
    values: ["Rotary Stage", "Mounts", "Motion Modules & Parts"],
  },
];

export type FilterSelection = Record<CatalogTagGroup, string[]>;

export const EMPTY_FILTERS: FilterSelection = {
  platform: [],
  object: [],
  motion: [],
  parts: [],
};

export function catalogQuoteOption(product: CatalogProduct): string {
  return product.model ? `${product.model} — ${product.name}` : product.name;
}

/** A product matches when every active group has at least one selected tag. */
export function productMatches(product: CatalogProduct, selection: FilterSelection): boolean {
  for (const group of FACET_GROUPS) {
    const wanted = selection[group.key];
    if (wanted.length === 0) continue;
    const tags = product.tags[group.key];
    if (!wanted.some((value) => tags.includes(value))) return false;
  }
  return true;
}

export function filterProducts(products: CatalogProduct[], selection: FilterSelection): CatalogProduct[] {
  return products.filter((product) => productMatches(product, selection));
}

/** Counts ignore the current group's own selection, so OR choices stay visible. */
export function facetCounts(
  products: CatalogProduct[],
  selection: FilterSelection,
  key: CatalogTagGroup,
): Map<string, number> {
  const others: FilterSelection = { ...selection, [key]: [] };
  const base = filterProducts(products, others);
  const group = FACET_GROUPS.find((item) => item.key === key);
  const counts = new Map<string, number>();
  for (const value of group?.values ?? []) {
    counts.set(value, base.filter((product) => product.tags[key].includes(value)).length);
  }
  return counts;
}

export type FacetRow = {
  value: string;
  count: number;
  disabled: boolean;
};

/** Values with no products in the full set are omitted. A zero caused by other filters stays, disabled. */
export function facetRows(
  products: CatalogProduct[],
  selection: FilterSelection,
  key: CatalogTagGroup,
): FacetRow[] {
  const baseline = facetCounts(products, EMPTY_FILTERS, key);
  const current = facetCounts(products, selection, key);
  const group = FACET_GROUPS.find((item) => item.key === key);
  const rows: FacetRow[] = [];
  for (const value of group?.values ?? []) {
    if ((baseline.get(value) ?? 0) === 0) continue;
    const count = current.get(value) ?? 0;
    rows.push({ value, count, disabled: count === 0 });
  }
  return rows;
}

function splitParam(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item) => splitParam(item));
  }
  if (typeof value !== "string") return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseFilters(search: Record<string, unknown>): FilterSelection {
  const selection: FilterSelection = { ...EMPTY_FILTERS, platform: [], object: [], motion: [], parts: [] };
  for (const group of FACET_GROUPS) {
    const allowed = new Set(group.values);
    selection[group.key] = splitParam(search[group.param]).filter((value) => allowed.has(value));
  }
  return selection;
}

export function filtersToSearch(selection: FilterSelection): {
  sensor?: string;
  part?: string;
  motion?: string;
  component?: string;
} {
  const search: { sensor?: string; part?: string; motion?: string; component?: string } = {};
  for (const group of FACET_GROUPS) {
    const values = selection[group.key];
    if (values.length > 0) search[group.param] = values.join(",");
  }
  return search;
}

export function toggleFilter(selection: FilterSelection, key: CatalogTagGroup, value: string): FilterSelection {
  const current = selection[key];
  const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
  return { ...selection, [key]: next };
}

export function activeFilterChips(selection: FilterSelection): Array<{ key: CatalogTagGroup; value: string }> {
  const chips: Array<{ key: CatalogTagGroup; value: string }> = [];
  for (const group of FACET_GROUPS) {
    for (const value of selection[group.key]) chips.push({ key: group.key, value });
  }
  return chips;
}
