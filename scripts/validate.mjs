#!/usr/bin/env node
/**
 * Post-build validator. Fails (exit 1) on any SEO / AEO / GEO, accessibility,
 * structured-data or internal-link error. Run after `npm run build`.
 */
import { readFile, readdir, access } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext } from '../src/lib/context.js';
import { categories, allFaqs, EXPECTED_COUNTS } from '../src/content/faqs.js';
import { decodeEntities, wordCount } from '../src/lib/util.js';
import { CRAWLERS } from '../src/lib/seo-files.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ctx = createContext();
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const exists = (p) => access(p).then(() => true, () => false);
const stripTags = (html) => decodeEntities(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

// ------------------------------------------------------------ load pages
const files = await walk(dist).catch(() => {
  console.error('✗ dist/ not found. Run `npm run build` first.');
  process.exit(1);
});
const relFiles = new Set(files.map((f) => relative(dist, f).split(sep).join('/')));
const pages = new Map();
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const rel = relative(dist, f).split(sep).join('/');
  const urlPath = rel === 'index.html' ? '/' : rel.endsWith('/index.html') ? `/${rel.slice(0, -10)}` : `/${rel}`;
  const html = await readFile(f, 'utf8');
  const idList = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  pages.set(urlPath, { rel, html, ids: new Set(idList), idList });
}

// ------------------------------------------------------------ per-page checks
const REQUIRED_HEAD = [
  ['<html lang="en">', 'lang="en"'],
  ['<meta charset="utf-8">', 'charset'],
  ['name="viewport"', 'viewport'],
  ['rel="canonical"', 'canonical'],
  ['hreflang="en"', 'hreflang en'],
  ['hreflang="x-default"', 'hreflang x-default'],
  ['property="og:title"', 'og:title'],
  ['property="og:description"', 'og:description'],
  ['property="og:url"', 'og:url'],
  ['property="og:image"', 'og:image'],
  ['name="twitter:card"', 'twitter:card'],
  ['<main id="main"', '<main>'],
  ['<header class="site-header"', '<header>'],
  ['<footer class="site-footer"', '<footer>'],
];

const schemaTypesByPage = new Map();
const faqSchemaByPage = new Map();

for (const [path, page] of pages) {
  const { html, rel } = page;
  const noindex = /<meta name="robots" content="noindex/.test(html);

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(`${rel}: expected exactly 1 <h1>, found ${h1}`);

  const title = decodeEntities((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decodeEntities((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) fail(`${rel}: missing <title>`);
  if (!desc) fail(`${rel}: missing meta description`);
  if (!noindex) {
    if (title.length < 50 || title.length > 60) fail(`${rel}: <title> is ${title.length} chars (need 50–60): "${title}"`);
    if (desc.length < 145 || desc.length > 158) fail(`${rel}: meta description is ${desc.length} chars (need 145–158)`);
  }
  for (const [needle, label] of REQUIRED_HEAD) if (!html.includes(needle)) fail(`${rel}: missing ${label}`);

  // Heading hierarchy: starts at h1, never skips a level going down.
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  if (levels[0] !== 1) fail(`${rel}: first heading is h${levels[0]}, expected h1`);
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) fail(`${rel}: heading jumps from h${levels[i - 1]} to h${levels[i]}`);
  }

  // Duplicate ids.
  const seen = new Set();
  for (const id of page.idList) {
    if (seen.has(id)) fail(`${rel}: duplicate id="${id}"`);
    seen.add(id);
  }

  // Images and SVG accessibility.
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(tag)) fail(`${rel}: <img> without alt`);
  for (const [tag] of html.matchAll(/<svg\b[^>]*>/g)) {
    const ok = /aria-hidden="true"/.test(tag) || (/role="img"/.test(tag) && /aria-label(ledby)?="/.test(tag));
    if (!ok) fail(`${rel}: <svg> must be aria-hidden or role="img" with an accessible name`);
  }

  // Form controls must have labels.
  for (const [, id] of html.matchAll(/<(?:input|select|textarea)\b[^>]*\sid="([^"]+)"/g)) {
    if (!html.includes(`for="${id}"`)) fail(`${rel}: form control #${id} has no <label for>`);
  }

  // JSON-LD.
  const types = new Set();
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      for (const node of data['@graph'] || [data]) {
        const t = [].concat(node['@type']);
        t.forEach((x) => types.add(x));
        if (t.includes('FAQPage')) faqSchemaByPage.set(path, (faqSchemaByPage.get(path) || 0) + (node.mainEntity || []).length);
        if (t.includes('FAQPage')) {
          for (const q of node.mainEntity || []) {
            if (!q.name || !q.acceptedAnswer?.text) fail(`${rel}: FAQPage Question missing name or answer`);
          }
        }
      }
    } catch (e) {
      fail(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }
  schemaTypesByPage.set(path, types);
  if (!types.has('Organization') || !types.has('WebSite')) fail(`${rel}: JSON-LD must include Organization and WebSite`);
  if (path !== '/' && !noindex && !types.has('BreadcrumbList')) fail(`${rel}: JSON-LD missing BreadcrumbList`);

  // Placeholder text must never leak into structured data.
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    if (/\[[A-Z_]+_PLACEHOLDER\]/.test(json)) fail(`${rel}: placeholder value inside JSON-LD`);
  }
}

// Page-specific schema expectations.
const expectTypes = (path, list) => {
  const types = schemaTypesByPage.get(path);
  if (!types) return fail(`missing page ${path}`);
  for (const t of list) if (!types.has(t)) fail(`${path}: JSON-LD missing ${t}`);
};
expectTypes('/', ['Organization', 'WebSite', 'WebPage', 'SoftwareApplication', 'FAQPage']);
expectTypes('/technology/', ['TechArticle', 'BreadcrumbList']);
expectTypes('/faq/', ['FAQPage', 'BreadcrumbList']);
expectTypes('/about/', ['AboutPage']);
expectTypes('/contact/', ['ContactPage']);
for (const p of ['/solutions/', '/privacy-policy/', '/terms-of-service/']) expectTypes(p, ['WebPage', 'BreadcrumbList']);

// ------------------------------------------------------------ internal links
const originPrefix = ctx.origin + ctx.basePath;
function resolveTarget(href, fromPath) {
  let h = href;
  if (h.startsWith(originPrefix)) h = h.slice(originPrefix.length) || '/';
  else if (/^(https?:|mailto:|tel:|data:)/.test(h)) return null;
  else if (ctx.basePath && h.startsWith(ctx.basePath + '/')) h = h.slice(ctx.basePath.length);
  if (h.startsWith('#')) return { path: fromPath, anchor: h.slice(1) };
  if (!h.startsWith('/')) return { error: 'relative link' };
  const [p, anchor] = h.split('#');
  return { path: p || '/', anchor };
}
let linkCount = 0;
for (const [path, page] of pages) {
  for (const [, raw] of page.html.matchAll(/\shref="([^"]+)"/g)) {
    const href = decodeEntities(raw);
    const t = resolveTarget(href, path);
    if (!t) continue;
    linkCount++;
    if (t.error) {
      fail(`${page.rel}: ${t.error} "${href}"`);
      continue;
    }
    const target = pages.get(t.path);
    if (!target) {
      if (!relFiles.has(t.path.replace(/^\//, ''))) fail(`${page.rel}: broken link "${href}"`);
      continue;
    }
    if (t.anchor && !target.ids.has(t.anchor)) fail(`${page.rel}: broken anchor "${href}"`);
  }
}

// ------------------------------------------------------------ FAQ content
const total = allFaqs.length;
if (total < 105) fail(`FAQ: ${total} questions (need at least 105)`);
for (const c of categories) {
  const need = EXPECTED_COUNTS[c.id];
  if (c.items.length < need) fail(`FAQ ${c.id}: ${c.items.length} questions (need ${need})`);
}
const qSeen = new Set();
const words = [];
for (const f of allFaqs) {
  if (qSeen.has(f.q.toLowerCase())) fail(`FAQ duplicate question: ${f.q}`);
  qSeen.add(f.q.toLowerCase());
  if (!f.q.trim().endsWith('?')) fail(`FAQ question should end with "?": ${f.q}`);
  const n = wordCount(f.a);
  words.push(n);
  if (n < 50 || n > 90) fail(`FAQ answer has ${n} words (need 50–90): ${f.q}`);
}
const faqPageObj = pages.get('/faq/');
if (faqPageObj) {
  const visible = [...faqPageObj.html.matchAll(/<article class="faq" id="[^"]+"><h3>([\s\S]*?)<\/h3>/g)].map((m) => stripTags(m[1]));
  if (visible.length !== total) fail(`/faq/: ${visible.length} visible FAQs, expected ${total}`);
  if (faqSchemaByPage.get('/faq/') !== visible.length) fail(`/faq/: FAQPage schema has ${faqSchemaByPage.get('/faq/')} questions, page shows ${visible.length}`);
  const schemaNames = new Set();
  for (const [, json] of faqPageObj.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    for (const node of JSON.parse(json)['@graph']) if (node['@type'] === 'FAQPage') node.mainEntity.forEach((q) => schemaNames.add(q.name));
  }
  for (const q of visible) if (!schemaNames.has(q)) fail(`/faq/: visible question not in schema: ${q}`);
}
const home = pages.get('/');
if (home) {
  const lead = stripTags((home.html.match(/<p class="lead">([\s\S]*?)<\/p>/) || [])[1] || '');
  const n = wordCount(lead);
  if (n < 40 || n > 60) fail(`/: direct-answer summary is ${n} words (need 40–60)`);
  const featured = (home.html.match(/<article class="faq"/g) || []).length;
  if (featured !== faqSchemaByPage.get('/')) fail(`/: featured FAQ count (${featured}) differs from FAQPage schema`);
}

// ------------------------------------------------------------ crawler files
const readDist = (rel) => readFile(join(dist, rel), 'utf8').catch(() => null);
const robots = await readDist('robots.txt');
if (!robots) fail('robots.txt missing');
else {
  if (!robots.includes(`Sitemap: ${ctx.url('/sitemap.xml')}`)) fail('robots.txt: missing Sitemap line');
  for (const ua of CRAWLERS) if (!robots.includes(`User-agent: ${ua}\nAllow: /`)) fail(`robots.txt: ${ua} not allowed`);
  if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt: contains "Disallow: /"');
}
const sitemap = await readDist('sitemap.xml');
if (!sitemap) fail('sitemap.xml missing');
for (const [path, page] of pages) {
  const noindex = /<meta name="robots" content="noindex/.test(page.html);
  if (!noindex && sitemap && !sitemap.includes(`<loc>${ctx.url(path)}</loc>`)) fail(`sitemap.xml: missing ${path}`);
}
if (sitemap && !/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap)) fail('sitemap.xml: missing <lastmod>');
const llms = await readDist('llms.txt');
if (!llms || !llms.startsWith(`# ${ctx.site.BRAND_NAME}`) || !/\n> /.test(llms)) fail('llms.txt missing or not in llms.txt format');
const llmsFull = await readDist('llms-full.txt');
if (!llmsFull) fail('llms-full.txt missing');
else for (const f of allFaqs) if (!llmsFull.includes(`### ${f.q}`)) fail(`llms-full.txt: missing FAQ "${f.q}"`);
for (const asset of ['favicon.svg', 'og-image.png', 'logo.png', 'apple-touch-icon.png']) {
  if (!(await exists(join(dist, asset)))) fail(`missing static asset ${asset}`);
}

// ------------------------------------------------------------ report
for (const key of ctx.placeholders()) warnings.push(`placeholder not yet set: ${key} = ${ctx.site[key]}`);
console.log(
  `Checked ${pages.size} pages, ${linkCount} internal links, ${total} FAQs (answers ${Math.min(...words)}–${Math.max(...words)} words).`,
);
for (const w of warnings) console.warn(`! ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✗ ${e}`);
  console.error(`\n${errors.length} error(s).`);
  process.exit(1);
}
console.log('✓ All SEO, AEO, GEO, accessibility, structured-data and link checks passed.');
