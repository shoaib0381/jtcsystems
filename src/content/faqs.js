/**
 * FAQ knowledge base: 105 questions in 7 categories.
 * Content lives in ./faqs/part1-3.js; this module assigns stable ids
 * (slug of the question text) and exposes helpers used by pages, JSON-LD,
 * llms.txt, llms-full.txt and the validator.
 */
import part1 from './faqs/part1.js';
import part2 from './faqs/part2.js';
import part3 from './faqs/part3.js';
import { slugify } from '../lib/util.js';

const ORDER = [
  'core-platform',
  'architecture-data',
  'pricing-elasticity',
  'product-launch',
  'marketing-brand',
  'security-compliance',
  'comparisons',
];

/** Minimum questions per category (from the content brief). */
export const EXPECTED_COUNTS = {
  'core-platform': 20,
  'architecture-data': 20,
  'pricing-elasticity': 15,
  'product-launch': 15,
  'marketing-brand': 15,
  'security-compliance': 10,
  comparisons: 10,
};

const byId = new Map([...part1, ...part2, ...part3].map((c) => [c.id, c]));

export const categories = ORDER.map((id) => {
  const cat = byId.get(id);
  if (!cat) throw new Error(`FAQ category missing: ${id}`);
  return {
    ...cat,
    items: cat.items.map((item) => ({ ...item, id: slugify(item.q), category: id })),
  };
});

export const allFaqs = categories.flatMap((c) => c.items);
export const featuredFaqs = allFaqs.filter((f) => f.featured);
export const faqCount = allFaqs.length;
