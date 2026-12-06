/**
 * Page registry. Order controls llms.txt, llms-full.txt and sitemap order.
 */
import home from './home.js';
import technology from './technology.js';
import solutions from './solutions.js';
import faq from './faq.js';
import about from './about.js';
import contact from './contact.js';
import privacyPolicy from './privacy-policy.js';
import termsOfService from './terms-of-service.js';
import notFound from './not-found.js';

const MODULES = [home, technology, solutions, faq, about, contact, privacyPolicy, termsOfService, notFound];

/** Output file for a URL path: "/" -> index.html, "/faq/" -> faq/index.html */
const outputFor = (path) => (path === '/' ? 'index.html' : `${path.replace(/^\//, '')}index.html`);

export function loadPages(ctx) {
  return MODULES.map((fn) => {
    const page = fn(ctx);
    return { ...page, output: page.output || outputFor(page.path) };
  });
}
