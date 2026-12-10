import { PLATFORMS } from "../data/catalog.ts";
import { LENSES } from "../data/lenses.ts";
import { TARGETS } from "../data/targets.ts";

export function sitemapPaths(): string[] {
  return [
    "/",
    "/platforms",
    ...PLATFORMS.map((platform) => `/platforms/${platform.code}`),
    "/lenses",
    ...LENSES.map((lens) => `/lenses/${lens.code}`),
    "/targets",
    ...TARGETS.map((target) => `/targets/${target.code}`),
    "/lighting",
    "/rewards",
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
