#!/usr/bin/env node
/**
 * Static build: renders every page to dist/ plus robots.txt, sitemap.xml,
 * llms.txt, llms-full.txt, security.txt and static assets.
 * Usage: node scripts/build.mjs   (env: SITE_URL, BASE_PATH optional)
 */
import { mkdir, rm, writeFile, readFile, copyFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext } from '../src/lib/context.js';
import { renderDocument } from '../src/lib/layout.js';
import { robotsTxt, sitemapXml, llmsTxt, llmsFullTxt, securityTxt } from '../src/lib/seo-files.js';
import { loadPages } from '../src/pages/index.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const staticDir = join(root, 'src', 'static');
const STATIC_ASSETS = ['favicon.svg', 'og-image.png', 'logo.png', 'apple-touch-icon.png'];

const minifyCss = (css) =>
  css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();

async function write(rel, content) {
  const file = join(dist, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
}

const started = Date.now();
const ctx = createContext();
const css = minifyCss(await readFile(join(staticDir, 'styles.css'), 'utf8'));
const pages = loadPages(ctx);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const page of pages) await write(page.output, renderDocument(page, ctx, css));

for (const asset of STATIC_ASSETS) {
  const src = join(staticDir, asset);
  try {
    await access(src);
    await copyFile(src, join(dist, asset));
  } catch {
    console.warn(`! Missing static asset: src/static/${asset}`);
  }
}

await write('robots.txt', robotsTxt(ctx));
await write('sitemap.xml', sitemapXml(pages, ctx));
await write('llms.txt', llmsTxt(pages, ctx));
await write('llms-full.txt', llmsFullTxt(pages, ctx));
const security = securityTxt(ctx);
if (security) await write('.well-known/security.txt', security);

console.log(`✓ Built ${pages.length} pages for ${ctx.url('/')} in ${Date.now() - started} ms → dist/`);
const pending = ctx.placeholders();
if (pending.length) {
  console.warn(`! Placeholders still to replace in site.config.js: ${pending.join(', ')}`);
}
