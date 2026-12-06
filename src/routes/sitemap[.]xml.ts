import { createFileRoute } from "@tanstack/react-router";
import { getApplications, getProductSeries } from "@/lib/ioo-api";
import { buildSitemapXml } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const origin = `${url.protocol}//${url.host}`;
        const [series, applications] = await Promise.all([getProductSeries(), getApplications()]);
        const xml = buildSitemapXml(origin, {
          seriesSlugs: series.map((item) => item.slug),
          applicationSlugs: applications.map((item) => item.slug),
        });
        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
