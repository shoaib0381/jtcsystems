/**
 * /privacy-policy/ — B2B SaaS Privacy Policy.
 * All contact values come from site.config.js via ctx helpers.
 */
export default (ctx) => {
  const { site } = ctx;
  const name = site.COMPANY_LEGAL_NAME;
  const email = ctx.emailMd('CONTACT_EMAIL');

  return {
    slug: 'privacy-policy',
    path: '/privacy-policy/',
    breadcrumb: 'Privacy Policy',
    title: 'Privacy Policy | JTC Systems Predictive Simulation Platform',
    description:
      'Read the JTC Systems Privacy Policy: zero-PII synthetic data grounding, enterprise data isolation, GDPR and CCPA rights, retention, and security practices.',
    h1: 'JTC Systems Privacy Policy',
    lead:
      'This policy explains what information JTC Systems collects, how we use and protect it, and the rights you have. Our simulations run on synthetic agents built from aggregated statistics, customer data stays isolated per workspace, and we never sell personal information or use customer data to train shared models.',
    meta: `Effective date: ${ctx.formatDate(site.LEGAL_EFFECTIVE_DATE)}`,
    ogType: 'article',
    article: true,
    schemaType: 'WebPage',
    changefreq: 'yearly',
    priority: '0.3',
    summary:
      'Privacy Policy covering zero-PII synthetic data grounding, enterprise data isolation, AI model providers and subprocessors, retention, GDPR and CCPA/CPRA rights, and security practices.',
    blocks: [
      { h2: '1. Scope and Who We Are', id: 'scope' },
      `${name} ("${name}," "we," "us," or "our") provides a predictive intelligence and multi-agent behavioral simulation platform, together with related APIs, pilot engagements, and support (the "Services"). This Privacy Policy applies to personal information we process through our website at [${ctx.url('/')}](/), through demo and contact requests, and in providing the Services to business customers.`,
      `The Services are designed for organizations, not consumers. Where we process personal information contained in data that a business customer uploads to the platform, we act on that customer's behalf, and the customer's own privacy notice governs that processing, as described in [Controller and Processor Roles](/privacy-policy/#roles). Use of the Services is also governed by our [Terms of Service](/terms-of-service/).`,

      { h2: '2. Summary of Key Commitments', id: 'key-commitments' },
      {
        ul: [
          '**Zero-PII synthetic agents:** simulation agents are generated from aggregated statistical distributions and do not correspond to real, identifiable people.',
          '**Data minimization:** direct identifiers such as names, email addresses, and phone numbers are not required to run a simulation.',
          '**Enterprise data isolation:** each customer workspace is logically isolated, and customer data is never pooled across customers.',
          '**No model training on Customer Data:** we do not use Customer Data to train shared models, and our AI model providers do not train on data we submit.',
          '**No sale or sharing:** we do not sell personal information or share it for cross-context behavioral advertising.',
          '**Your rights respected:** we support access, correction, deletion, and other rights under GDPR, UK GDPR, and CCPA/CPRA.',
        ],
      },

      { h2: '3. Information We Collect', id: 'information-we-collect' },
      { h3: 'Website visitors and demo requests' },
      'When you submit a demo, API access, or contact request, we collect the information you provide, such as your name, work email address, company, role, area of interest, and the content of your message. Our web servers and hosting provider may also record standard technical data, including IP address, browser type, requested pages, and timestamps, for security and reliability purposes.',
      { h3: 'Customer account data' },
      'When an organization becomes a customer, we collect business contact and account information for its authorized users, such as names, work email addresses, roles, authentication data, billing contacts, and records of how users interact with the platform, including audit logs of administrative actions and API usage.',
      { h3: 'Customer Data uploaded to the platform' },
      '"Customer Data" means data a customer uploads or connects to the Services, such as point-of-sale transactions, CRM history, loyalty records, product catalogs, pricing history, and campaign results. Customers control what they upload. We ask customers to remove direct identifiers before upload, and we process Customer Data only to provide the Services to that customer.',
      { h3: 'Public and licensed aggregate datasets' },
      'To ground synthetic populations, we use public and licensed statistical sources such as census tables, household income and expenditure surveys, consumer price indices, regional economic indicators, and aggregated behavioral signals such as search-interest trends and retail foot-traffic patterns. These sources are used in aggregate form and are not used to identify individuals.',

      { h2: '4. Zero-PII Synthetic Data Grounding', id: 'synthetic-data' },
      'Our platform predicts behavior by simulating synthetic agents rather than tracking real people. We protect privacy at each stage of the pipeline:',
      {
        ul: [
          '**Aggregated foundations:** agent traits are sampled from statistical distributions fitted to aggregate data, so no synthetic agent is a copy of, or is linked to, a real individual.',
          '**Pseudonymization:** first-party Customer Data is pseudonymized and transformed into statistical features before it is used for modeling.',
          '**Minimum group-size thresholds:** aggregates derived from Customer Data are used only when they describe groups large enough to prevent singling out individuals.',
          '**No re-identification:** we do not attempt to re-identify individuals from Customer Data, aggregates, or synthetic populations, and our Terms of Service prohibit customers from doing so.',
          '**Segment-level outputs:** simulation results are reported as distributions and segment breakdowns, not as predictions about identifiable people.',
        ],
      },

      { h2: '5. How We Use Information', id: 'how-we-use-information' },
      {
        ul: [
          'To respond to demo, API access, partnership, and support requests.',
          'To provide, operate, maintain, and secure the Services, including authenticating users and running simulations.',
          'To ground, calibrate, and validate synthetic populations for the specific customer whose data is used.',
          'To communicate with customers about their accounts, service updates, security notices, and billing.',
          'To monitor, debug, and improve the reliability and performance of our website and platform using operational and aggregated usage data.',
          'To detect, prevent, and investigate fraud, abuse, and security incidents.',
          'To comply with legal obligations and enforce our agreements.',
        ],
      },
      'We send marketing emails only where permitted by law, and every marketing message includes a way to opt out.',

      { h2: '6. Legal Bases for Processing', id: 'legal-bases' },
      'Where the EU or UK General Data Protection Regulation applies, we rely on the following legal bases under Article 6:',
      {
        ul: [
          '**Contract:** to provide the Services to customers and their authorized users.',
          '**Legitimate interests:** to respond to business inquiries, secure and improve our Services, and conduct business-to-business communications, balanced against your rights and interests.',
          '**Legal obligation:** to meet tax, accounting, and other legal requirements.',
          '**Consent:** where we ask for it, such as for certain marketing communications. You may withdraw consent at any time.',
        ],
      },

      { h2: '7. Controller and Processor Roles', id: 'roles' },
      `${name} acts as a **controller** for personal information collected through our website, demo requests, and customer account management. For personal information contained in Customer Data, ${name} acts as a **processor** (or service provider) on behalf of the customer, which remains the controller. We process Customer Data only on the customer's documented instructions, as set out in our customer agreement and data processing agreement (DPA). A DPA, including Standard Contractual Clauses where required, is available to customers on request.`,

      { h2: '8. Enterprise Data Isolation and Security', id: 'security' },
      'We apply administrative, technical, and organizational safeguards designed to protect personal information, including:',
      {
        ul: [
          'Logical isolation of each customer workspace, with separate storage partitions, database schemas, and simulation environments.',
          'Encryption in transit using TLS 1.2 or higher and encryption at rest using AES-256 with keys managed through cloud key management services.',
          'Multi-factor authentication, role-based access control, and least-privilege access to production systems.',
          'Audit logging of administrative actions and API access.',
          'Dedicated single-tenant deployments in a customer-specific cloud account or virtual private cloud, where contracted.',
          'Security controls aligned with recognized frameworks such as the SOC 2 Trust Services Criteria and ISO/IEC 27001.',
        ],
      },
      'No method of transmission or storage is completely secure, but we continuously review and strengthen our safeguards. See the [security and compliance FAQs](/faq/#security-compliance) for more detail.',

      { h2: '9. AI Model Providers, Cloud Infrastructure, and Subprocessors', id: 'subprocessors' },
      'We use carefully selected service providers ("subprocessors") to deliver the Services, under written agreements that require them to protect personal information and use it only to provide services to us. Key categories include:',
      {
        ul: [
          '**Cloud infrastructure:** Amazon Web Services hosts our data storage, databases, and simulation compute.',
          '**AI model providers:** Anthropic provides Claude models, accessed through the Claude API or Amazon Bedrock, for agent reasoning within simulations. We use model providers under commercial terms that do not permit them to train their models on data we submit.',
          '**Business operations:** providers for website hosting, form handling, email, customer support, and billing.',
        ],
      },
      `We do not use Customer Data to train shared models or to improve other customers' simulations. A current list of subprocessors is available to customers on request at ${email}, and we notify customers of material subprocessor changes as described in our DPA.`,
      'We may also disclose personal information when required by law or valid legal process, to protect the rights, property, or safety of our customers, users, or the public, or in connection with a merger, acquisition, financing, or sale of assets, subject to standard confidentiality protections.',

      { h2: '10. Data Retention', id: 'retention' },
      {
        ul: [
          '**Customer Data:** retained for the duration of the customer agreement or as the customer instructs, then deleted from active systems. Backups expire on a fixed rotation.',
          '**Synthetic populations:** built from aggregated statistics and retained or deleted at the customer’s choice.',
          '**Account data and audit logs:** retained while the account is active and for a reasonable period afterward to meet security, legal, and accounting obligations.',
          '**Demo and contact requests:** retained for as long as needed to respond to and follow up on your inquiry, after which they are deleted or anonymized.',
        ],
      },

      { h2: '11. International Data Transfers', id: 'international-transfers' },
      'We and our subprocessors may process personal information in countries other than the one in which it was collected. When we transfer personal information from the European Economic Area, the United Kingdom, or Switzerland to countries that have not been found to provide adequate protection, we rely on appropriate safeguards such as the European Commission’s Standard Contractual Clauses and the UK International Data Transfer Addendum. Enterprise customers can request region-specific processing where contracted.',

      { h2: '12. Your Privacy Rights', id: 'your-rights' },
      { h3: 'GDPR and UK GDPR rights' },
      'If you are in the European Economic Area or the United Kingdom, you may have the right to access, rectify, or erase your personal information; restrict or object to its processing; receive it in a portable format; and withdraw consent at any time. You also have the right to lodge a complaint with your local data protection authority.',
      { h3: 'California (CCPA/CPRA) rights' },
      'If you are a California resident, you may have the right to know what personal information we collect, use, and disclose; to request deletion; to correct inaccurate information; and to opt out of the sale or sharing of personal information. We do not sell personal information and do not share it for cross-context behavioral advertising. We do not use or disclose sensitive personal information for purposes that would require a right to limit. We will not discriminate against you for exercising your rights.',
      { h3: 'How to exercise your rights' },
      `Send your request to ${email}. We will verify your request using information reasonably necessary to confirm your identity, and you may use an authorized agent where permitted by law. We respond within the time required by applicable law. If your personal information is contained in Customer Data that a business customer uploaded, we will direct your request to that customer, which controls the data, and assist it as required by our agreement.`,

      { h2: '13. Cookies and Tracking', id: 'cookies' },
      'This website currently sets no advertising or analytics cookies and runs no third-party tracking scripts. Our hosting provider may process technical request data, such as IP addresses, to deliver and protect the site. When you submit the demo request form, your submission is sent to our form-handling provider or directly to our email so that we can respond. If we introduce analytics or other cookies in the future, we will update this policy and request consent where required.',

      { h2: "14. Children's Privacy", id: 'children' },
      'The Services are intended for businesses and are not directed to children. We do not knowingly collect personal information from anyone under 16 years of age. If you believe a child has provided us with personal information, contact us and we will delete it.',

      { h2: '15. Security Incident Notification', id: 'incident-notification' },
      'If we become aware of a security incident that results in unauthorized access to personal information we process, we will investigate promptly, take steps to contain and remediate it, and notify affected customers without undue delay and as required by applicable law and our customer agreements. Where we act as a processor, we support customers in meeting their own notification obligations.',

      { h2: '16. Changes to This Policy', id: 'changes' },
      'We may update this Privacy Policy as our Services, technology, or legal obligations change. When we make material changes, we will update the effective date at the top of this page and, where appropriate, notify customers by email or through the platform before the changes take effect.',

      { h2: '17. Contact Us', id: 'contact' },
      'For privacy questions, data subject requests, or to request our DPA or subprocessor list, contact:',
      {
        dl: [
          ['Company', name],
          ['Email', email],
          ['Address', site.OFFICE_ADDRESS],
          ['Website', `[${ctx.url('/')}](/)`],
        ],
      },
      'You can also reach us through our [contact page](/contact/).',
    ],
  };
};
