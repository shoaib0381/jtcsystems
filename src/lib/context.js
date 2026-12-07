/**
 * Build context: resolved config plus URL and contact helpers.
 * Every page module receives this object.
 */
import { SITE_CONFIG } from '../../site.config.js';
import { isPlaceholder, formatDate } from './util.js';

const PLACEHOLDER_KEYS = [
  'DOMAIN_URL',
  'CONTACT_EMAIL',
  'FOUNDER_EMAIL',
  'SUPPORT_EMAIL',
  'PHONE_NUMBER',
  'OFFICE_ADDRESS',
  'GITHUB_REPO_URL',
  'GOVERNING_LAW',
];

const SOCIAL_LABELS = {
  'linkedin.com': 'LinkedIn',
  'x.com': 'X',
  'twitter.com': 'X',
  'facebook.com': 'Facebook',
  'instagram.com': 'Instagram',
  'youtube.com': 'YouTube',
  'github.com': 'GitHub',
};

export function createContext() {
  const site = { ...SITE_CONFIG };
  const origin = String(process.env.SITE_URL || site.DOMAIN_URL).replace(/\/+$/, '');
  const basePath = String(process.env.BASE_PATH ?? site.BASE_PATH ?? '')
    .trim()
    .replace(/\/+$/, '')
    .replace(/^(?!\/)(.+)/, '/$1');
  const buildDate = new Date().toISOString().slice(0, 10);

  const isRootRelative = (p) => typeof p === 'string' && p.startsWith('/') && !p.startsWith('//');
  const has = (key) => !isPlaceholder(site[key]);

  const ctx = {
    site,
    origin,
    basePath,
    buildDate,
    year: buildDate.slice(0, 4),
    has,
    /** Link target for use inside generated HTML. */
    href: (p) => (isRootRelative(p) ? basePath + p : p),
    /** Absolute canonical URL for a root-relative path. */
    url: (p = '/') => origin + basePath + p,
    /** Absolute URL for root-relative paths; other values unchanged. */
    absolute: (p) => (isRootRelative(p) ? origin + basePath + p : p),
    formatDate,

    /** Inline-syntax email link, or the visible placeholder text. */
    emailMd: (key) => (has(key) ? `[${site[key]}](mailto:${site[key]})` : site[key]),
    phoneMd: () =>
      has('PHONE_NUMBER')
        ? `[${site.PHONE_NUMBER}](tel:${site.PHONE_NUMBER.replace(/[^+\d]/g, '')})`
        : site.PHONE_NUMBER,
    githubMd: () => (has('GITHUB_REPO_URL') ? `[${site.GITHUB_REPO_URL.replace(/^https?:\/\//, '')}](${site.GITHUB_REPO_URL})` : site.GITHUB_REPO_URL),

    /** Official profiles from SOCIAL_PROFILES as {label, url, display}. */
    socialLinks: () =>
      (site.SOCIAL_PROFILES || []).filter(Boolean).map((url) => {
        const host = new URL(url).hostname.replace(/^www\./, '');
        return {
          url,
          label: SOCIAL_LABELS[host] || host,
          display: url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
        };
      }),

    /** Config keys still holding placeholder values. */
    placeholders: () => PLACEHOLDER_KEYS.filter((k) => !has(k)),
  };
  return ctx;
}
