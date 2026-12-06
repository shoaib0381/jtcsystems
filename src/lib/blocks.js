/**
 * Content blocks -> semantic HTML5 and -> Markdown (llms-full.txt).
 * One content source, two outputs, so the AI-readable knowledge base can
 * never drift from the visible pages.
 *
 * Block types:
 *   'string' | {p} | {h2,id} | {h3,id} | {ul} | {ol} | {dl:[[term,def]]}
 *   {table:{caption,head,rows,className}} | {cards:[{title,text,href,linkLabel}]}
 *   {steps:[{title,text}]} | {figure:{svg,caption,md}} | {code:{text,lang}}
 *   {faqs:[{id,q,a}]} | {actions:[{href,label,secondary}]} | {toc:{title,items}}
 *   {split:[[blocks],[blocks]]} | {cta:{title,text,actions}} | {html,md}
 *
 * Every {h2} opens a <section aria-labelledby> that runs to the next {h2}.
 */
import { escapeHtml, inlineHtml, inlineMarkdown, plainText, slugify } from './util.js';
import { icon } from './icons.js';

const attr = (v) => escapeHtml(v);

export function actionsHtml(actions, ctx) {
  return `<p class="actions">${actions
    .map(
      (a) =>
        `<a class="button${a.secondary ? ' button-secondary' : ''}" href="${attr(ctx.href(a.href))}">${escapeHtml(a.label)}</a>`,
    )
    .join('')}</p>`;
}

function tableHtml(t, ctx) {
  const id = t.id || slugify(t.caption);
  const head = `<thead><tr>${t.head.map((h) => `<th scope="col">${inlineHtml(h, ctx)}</th>`).join('')}</tr></thead>`;
  const body = `<tbody>${t.rows
    .map(
      (r) =>
        `<tr>${r
          .map((c, i) => (i === 0 ? `<th scope="row">${inlineHtml(c, ctx)}</th>` : `<td>${inlineHtml(c, ctx)}</td>`))
          .join('')}</tr>`,
    )
    .join('')}</tbody>`;
  return `<div class="table-wrap" role="region" aria-labelledby="${id}" tabindex="0"><table${t.className ? ` class="${t.className}"` : ''}><caption id="${id}">${inlineHtml(t.caption, ctx)}</caption>${head}${body}</table></div>`;
}

function cardsHtml(cards, ctx) {
  return `<div class="cards">${cards
    .map(
      (c) =>
        `<article class="card">${c.icon ? `<span class="card-icon">${icon(c.icon)}</span>` : ''}<h3>${inlineHtml(c.title, ctx)}</h3><p>${inlineHtml(c.text, ctx)}</p>${
          c.href ? `<p class="card-link"><a href="${attr(ctx.href(c.href))}">${escapeHtml(c.linkLabel)}</a></p>` : ''
        }</article>`,
    )
    .join('')}</div>`;
}

function stepsHtml(steps, ctx) {
  return `<ol class="steps">${steps
    .map(
      (s, i) =>
        `<li class="step"><span class="step-num" aria-hidden="true">${i + 1}</span><h3>${inlineHtml(s.title, ctx)}</h3><p>${inlineHtml(s.text, ctx)}</p></li>`,
    )
    .join('')}</ol>`;
}

export function faqsHtml(items, ctx) {
  return `<div class="faq-list">${items
    .map((f) => `<article class="faq" id="${f.id}"><h3>${escapeHtml(f.q)}</h3><p>${inlineHtml(f.a, ctx)}</p></article>`)
    .join('')}</div>`;
}

function tocHtml(toc, ctx) {
  const id = toc.id || slugify(toc.title);
  return `<nav class="toc" aria-labelledby="${id}"><h2 id="${id}">${escapeHtml(toc.title)}</h2><ol>${toc.items
    .map((i) => `<li><a href="${attr(ctx.href(i.href))}">${escapeHtml(i.label)}</a></li>`)
    .join('')}</ol></nav>`;
}

function ctaHtml(c, ctx) {
  const id = c.id || slugify(c.title);
  return `<section class="cta" aria-labelledby="${id}"><h2 id="${id}">${inlineHtml(c.title, ctx)}</h2><p>${inlineHtml(c.text, ctx)}</p>${actionsHtml(c.actions, ctx)}</section>`;
}

function blockHtml(b, ctx) {
  if (typeof b === 'string') return `<p>${inlineHtml(b, ctx)}</p>`;
  if (b.p !== undefined) return `<p${b.className ? ` class="${b.className}"` : ''}>${inlineHtml(b.p, ctx)}</p>`;
  if (b.h2 !== undefined) return `<h2 id="${b.id || slugify(b.h2)}">${inlineHtml(b.h2, ctx)}</h2>`;
  if (b.h3 !== undefined) return `<h3 id="${b.id || slugify(b.h3)}">${inlineHtml(b.h3, ctx)}</h3>`;
  if (b.ul) return `<ul>${b.ul.map((i) => `<li>${inlineHtml(i, ctx)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol>${b.ol.map((i) => `<li>${inlineHtml(i, ctx)}</li>`).join('')}</ol>`;
  if (b.dl)
    return `<dl class="facts">${b.dl
      .map(([t, d]) => `<div><dt>${inlineHtml(t, ctx)}</dt><dd>${inlineHtml(d, ctx)}</dd></div>`)
      .join('')}</dl>`;
  if (b.table) return tableHtml(b.table, ctx);
  if (b.cards) return cardsHtml(b.cards, ctx);
  if (b.steps) return stepsHtml(b.steps, ctx);
  if (b.figure)
    return `<figure class="figure">${b.figure.svg}<figcaption>${inlineHtml(b.figure.caption, ctx)}</figcaption></figure>`;
  if (b.code) return `<pre class="code"><code>${escapeHtml(b.code.text)}</code></pre>`;
  if (b.faqs) return faqsHtml(b.faqs, ctx);
  if (b.actions) return actionsHtml(b.actions, ctx);
  if (b.toc) return tocHtml(b.toc, ctx);
  if (b.split)
    return `<div class="split">${b.split
      .map((col) => `<div class="split-col">${col.map((x) => blockHtml(x, ctx)).join('')}</div>`)
      .join('')}</div>`;
  if (b.cta) return ctaHtml(b.cta, ctx);
  if (b.html !== undefined) return b.html;
  throw new Error(`Unknown content block: ${JSON.stringify(b).slice(0, 160)}`);
}

export function renderBlocks(blocks, ctx) {
  const out = [];
  let open = false;
  const close = () => {
    if (open) out.push('</section>');
    open = false;
  };
  for (const b of blocks) {
    if (b && typeof b === 'object' && b.h2 !== undefined) {
      close();
      const id = b.id || slugify(b.h2);
      out.push(
        `<section class="block" aria-labelledby="${id}">`,
        b.kicker ? `<p class="kicker">${escapeHtml(b.kicker)}</p>` : '',
        `<h2 id="${id}">${inlineHtml(b.h2, ctx)}</h2>`,
      );
      open = true;
      continue;
    }
    if (b && typeof b === 'object' && (b.cta || b.toc)) {
      close();
      out.push(blockHtml(b, ctx));
      continue;
    }
    out.push(blockHtml(b, ctx));
  }
  close();
  return out.join('\n');
}

// ---------------------------------------------------------------- Markdown

const mdCell = (text, ctx) => inlineMarkdown(text, ctx).replace(/\|/g, '\\|');

function blockMd(b, ctx) {
  const im = (t) => inlineMarkdown(t, ctx);
  if (typeof b === 'string') return im(b);
  if (b.p !== undefined) return im(b.p);
  if (b.h2 !== undefined) return `## ${plainText(b.h2)}`;
  if (b.h3 !== undefined) return `### ${plainText(b.h3)}`;
  if (b.ul) return b.ul.map((i) => `- ${im(i)}`).join('\n');
  if (b.ol) return b.ol.map((i, n) => `${n + 1}. ${im(i)}`).join('\n');
  if (b.dl) return b.dl.map(([t, d]) => `- **${plainText(t)}:** ${im(d)}`).join('\n');
  if (b.table) {
    const t = b.table;
    return [
      `**${plainText(t.caption)}**`,
      '',
      `| ${t.head.map((h) => mdCell(h, ctx)).join(' | ')} |`,
      `| ${t.head.map(() => '---').join(' | ')} |`,
      ...t.rows.map((r) => `| ${r.map((c) => mdCell(c, ctx)).join(' | ')} |`),
    ].join('\n');
  }
  if (b.cards)
    return b.cards
      .map((c) => `### ${plainText(c.title)}\n\n${im(c.text)}${c.href ? `\n\nMore: ${ctx.absolute(c.href)}` : ''}`)
      .join('\n\n');
  if (b.steps) return b.steps.map((s, i) => `${i + 1}. **${plainText(s.title)}:** ${im(s.text)}`).join('\n');
  if (b.figure) return b.figure.md ? im(b.figure.md) : `_${plainText(b.figure.caption)}_`;
  if (b.code) return `\`\`\`${b.code.lang || ''}\n${b.code.text}\n\`\`\``;
  if (b.faqs) return b.faqs.map((f) => `### ${f.q}\n\n${im(f.a)}`).join('\n\n');
  if (b.actions) return b.actions.map((a) => `- [${a.label}](${ctx.absolute(a.href)})`).join('\n');
  if (b.toc) return null;
  if (b.split) return b.split.map((col) => col.map((x) => blockMd(x, ctx)).filter(Boolean).join('\n\n')).join('\n\n');
  if (b.cta)
    return `## ${plainText(b.cta.title)}\n\n${im(b.cta.text)}\n\n${b.cta.actions
      .map((a) => `- [${a.label}](${ctx.absolute(a.href)})`)
      .join('\n')}`;
  if (b.html !== undefined) return b.md ? im(b.md) : null;
  return null;
}

export const blocksToMarkdown = (blocks, ctx) =>
  blocks
    .map((b) => blockMd(b, ctx))
    .filter(Boolean)
    .join('\n\n');
