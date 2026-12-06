/**
 * /solutions/ — Industry & enterprise verticals.
 */

const vertical = ({ title, id, prefix, challenge, decisions, outcomes, scenario, related }) => [
  { h2: title, id },
  challenge,
  { h3: 'Decisions we simulate', id: `${prefix}-decisions` },
  { ul: decisions },
  { h3: 'Business outcomes', id: `${prefix}-outcomes` },
  { ul: outcomes },
  { h3: 'Illustrative scenario', id: `${prefix}-scenario` },
  `Hypothetical example: ${scenario}`,
  { p: `Related: ${related}`, className: 'related' },
];

const VERTICALS = [
  {
    title: 'Retail & E-Commerce',
    id: 'retail-ecommerce',
    prefix: 'retail',
    challenge:
      'Retailers and e-commerce brands make thousands of pricing, assortment, and promotion decisions under thin margins. Each mistake shows up as lost conversion, stranded inventory, or customers who quietly move to a competitor—usually after the damage is done.',
    decisions: [
      'Shelf and online price changes by store cluster, region, or channel',
      'Promotion depth, timing, and mechanics, including bundles and free-shipping thresholds',
      'Assortment rationalization, private-label introductions, and delisting',
      'Checkout, delivery fee, and marketplace listing changes',
    ],
    outcomes: [
      'Protected gross margin through segment-aware pricing',
      'Lower overstock and stockout risk from probability-based demand bands',
      'Higher conversion from pre-tested offers and delivery options',
    ],
    scenario:
      'a multi-store electronics retailer is considering an 8% price increase on mid-tier headphones. The simulation shows premium shoppers absorbing the increase, budget shoppers trading down to an entry model, and a share of online shoppers switching to marketplace sellers. A staged increase limited to premium channels emerges as the higher-margin option with less churn risk.',
    related: '[Pricing FAQs](/faq/#pricing-elasticity) · [Product and e-commerce testing FAQs](/faq/#product-launch)',
  },
  {
    title: 'FMCG & Consumer Goods',
    id: 'fmcg-consumer-goods',
    prefix: 'fmcg',
    challenge:
      'Consumer goods companies commit to manufacturing runs, packaging tooling, and distribution before they know how shoppers will respond. Pack size, price per unit, and shelf presence decide outcomes in seconds at the point of purchase, and inventory mistakes are expensive to unwind.',
    decisions: [
      'New SKU and line-extension launches',
      'Pack size, price-pack architecture, and shrinkflation responses',
      'Packaging redesigns, on-pack claims, and sustainability cues',
      'Private-label versus branded price gaps',
      'Distribution expansion into new retail channels',
    ],
    outcomes: [
      'Reduced inventory and production risk before capital is committed',
      'A clear view of incremental volume versus cannibalization',
      'Packaging and pack-price choices validated segment by segment',
    ],
    scenario:
      'a snack brand plans a smaller pack at a lower shelf price for price-sensitive households. The simulation estimates incremental trial among budget-constrained shoppers, cannibalization of the standard pack, and the net effect on revenue per unit of volume across regions facing different inflation pressure.',
    related: '[Product launch and packaging FAQs](/faq/#product-launch)',
  },
  {
    title: 'Marketing & Creative Agencies',
    id: 'marketing-creative-agencies',
    prefix: 'agency',
    challenge:
      'Agencies are asked to prove that creative work will perform before media money is spent, yet focus groups take weeks and rarely represent the full target audience. Clients increasingly expect behavioral evidence, not opinion, behind every recommendation.',
    decisions: [
      'Creative concept and headline selection',
      'Brand positioning and messaging architecture',
      'Offer design and promotional messaging',
      'Channel mix and budget allocation',
      'Regional and language adaptation',
    ],
    outcomes: [
      'Audience validation in hours instead of six-week focus group cycles',
      'Recommendations backed by segment-level behavioral forecasts',
      'Fewer late-stage creative revisions and faster client approvals',
    ],
    scenario:
      'an agency is choosing between a value-led and a quality-led campaign for a household appliance. Simulated exposure shows the value message winning stated approval, while the quality message drives more actual purchases among mid-income households with longer replacement cycles—the say-do gap made visible before launch.',
    related: '[Marketing and ad pre-testing FAQs](/faq/#marketing-brand)',
  },
  {
    title: 'Financial & Pricing Strategy',
    id: 'financial-pricing-strategy',
    prefix: 'pricing',
    challenge:
      'Pricing is the fastest lever on profit and the easiest one to get wrong. Blanket increases risk churn among price-sensitive segments, while timid pricing leaves margin on the table in segments that would have accepted more.',
    decisions: [
      'Retail, wholesale, and multi-tier B2B price changes',
      'Subscription tiers, renewals, and retention offers',
      'Regional and channel price architecture',
      'Discount governance and promotional ROI',
      'Responses to competitor price cuts',
    ],
    outcomes: [
      'Price changes evaluated on probability-weighted margin, not averages',
      'Visibility into which tiers and regions can absorb increases',
      'Less reliance on risky live price experiments',
    ],
    scenario:
      'a distributor must pass through rising input costs. The simulation compares a uniform 6% wholesale increase with a tiered approach that protects high-volume resellers. In this scenario the tiered approach preserves reseller volume and produces a stronger channel-wide margin outcome with a narrower downside range.',
    related: '[Pricing, elasticity, and revenue FAQs](/faq/#pricing-elasticity)',
  },
  {
    title: 'Market Expansion & Demand Forecasting',
    id: 'market-expansion',
    prefix: 'expansion',
    challenge:
      'Opening a store, entering a city, or launching in a new country locks in capital for years. Traditional feasibility studies rely on averages that hide how local income, competition, and habits will actually shape demand.',
    decisions: [
      'Store location and format selection',
      'New city, region, or country entry',
      'Product rollout sequencing across markets',
      'Localized pricing and assortment for new regions',
      'Cannibalization of existing locations',
    ],
    outcomes: [
      'Location-level demand forecasts with confidence ranges',
      'Expansion sequencing based on probability-weighted payback',
      'Localized offers grounded in regional purchasing power',
    ],
    scenario:
      'a grocery chain is comparing two neighborhoods for its next store. The simulation models household income, commuting patterns, competitor proximity, and channel preferences, estimating expected weekly basket volume at each site and how much revenue each would draw away from the chain’s existing stores.',
    related: '[Core platform FAQs](/faq/#core-platform)',
  },
  {
    title: 'Competitive & Macro Scenario Planning',
    id: 'scenario-planning',
    prefix: 'scenario',
    challenge:
      'Competitor price wars, new entrants, supply disruptions, and inflation spikes rarely give advance notice. Teams that have already simulated these shocks can respond in days, with a plan grounded in how their own customers are likely to react.',
    decisions: [
      'Competitor price cuts and promotional offensives',
      'New market entrants and disruptive products',
      'Supply shortages and forced substitutions',
      'Inflation, currency, and disposable-income shocks',
    ],
    outcomes: [
      'Pre-built response playbooks for the most likely shocks',
      'Quantified share and margin exposure by segment',
      'Faster, evidence-based executive decisions under pressure',
    ],
    scenario:
      'a consumer electronics brand anticipates a rival cutting prices by 15% before the holiday season. Simulating full matching, partial matching, and value-added bundles shows that a targeted bundle for mid-tier buyers defends share at a lower margin cost than a full price match.',
    related: '[Comparison FAQs](/faq/#comparisons) · [Technology overview](/technology/)',
  },
];

export default () => ({
  slug: 'solutions',
  path: '/solutions/',
  breadcrumb: 'Solutions',
  title: 'Predictive Simulation Solutions by Industry | JTC Systems',
  description:
    'See how retail, FMCG, marketing agencies, and pricing teams use JTC Systems predictive simulation to test prices, launches, and campaigns before going live.',
  h1: 'JTC Systems Solutions: Predictive Simulation by Industry',
  lead: 'JTC Systems gives retail, FMCG, marketing, pricing, and strategy teams a digital wind tunnel for commercial decisions. Test a decision against a synthetic replica of your market, see how every customer segment responds, and commit capital only to the scenario with the strongest probability-weighted return.',
  ogType: 'website',
  article: false,
  schemaType: 'WebPage',
  changefreq: 'monthly',
  priority: '0.9',
  summary:
    'Industry solutions: retail and e-commerce, FMCG and consumer goods, marketing and creative agencies, financial and pricing strategy, market expansion, and competitive and macro scenario planning, plus how a pilot works.',
  blocks: [
    {
      toc: {
        title: 'Solutions on This Page',
        items: [
          ...VERTICALS.map((v) => ({ href: `#${v.id}`, label: v.title })),
          { href: '#pilot', label: 'How a JTC Systems Pilot Works' },
        ],
      },
    },
    ...VERTICALS.flatMap(vertical),
    { h2: 'How a JTC Systems Pilot Works', id: 'pilot' },
    'Every engagement starts with one concrete, high-stakes decision and ends with a recommendation your team can act on.',
    {
      steps: [
        {
          title: 'Define the decision',
          text: 'We start with one concrete decision—such as a price change, launch, or campaign—and agree on the outcomes that matter: units, revenue, margin, churn, or share.',
        },
        {
          title: 'Ground the population',
          text: 'Your market is reconstructed from public data and, where available, your first-party POS and CRM data, then validated against historical outcomes.',
        },
        {
          title: 'Simulate the scenarios',
          text: 'Baseline and counterfactual scenarios run as repeated Monte Carlo replicates. Once the population is grounded, each additional scenario runs in hours.',
        },
        {
          title: 'Decide with confidence',
          text: 'You receive probability distributions, segment breakdowns, driver analysis, and a clear recommendation, plus API access to keep simulating.',
        },
      ],
    },
    {
      cta: {
        title: 'Run a Pilot on Your Next Decision',
        text: 'Tell us the pricing, launch, campaign, or expansion decision in front of you. We will scope a pilot simulation grounded in your market and show you how each segment is likely to respond.',
        actions: [
          { href: '/contact/#demo', label: 'Request a Simulation Demo' },
          { href: '/technology/', label: 'Explore the Technology', secondary: true },
        ],
      },
    },
  ],
});
