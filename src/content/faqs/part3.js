/**
 * FAQ categories 6–7: Enterprise Security, Privacy, Compliance & API Integration;
 * Comparisons. Answers are plain text, 50–90 words, direct answer first.
 */
export default [
  {
    id: 'security-compliance',
    title: 'Enterprise Security, Privacy, Compliance & API Integration',
    intro:
      'How JTC Systems protects client data, supports privacy regulation, and integrates with enterprise systems. Synthetic agents contain no personal data, and every customer workspace is isolated by design.',
    related:
      'Related: [Privacy Policy](/privacy-policy/) · [Enterprise API](/technology/#enterprise-api) · [Security by design](/technology/#security)',
    items: [
      {
        q: 'Does JTC Systems use personally identifiable information?',
        a: 'Synthetic agents contain no personally identifiable information. They are generated from aggregated statistical distributions, so no agent corresponds to a real, identifiable person. When clients provide first-party data, JTC Systems pseudonymizes it, aggregates it into statistical features, and applies minimum group-size thresholds before modeling. Direct identifiers such as names, email addresses, and phone numbers are not required to run a simulation and should be removed before upload.',
        featured: true,
      },
      {
        q: 'Is JTC Systems compliant with GDPR and CCPA?',
        a: 'JTC Systems is designed to support GDPR and CCPA/CPRA compliance. It practices data minimization, processes client personal data only on documented instructions as a processor, offers data processing agreements, honors data subject rights requests, and does not sell or share personal information. Because synthetic populations are built from aggregated statistics rather than individual records, they carry far less privacy risk than traditional consumer panel research.',
      },
      {
        q: 'How does JTC Systems isolate enterprise customer data?',
        a: "Each enterprise customer's data is logically isolated in its own encrypted storage partitions, database schemas, and simulation workspaces, with access governed by role-based permissions. Client data is never pooled across customers or used to ground another customer's simulations. For organizations with stricter requirements, JTC Systems supports dedicated single-tenant deployments in a customer-specific cloud account or virtual private cloud.",
      },
      {
        q: 'Is client data used to train AI models?',
        a: "No. Client data is used only to ground and calibrate that client's own simulations. JTC Systems does not use client data to train shared models or to improve other customers' simulations, and it works with foundation model providers under commercial terms that do not permit them to train on submitted data. Clients retain ownership of their data and can request its deletion at any time.",
      },
      {
        q: 'How is data encrypted in JTC Systems?',
        a: 'Data is encrypted in transit with TLS 1.2 or higher and at rest with AES-256, using keys managed through cloud key management services. Access to production systems requires multi-factor authentication and follows least-privilege principles, and administrative actions are captured in audit logs. Encryption keys are rotated on a regular schedule, and customer-managed keys can be supported for dedicated enterprise deployments.',
      },
      {
        q: 'Does JTC Systems offer an API?',
        a: 'Yes. JTC Systems provides a versioned REST API that lets enterprise customers create synthetic populations, configure and launch simulations, check job status, and retrieve results as structured JSON. Access uses scoped API keys, is rate-limited, and is logged. Teams use the API to feed simulation outputs into pricing engines, BI dashboards, planning tools, and data warehouses. Full reference documentation is provided during onboarding.',
      },
      {
        q: 'How does JTC Systems integrate with existing data systems?',
        a: 'JTC Systems ingests data through secure file uploads, Amazon S3 storage connectors, and API endpoints, and accepts common formats including CSV, Parquet, and JSON. Results can be exported to data warehouses, BI tools, and spreadsheets, or retrieved programmatically through the API. Integrations are configured during onboarding so that populations can be recalibrated as new POS or CRM data arrives.',
      },
      {
        q: 'Can JTC Systems be deployed in our own cloud environment?',
        a: "Yes, for enterprise customers with strict data residency or security requirements. The containerized JTC Systems architecture can be deployed into a dedicated AWS account or virtual private cloud, keeping data inside the customer's controlled environment. Model inference can run through the Claude API or Amazon Bedrock, depending on regional and compliance needs. Deployment scope, maintenance responsibilities, and support terms are defined in the enterprise agreement.",
      },
      {
        q: 'What security certifications does JTC Systems have?',
        a: 'JTC Systems builds its security program on controls aligned with the SOC 2 Trust Services Criteria and ISO/IEC 27001, covering access control, encryption, logging, vendor management, and incident response. Enterprise customers can request current security documentation, completed security questionnaires, and the status of any formal third-party audits through the contact page as part of procurement review.',
      },
      {
        q: 'How does JTC Systems handle data retention and deletion?',
        a: "Client data is retained only as long as needed to deliver the contracted services, or as specified in the customer agreement. Customers can request deletion of uploaded data and derived features at any time; data is removed from active systems promptly, and backups expire on a fixed rotation. Synthetic populations built from aggregated statistics can be retained or deleted at the customer's choice.",
      },
    ],
  },
  {
    id: 'comparisons',
    title: 'Comparisons: JTC Systems vs. Surveys, Focus Groups & Traditional ML',
    intro:
      'How predictive simulation relates to the research and forecasting methods teams already use. Each method has a legitimate role; these answers explain where JTC Systems adds the most value.',
    related:
      'Related: [Comparison table](/#comparison) · [Technology overview](/technology/) · [Solutions by industry](/solutions/)',
    items: [
      {
        q: 'How is JTC Systems different from traditional market surveys?',
        a: 'Surveys measure what people say; JTC Systems simulates what people are likely to do. Surveys take weeks, cover one questionnaire per wave, and suffer from stated-intent bias. JTC Systems runs scenarios in hours, tests unlimited counterfactuals on the same population, and constrains every agent by budget, habit, and available alternatives. The output is a probability distribution of behavior, not a percentage of opinions.',
        featured: true,
      },
      {
        q: 'How does JTC Systems compare to focus groups?',
        a: 'Focus groups provide rich qualitative insight from a small number of participants, but their results are shaped by group dynamics, moderator influence, and dominant voices. JTC Systems simulates thousands of statistically representative agents, each deciding independently under real constraints, and quantifies outcomes by segment. Focus groups remain valuable for exploring new ideas; JTC Systems is better suited to predicting how those ideas will perform in market.',
      },
      {
        q: 'How does JTC Systems compare to A/B testing?',
        a: 'A/B testing measures real behavior, but only after exposing live customers, and it needs significant traffic to test one set of variants at a time. JTC Systems evaluates options before launch with no customer exposure, and it can simulate scenarios live tests cannot, such as competitor price cuts or macroeconomic shocks. The strongest approach uses simulation to shortlist options and A/B testing to confirm the winners.',
      },
      {
        q: 'How is JTC Systems different from traditional machine learning forecasting?',
        a: 'Traditional machine learning forecasts extrapolate patterns from historical data, so they struggle with decisions that have no precedent, such as a new product, a new price point, or a new market. JTC Systems models the mechanisms behind behavior, including budgets, preferences, habits, and social influence, so it can simulate counterfactual scenarios outside the historical record while still being calibrated against historical outcomes.',
      },
      {
        q: 'How does JTC Systems compare to conjoint analysis?',
        a: "Conjoint analysis estimates preferences from respondents' choices among product profiles in a survey, so it inherits stated-preference bias and the limits of survey fatigue. JTC Systems applies similar choice logic to synthetic agents constrained by real budgets, habits, and competitive alternatives, then simulates behavior over time, including repeat purchase, word-of-mouth, and competitor response, which a static conjoint study cannot capture.",
      },
      {
        q: 'How does JTC Systems compare to synthetic data generators?',
        a: 'Synthetic data generators create artificial records that statistically resemble an existing dataset, mainly for privacy-safe analytics or model training. JTC Systems goes further: its synthetic populations are agents that make decisions, remember experiences, influence one another, and react to interventions over time. The goal is not to replicate a table but to predict how a market will behave under conditions that have not yet occurred.',
      },
      {
        q: 'How does JTC Systems compare to traditional agent-based models?',
        a: 'Traditional agent-based models rely on hand-coded rules that are transparent but often too rigid to interpret messaging, product descriptions, or nuanced trade-offs. JTC Systems combines rule-based constraints and econometric priors with LLM reasoning, so agents can interpret complex stimuli such as ad copy or packaging while still obeying budgets and calibrated behavior patterns. The hybrid design adds realism without sacrificing control.',
      },
      {
        q: 'Why use JTC Systems instead of asking an LLM directly about customers?',
        a: 'Asking a general-purpose LLM about your customers returns a plausible-sounding average opinion with no grounding in your market data, no segment structure, and no uncertainty estimate. LLMs also tend to agree with the framing of the question. JTC Systems grounds thousands of jointly modeled agents in real data, enforces economic constraints, runs repeated simulations, and calibrates results into quantified, segment-level forecasts.',
      },
      {
        q: 'How does JTC Systems compare to traditional market research firms on cost and speed?',
        a: 'Traditional research firms typically take weeks to months to deliver a study and price each project separately, so every new question requires new budget and time. JTC Systems delivers scenario results in hours once a population is grounded, and each additional scenario has a low marginal cost. Teams can test far more options per decision and re-run analyses whenever market conditions change.',
      },
      {
        q: 'When should a business use JTC Systems versus traditional research?',
        a: 'Use JTC Systems to compare many options quickly, predict behavior under real constraints, test scenarios that cannot be run live, or quantify segment-level outcomes before committing capital. Use qualitative research to explore entirely unknown needs or emotional motivations. Many teams combine both: qualitative work to generate ideas, JTC Systems to predict performance, and a small live test to confirm the winning option.',
      },
    ],
  },
];
