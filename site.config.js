/**
 * ============================================================================
 *  JTC Systems — CENTRALIZED SITE CONFIGURATION
 * ============================================================================
 *  This is the ONLY file you need to edit to update contact details, the
 *  production domain, and repository links. Every page, JSON-LD block,
 *  robots.txt, sitemap.xml, llms.txt and llms-full.txt reads from here.
 *
 *  Placeholder convention:
 *    Values wrapped in [SQUARE_BRACKETS] are placeholders. The build renders
 *    them visibly on pages (so nothing is silently missing), OMITS them from
 *    structured data (so JSON-LD stays valid), and prints a warning listing
 *    every placeholder that still needs a real value.
 *
 *  After editing:  npm run check   (build + validate)
 * ============================================================================
 */
export const SITE_CONFIG = {
  // --- Identity -------------------------------------------------------------
  COMPANY_LEGAL_NAME: "JTC Systems",
  BRAND_NAME: "JTC Systems",
  TAGLINE: "Predictive Intelligence & Multi-Agent Behavioral Simulation Platform",

  // --- Domain ---------------------------------------------------------------
  // Production origin with protocol and no trailing slash. Used for canonical
  // URLs, Open Graph, sitemap.xml, robots.txt, llms.txt and JSON-LD.
  // Can be overridden at build time with the SITE_URL environment variable.
  DOMAIN_URL: "https://jtcsystems.online",

  // Sub-path when hosting under a folder (e.g. "/jtcsystems" for a GitHub
  // Pages project site). Leave "" for a root/custom domain.
  // Can be overridden at build time with the BASE_PATH environment variable.
  BASE_PATH: "",

  // --- Contact --------------------------------------------------------------
  // General, info and sales inbox (footer, contact form fallback, JSON-LD,
  // security.txt).
  CONTACT_EMAIL: "info@jtcsystems.online",
  // Founder's direct address (contact and about pages).
  FOUNDER_EMAIL: "shoaib@jtcsystems.online",
  // Customer support inbox (contact and about pages, JSON-LD contactPoint).
  SUPPORT_EMAIL: "support@jtcsystems.online",
  PHONE_NUMBER: "+9231718192021",
  // Full address as displayed on the site.
  OFFICE_ADDRESS: "Mall Road, Lahore 54000, Pakistan",
  // The same address split into parts for JSON-LD PostalAddress (local SEO).
  // Leave any part "" to omit it.
  ADDRESS_STREET: "Mall Road",
  ADDRESS_LOCALITY: "Lahore",
  ADDRESS_REGION: "Punjab",
  ADDRESS_POSTAL_CODE: "54000",
  ADDRESS_COUNTRY: "PK", // ISO 3166-1 alpha-2

  // --- Code & profiles ------------------------------------------------------
  GITHUB_REPO_URL: "https://github.com/shoaib0381/jtcsystems",
  // Official company profiles. Used for Organization.sameAs (JSON-LD), the
  // footer, the contact and about pages, and llms.txt. Add more as needed,
  // e.g. "https://x.com/yourhandle".
  SOCIAL_PROFILES: ["https://www.linkedin.com/company/jtc-systems/"],
  // X/Twitter handle including "@", e.g. "@jtcsystems". Leave "" to omit.
  TWITTER_HANDLE: "",

  // --- Demo request form ----------------------------------------------------
  // POST endpoint from a form service (Formspree, Basin, HubSpot, Netlify
  // Forms, your own API). Leave "" to fall back to a mailto: CONTACT_EMAIL.
  DEMO_FORM_ENDPOINT: "",

  // --- Legal ----------------------------------------------------------------
  // Governing law / jurisdiction for the Terms of Service, e.g.
  // "the State of Delaware, United States".
  GOVERNING_LAW: "Pakistan",
  // Effective date shown on the Privacy Policy and Terms (YYYY-MM-DD).
  LEGAL_EFFECTIVE_DATE: "2026-12-07",

  // --- Optional structured-data details -------------------------------------
  // Four-digit founding year for Organization.foundingDate. Leave "" to omit.
  FOUNDING_YEAR: "",
  // Date the site/technology article was first published (YYYY-MM-DD).
  LAUNCH_DATE: "2026-12-07",
  // Public list price for SoftwareApplication.offers. Leave "" for custom
  // enterprise pricing (no price is published; this is the honest default).
  OFFER_PRICE: "",
  OFFER_PRICE_CURRENCY: "USD",
};

export default SITE_CONFIG;
