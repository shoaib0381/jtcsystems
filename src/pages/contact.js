/**
 * /contact/ — demo request form, API access, direct contact details.
 * The form posts to DEMO_FORM_ENDPOINT, or falls back to mailto:CONTACT_EMAIL.
 */
import { escapeHtml } from '../lib/util.js';

const INTERESTS = [
  'Pricing & margin optimization',
  'Product & packaging validation',
  'Marketing & messaging pre-testing',
  'Market expansion & demand forecasting',
  'Competitive & macro scenario planning',
  'Enterprise API access',
  'Partnership',
];

function demoForm(ctx) {
  const endpoint = String(ctx.site.DEMO_FORM_ENDPOINT || '').trim();
  const action = endpoint || `mailto:${ctx.site.CONTACT_EMAIL}?subject=Simulation%20Demo%20Request`;
  const enctype = endpoint ? '' : ' enctype="text/plain"';
  const options = INTERESTS.map((o) => `<option>${escapeHtml(o)}</option>`).join('');
  return `<form class="form" id="demo-form" action="${escapeHtml(action)}" method="post"${enctype}>
<div class="field"><label for="name">Full name</label><input id="name" name="name" type="text" autocomplete="name" required></div>
<div class="field"><label for="email">Work email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div class="field"><label for="company">Company</label><input id="company" name="company" type="text" autocomplete="organization" required></div>
<div class="field"><label for="role">Role</label><input id="role" name="role" type="text" autocomplete="organization-title"></div>
<div class="field field-full"><label for="interest">Primary interest</label><select id="interest" name="interest">${options}</select></div>
<div class="field field-full"><label for="message">Decision you want to test</label><textarea id="message" name="message" rows="5" required></textarea></div>
<p class="form-note">Submissions are handled under our <a href="${escapeHtml(ctx.href('/privacy-policy/'))}">Privacy Policy</a>. Please do not include customer personal data in this form.</p>
<button class="button" type="submit">Request a Simulation Demo</button>
</form>`;
}

export default (ctx) => ({
  slug: 'contact',
  path: '/contact/',
  breadcrumb: 'Contact',
  title: 'Contact JTC Systems | Request a Predictive Simulation Demo',
  description:
    'Contact JTC Systems to request a predictive simulation demo or enterprise API access. Tell us the pricing, launch, or campaign decision you need to test.',
  h1: 'Contact JTC Systems',
  lead:
    'Request a predictive simulation demo, enterprise API access, or a partnership conversation. Tell us the decision you are facing, whether pricing, a product launch, a campaign, or an expansion, and the JTC Systems team will respond with a scoped simulation proposal.',
  ogType: 'website',
  article: false,
  schemaType: 'ContactPage',
  changefreq: 'monthly',
  priority: '0.8',
  summary:
    'Request a JTC Systems simulation demo or enterprise API access, and find direct contact details.',
  blocks: [
    { h2: 'Request a Simulation Demo', id: 'demo' },
    'Share a few details and the decision you want to test. We review every request and reply with next steps, typically a working session to scope a pilot simulation around your market and success metrics.',
    {
      html: demoForm(ctx),
      md: `Use the demo request form at ${ctx.url('/contact/')} or email ${ctx.site.CONTACT_EMAIL} with your company, role, and the decision you want to test.`,
    },

    { h2: 'Request API Access', id: 'api-access' },
    'Enterprise teams can evaluate the JTC Systems REST API to create synthetic populations, launch baseline and counterfactual simulations, and retrieve results as structured JSON for pricing engines, BI dashboards, and planning tools.',
    `To request access, choose “Enterprise API access” in the form above, or email ${ctx.emailMd('CONTACT_EMAIL')} with your use case, the systems you plan to integrate, and your expected scenario volume. Review the [Enterprise API overview](/technology/#enterprise-api) for core resources and an example request.`,
    { actions: [{ href: '/contact/#demo-form', label: 'Go to the request form', secondary: true }] },

    { h2: 'Direct Contact', id: 'direct-contact' },
    {
      dl: [
        ['General and sales inquiries', ctx.emailMd('CONTACT_EMAIL')],
        ['Customer support', ctx.emailMd('SUPPORT_EMAIL')],
        ['Founder contact', ctx.emailMd('FOUNDER_EMAIL')],
        ['Phone', ctx.phoneMd()],
        ['Office address', ctx.site.OFFICE_ADDRESS],
        ...ctx.socialLinks().map((s) => [s.label, `[${s.display}](${s.url})`]),
      ],
    },

    { h2: 'What Happens Next', id: 'next-steps' },
    {
      ol: [
        'We review your request and confirm the decision you want to test.',
        'We schedule a working session to scope data sources, customer segments, and success metrics.',
        'We propose a pilot simulation plan with scope, timeline, and deliverables.',
        'Your team receives probability-weighted outcomes, segment breakdowns, and clear recommendations.',
      ],
    },
    'Looking for a quick answer first? Browse the [FAQ knowledge base](/faq/) for detail on methodology, data, security, and comparisons with traditional research.',
  ],
});
