/** Public URLs for sitemap.xml. Checkout and cart are intentionally absent. */
export const STATIC_SITEMAP_PATHS = [
  "/",
  "/products",
  "/vision-test-platform",
  "/lighting",
  "/cameras",
  "/lenses",
  "/mounting",
  "/smart-camera-lighting",
  "/optical-accessories",
  "/data-services",
  "/selector",
  "/resources",
  "/lighting-guide",
  "/applications",
  "/about",
  "/contact",
  "/quote",
  "/account",
] as const;

export function buildSitemapXml(
  origin: string,
  extra: { seriesSlugs: string[]; applicationSlugs: string[] },
): string {
  const base = origin.replace(/\/$/, "");
  const paths = [
    ...STATIC_SITEMAP_PATHS,
    ...extra.seriesSlugs.filter(Boolean).map((slug) => `/products/${encodeURIComponent(slug)}`),
    ...extra.applicationSlugs
      .filter(Boolean)
      .map((slug) => `/applications/${encodeURIComponent(slug)}`),
  ];
  const urls = [...new Set(paths)];
  const body = urls.map((path) => `  <url><loc>${base}${path}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
