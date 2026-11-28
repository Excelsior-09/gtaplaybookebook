import type { APIRoute } from "astro";
import { SITE_CONFIG } from "../config/site";

const ROUTES = [
  { path: "/", priority: "1.0" },
  { path: "/contact", priority: "0.6" },
  { path: "/privacy-policy", priority: "0.4" },
  { path: "/terms-of-use", priority: "0.4" },
  { path: "/disclaimer", priority: "0.4" },
  { path: "/refund-policy", priority: "0.4" },
];

export const GET: APIRoute = () => {
  const configuredBase = SITE_CONFIG.CANONICAL_SITE_URL.trim().replace(/\/+$/, "");
  const baseUrl = configuredBase || "https://YOUR-PRODUCTION-DOMAIN.com";

  const urls = ROUTES.map(
    (r) => `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <priority>${r.priority}</priority>
  </url>`
  ).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Configure CANONICAL_SITE_URL in src/config/site.ts before production deployment -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
