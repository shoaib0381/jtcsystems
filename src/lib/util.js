/**
 * Small, dependency-free helpers shared by the generator and validator.
 * Content strings support a tiny inline syntax:
 *   **bold**, `code`, and [link text](/path/ or https://url)
 */

export const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const decodeEntities = (value) =>
  String(value)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

/** True when a config value is empty or a [BRACKETED_PLACEHOLDER]. */
export const isPlaceholder = (value) => {
  if (value === undefined || value === null) return true;
  const v = String(value).trim();
  return v === '' || /^\[.*\]$/.test(v);
};

export const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const BOLD_RE = /\*\*([^*]+)\*\*/g;
const CODE_RE = /`([^`]+)`/g;

/** Inline syntax -> HTML. `ctx.href` adds the base path to root-relative links. */
export function inlineHtml(text, ctx) {
  let s = escapeHtml(text);
  s = s.replace(LINK_RE, (_, label, href) => `<a href="${ctx.href(href)}">${label}</a>`);
  s = s.replace(BOLD_RE, '<strong>$1</strong>');
  s = s.replace(CODE_RE, '<code>$1</code>');
  return s;
}

/** Inline syntax -> Markdown with absolute URLs (for llms-full.txt). */
export const inlineMarkdown = (text, ctx) =>
  String(text).replace(LINK_RE, (_, label, href) => `[${label}](${ctx.absolute(href)})`);

/** Inline syntax -> plain text (for JSON-LD and word counts). */
export const plainText = (text) =>
  String(text).replace(LINK_RE, '$1').replace(BOLD_RE, '$1').replace(CODE_RE, '$1');

export const wordCount = (text) => plainText(text).trim().split(/\s+/).filter(Boolean).length;

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
