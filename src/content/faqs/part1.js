// src/content/faqs/part1.js
// FAQ categories 1–2: Core Platform basics and Multi-Agent Architecture & Data Grounding.
// Answers are plain text (no inline links) so they double as clean JSON-LD and snippet text.
export default [
  {
    id: 'core-platform',
    title: 'Core Platform & Predictive Simulation Basics',
    intro:
      'What JTC Systems is, how predictive behavioral simulation works, and what a synthetic population can tell you before you commit budget, inventory, or brand equity.',
    related:
      'Related: [How the engine works](/technology/#architecture-overview) · [Solutions by industry](/solutions/) · [Request a simulation demo](/contact/#demo)',
    items: [
      {
        q: 'What is JTC Systems?',
        a: 'JTC Systems is a predictive intelligence and multi-agent behavioral simulation platform. It builds synthetic populations, which are virtual replicas of real consumer markets, and runs counterfactual experiments on them so businesses can see how customers are likely to respond to a price change, product launch, packaging redesign, or campaign before committing budget, inventory, or brand equity. Every simulation returns probability distributions, segment breakdowns, and concrete recommendations.',
        featured: true,
      },
      {
        q: 'What is a predictive behavioral simulation?',
        a: 'A predictive behavioral simulation is a computational experiment in which thousands of AI agents, each representing a realistic consumer, react to a proposed change in their environment. Instead of asking people what they would do, JTC Systems models what they are likely to do given their budgets, habits, alternatives, and social influences. Repeating the simulation many times produces a distribution of outcomes rather than a single point estimate.',
      },
      {
        q: 'What is a synthetic population?',
        a: 'A synthetic population is a statistically accurate, privacy-safe replica of a real market, city, or customer base made of AI agents. In JTC Systems, each agent carries jointly modeled attributes such as income, household size, location, brand loyalty, price sensitivity, and purchasing habits. In aggregate, the population matches real-world demographic and economic distributions, yet no agent corresponds to an identifiable real person.',
        featured: true,
      },
      {
        q: 'What is the say-do gap, and why does it matter?',
        a: 'The say-do gap is the difference between what people say they will do in surveys or interviews and what they actually do when spending real money. Respondents overstate purchase intent, underreport price sensitivity, and give socially desirable answers, so decisions based on stated intent misjudge demand. JTC Systems closes the gap by simulating revealed behavior under real budget, habit, and competitive constraints.',
        featured: true,
      },
      {
        q: 'How does JTC Systems predict consumer behavior?',
        a: 'JTC Systems predicts behavior in three stages. Multi-layer data grounding combines census, economic, behavioral, and first-party data. Joint population synthesis generates agents whose traits preserve real-world correlations. Counterfactual simulation introduces a hypothetical intervention and tracks how agents adopt, switch, or churn over time, repeating runs to produce probability distributions and confidence ranges for every outcome.',
        featured: true,
      },
      {
        q: 'What is counterfactual testing?',
        a: 'Counterfactual testing asks what would happen if one thing changed. JTC Systems compares a baseline world with an alternative world that differs by a single intervention, such as a 7% price increase or a new bundle. Because both worlds use the same synthetic population, the difference in outcomes isolates the effect of that change. Teams can run many counterfactuals side by side without exposing real customers.',
      },
      {
        q: 'What types of business decisions can JTC Systems simulate?',
        a: 'JTC Systems simulates decisions that depend on how customers will react: retail and wholesale price changes, promotion depth, new product SKUs and bundles, packaging redesigns, advertising messages and positioning, store or market launches, assortment changes, loyalty program design, and responses to competitor moves or macroeconomic shifts such as inflation. Any decision with a measurable customer response can be framed as a simulation.',
      },
      {
        q: 'Who uses JTC Systems?',
        a: 'JTC Systems is built for retail, wholesale, and e-commerce brands managing multi-tier pricing and fast-moving inventory; FMCG and consumer electronics companies launching products; marketing and creative agencies that need fast audience validation; and enterprise strategy and product teams entering new markets or improving retention. Typical users include pricing managers, category managers, brand strategists, insights leads, and product executives.',
      },
      {
        q: 'How long does a JTC Systems simulation take?',
        a: 'Once a synthetic population has been grounded in your market data, individual JTC Systems scenario simulations typically complete in hours rather than the weeks or months traditional research requires. Initial setup, which includes connecting data sources, calibrating the population, and validating it against historical outcomes, takes longer and depends on data availability. After setup, teams can iterate on many scenario variants in a single working day.',
      },
      {
        q: 'What outputs does a JTC Systems simulation produce?',
        a: 'Every JTC Systems simulation produces probability distributions for adoption, conversion, switching, churn, units, and revenue; breakdowns by segment, region, channel, and income tier; driver analysis explaining which traits and conditions shaped the result; a comparison against the baseline scenario; and concrete recommendations. Results are delivered through dashboards, exportable reports, and API endpoints for integration with planning tools.',
      },
      {
        q: 'How accurate are JTC Systems predictions?',
        a: 'Accuracy depends on the quality of grounding data and how closely a scenario resembles observed market conditions. JTC Systems validates each population by backtesting: it simulates past interventions, such as a historical price change, and compares predicted outcomes with actual results before forecasting new ones. Every forecast is reported with confidence ranges, so teams see uncertainty explicitly rather than relying on a single number.',
      },
      {
        q: 'Is JTC Systems a survey tool or an AI focus group?',
        a: 'No. JTC Systems is a predictive simulation engine, not a survey tool or an AI focus group. Surveys and focus groups collect opinions; JTC Systems models decisions. Its agents do not answer questions in a polite, generic voice. They choose among realistic alternatives while constrained by budgets, habits, household needs, and competitive options, and their aggregate behavior is calibrated against real market data.',
      },
      {
        q: 'What is a digital wind tunnel for business decisions?',
        a: 'A digital wind tunnel is a controlled environment for testing an idea before exposing it to real-world forces. Aerospace engineers test wing designs before flight; JTC Systems lets businesses test prices, products, and campaigns against a synthetic market before launch. Teams can vary one factor at a time, observe how each customer segment reacts, and refine the decision without risking revenue or customer trust.',
      },
      {
        q: 'How many AI agents are in a JTC Systems simulation?',
        a: 'Population size is matched to the decision. Most JTC Systems simulations use thousands to tens of thousands of agents, enough to represent every relevant segment with statistical stability. Populations are sized so that the smallest segment of interest still contains enough agents to produce reliable estimates, and larger multi-region studies scale further because simulation workers run in parallel on cloud infrastructure.',
      },
      {
        q: 'Do I need a data science team to use JTC Systems?',
        a: 'No. JTC Systems is designed for business decision-makers. You describe the decision, for example raising a product price or launching a bundle, and the platform translates it into a simulation configuration. Results are presented as probability ranges, segment comparisons, and recommendations. Data science teams can go deeper through the API, export raw simulation outputs, and combine results with existing forecasting models.',
      },
      {
        q: 'What data do I need to get started with JTC Systems?',
        a: 'You can start with public data alone. JTC Systems maintains grounding layers built from census, income, inflation, and regional purchasing-power datasets. Accuracy improves when you add first-party data such as POS transactions, CRM history, product catalogs, pricing history, and past campaign results. First-party data is pseudonymized and aggregated before modeling, and simulations remain useful even when that data is partial.',
      },
      {
        q: 'Can JTC Systems replace traditional market research?',
        a: 'JTC Systems replaces much of the slow, expensive, and reactive work in traditional research, especially pricing studies, concept tests, and message tests. It is most powerful when paired with targeted real-world validation: simulate dozens of options, then confirm the strongest candidates with a small live test. That approach cuts research cost and time while focusing live experiments on the options most likely to succeed.',
      },
      {
        q: 'How is JTC Systems different from ChatGPT-style persona chatbots?',
        a: 'Generic chatbot personas are invented on the fly, tend to agree with the prompt, and have no budget or memory. JTC Systems agents are generated from jointly modeled statistical distributions, carry persistent memory and habit loops, and must make decisions within hard economic constraints enforced by a rules engine. Their aggregate behavior is calibrated against real data, so outputs reflect plausible markets rather than polite answers.',
      },
      {
        q: 'Which markets and regions does JTC Systems support?',
        a: 'JTC Systems can model any market where reliable demographic and economic data exists, including emerging markets with diverse income tiers and price-sensitive consumers. Populations are grounded in regional purchasing power, local inflation, currency, household composition, and channel preferences, so simulations reflect local realities whether prices are set in rupees, dollars, or another currency. Coverage expands as new regional datasets are integrated.',
      },
      {
        q: 'How do I request a JTC Systems demo?',
        a: 'Submit a simulation demo request on the JTC Systems contact page with your company name, role, and the decision you want to test. The team reviews each request, schedules a working session, and proposes a scoped pilot simulation grounded in your market. Enterprise teams can also request API access to evaluate integration with existing forecasting, pricing, and analytics systems.',
      },
    ],
  },
  {
    id: 'architecture-data',
    title: 'Multi-Agent AI Architecture & Data Grounding',
    intro:
      'How JTC Systems builds behaviorally grounded agents: the data layers, joint trait modeling, LLM orchestration, anti-hallucination constraints, and the cloud infrastructure that runs every simulation.',
    related:
      'Related: [Data grounding](/technology/#data-grounding) · [Joint population synthesis](/technology/#population-synthesis) · [Anti-hallucination constraints](/technology/#anti-hallucination) · [Cloud infrastructure](/technology/#cloud-infrastructure)',
    items: [
      {
        q: 'What is multi-agent behavioral modeling?',
        a: 'Multi-agent behavioral modeling simulates a market as many individual decision-makers rather than one aggregate equation. In JTC Systems, each agent perceives its environment, evaluates options against its own preferences and constraints, acts, and updates its memory. Market-level outcomes such as adoption curves, switching, and word-of-mouth effects emerge from those interactions, capturing heterogeneity and feedback loops that averaged statistical models typically miss.',
      },
      {
        q: 'What does joint population modeling mean?',
        a: 'Joint population modeling means generating agent traits together so their real-world correlations are preserved. Income, household size, location, brand loyalty, and price sensitivity are not independent: urban higher-income households behave differently from rural households of the same age. JTC Systems reconstructs joint distributions from multiple datasets, so each agent is a statistically coherent combination of traits rather than a random mix.',
      },
      {
        q: 'Why are independently randomized AI personas inaccurate?',
        a: 'When traits are randomized independently, simulations produce combinations that rarely occur in reality, such as low-income households with premium brand loyalty and no price sensitivity. Those incoherent agents distort demand forecasts, inflate adoption of premium products, and hide segment-level risk. JTC Systems uses joint modeling to eliminate them, keeping the synthetic population aligned with census cross-tabulations and observed transaction patterns.',
      },
      {
        q: 'How does JTC Systems ground AI agents in real-world data?',
        a: 'JTC Systems grounds agents in three data layers. Macroeconomic and demographic data, including census tables, income tiers, inflation, and regional purchasing power, define population structure. Anonymized, aggregated behavioral signals such as search intent, foot-traffic patterns, and category purchase rates shape habits and preferences. Client first-party records, including POS transactions and CRM history, calibrate the population to actual customers and products.',
      },
      {
        q: 'What data sources does JTC Systems use for grounding?',
        a: 'JTC Systems combines public statistical sources such as national census tables, household income and expenditure surveys, consumer price indices, and regional economic indicators; aggregated behavioral datasets covering search interest, retail foot traffic, and category purchasing; and client first-party data such as POS records, CRM histories, loyalty data, product catalogs, and past campaign results. Every source is versioned and documented with its lineage.',
      },
      {
        q: 'How does JTC Systems use large language models?',
        a: 'Large language models provide nuanced reasoning inside JTC Systems simulations: interpreting ad messages, comparing product attributes, weighing trade-offs, and maintaining persona memory across time steps. The LLM never acts alone. Its decisions are bounded by econometric choice priors, validated by a deterministic rules engine that enforces budgets and availability, and calibrated against observed market behavior, keeping agent behavior realistic and auditable.',
      },
      {
        q: 'Which AI models power JTC Systems agents?',
        a: "JTC Systems uses Anthropic's Claude models through the Claude API, or through Amazon Bedrock for AWS-native deployments, for behavioral reasoning, persona memory, and counterfactual dialogue. Tiered routing sends routine decisions to fast, cost-efficient models and complex deliberation, such as interpreting new creative concepts, to the most capable models. The orchestration layer is model-agnostic, so routing can be tuned for cost, latency, and fidelity.",
      },
      {
        q: 'How does JTC Systems prevent AI hallucinations in simulations?',
        a: 'JTC Systems applies anti-hallucination constraints at every layer. Agents receive only their grounded trait profile, relevant memory, and the scenario stimulus. Decisions must be returned as schema-validated structured outputs. A deterministic rules engine rejects actions that violate budgets, inventory, or availability. Econometric priors bound how far reasoning can shift choice probabilities, and aggregate results are calibrated against historical data before release.',
        featured: true,
      },
      {
        q: 'What is persona memory in agent-based simulation?',
        a: 'Persona memory is the persistent record each agent keeps during a simulation: products purchased, prices seen, ads encountered, satisfaction outcomes, and social signals from other agents. It lets agents form habits, gain or lose brand loyalty, and respond realistically to repeated exposure. JTC Systems stores memory in PostgreSQL with pgvector, so the most relevant history is retrieved to inform each decision.',
      },
      {
        q: 'How are price elasticity and habits modeled for each agent?',
        a: 'Each JTC Systems agent carries an individual price-sensitivity coefficient derived from its income, category, and purchasing patterns, plus a habit-strength parameter that measures resistance to switching. Elasticity priors come from econometric estimates fitted to POS data or category benchmarks. During a simulation, habits strengthen with repeat purchases and weaken after negative experiences, producing realistic inertia and switching behavior.',
      },
      {
        q: 'How do social influence and word-of-mouth work in the simulation?',
        a: 'JTC Systems connects agents through social networks that reflect household, neighborhood, and demographic similarity. When an agent adopts a product or abandons a brand, connected agents receive that signal, weighted by their susceptibility to influence. This produces diffusion dynamics such as early-adopter clusters, tipping points, and backlash, so teams can see how quickly an intervention spreads and which segments drive momentum.',
      },
      {
        q: 'How does JTC Systems simulate behavior over time?',
        a: 'JTC Systems runs simulations in discrete time steps, such as days or weeks. At each step, agents perceive prices, promotions, ads, and competitor offers; reason about their options; act; and update memory and habits. Running across many steps reveals dynamics that one-off surveys cannot capture, including trial spikes, repeat purchase rates, gradual churn, seasonal effects, and the decay of promotional lift.',
      },
      {
        q: 'What is Monte Carlo simulation, and how does JTC Systems use it?',
        a: 'Monte Carlo simulation repeats an experiment many times with varied random seeds to measure the range of possible outcomes. JTC Systems runs each scenario as multiple replicates, varying agent sampling and stochastic decisions. The spread of results forms probability distributions and confidence intervals for adoption, churn, units, and revenue, so decision-makers see both the expected result and the realistic downside.',
      },
      {
        q: 'How does JTC Systems validate a synthetic population?',
        a: 'JTC Systems validates every synthetic population with three checks. Structural validation confirms that marginal and joint distributions match census and economic sources. Behavioral validation backtests the population against known past events, such as historical price changes or launches, comparing simulated and actual outcomes. Stability validation confirms that repeated runs converge. Populations that fail any check are recalibrated before forecasting.',
      },
      {
        q: 'Can JTC Systems use our first-party POS and CRM data?',
        a: "Yes. First-party data substantially improves JTC Systems accuracy. POS transactions, CRM histories, loyalty records, catalogs, and pricing history are ingested through secure uploads, cloud storage connectors, or the API. Records are pseudonymized and aggregated into statistical features with minimum group-size thresholds before modeling, so agents inherit realistic purchasing patterns without containing customer identities. Data stays isolated in that client's workspace.",
      },
      {
        q: 'How does JTC Systems handle missing or sparse data?',
        a: 'Sparse data is common, especially for new categories or emerging markets. JTC Systems fills gaps hierarchically: when local data is thin, it borrows statistical strength from related regions, categories, or demographic groups, then widens confidence intervals to reflect the added uncertainty. Every forecast documents which inputs were observed and which were inferred, so teams know how much evidence supports each conclusion.',
      },
      {
        q: 'How does JTC Systems calibrate simulations to real-world outcomes?',
        a: 'Calibration adjusts model parameters until simulated behavior reproduces observed baselines. JTC Systems compares simulated market shares, purchase frequencies, price responses, and churn rates against historical POS, panel, or published data, then tunes elasticity priors, habit strengths, and influence weights. Calibration is repeated when new data arrives, preventing drift as markets, prices, and consumer preferences change.',
      },
      {
        q: 'What cloud infrastructure does JTC Systems run on?',
        a: 'JTC Systems is built on Amazon Web Services. Grounding datasets and client uploads live in an Amazon S3 data lake encrypted with AWS KMS. Agent traits and vector memory use Amazon RDS for PostgreSQL with pgvector. Containerized simulation workers run on Amazon ECS with AWS Fargate and Amazon EC2, AWS Lambda and Amazon SQS handle ingestion, and Amazon API Gateway serves the enterprise API.',
      },
      {
        q: 'How does JTC Systems scale to large simulations?',
        a: 'JTC Systems partitions each simulation job by population shard, scenario, and Monte Carlo replicate, then distributes partitions across stateless containerized workers that scale horizontally. Shared scenario context is prompt-cached to cut inference cost and latency, and large asynchronous runs use the Message Batches API. Compute therefore grows with agent count and scenario volume without any change to simulation logic.',
      },
      {
        q: 'Are JTC Systems simulations reproducible?',
        a: 'Yes, within honest limits. Every JTC Systems run records its population version, grounding dataset versions, scenario configuration, model versions, prompts, and random seeds. Re-running a configuration regenerates the identical population and statistically consistent results; individual LLM responses are not bit-for-bit identical, which is why outcomes are reported as distributions. This audit trail supports internal review and comparison across versions.',
      },
    ],
  },
];
