/**
 * Centralized Storefront Configuration — MISSION: MONETIZE
 *
 * Edit values in this single file to update pricing, checkout links,
 * canonical domain, analytics tracking IDs, and legal entity details
 * across the entire website, metadata, and structured data.
 */

export const SITE_CONFIG = {
  // Brand Identity
  BRAND_NAME: "MISSION: MONETIZE",
  BRAND_TAGLINE: "BUILD YOUR GAME. BUILD YOUR BUSINESS.",
  BRAND_DESCRIPTION:
    "A modern independent educational brand exploring business opportunities around gaming, content creation and digital entrepreneurship.",

  // Product Identity
  PRODUCT_NAME: "THE GTA 6 MONEY PLAYBOOK",
  PRODUCT_SUBTITLE: "The Complete Creator & Business Toolkit",
  PRODUCT_VALUE_PROP: "7 Business Models. One Practical 30-Day Execution System.",
  PRODUCT_CAMPAIGN_MESSAGE:
    "DON'T JUST PLAY THE GAME. BUILD A BUSINESS AROUND THE OPPORTUNITY.",
  PRODUCT_FORMAT: "Digital PDF Ebook",
  PRODUCT_DELIVERY: "Instant download after successful Gumroad purchase",

  // Pricing — Edit here to match your exact Gumroad product price
  PRODUCT_PRICE_DISPLAY: "$49.99 USD",
  PRODUCT_PRICE_NUMERIC: "49.99",
  PRODUCT_CURRENCY: "USD",

  // Checkout — Exact Gumroad checkout URL used on every purchase CTA
  GUMROAD_CHECKOUT_URL:
    "https://themindly.gumroad.com/l/THEGTA6MONEYPLAYBOOK?wanted=true",

  // Domain & SEO
  // IMPORTANT: Set your production domain before launch (e.g., "https://missionmonetize.com")
  // Leave blank until your final domain is ready.
  CANONICAL_SITE_URL: "",

  // Analytics & Advertising IDs
  // Leave blank until your actual IDs are ready. Scripts will NOT load while blank.
  META_PIXEL_ID: "",
  GA4_MEASUREMENT_ID: "",

  // Contact & Copyright
  CONTACT_EMAIL: "zeraouiianass@gmail.com",
  REFUND_SUPPORT_EMAIL: "admin@toumitrading.org",
  REFUND_WINDOW_DAYS: 7,
  COPYRIGHT_YEAR: "2026",
  COPYRIGHT_OWNER: "Ziraoui Anas",

  // Legal Entity Placeholders — Review and confirm before launch
  LEGAL_ENTITY_NAME: "[OWNER / BUSINESS NAME — CONFIRM BEFORE LAUNCH]",
  LEGAL_BUSINESS_ADDRESS: "[REGISTERED BUSINESS ADDRESS — CONFIRM BEFORE LAUNCH]",
  LEGAL_GOVERNING_LAW: "[GOVERNING JURISDICTION — CONFIRM BEFORE LAUNCH]",
  LEGAL_REFUND_POLICY_NOTE:
    "7-Day Money-Back Guarantee — Email admin@toumitrading.org within 7 days of purchase for a full refund, no questions asked.",
} as const;
