/**
 * JSON-LD (schema.org) builders. Nodes are linked by @id inside one @graph
 * per page. Placeholder config values are never emitted.
 */
import { plainText } from './util.js';

export const ids = (ctx) => ({
  org: ctx.url('/#organization'),
  website: ctx.url('/#website'),
  software: ctx.url('/#software'),
  logo: ctx.url('/#logo'),
});

export const KNOWS_ABOUT = [
  'Predictive simulation',
  'Synthetic populations',
  'Multi-agent systems',
  'Agent-based modeling',
  'Consumer behavior',
  'Behavioral economics',
  'Price elasticity',
  'Counterfactual analysis',
  'Demand forecasting',
  'Market research',
  'Large language models',
  'Decision intelligence',
];

export const FEATURE_LIST = [
  'Synthetic population generation grounded in census, economic, behavioral, and first-party data',
  'Joint modeling of income, household size, brand loyalty, price sensitivity, and habit loops',
  'Counterfactual simulation of pricing, product, packaging, marketing, and expansion decisions',
  'Multi-agent LLM reasoning bounded by anti-hallucination constraints',
  'Monte Carlo probability distributions and confidence intervals',
  'Segment-level breakdowns and driver analysis',
  'Competitive and macroeconomic scenario planning',
  'Enterprise REST API and data integrations',
  'Zero-PII synthetic agents and per-customer data isolation',
];

export function organization(ctx) {
  const { site } = ctx;
  const node = {
    '@type': 'Organization',
    '@id': ids(ctx).org,
    name: site.BRAND_NAME,
    legalName: site.COMPANY_LEGAL_NAME,
    url: ctx.url('/'),
    logo: {
      '@type': 'ImageObject',
      '@id': ids(ctx).logo,
      url: ctx.url('/logo.png'),
      width: 512,
      height: 512,
      caption: site.BRAND_NAME,
    },
    image: { '@id': ids(ctx).logo },
    description:
      'JTC Systems is a predictive intelligence and multi-agent behavioral simulation platform that predicts how real consumers respond to pricing, products, packaging, and campaigns using synthetic populations grounded in real-world data.',
    slogan: 'Predict consumer behavior before you commit capital.',
    knowsAbout: KNOWS_ABOUT,
  };
  if (ctx.has('CONTACT_EMAIL')) {
    node.email = site.CONTACT_EMAIL;
    node.contactPoint = [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: site.CONTACT_EMAIL,
        ...(ctx.has('PHONE_NUMBER') ? { telephone: site.PHONE_NUMBER } : {}),
        availableLanguage: ['English'],
        url: ctx.url('/contact/'),
      },
    ];
  }
  if (ctx.has('SUPPORT_EMAIL')) {
    (node.contactPoint ||= []).push({
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: site.SUPPORT_EMAIL,
      availableLanguage: ['English'],
      url: ctx.url('/contact/'),
    });
  }
  if (ctx.has('PHONE_NUMBER')) node.telephone = site.PHONE_NUMBER;
  if (ctx.has('OFFICE_ADDRESS')) {
    const parts = {
      streetAddress: site.ADDRESS_STREET,
      addressLocality: site.ADDRESS_LOCALITY,
      addressRegion: site.ADDRESS_REGION,
      postalCode: site.ADDRESS_POSTAL_CODE,
      addressCountry: site.ADDRESS_COUNTRY,
    };
    const filled = Object.fromEntries(Object.entries(parts).filter(([, v]) => v && String(v).trim()));
    node.address = {
      '@type': 'PostalAddress',
      ...(Object.keys(filled).length ? filled : { streetAddress: site.OFFICE_ADDRESS }),
    };
  }
  if (ctx.has('FOUNDING_YEAR')) node.foundingDate = String(site.FOUNDING_YEAR);
  const sameAs = (site.SOCIAL_PROFILES || []).filter(Boolean);
  if (sameAs.length) node.sameAs = sameAs;
  return node;
}

export const website = (ctx) => ({
  '@type': 'WebSite',
  '@id': ids(ctx).website,
  url: ctx.url('/'),
  name: ctx.site.BRAND_NAME,
  description: ctx.site.TAGLINE,
  publisher: { '@id': ids(ctx).org },
  inLanguage: 'en',
});

export function softwareApplication(ctx) {
  const { site } = ctx;
  const offer = {
    '@type': 'Offer',
    url: ctx.url('/contact/'),
    category: 'Enterprise subscription',
    availability: 'https://schema.org/InStock',
    description:
      'Custom enterprise pricing based on population scale, scenario volume, and deployment model. Pilot simulations and API access are available on request.',
    seller: { '@id': ids(ctx).org },
  };
  if (ctx.has('OFFER_PRICE')) {
    offer.price = String(site.OFFER_PRICE);
    offer.priceCurrency = site.OFFER_PRICE_CURRENCY || 'USD';
  }
  return {
    '@type': 'SoftwareApplication',
    '@id': ids(ctx).software,
    name: 'JTC Systems Predictive Simulation Platform',
    alternateName: 'JTC Systems',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Predictive analytics and multi-agent behavioral simulation',
    operatingSystem: 'Web-based (cloud); REST API',
    url: ctx.url('/'),
    description:
      'An enterprise predictive simulation engine that builds synthetic populations of AI agents grounded in real-world data and runs counterfactual experiments to forecast consumer adoption, churn, and revenue before launch.',
    featureList: FEATURE_LIST,
    audience: {
      '@type': 'BusinessAudience',
      audienceType:
        'Retail, wholesale and e-commerce brands; FMCG and consumer electronics companies; marketing and creative agencies; enterprise strategy and product teams',
    },
    publisher: { '@id': ids(ctx).org },
    provider: { '@id': ids(ctx).org },
    offers: offer,
    image: ctx.url('/og-image.png'),
  };
}

export function webPage(page, ctx) {
  const url = ctx.url(page.path);
  const node = {
    '@type': page.schemaType || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { '@id': ids(ctx).website },
    about: { '@id': page.path === '/' ? ids(ctx).software : ids(ctx).org },
    publisher: { '@id': ids(ctx).org },
    inLanguage: 'en',
    dateModified: ctx.buildDate,
    primaryImageOfPage: { '@type': 'ImageObject', url: ctx.url('/og-image.png') },
  };
  if (page.path !== '/') node.breadcrumb = { '@id': `${url}#breadcrumb` };
  if (page.schemaType === 'AboutPage') node.mainEntity = { '@id': ids(ctx).org };
  if (page.schemaType === 'FAQPage' && page.faqItems) node.mainEntity = questions(page.faqItems);
  return node;
}

export const breadcrumb = (page, ctx) => ({
  '@type': 'BreadcrumbList',
  '@id': `${ctx.url(page.path)}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: ctx.url('/') },
    { '@type': 'ListItem', position: 2, name: page.breadcrumb, item: ctx.url(page.path) },
  ],
});

export const questions = (items) =>
  items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
  }));

export const faqPage = (items, ctx, path) => ({
  '@type': 'FAQPage',
  '@id': `${ctx.url(path)}#faq`,
  url: ctx.url(path),
  name: 'JTC Systems frequently asked questions',
  isPartOf: { '@id': ids(ctx).website },
  inLanguage: 'en',
  mainEntity: questions(items),
});

export const techArticle = (page, ctx) => ({
  '@type': 'TechArticle',
  '@id': `${ctx.url(page.path)}#article`,
  headline: page.h1,
  description: page.description,
  url: ctx.url(page.path),
  mainEntityOfPage: { '@id': `${ctx.url(page.path)}#webpage` },
  image: ctx.url('/og-image.png'),
  author: { '@id': ids(ctx).org },
  publisher: { '@id': ids(ctx).org },
  datePublished: ctx.site.LAUNCH_DATE,
  dateModified: ctx.buildDate,
  inLanguage: 'en',
  proficiencyLevel: 'Expert',
  about: [
    'Multi-agent behavioral simulation',
    'Synthetic population synthesis',
    'Counterfactual simulation',
    'LLM orchestration',
    'Cloud infrastructure',
  ],
  keywords:
    'multi-agent simulation, synthetic populations, joint trait distribution, anti-hallucination constraints, Claude API, AWS, counterfactual testing',
});

export function serialize(nodes) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
