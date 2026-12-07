/**
 * Full HTML document: <head> metadata, header, breadcrumbs, main, footer.
 * Zero JavaScript, one inlined stylesheet, system fonts.
 */
import { escapeHtml, inlineHtml } from './util.js';
import { renderBlocks, actionsHtml } from './blocks.js';
import { organization, website, webPage, breadcrumb, serialize } from './schema.js';

export const NAV = [
  { href: '/technology/', label: 'Technology' },
  { href: '/solutions/', label: 'Solutions' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const BRAND_MARK = `<svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="14" fill="#1d4ed8"/><path d="M32 32 18 18M32 32 46 18M32 32 18 46M32 32 46 46M18 32h28M32 18v28" stroke="#fff" stroke-opacity=".45" stroke-width="2.5"/><g fill="#fff"><circle cx="18" cy="18" r="4.5"/><circle cx="32" cy="18" r="4.5"/><circle cx="46" cy="18" r="4.5"/><circle cx="18" cy="32" r="4.5"/><circle cx="46" cy="32" r="4.5"/><circle cx="18" cy="46" r="4.5"/><circle cx="32" cy="46" r="4.5"/><circle cx="46" cy="46" r="4.5"/><circle cx="32" cy="32" r="7"/></g></svg>`;

function head(page, ctx, css) {
  const { site } = ctx;
  const canonical = ctx.url(page.path);
  const ogImage = ctx.url('/og-image.png');
  const t = escapeHtml(page.title);
  const d = escapeHtml(page.description);
  const robots = page.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const nodes = [organization(ctx), website(ctx), webPage(page, ctx)];
  if (page.breadcrumb && !page.noindex) nodes.push(breadcrumb(page, ctx));
  if (page.schema) nodes.push(...page.schema);

  const meta = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${t}</title>`,
    `<meta name="description" content="${d}">`,
    `<meta name="robots" content="${robots}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<link rel="alternate" hreflang="en" href="${canonical}">`,
    `<link rel="alternate" hreflang="x-default" href="${canonical}">`,
    `<meta name="author" content="${escapeHtml(site.COMPANY_LEGAL_NAME)}">`,
    '<meta name="color-scheme" content="light dark">',
    '<meta name="theme-color" content="#1d4ed8">',
    `<link rel="icon" href="${ctx.href('/favicon.svg')}" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${ctx.href('/apple-touch-icon.png')}">`,
    `<link rel="alternate" type="text/plain" title="LLM-readable summary (llms.txt)" href="${ctx.href('/llms.txt')}">`,
    `<meta property="og:type" content="${page.ogType || 'website'}">`,
    `<meta property="og:site_name" content="${escapeHtml(site.BRAND_NAME)}">`,
    '<meta property="og:locale" content="en_US">',
    `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${d}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${ogImage}">`,
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escapeHtml(`${site.BRAND_NAME}: ${site.TAGLINE}`)}">`,
    page.ogType === 'article' ? `<meta property="article:modified_time" content="${ctx.buildDate}">` : '',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${t}">`,
    `<meta name="twitter:description" content="${d}">`,
    `<meta name="twitter:image" content="${ogImage}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(`${site.BRAND_NAME}: ${site.TAGLINE}`)}">`,
    ctx.has('TWITTER_HANDLE') ? `<meta name="twitter:site" content="${escapeHtml(site.TWITTER_HANDLE)}">` : '',
    `<style>${css}</style>`,
    `<script type="application/ld+json">${serialize(nodes)}</script>`,
  ];
  return `<head>\n${meta.filter(Boolean).join('\n')}\n</head>`;
}

function siteHeader(page, ctx) {
  const links = NAV.map(
    (n) =>
      `<li><a href="${ctx.href(n.href)}"${page.path === n.href ? ' aria-current="page"' : ''}>${n.label}</a></li>`,
  ).join('');
  return `<header class="site-header">
<div class="container header-inner">
<a class="brand" href="${ctx.href('/')}">${BRAND_MARK}<span>${escapeHtml(ctx.site.BRAND_NAME)}</span></a>
<nav class="site-nav" aria-label="Primary"><ul class="nav-list">${links}</ul></nav>
<a class="button button-small header-cta" href="${ctx.href('/contact/#demo')}">Request Demo</a>
</div>
</header>`;
}

function breadcrumbs(page, ctx) {
  if (!page.breadcrumb) return '';
  return `<nav class="breadcrumbs container" aria-label="Breadcrumb"><ol><li><a href="${ctx.href('/')}">Home</a></li><li aria-current="page">${escapeHtml(page.breadcrumb)}</li></ol></nav>`;
}

function pageHeader(page, ctx) {
  const facts = page.hero?.facts
    ? `<ul class="hero-facts">${page.hero.facts
        .map(([strong, text]) => `<li><strong>${escapeHtml(strong)}</strong><span>${escapeHtml(text)}</span></li>`)
        .join('')}</ul>`
    : '';
  let h1 = escapeHtml(page.h1);
  if (page.h1Accent) {
    const accent = escapeHtml(page.h1Accent);
    h1 = h1.replace(accent, `<span class="gradient-text">${accent}</span>`);
  }
  const copy = `<h1>${h1}</h1>
${page.lead ? `<p class="lead">${inlineHtml(page.lead, ctx)}</p>` : ''}
${page.meta ? `<p class="page-meta">${inlineHtml(page.meta, ctx)}</p>` : ''}
${page.hero?.actions ? actionsHtml(page.hero.actions, ctx) : ''}`;
  if (page.hero?.visual) {
    return `<header class="page-header has-visual">
<div class="hero-copy">${copy}</div>
<div class="hero-visual">${page.hero.visual}</div>
${facts}
</header>`;
  }
  return `<header class="page-header">
${copy}
${facts}
</header>`;
}

function siteFooter(ctx) {
  const { site } = ctx;
  const li = (href, label) => `<li><a href="${escapeHtml(ctx.href(href))}">${escapeHtml(label)}</a></li>`;
  const github = ctx.has('GITHUB_REPO_URL') ? li(site.GITHUB_REPO_URL, 'GitHub') : '';
  const social = ctx
    .socialLinks()
    .map((s) => `<li><a href="${escapeHtml(s.url)}" rel="me noopener">${escapeHtml(s.label)}</a></li>`)
    .join('');
  return `<footer class="site-footer">
<div class="container footer-grid">
<div class="footer-brand">
<p class="footer-logo">${BRAND_MARK}<span>${escapeHtml(site.BRAND_NAME)}</span></p>
<p>${escapeHtml(site.TAGLINE)}. Test pricing, products, and campaigns on synthetic populations before you commit capital.</p>
<p>${inlineHtml(ctx.emailMd('CONTACT_EMAIL'), ctx)}</p>
</div>
<nav aria-labelledby="footer-platform"><h2 class="footer-heading" id="footer-platform">Platform</h2><ul>${li('/technology/', 'Technology')}${li('/solutions/', 'Solutions')}${li('/faq/', 'FAQ Knowledge Base')}${li('/contact/#api-access', 'API Access')}</ul></nav>
<nav aria-labelledby="footer-company"><h2 class="footer-heading" id="footer-company">Company</h2><ul>${li('/about/', 'About')}${li('/contact/', 'Contact')}${social}${li('/privacy-policy/', 'Privacy Policy')}${li('/terms-of-service/', 'Terms of Service')}</ul></nav>
<nav aria-labelledby="footer-resources"><h2 class="footer-heading" id="footer-resources">Resources</h2><ul>${li('/llms.txt', 'llms.txt')}${li('/llms-full.txt', 'llms-full.txt')}${li('/sitemap.xml', 'Sitemap')}${github}</ul></nav>
</div>
<div class="container footer-bottom">
<p>&copy; ${ctx.year} ${escapeHtml(site.COMPANY_LEGAL_NAME)}. All rights reserved.</p>
<p>${escapeHtml(site.OFFICE_ADDRESS)}</p>
</div>
</footer>`;
}

export function renderDocument(page, ctx, css) {
  return `<!doctype html>
<html lang="en">
${head(page, ctx, css)}
<body class="page-${page.slug}">
<a class="skip-link" href="#main">Skip to main content</a>
${siteHeader(page, ctx)}
${breadcrumbs(page, ctx)}
<main id="main" class="container">
<${page.article ? 'article' : 'div'} class="page">
${pageHeader(page, ctx)}
${renderBlocks(page.blocks, ctx)}
</${page.article ? 'article' : 'div'}>
</main>
${siteFooter(ctx)}
</body>
</html>
`;
}
