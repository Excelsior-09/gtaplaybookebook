import { SITE_CONFIG } from "../config/site";
import { FAQ_ITEMS } from "../data/storefront";

/**
 * Resolves a canonical or asset URL against CANONICAL_SITE_URL when configured.
 * Returns null if no production domain is configured yet so we never invent a fake domain.
 */
export function resolveSiteUrl(path: string): string | null {
  const base = SITE_CONFIG.CANONICAL_SITE_URL.trim().replace(/\/+$/, "");
  if (!base) return null;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

/**
 * Generates accurate Schema.org Product JSON-LD.
 * - Includes only verified product details and configured price/currency.
 * - Does NOT invent aggregateRating, reviewCount, reviews, or fake discounts.
 */
export function buildProductJsonLd() {
  const imageUrl =
    resolveSiteUrl("/assets/img01-1400.webp") ?? "/assets/img01-1400.webp";
  const pageUrl = resolveSiteUrl("/") ?? undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${SITE_CONFIG.PRODUCT_NAME} — ${SITE_CONFIG.PRODUCT_SUBTITLE}`,
    description:
      "An independent educational PDF ebook exploring seven gaming creator business models—content creation, coaching, security research, digital products, affiliate marketing, freelance services, and community operations—paired with a 30-day execution framework.",
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.BRAND_NAME,
    },
    category: "Digital educational ebook",
    image: [imageUrl],
    ...(pageUrl ? { url: pageUrl } : {}),
    offers: {
      "@type": "Offer",
      url: SITE_CONFIG.GUMROAD_CHECKOUT_URL,
      price: SITE_CONFIG.PRODUCT_PRICE_NUMERIC,
      priceCurrency: SITE_CONFIG.PRODUCT_CURRENCY,
    },
  };
}

/**
 * Generates Schema.org FAQPage JSON-LD matching the visible HTML FAQ content.
 */
export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
