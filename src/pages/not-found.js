export default () => ({
  slug: 'not-found',
  path: '/404.html',
  output: '404.html',
  breadcrumb: null,
  noindex: true,
  excludeFromSitemap: true,
  excludeFromLlms: true,
  title: 'Page Not Found | JTC Systems',
  description: 'The page you requested could not be found. Explore the JTC Systems predictive simulation platform, technology, solutions, and FAQ knowledge base.',
  h1: 'Page Not Found',
  lead: 'The page you were looking for does not exist or has moved. These pages are a good place to continue.',
  ogType: 'website',
  schemaType: 'WebPage',
  blocks: [
    {
      ul: [
        '[Home](/): the JTC Systems predictive simulation platform',
        '[Technology](/technology/): multi-agent architecture and data grounding',
        '[Solutions](/solutions/): predictive simulation by industry',
        '[FAQ knowledge base](/faq/): direct answers to common questions',
        '[Contact](/contact/): request a simulation demo or API access',
      ],
    },
  ],
});
