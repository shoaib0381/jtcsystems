/**
 * /technology/ — Architecture & AI Engine (TechArticle).
 */
import { techArticle } from '../lib/schema.js';

const ARCHITECTURE_SVG = `<svg class="diagram" viewBox="0 0 640 640" role="img" aria-labelledby="arch-title arch-desc" xmlns="http://www.w3.org/2000/svg">
<title id="arch-title">JTC Systems reference architecture</title>
<desc id="arch-desc">Three data sources (census and economic data, behavioral signals, and client first-party data) feed Layer 1, multi-layer data grounding on an Amazon S3 data lake. Layer 1 feeds Layer 2, joint population synthesis with a PostgreSQL and pgvector trait store. Layer 2 feeds Layer 3, counterfactual simulation on ECS and EC2 workers with Claude reasoning, a rules engine, and Monte Carlo replicates. Layer 3 produces decision intelligence outputs: probability distributions, segment breakdowns, recommendations, and a REST API.</desc>
<defs><marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="dg-head" d="M0 0 10 5 0 10z"/></marker></defs>
<rect class="dg-box" x="10" y="10" width="196" height="70" rx="10"/>
<text class="dg-title" x="108" y="40" text-anchor="middle" font-size="14">Census &amp; economics</text>
<text class="dg-sub" x="108" y="62" text-anchor="middle" font-size="12">income · inflation · PPP</text>
<rect class="dg-box" x="222" y="10" width="196" height="70" rx="10"/>
<text class="dg-title" x="320" y="40" text-anchor="middle" font-size="14">Behavioral signals</text>
<text class="dg-sub" x="320" y="62" text-anchor="middle" font-size="12">search · foot traffic</text>
<rect class="dg-box" x="434" y="10" width="196" height="70" rx="10"/>
<text class="dg-title" x="532" y="40" text-anchor="middle" font-size="14">First-party data</text>
<text class="dg-sub" x="532" y="62" text-anchor="middle" font-size="12">POS · CRM · catalogs</text>
<path class="dg-arrow" d="M108 80V120" marker-end="url(#arch-arrow)"/>
<path class="dg-arrow" d="M320 80V120" marker-end="url(#arch-arrow)"/>
<path class="dg-arrow" d="M532 80V120" marker-end="url(#arch-arrow)"/>
<rect class="dg-layer" x="10" y="124" width="620" height="92" rx="12"/>
<text class="dg-label" x="320" y="150" text-anchor="middle" font-size="12">LAYER 1</text>
<text class="dg-title" x="320" y="176" text-anchor="middle" font-size="21">Multi-Layer Data Grounding</text>
<text class="dg-sub" x="320" y="200" text-anchor="middle" font-size="15">S3 data lake · Lambda ingestion · validation &amp; lineage</text>
<path class="dg-arrow" d="M320 216V252" marker-end="url(#arch-arrow)"/>
<rect class="dg-layer" x="10" y="256" width="620" height="92" rx="12"/>
<text class="dg-label" x="320" y="282" text-anchor="middle" font-size="12">LAYER 2</text>
<text class="dg-title" x="320" y="308" text-anchor="middle" font-size="21">Joint Population Synthesis</text>
<text class="dg-sub" x="320" y="332" text-anchor="middle" font-size="15">IPF + dependency models · PostgreSQL + pgvector trait store</text>
<path class="dg-arrow" d="M320 348V384" marker-end="url(#arch-arrow)"/>
<rect class="dg-layer" x="10" y="388" width="620" height="92" rx="12"/>
<text class="dg-label" x="320" y="414" text-anchor="middle" font-size="12">LAYER 3</text>
<text class="dg-title" x="320" y="440" text-anchor="middle" font-size="21">Counterfactual Simulation</text>
<text class="dg-sub" x="320" y="464" text-anchor="middle" font-size="15">ECS/EC2 workers · Claude reasoning · rules engine · Monte Carlo</text>
<path class="dg-arrow" d="M320 480V516" marker-end="url(#arch-arrow)"/>
<rect class="dg-out" x="10" y="520" width="620" height="92" rx="12"/>
<text class="dg-label" x="320" y="546" text-anchor="middle" font-size="12">OUTPUTS</text>
<text class="dg-title" x="320" y="572" text-anchor="middle" font-size="21">Decision Intelligence</text>
<text class="dg-sub" x="320" y="596" text-anchor="middle" font-size="15">Distributions · segment breakdowns · recommendations · REST API</text>
</svg>`;

const EXAMPLE_REQUEST = `{
  "population_id": "pop_retail_metro_2026q4",
  "horizon_weeks": 12,
  "replicates": 200,
  "baseline": {
    "price": { "sku": "HP-220", "amount": 49.99, "currency": "USD" }
  },
  "counterfactuals": [
    {
      "name": "price_up_8pct",
      "price": { "sku": "HP-220", "amount": 53.99, "currency": "USD" }
    }
  ],
  "outputs": ["units", "revenue", "margin", "switching", "segments"]
}`;

export default (ctx) => {
  const page = {
    slug: 'technology',
    path: '/technology/',
    breadcrumb: 'Technology',
    title: 'Multi-Agent Behavioral Simulation Engine | JTC Systems',
    description:
      'How JTC Systems works: data grounding, joint population synthesis, Claude-powered multi-agent simulation, anti-hallucination constraints, and AWS scale.',
    h1: 'JTC Systems Technology: Multi-Agent Behavioral Simulation Architecture',
    lead: 'JTC Systems predicts consumer behavior with a three-layer engine. Data grounding fuses census, economic, behavioral, and first-party data. Joint population synthesis generates statistically correlated agents. Counterfactual simulation runs Claude-powered agents under hard budget, habit, and availability constraints on scalable AWS infrastructure, producing calibrated probability distributions instead of single-point estimates.',
    ogType: 'article',
    article: true,
    schemaType: 'WebPage',
    changefreq: 'monthly',
    priority: '0.9',
    summary:
      'Technical architecture: multi-layer data grounding, joint population synthesis, counterfactual simulation, anti-hallucination constraints, Claude LLM orchestration, AWS reference architecture, and the enterprise REST API.',
    blocks: [
      // ------------------------------------------------------------------
      { h2: 'Architecture Overview', id: 'architecture-overview' },
      'The JTC Systems platform separates three questions: **what is true about a market** (grounding data), **who lives in it** (the synthetic population), and **how people decide** (the simulation engine). Each layer is versioned, validated, and independently scalable, so every forecast can be traced back to the exact data, population, and model versions that produced it.',
      {
        figure: {
          svg: ARCHITECTURE_SVG,
          caption:
            'Figure 1. JTC Systems reference architecture: data sources flow through grounding, population synthesis, and counterfactual simulation to decision-ready outputs.',
          md: 'Reference architecture (five tiers): (1) data sources — census and economic data, anonymized behavioral signals, and client first-party POS/CRM/catalog data; (2) Layer 1, multi-layer data grounding on an Amazon S3 data lake with Lambda ingestion, validation, and lineage; (3) Layer 2, joint population synthesis using iterative proportional fitting and dependency models with a PostgreSQL + pgvector trait store; (4) Layer 3, counterfactual simulation on ECS/EC2 workers with Claude reasoning, a deterministic rules engine, and Monte Carlo replicates; (5) outputs — probability distributions, segment breakdowns, recommendations, and a REST API.',
        },
      },

      // ------------------------------------------------------------------
      { h2: 'Layer 1: Multi-Layer Data Grounding', id: 'data-grounding' },
      'Synthetic agents are only as realistic as the data that shapes them. JTC Systems grounds every population in three complementary data layers, each documented with its source, coverage, and refresh date.',
      { h3: 'Macroeconomic and demographic foundations', id: 'macro-demographic-foundations' },
      'National census tables, household income and expenditure surveys, consumer price indices, inflation trends, and regional purchasing-power indicators define the structure of the population: who lives where, how households are composed, and how much they can realistically spend.',
      { h3: 'Anonymized behavioral signals', id: 'behavioral-signals' },
      'Aggregated search-intent trends, retail foot-traffic patterns, category purchase frequencies, and channel usage shape habits and preferences. Signals are used only in aggregate form; no individual browsing or location histories are modeled.',
      { h3: 'Client first-party data', id: 'first-party-data' },
      'POS transactions, CRM histories, loyalty data, product catalogs, pricing history, and past campaign results calibrate the population to a client’s actual customers. Records are pseudonymized and aggregated into statistical features before modeling, and they remain isolated within that client’s workspace.',
      { h3: 'Data quality controls', id: 'data-quality-controls' },
      {
        ul: [
          'Schema validation and anomaly detection on every ingested file',
          'Source lineage and version tags carried through to every simulation run',
          'Minimum group-size thresholds before any first-party aggregate is used',
          'Automated drift checks when refreshed data changes key distributions',
        ],
      },

      // ------------------------------------------------------------------
      { h2: 'Layer 2: Joint Population Synthesis', id: 'population-synthesis' },
      'Generic persona generators randomize traits independently, producing agents that rarely exist in reality—such as a low-income household with premium brand loyalty and no price sensitivity. Those incoherent agents inflate demand for premium products and hide segment-level risk. JTC Systems models traits jointly, so every agent is a statistically coherent combination of attributes.',
      { h3: 'Joint trait distributions', id: 'joint-trait-distributions' },
      'Marginal distributions are fitted to census and economic sources, then combined with iterative proportional fitting and conditional dependency models so that cross-tabulations—income by household size by region, for example—match observed data. Behavioral traits such as price sensitivity and habit strength are then sampled conditionally on each agent’s demographic and economic profile.',
      { h3: 'Agent trait schema', id: 'agent-trait-schema' },
      {
        table: {
          caption: 'Core trait groups carried by every JTC Systems agent',
          head: ['Trait group', 'Examples', 'Role in simulation'],
          rows: [
            ['Demographic', 'Age band, location, household size and composition', 'Defines needs, consumption volume, and media exposure'],
            ['Economic', 'Income tier, disposable budget, cost-of-living pressure', 'Sets hard spending limits and trade-down thresholds'],
            ['Behavioral', 'Price sensitivity, brand loyalty, habit strength, purchase frequency', 'Drives choice probabilities and switching inertia'],
            ['Channel', 'Store versus online preference, delivery expectations, device use', 'Determines where and how agents shop'],
            ['Social', 'Network ties, influence weight, susceptibility to word-of-mouth', 'Shapes diffusion, adoption momentum, and backlash'],
            ['Memory', 'Purchase history, prices seen, ads encountered, satisfaction', 'Carries experience forward across time steps'],
          ],
        },
      },
      { h3: 'Population validation', id: 'population-validation' },
      'Before a population is used for forecasting, it must pass three checks: structural validation against source distributions, behavioral backtesting against known historical events such as past price changes, and stability checks confirming that repeated runs converge. Populations that fail any check are recalibrated, not shipped.',

      // ------------------------------------------------------------------
      { h2: 'Layer 3: Counterfactual Simulation', id: 'counterfactual-simulation' },
      'A simulation compares a baseline world with one or more counterfactual worlds that differ by a single intervention. Because every world uses the same synthetic population, differences in outcomes isolate the causal effect of the decision being tested rather than noise from different samples.',
      { h3: 'Interventions you can test', id: 'interventions' },
      {
        ul: [
          'Retail, wholesale, regional, and subscription price changes',
          'New SKUs, bundles, pack sizes, and packaging designs',
          'Advertising messages, promotional offers, positioning, and channel mixes',
          'Store launches, market entries, and assortment changes',
          'Competitor price cuts, new entrants, supply shocks, and inflation scenarios',
        ],
      },
      { h3: 'Time-stepped agent decisions', id: 'time-stepped-decisions' },
      {
        ol: [
          '**Perceive:** each agent observes the prices, promotions, messages, availability, and social signals relevant to it.',
          '**Reason:** a language model interprets the stimulus in the context of the agent’s traits and memory, bounded by econometric choice priors.',
          '**Act:** the agent buys, switches, defers, or churns; a deterministic rules engine validates the action against budget and availability.',
          '**Update:** memory, habit strength, satisfaction, and social ties update before the next time step.',
        ],
      },
      { h3: 'Monte Carlo replicates and uncertainty', id: 'monte-carlo' },
      'Each scenario runs as multiple replicates with varied random seeds and agent samples. The spread of results becomes a probability distribution with confidence intervals for adoption, churn, units, revenue, and margin, so decision-makers see both the expected outcome and the realistic downside before they commit.',

      // ------------------------------------------------------------------
      { h2: 'Anti-Hallucination Constraints', id: 'anti-hallucination' },
      'Unconstrained language models produce fluent, agreeable, and frequently unrealistic answers. JTC Systems treats the LLM as one component inside a constrained system, never as an oracle. Six safeguards keep agent behavior grounded, bounded, and reproducible.',
      {
        cards: [
          {
            title: 'Grounded context only', icon: 'database',
            text: 'Each agent receives its own trait profile, relevant memory, and the scenario stimulus—nothing else. Agents never invent their own demographics, budgets, or preferences.',
          },
          {
            title: 'Structured, schema-validated actions', icon: 'check-circle',
            text: 'Agents return decisions through structured tool calls with fixed schemas. Malformed or out-of-range responses are rejected and resampled before they reach the simulation.',
          },
          {
            title: 'Deterministic rules engine', icon: 'scale',
            text: 'Budgets, inventory, availability, and channel access are enforced in code. An agent cannot buy what it cannot afford, find, or reach.',
          },
          {
            title: 'Econometric priors', icon: 'chart',
            text: 'Discrete-choice models estimated from market data bound how far LLM reasoning can shift choice probabilities, preventing sycophantic or extreme behavior.',
          },
          {
            title: 'Revealed choice, not stated opinion', icon: 'eye',
            text: 'Agents are not asked whether they like an idea. They choose among realistic alternatives, including competitors and the option of buying nothing at all.',
          },
          {
            title: 'Calibration and drift monitoring', icon: 'refresh',
            text: 'Aggregate behavior is compared with historical baselines before results are released, and deviations beyond tolerance trigger recalibration.',
          },
        ],
      },

      // ------------------------------------------------------------------
      { h2: 'LLM Orchestration with Claude', id: 'llm-orchestration' },
      'JTC Systems uses Anthropic’s Claude models through the Claude API for the reasoning-intensive parts of a simulation: interpreting creative and product descriptions, weighing trade-offs in context, maintaining persona memory across time steps, and producing structured decisions. Claude’s long context window, reliable tool use, and strong instruction following make it well suited to constraint-bound agent reasoning at scale.',
      {
        ul: [
          '**Tiered model routing:** fast, cost-efficient Claude models handle routine repeat decisions, while the most capable models handle complex deliberation such as evaluating new creative concepts.',
          '**Prompt caching:** shared scenario context—market description, product catalog, and competitive set—is cached across thousands of agent calls to reduce latency and inference cost.',
          '**Batch processing:** large asynchronous simulation runs use the Message Batches API, which lowers cost for non-interactive workloads.',
          '**Structured outputs:** agent decisions are returned through tool use with strict schemas, feeding directly into the deterministic rules engine.',
          '**Deployment flexibility:** inference can run through the Claude API or through Amazon Bedrock for customers who require AWS-native, region-specific processing.',
        ],
      },
      'The orchestration layer is model-agnostic by design. Routing policies can be tuned per simulation for cost, latency, and fidelity, and every new model generation is evaluated against the same historical backtests before it is adopted in production.',

      // ------------------------------------------------------------------
      { h2: 'Cloud Infrastructure on AWS', id: 'cloud-infrastructure' },
      'The platform’s reference architecture is built for Amazon Web Services and scales horizontally with population size and scenario volume.',
      {
        table: {
          caption: 'JTC Systems reference architecture components on AWS',
          head: ['Capability', 'AWS services', 'Role in the platform'],
          rows: [
            ['Data lake', 'Amazon S3 with server-side encryption (AWS KMS)', 'Raw, curated, and versioned grounding datasets and client uploads'],
            ['Ingestion and events', 'AWS Lambda, Amazon SQS', 'Event-driven validation, transformation, and job queueing'],
            ['Trait and memory store', 'Amazon RDS for PostgreSQL with pgvector', 'Relational agent traits, simulation metadata, and vector memory retrieval'],
            ['Simulation compute', 'Amazon ECS on AWS Fargate and Amazon EC2', 'Containerized batch workers that run population shards and replicates in parallel'],
            ['Agent reasoning', 'Claude API or Amazon Bedrock', 'LLM inference for constrained agent decisions'],
            ['Enterprise API', 'Amazon API Gateway, AWS Lambda', 'Authenticated, rate-limited endpoints for populations, simulations, and results'],
            ['Security and operations', 'AWS IAM, AWS KMS, Amazon CloudWatch, Amazon VPC', 'Least-privilege access, encryption, monitoring, and network isolation'],
          ],
        },
      },
      { h3: 'How simulations scale', id: 'how-simulations-scale' },
      'Each simulation job is partitioned by population shard, scenario, and Monte Carlo replicate. Partitions are queued and processed by stateless containerized workers, so throughput grows roughly in proportion to the compute allocated, without changing simulation logic. Results are aggregated, validated, and written back to the data lake and database for reporting and API access.',

      // ------------------------------------------------------------------
      { h2: 'Enterprise API', id: 'enterprise-api' },
      'Enterprise customers run simulations programmatically through a versioned REST API secured with scoped API keys. Core resources cover populations, simulation runs, and results, so simulation outputs can flow directly into pricing engines, BI dashboards, and planning tools.',
      {
        table: {
          caption: 'Core JTC Systems API resources (v1)',
          head: ['Endpoint', 'Purpose'],
          rows: [
            ['`POST /v1/populations`', 'Create or refresh a synthetic population from configured grounding sources'],
            ['`POST /v1/simulations`', 'Launch a baseline and one or more counterfactual scenario runs'],
            ['`GET /v1/simulations/{id}`', 'Check run status, progress, and configuration'],
            ['`GET /v1/simulations/{id}/results`', 'Retrieve distributions, segment breakdowns, and recommendations as JSON'],
          ],
        },
      },
      'Example request body for `POST /v1/simulations`:',
      { code: { lang: 'json', text: EXAMPLE_REQUEST } },
      'Complete API reference documentation, SDK examples, and sandbox credentials are provided to customers during onboarding. [Request API access](/contact/#api-access).',

      // ------------------------------------------------------------------
      { h2: 'Security by Design', id: 'security' },
      {
        ul: [
          'Synthetic agents contain no personally identifiable information',
          'Client data is isolated per workspace and encrypted in transit and at rest',
          'Client data is never used to train shared or third-party models',
          'Every run keeps a full audit trail: data versions, population versions, model versions, prompts, and random seeds',
        ],
      },
      'Read the [Privacy Policy](/privacy-policy/) and the [security and compliance FAQs](/faq/#security-compliance) for details on data handling, retention, and enterprise deployment options.',

      // ------------------------------------------------------------------
      { h2: 'Related Resources', id: 'related' },
      {
        ul: [
          '[Solutions by industry](/solutions/): how retail, FMCG, agency, pricing, and strategy teams apply the engine',
          '[Architecture and data grounding FAQs](/faq/#architecture-data): twenty direct answers on agents, data, and scale',
          '[Comparisons with surveys, focus groups and traditional ML](/faq/#comparisons)',
          '[Request a technical deep-dive](/contact/#demo) with the JTC Systems team',
        ],
      },
      {
        cta: {
          title: 'See the Engine Run on Your Market',
          text: 'Bring a real decision and your data. We will ground a synthetic population in your market, run the scenarios that matter, and walk your team through the architecture, constraints, and results.',
          actions: [
            { href: '/contact/#demo', label: 'Request a Simulation Demo' },
            { href: '/contact/#api-access', label: 'Request API Access', secondary: true },
          ],
        },
      },
    ],
  };
  page.schema = [techArticle(page, ctx)];
  return page;
};
