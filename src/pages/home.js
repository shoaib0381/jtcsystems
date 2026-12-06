import { featuredFaqs, faqCount } from '../content/faqs.js';
import { softwareApplication, faqPage } from '../lib/schema.js';
import { agentNetworkSvg } from '../lib/visuals.js';

export const PIPELINE_STEPS = [
  {
    title: 'Multi-Layer Data Grounding',
    text: 'Public census, income, inflation, and regional purchasing-power data are fused with anonymized behavioral signals such as search intent and foot traffic, plus your first-party POS, CRM, and catalog records.',
  },
  {
    title: 'Joint Population Synthesis',
    text: 'The engine generates thousands of statistically correlated agents. Income, household size, brand loyalty, price sensitivity, and habit loops are modeled together, never independently randomized.',
  },
  {
    title: 'Counterfactual Simulation',
    text: 'A hypothetical intervention (a price change, new SKU, packaging redesign, campaign, or competitor move) is introduced, and agents adopt, switch, defer, or churn over time across repeated Monte Carlo runs.',
  },
];

export const USE_CASES = [
  {
    icon: 'tag',
    title: 'Pricing & Margin Optimization',
    text: 'Simulate price elasticity by customer tier, channel, and region before changing retail or wholesale prices, and find the price point that protects margin without triggering churn.',
    href: '/solutions/#financial-pricing-strategy',
    linkLabel: 'Explore pricing simulation',
  },
  {
    icon: 'package',
    title: 'Product & Packaging Validation',
    text: 'Test new SKUs, bundles, and packaging concepts against synthetic target audiences before committing to manufacturing runs or inventory.',
    href: '/solutions/#fmcg-consumer-goods',
    linkLabel: 'Explore product validation',
  },
  {
    icon: 'megaphone',
    title: 'Marketing & Messaging Pre-Testing',
    text: 'Score ad copy, positioning, and promotional offers across segmented personas, and move spend toward messages that change purchase behavior, not just sentiment.',
    href: '/solutions/#marketing-creative-agencies',
    linkLabel: 'Explore marketing pre-testing',
  },
  {
    icon: 'map-pin',
    title: 'Market Expansion & Demand Forecasting',
    text: 'Model how a new city, neighborhood, or demographic will respond to a store launch or product rollout, including cannibalization of existing locations.',
    href: '/solutions/#market-expansion',
    linkLabel: 'Explore expansion forecasting',
  },
  {
    icon: 'shield',
    title: 'Competitive & Macro Scenario Planning',
    text: 'Stress-test revenue against competitor price wars, supply shocks, and inflationary pressure, and build response playbooks before the market moves.',
    href: '/solutions/#scenario-planning',
    linkLabel: 'Explore scenario planning',
  },
];

export const COMPARISON_TABLE = {
  caption: 'Predictive simulation compared with traditional market research and experimentation methods',
  className: 'compare',
  head: ['Criterion', 'JTC Systems synthetic simulation', 'Traditional surveys', 'Focus groups', 'Live A/B testing'],
  rows: [
    ['Time to insight', 'Hours per scenario once the population is grounded', 'Weeks per study wave', 'Weeks, including recruitment', 'Weeks per test, depending on traffic'],
    ['What it measures', 'Simulated behavior under budget, habit, and competitive constraints', 'Stated intent and opinions', 'Discussed opinions and reactions', 'Real behavior, but only after launch exposure'],
    ['Say-do gap', 'Addressed by modeling revealed choices under constraints', 'High: stated intent overstates action', 'High: group dynamics and moderator influence', 'None, but customers are already exposed'],
    ['Scale and segmentation', 'Thousands of jointly modeled agents with segment-level detail', 'Hundreds to low thousands of respondents', 'A handful of participants per group', 'Limited by live traffic per variant'],
    ['Counterfactual scenarios', 'Unlimited what-if tests, including competitor moves and inflation', 'One questionnaire per wave', 'Limited to concepts shown in the session', 'Only variants you can ship; competitor moves cannot be tested'],
    ['Cost of one more scenario', 'Low marginal cost', 'New fieldwork budget', 'New sessions and recruitment', 'Engineering time plus revenue at risk'],
    ['Customer and brand risk', 'None: no real customers are exposed', 'Low', 'Low, with concept confidentiality risk', 'Real customers, revenue, and brand exposed'],
    ['Output', 'Probability distributions, segment breakdowns, recommendations', 'Percentages and cross-tabs', 'Qualitative themes', 'Measured lift for tested variants'],
  ],
};

export default (ctx) => ({
  slug: 'home',
  path: '/',
  breadcrumb: null,
  title: 'JTC Systems | Predictive Consumer Behavior Simulation',
  description:
    'JTC Systems predicts how real consumers respond to pricing, products, and campaigns with AI synthetic population simulations—before you commit capital.',
  h1: 'JTC Systems: Predictive Intelligence & Multi-Agent Behavioral Simulation Platform',
  h1Accent: 'Multi-Agent Behavioral Simulation',
  lead: 'JTC Systems is a predictive intelligence platform that simulates how real consumers will respond to prices, products, packaging, and campaigns before a business commits capital. It builds synthetic populations of thousands of AI agents grounded in census, economic, and first-party data, then runs counterfactual experiments that output adoption, churn, and revenue probabilities.',
  hero: {
    visual: agentNetworkSvg(),
    actions: [
      { href: '/contact/#demo', label: 'Request a Simulation Demo' },
      { href: '/technology/', label: 'Explore the Technology', secondary: true },
    ],
    facts: [
      ['Hours, not months', 'Scenario results once your market population is grounded.'],
      ['Behaviorally constrained agents', 'Real budgets, habits, and trade-offs, calibrated to market data.'],
      ['Zero customer exposure', 'Test prices and launches before the market sees them.'],
    ],
  },
  ogType: 'website',
  schemaType: 'WebPage',
  schema: [softwareApplication(ctx), faqPage(featuredFaqs, ctx, '/')],
  changefreq: 'weekly',
  priority: '1.0',
  summary:
    'Overview of the JTC Systems predictive simulation platform: the say-do gap, the three-stage engine, enterprise use cases, and a comparison with surveys, focus groups, and A/B testing.',
  blocks: [
    { h2: 'The Say-Do Gap in Market Research', id: 'say-do-gap', kicker: 'The problem' },
    'Consumers routinely say one thing in a survey and do another at the shelf, at checkout, or in an app. Stated intent overstates purchase likelihood, focus groups amplify the loudest voice in the room, and live A/B tests reveal the answer only after budget, inventory, and brand equity are already exposed.',
    {
      split: [
        [
          { h3: 'Why traditional research misses', id: 'why-research-misses' },
          {
            ul: [
              'Stated preferences ignore budget limits, habits, and competing priorities.',
              'Small samples cannot represent segment-level behavior in diverse markets.',
              'Research cycles of several weeks lag behind pricing and competitor moves.',
              'Live experiments put real revenue and customer trust at risk.',
            ],
          },
        ],
        [
          { h3: 'How JTC Systems closes the gap', id: 'how-we-close-the-gap' },
          {
            ul: [
              'Agents act under real income, household, and price-sensitivity constraints.',
              'Traits are jointly modeled, so real-world correlations are preserved.',
              'Simulations run in hours and can be repeated for every scenario variant.',
              'Every test runs in a digital wind tunnel, with no exposure to live customers.',
            ],
          },
        ],
      ],
    },
    'Read the direct answers: [What is the say-do gap?](/faq/#what-is-the-say-do-gap-and-why-does-it-matter) · [How JTC Systems differs from surveys](/faq/#how-is-jtc-systems-different-from-traditional-market-surveys)',

    { h2: 'How the JTC Systems Simulation Engine Works', id: 'how-it-works', kicker: 'How it works' },
    'Every simulation follows the same three-stage pipeline, from raw data to decision-ready forecasts.',
    { steps: PIPELINE_STEPS },
    'Go deeper into the [multi-agent architecture, anti-hallucination constraints, and cloud infrastructure](/technology/).',

    { h2: 'Enterprise Use Cases', id: 'use-cases', kicker: 'Use cases' },
    'JTC Systems turns high-stakes commercial decisions into testable scenarios. Each use case ends in probability distributions, segment breakdowns, and a concrete recommendation tied to margin, conversion, or inventory risk.',
    { cards: USE_CASES },

    { h2: 'What Every Simulation Delivers', id: 'outputs', kicker: 'Outputs' },
    {
      ul: [
        '**Probability distributions** for adoption, conversion, switching, churn, units, and revenue instead of single-point estimates.',
        '**Segment breakdowns** by income tier, region, channel, household type, and your own CRM segments.',
        '**Driver analysis** showing which traits, prices, messages, or competitor actions shaped each outcome.',
        '**Baseline comparisons** that isolate the causal effect of each intervention.',
        '**Concrete recommendations** with expected upside, downside risk, and confidence ranges.',
        '**API-ready results** in structured JSON for pricing engines, BI dashboards, and planning tools.',
      ],
    },

    { h2: 'JTC Systems vs. Surveys, Focus Groups, and A/B Testing', id: 'comparison', kicker: 'Comparison' },
    'How predictive simulation compares with the research and experimentation methods most teams use today.',
    { table: COMPARISON_TABLE },
    'See the [comparison FAQs](/faq/#comparisons) for detail on conjoint analysis, traditional machine learning, and agent-based models.',

    { h2: 'Built for Commercial Decision-Makers', id: 'who-we-serve', kicker: 'Who it is for' },
    {
      cards: [
        {
          icon: 'cart',
    title: 'Retail, Wholesale & E-Commerce Brands',
          text: 'Teams managing physical and online inventory, multi-tier pricing, and fast-moving consumer goods or electronics use JTC Systems to protect margin and reduce inventory risk.',
          href: '/solutions/#retail-ecommerce',
          linkLabel: 'Retail and e-commerce solutions',
        },
        {
          icon: 'sparkles',
    title: 'Marketing & Creative Agencies',
          text: 'Agencies replace multi-week focus group cycles with data-backed audience validation in hours, strengthening every client recommendation.',
          href: '/solutions/#marketing-creative-agencies',
          linkLabel: 'Agency solutions',
        },
        {
          icon: 'target',
    title: 'Enterprise Strategy & Product Teams',
          text: 'Strategy and product leaders test launches, market entries, and retention programs before committing capital and headcount.',
          href: '/solutions/#market-expansion',
          linkLabel: 'Strategy and expansion solutions',
        },
      ],
    },

    { h2: 'Frequently Asked Questions', id: 'faq', kicker: 'FAQ' },
    'Direct answers to the questions decision-makers ask most often about predictive behavioral simulation.',
    { faqs: featuredFaqs },
    { actions: [{ href: '/faq/', label: `Browse all ${faqCount} answers in the FAQ knowledge base`, secondary: true }] },

    {
      cta: {
        title: 'Test Your Next Decision Before the Market Does',
        text: 'Bring one decision you are about to make: a price change, a launch, a campaign, or an expansion. JTC Systems will scope a pilot simulation, ground it in your market data, and deliver probability-weighted outcomes with clear recommendations.',
        actions: [
          { href: '/contact/#demo', label: 'Request a Simulation Demo' },
          { href: '/contact/#api-access', label: 'Request API Access', secondary: true },
        ],
      },
    },
  ],
});
