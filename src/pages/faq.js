import { categories, allFaqs, faqCount } from '../content/faqs.js';

export default (ctx) => ({
  slug: 'faq',
  path: '/faq/',
  breadcrumb: 'FAQ',
  title: 'Predictive Simulation FAQ Knowledge Base | JTC Systems',
  description: `${faqCount} expert answers on JTC Systems: synthetic populations, multi-agent AI, pricing simulation, product and ad pre-testing, security, and comparisons.`,
  h1: 'JTC Systems FAQ: Predictive Simulation Knowledge Base',
  lead: `This knowledge base answers ${faqCount} questions about JTC Systems, covering predictive behavioral simulation, synthetic populations, multi-agent AI architecture, pricing and elasticity, product and packaging testing, marketing pre-testing, enterprise security, and how JTC Systems compares with surveys, focus groups, and traditional machine learning.`,
  ogType: 'website',
  schemaType: 'FAQPage',
  faqItems: allFaqs,
  changefreq: 'weekly',
  priority: '0.9',
  summary: `${faqCount} direct-answer FAQs in seven categories, each question an anchor that can be cited individually.`,
  blocks: [
    {
      toc: {
        title: 'Browse by Category',
        items: categories.map((c) => ({ href: `#${c.id}`, label: `${c.title} (${c.items.length})` })),
      },
    },
    ...categories.flatMap((c) => [{ h2: c.title, id: c.id }, c.intro, { faqs: c.items }, { p: c.related, className: 'note' }]),
    {
      cta: {
        title: 'Have a Question We Did Not Answer?',
        text: 'Tell us the decision you are facing and the JTC Systems team will show how a predictive simulation would approach it, using your market and your data.',
        actions: [
          { href: '/contact/#demo', label: 'Request a Simulation Demo' },
          { href: '/technology/', label: 'Read the Technology Overview', secondary: true },
        ],
      },
    },
  ],
});
