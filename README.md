# JTC Systems — Predictive Simulation Web Platform

The official website for **JTC Systems**, a Predictive Intelligence & Multi-Agent Behavioral Simulation Platform. JTC Systems builds synthetic populations of AI agents grounded in real-world data and runs counterfactual simulations that predict how consumers respond to pricing, products, packaging, and campaigns before businesses commit capital.

This repository is a **zero-dependency static site generator** written in plain Node.js. It outputs 100% static, fully crawlable HTML with **no client-side JavaScript**, so every word is visible to search engines and AI answer engines on first request.

---

## Features

### Technical SEO, AEO and GEO

- **`/llms.txt`**: a structured Markdown index following the llms.txt standard, with a summary, key facts, page links, FAQ categories and citation guidelines for AI models.
- **`/llms-full.txt`**: the full site content (every page, table and FAQ) as clean Markdown for one-pass LLM ingestion. It is generated from the same content source as the HTML, so it cannot drift.
- **`/robots.txt`** explicitly allows search engines and AI crawlers (Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, anthropic-ai, Google-Extended, PerplexityBot, Applebot-Extended, Bytespider, CCBot and more) and links to the sitemap.
- **`/sitemap.xml`** lists every indexable page with `<lastmod>`, `<changefreq>` and `<priority>`.
- **JSON-LD structured data**, linked by `@id` in one `@graph` per page:
  - `Organization`, `WebSite`, `WebPage` on every page
  - `SoftwareApplication` (with `applicationCategory`, `featureList`, `offers`) and a featured-question `FAQPage` on the homepage
  - `FAQPage` that mirrors all 105 visible Q&As on `/faq/`
  - `BreadcrumbList` on every subpage
  - `TechArticle` on `/technology/`
  - `AboutPage` / `ContactPage` page types where relevant
- **On-page:** exactly one `<h1>` per page, a logical `h2 → h3` hierarchy, semantic landmarks (`header`, `nav`, `main`, `article`, `section`, `footer`), unique titles (50–60 characters) and meta descriptions (145–158 characters), canonical URLs, Open Graph, Twitter Cards, and `hreflang="en"` / `x-default`.
- **105 FAQs** in 7 categories. Each one is an `<h3>` question followed by a direct `<p>` answer of 50–90 words, written for featured snippets and AI citation. Every question has a stable deep-link anchor.
- **Direct-answer summaries** directly under each page's `<h1>`, sized for snippet and LLM extraction.
- **Comparison tables** as real HTML `<table>` elements (JTC Systems vs. surveys vs. focus groups vs. A/B testing).

### Performance

- One small stylesheet, **inlined** at build time, so there is no render-blocking request.
- System font stack: no web-font downloads.
- No client JavaScript, no third-party requests, no external images. Diagrams are inline SVG.
- Static output that a CDN can cache anywhere.

### Accessibility

- A skip link, visible focus styles, labelled landmarks and navigation, and `aria-current` on the active page.
- High-contrast palette that works in both light and dark mode (`prefers-color-scheme`).
- Tables use `scope` headers and captions, and scrollable regions are keyboard-focusable.
- Inline SVGs have `role="img"` with a title and description, or are `aria-hidden` when decorative.
- Every form field has a label and an `autocomplete` hint.

### Quality gate

`npm run validate` fails the build when any of these is wrong: the `<h1>` count, title or description length, a missing canonical, OG, Twitter or hreflang tag, skipped heading levels, missing `alt`, duplicate IDs, invalid JSON-LD, missing schema types, broken internal links or anchors, FAQ count or per-category totals, FAQ answer word counts, FAQPage-versus-visible-content mismatches, sitemap coverage, robots.txt crawler coverage, or llms.txt / llms-full.txt completeness.

---

## Quick start

Requirements: **Node.js 18+**. There is nothing to install because the project has zero dependencies.

```bash
npm run check    # build dist/ and run every SEO / AEO / accessibility / link check
npm run serve    # serve dist/ at http://localhost:4173
npm run dev      # build, then serve
```

`npm run build` only generates `dist/`. `npm run validate` only checks an existing `dist/`.

---

## Directory structure

```
site.config.js            ← the ONE file to edit (domain, emails, phone, address, GitHub)
package.json
scripts/build.mjs         ← generates dist/
scripts/validate.mjs      ← SEO/AEO/accessibility/link checks (fails the build on errors)
scripts/serve.mjs         ← local static server
scripts/generate-images.ps1
src/lib/                  ← context, layout, blocks (HTML + Markdown renderer), schema (JSON-LD), seo-files
src/pages/                ← one module per page (home, technology, solutions, faq, about, contact, privacy-policy, terms-of-service, 404)
src/content/faqs.js + src/content/faqs/part1-3.js ← 105 FAQs in 7 categories
src/static/               ← styles.css, favicon.svg, og-image.png, logo.png, apple-touch-icon.png
dist/                     ← build output (gitignored)
```

Deployment configs: `vercel.json`, `netlify.toml`, `amplify.yml` and `.github/workflows/site.yml`.

---

## Updating contact details and domain (one file)

All contact details, domain and repository settings live in **`site.config.js`**. Every page, JSON-LD block, `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt` reads from it. Edit the file, then run `npm run check`.

| Key | Purpose |
| --- | --- |
| `COMPANY_LEGAL_NAME` | Legal entity name, used in legal pages, the footer and `Organization.legalName` |
| `BRAND_NAME` | Public brand name, used in the header, titles and `Organization.name` |
| `TAGLINE` | Category line, used in the footer, OG image alt text and `WebSite.description` |
| `DOMAIN_URL` | Production origin (`https://jtcsystems.online`), used for canonicals, OG, sitemap, robots, llms files and JSON-LD |
| `BASE_PATH` | Sub-path when hosting under a folder (e.g. `/jtcsystems`). Leave `""` for a root domain |
| `CONTACT_EMAIL` | General and sales inbox, used on contact/about pages, the footer, JSON-LD `contactPoint`, the form fallback and `security.txt` |
| `FOUNDER_EMAIL` | Founder contact, shown on the about and contact pages |
| `SUPPORT_EMAIL` | Customer support inbox, shown on the about and contact pages and as a `customer support` JSON-LD `contactPoint` |
| `PHONE_NUMBER` | Phone, shown on the contact and about pages and in JSON-LD `telephone` |
| `OFFICE_ADDRESS` | Registered or office address as displayed on the contact, about and legal pages and the footer |
| `ADDRESS_STREET`, `ADDRESS_LOCALITY`, `ADDRESS_REGION`, `ADDRESS_POSTAL_CODE`, `ADDRESS_COUNTRY` | The same address split into parts for the JSON-LD `PostalAddress` (country as a two-letter ISO code) |
| `GITHUB_REPO_URL` | Repository link, used in the footer and about page |
| `SOCIAL_PROFILES` | Array of official profile URLs (currently LinkedIn), used for `Organization.sameAs`, the footer, the contact and about pages, and `llms.txt` |
| `TWITTER_HANDLE` | `@handle`, used for `twitter:site` |
| `DEMO_FORM_ENDPOINT` | POST URL from a form service (Formspree, Basin, HubSpot, Netlify Forms, your API). When empty, the form falls back to `mailto:CONTACT_EMAIL` |
| `GOVERNING_LAW` | Jurisdiction clause in the Terms of Service |
| `LEGAL_EFFECTIVE_DATE` | Effective date shown on the Privacy Policy and Terms (`YYYY-MM-DD`) |
| `FOUNDING_YEAR` | Optional `Organization.foundingDate` |
| `LAUNCH_DATE` | `TechArticle.datePublished` |
| `OFFER_PRICE` / `OFFER_PRICE_CURRENCY` | Optional public price for `SoftwareApplication.offers`. Leave empty for custom enterprise pricing |

**Placeholder convention.** Values in square brackets, such as `"[CONTACT_EMAIL_PLACEHOLDER]"`, are placeholders. They:

1. render **visibly** on the pages, so nothing is silently missing;
2. are **left out** of JSON-LD, so structured data stays valid;
3. are **listed as warnings** at the end of every build.

**Environment overrides.** `SITE_URL` overrides `DOMAIN_URL` and `BASE_PATH` overrides `BASE_PATH` at build time. Use these for preview deployments without editing the config:

```bash
SITE_URL=https://shoaib0381.github.io/jtcsystems BASE_PATH=/jtcsystems npm run check
```

---

## Editing content

- **Pages** are plain ES modules in `src/pages/`. Each one exports `(ctx) => page` with `path`, `title`, `description`, `h1`, `lead` (the direct-answer summary), optional `schema` nodes, and an array of `blocks`.
- **Blocks** are rendered both to semantic HTML and to Markdown for `llms-full.txt`. Available types:
  - paragraph (a string or `{p}`), `{h2, id}` (opens a `<section>`), `{h3}`
  - `{ul}`, `{ol}`, `{dl}`
  - `{table}` (caption + header + rows)
  - `{cards}`, `{steps}`, `{split}`
  - `{figure}` (inline SVG + caption + text alternative)
  - `{code}`, `{faqs}`, `{actions}`, `{toc}`, `{cta}`
  - raw `{html, md}`
- **Inline syntax** inside any text: `**bold**`, `` `code` ``, and `[link text](/path/)`. Root-relative links get `BASE_PATH` added automatically, and become absolute URLs in `llms-full.txt`.
- **FAQs** live in `src/content/faqs.js` and `src/content/faqs/part1-3.js`. Rules (enforced by the validator):
  - Questions are natural-language prompts ending in `?` and are unique.
  - Answers are direct, factual, and **50–90 words**.
  - Each FAQ renders as an `<h3>` question followed immediately by a `<p>` answer.
  - Anchor IDs come from the question text (e.g. `/faq/#what-is-jtc-systems`). Renaming a question changes its anchor, so update any links to it.
- **Images:** `scripts/generate-images.ps1` (Windows PowerShell + System.Drawing) regenerates `og-image.png`, `logo.png` and `apple-touch-icon.png`. You can also replace those files with your own at the same dimensions (1200×630, 512×512, 180×180).

---

## Deployment

Every platform uses the same settings: **build command** `npm run build` (or `npm run check` to also run validation), **output directory** `dist`, **Node** 18+. There is no install step.

### Vercel
Import the repository. `vercel.json` already sets the build command, the output directory, `trailingSlash: true`, security headers, cache rules and `text/plain` content types for the llms files. Add your custom domain under Project → Settings → Domains.

### Netlify
Import the repository. `netlify.toml` sets the build, publish directory, Node version and headers. Add the domain under Site configuration → Domain management.

### AWS Amplify Hosting
Connect the repository. `amplify.yml` runs `npm run check` and publishes `dist`. Amplify reads security headers from its console (Hosting → Custom headers): copy the header values from `netlify.toml`. Add the domain under Hosting → Custom domains.

### GitHub Pages
1. Go to Repository → **Settings → Pages** and set **Source = GitHub Actions**.
2. Go to **Settings → Secrets and variables → Actions → Variables** and add `DEPLOY_GITHUB_PAGES` = `true`.
3. For a project site such as `https://<user>.github.io/jtcsystems` before your domain is live, also add `SITE_URL` = `https://<user>.github.io/jtcsystems` and `BASE_PATH` = `/jtcsystems`. Remove both once the custom domain is set.
4. For a custom domain, set it in **Settings → Pages → Custom domain** and point DNS at GitHub Pages.

`.github/workflows/site.yml` builds and validates on every push and pull request. It deploys only when `DEPLOY_GITHUB_PAGES` is `true`. GitHub Pages cannot set custom response headers.

### Cloudflare Pages
Use framework preset *None*, build command `npm run build`, output directory `dist`, and environment variable `NODE_VERSION=20`. To add security headers, create a `_headers` file using the values from `netlify.toml`.

### Any static host / Amazon S3 + CloudFront
Run `npm run build` and upload the contents of `dist/`. Pages are directory indexes (`/technology/index.html`), so enable index documents. On CloudFront with an S3 REST origin, add a viewer-request function that appends `index.html` to paths ending in `/`.

---

## Pre-launch checklist

- [x] Set `DOMAIN_URL` to the production domain (`https://jtcsystems.online`) and the info, support and founder emails.
- [x] Set `PHONE_NUMBER`, `OFFICE_ADDRESS` and `GOVERNING_LAW`. The build prints any placeholder that remains.
- [ ] Set `DEMO_FORM_ENDPOINT` so demo requests reach a real inbox or CRM.
- [ ] Have qualified counsel review the **Privacy Policy** and **Terms of Service** for your entity, jurisdiction and actual data practices.
- [ ] Confirm that the technology and architecture descriptions (Claude API usage, AWS services, API endpoints, security controls) match what is actually deployed, and update the page copy if anything differs.
- [ ] Verify the domain in **Google Search Console** and **Bing Webmaster Tools**, and submit `https://<domain>/sitemap.xml`.
- [ ] Test the homepage, `/faq/` and `/technology/` in Google's **Rich Results Test** and the **Schema.org validator**.
- [ ] Run **PageSpeed Insights** / Lighthouse against the live URL.
- [ ] Check that `https://<domain>/llms.txt`, `/llms-full.txt` and `/robots.txt` are served as plain text.

---

## Startup program readiness (AWS Activate, Anthropic startup programs)

Reviewers typically check that a startup is real, reachable and building on the platform it is applying to. This site gives them:

- **Legal pages:** a published Privacy Policy (zero-PII synthetic data grounding, GDPR and CCPA rights, enterprise data isolation, subprocessors, retention) and Terms of Service.
- **Architecture page:** `/technology/` describes the multi-agent simulation engine, the Claude-based agent orchestration, and the AWS reference architecture (S3, ECS/EC2, Lambda, RDS for PostgreSQL, API Gateway, IAM/KMS/CloudWatch/VPC).
- **API section:** an enterprise REST API overview with core resources and an example request.
- **Company information:** legal name, domain, contact and founder email, phone and address on the about and contact pages, plus matching `Organization` structured data.

**Before you apply**, every placeholder must hold a real value. Reviewers commonly reject applications with placeholder contact details, a missing business email on the company domain, or a site that isn't reachable on its own domain. Use an email address on your production domain (e.g. `founders@yourdomain`) where you can.

---

## License

Proprietary. © JTC Systems. All rights reserved. No license is granted to copy, modify or distribute this code or content without written permission.
