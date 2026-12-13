import { productsInSection } from "../data/catalog-query.ts";

export function sitemapPaths(): string[] {
  return [
    "/",
    "/platforms",
    ...productsInSection("platforms").map((product) => `/platforms/${product.slug}`),
    "/about",
    "/custom",
    "/quote",
    "/contact",
  ];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildSitemapXml(origin: string): string {
  const base = origin.replace(/\/$/, "");
  const body = sitemapPaths()
    .map((path) => `  <url><loc>${escapeXml(base + path)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
