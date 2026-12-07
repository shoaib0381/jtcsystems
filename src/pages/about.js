/**
 * /about/ — mission, research philosophy, enterprise readiness, company facts.
 */
export default (ctx) => ({
  slug: 'about',
  path: '/about/',
  breadcrumb: 'About',
  title: 'About JTC Systems | Applied Predictive Intelligence',
  description:
    'JTC Systems is an applied AI company building predictive simulation infrastructure that models real consumer behavior so businesses can decide with evidence.',
  h1: 'About JTC Systems',
  lead:
    'JTC Systems is an applied AI company building predictive simulation infrastructure for commercial decisions. We model how real people behave under real constraints, so businesses can test prices, products, and campaigns in a synthetic market before risking capital in the real one.',
  ogType: 'website',
  article: false,
  schemaType: 'AboutPage',
  changefreq: 'monthly',
  priority: '0.7',
  summary:
    'Mission, research philosophy, customer engagement model, enterprise readiness, and company information for JTC Systems.',
  blocks: [
    { h2: 'Our Mission', id: 'mission' },
    'Our mission is to make every major commercial decision testable before it is made. Businesses should not have to discover that a price was wrong, a product was unwanted, or a campaign missed its audience after the money is spent.',
    'JTC Systems gives decision-makers a **digital wind tunnel**: a calibrated, synthetic replica of their market where they can introduce a change, watch how each customer segment responds, and commit capital only to the option with the strongest probability-weighted outcome.',

    { h2: 'Why JTC Systems Exists', id: 'why' },
    'Market research has a structural flaw: what people say rarely matches what they do. Surveys capture intentions, focus groups capture conversation, and live A/B tests capture real behavior only after customers, revenue, and brand equity are already exposed.',
    'Generic AI chatbots do not solve the problem. Asked about customers, they return fluent, agreeable opinions with no grounding in a real market, no budgets, and no measure of uncertainty. JTC Systems was founded to close this **say-do gap** with simulations that model behavior, not just sentiment. Read more in the [comparison FAQs](/faq/#comparisons).',

    { h2: 'Research Philosophy', id: 'research-philosophy' },
    'Six principles shape how we build and validate every simulation.',
    {
      cards: [
        {
          title: 'Behavior over opinion', icon: 'eye',
          text: 'We model choices made under budgets, habits, and real alternatives, not answers given to polite questions.',
        },
        {
          title: 'Joint distributions, not random personas', icon: 'users',
          text: 'Agent traits are modeled together, so synthetic populations reproduce the correlations found in real markets instead of improbable trait combinations.',
        },
        {
          title: 'Constraints before creativity', icon: 'lock',
          text: 'Language models add nuance inside hard economic and logical constraints. They never replace those constraints.',
        },
        {
          title: 'Calibration over confidence', icon: 'target',
          text: 'Every population is backtested against known historical outcomes before it is trusted to forecast new ones.',
        },
        {
          title: 'Uncertainty made explicit', icon: 'chart',
          text: 'We report probability distributions and confidence ranges, never single numbers presented as certainty.',
        },
        {
          title: 'Privacy by construction', icon: 'shield',
          text: 'Synthetic agents are generated from aggregated statistics and contain no personally identifiable information.',
        },
      ],
    },

    { h2: 'How We Work With Customers', id: 'how-we-work' },
    'Engagements begin with a single, high-stakes decision, such as a price change, a product launch, or a market entry. We ground a synthetic population in the customer’s market using public data and, where available, first-party POS and CRM data, then validate it by backtesting against historical outcomes before running the scenarios that matter.',
    'From there, teams keep testing through the platform and the [enterprise API](/technology/#enterprise-api). Each calibrated population becomes a reusable asset, so the library of populations compounds in value with every decision it informs. See [solutions by industry](/solutions/) for typical decisions.',

    { h2: 'Enterprise Readiness', id: 'enterprise-readiness' },
    {
      ul: [
        '**Security:** encryption in transit and at rest, least-privilege access, multi-factor authentication, and audit logging. See the [security and compliance FAQs](/faq/#security-compliance).',
        '**Data isolation:** each customer’s data is isolated by workspace and never used to ground other customers’ simulations; dedicated deployments are available for strict requirements.',
        '**Cloud-native scale on AWS:** containerized simulation workers scale horizontally with population size and scenario volume. See the [cloud infrastructure overview](/technology/#cloud-infrastructure).',
        '**AI infrastructure:** constraint-bound agent reasoning powered by Claude models via the Claude API or Amazon Bedrock. See [LLM orchestration](/technology/#llm-orchestration).',
        '**API-first delivery:** a versioned REST API for populations, simulations, and results. See the [Enterprise API](/technology/#enterprise-api).',
        '**Clear legal terms:** a published [Privacy Policy](/privacy-policy/) and [Terms of Service](/terms-of-service/), with data processing agreements available on request.',
      ],
    },

    { h2: 'Company Information', id: 'company-information' },
    {
      dl: [
        ['Legal name', ctx.site.COMPANY_LEGAL_NAME],
        ['Category', ctx.site.TAGLINE],
        ['Website', `[${ctx.url('/')}](${ctx.url('/')})`],
        ['General and sales inquiries', ctx.emailMd('CONTACT_EMAIL')],
        ['Customer support', ctx.emailMd('SUPPORT_EMAIL')],
        ['Founder contact', ctx.emailMd('FOUNDER_EMAIL')],
        ['Phone', ctx.phoneMd()],
        ['Office address', ctx.site.OFFICE_ADDRESS],
        ...ctx.socialLinks().map((s) => [s.label, `[${s.display}](${s.url})`]),
        ['GitHub', ctx.githubMd()],
      ],
    },

    {
      cta: {
        title: 'Work With JTC Systems',
        text: 'Bring the next decision you need to get right. We will scope a pilot simulation, ground it in your market, and show you the likely outcome for every customer segment before you commit capital.',
        actions: [
          { href: '/contact/#demo', label: 'Request a Simulation Demo' },
          { href: '/technology/', label: 'Explore the Technology', secondary: true },
        ],
      },
    },
  ],
});
