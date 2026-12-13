import { catalogQuoteOption } from "./catalog-filter.ts";
import { CATALOG_PRODUCTS } from "./catalog-products.ts";
import type { CatalogProduct, CatalogSection } from "./catalog-types.ts";

export function productsInSection(section: CatalogSection): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter((product) => product.section === section);
}

export function productBySlug(slug: string | undefined): CatalogProduct | undefined {
  if (!slug) return undefined;
  const key = slug.trim().toLowerCase();
  return CATALOG_PRODUCTS.find((product) => product.slug.toLowerCase() === key);
}

export function quoteOptionForSlug(slug: string): string {
  const product = productBySlug(slug);
  return product ? catalogQuoteOption(product) : "";
}
