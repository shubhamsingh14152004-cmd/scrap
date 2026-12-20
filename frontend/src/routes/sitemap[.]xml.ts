import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const paths = [
  "/",
  "/pricing",
  "/request-pickup",
  "/about",
  "/contact",
  "/scrap-pickup",
  "/e-waste-recycling",
  "/paper-scrap",
  "/plastic-scrap",
  "/metal-scrap",
  "/old-appliance-scrap",
  "/old-furniture-scrap",
  "/scrap-collection",
  "/locations/mumbai",
  "/locations/andheri",
  "/locations/bandra",
  "/locations/borivali",
  "/locations/powai",
  "/locations/malad",
  "/blog",
  "/blog/how-to-sell-scrap-online-in-mumbai",
  "/blog/doorstep-scrap-pickup-how-it-works",
  "/blog/how-to-recycle-e-waste-responsibly-mumbai",
  "/blog/scrap-pickup-vs-traditional-kabadiwala",
  "/blog/how-scrap-prices-are-determined",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = paths.map((path) => `  <url><loc>https://scrapbuddy.org${path}</loc></url>`);
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          '</urlset>',
        ].join("\n");
        return new Response(xml, { headers: {
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
        } });
      },
    },
  },
});
