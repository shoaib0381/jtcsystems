/**
 * Decorative hero graphic: a synthetic population as an agent network, with a
 * counterfactual "intervention" rippling out from the center. Generated at
 * build time from a seeded PRNG, so output is deterministic and tiny. All
 * motion is CSS (see .hero-network in styles.css) and stops under
 * prefers-reduced-motion. aria-hidden: the page copy carries the meaning.
 */
function mulberry32(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 520;
const H = 460;
const CX = 260;
const CY = 228;

function chip(x, y, seg, label, width, delay) {
  return `<g transform="translate(${x} ${y})"><g class="chip" style="animation-delay:${delay}s"><rect width="${width}" height="30" rx="15"/><circle class="seg-${seg}" cx="16" cy="15" r="5"/><text x="28" y="19.5">${label}</text></g></g>`;
}

export function agentNetworkSvg() {
  const rand = mulberry32(20261207);
  const nodes = [];
  for (let guard = 0; nodes.length < 46 && guard < 6000; guard++) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 178;
    const x = CX + Math.cos(a) * r * 1.14;
    const y = CY + Math.sin(a) * r * 0.9;
    if (Math.hypot(x - CX, y - CY) < 52) continue;
    if (nodes.some((n) => Math.hypot(n.x - x, n.y - y) < 31)) continue;
    nodes.push({ x: Math.round(x), y: Math.round(y) });
  }
  for (const n of nodes) {
    const v = rand();
    n.seg = v < 0.45 ? 'a' : v < 0.8 ? 'b' : 'c';
    n.r = (4 + rand() * 3).toFixed(1);
    n.delay = (-rand() * 4).toFixed(2);
    n.on = rand() < 0.4;
  }

  const edges = new Map();
  nodes.forEach((n, i) => {
    nodes
      .map((m, j) => [j, Math.hypot(m.x - n.x, m.y - n.y)])
      .filter(([j]) => j !== i)
      .sort((p, q) => p[1] - q[1])
      .slice(0, 2)
      .forEach(([j]) => edges.set(i < j ? `${i}-${j}` : `${j}-${i}`, [Math.min(i, j), Math.max(i, j)]));
  });
  const spokes = nodes
    .map((n, i) => [i, Math.hypot(n.x - CX, n.y - CY)])
    .sort((p, q) => p[1] - q[1])
    .slice(0, 7)
    .map(([i]) => nodes[i]);

  const edgeSvg = [...edges.values()]
    .map(([i, j], k) => {
      const a = nodes[i];
      const b = nodes[j];
      return `<line class="edge${k % 3 === 0 ? ' flow' : ''}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;
    })
    .join('');
  const spokeSvg = spokes
    .map((n) => `<line class="spoke" x1="${CX}" y1="${CY}" x2="${n.x}" y2="${n.y}"/>`)
    .join('');
  const nodeSvg = nodes
    .map(
      (n) =>
        `<circle class="node seg-${n.seg}${n.on ? ' on' : ''}" cx="${n.x}" cy="${n.y}" r="${n.r}" style="animation-delay:${n.delay}s"/>`,
    )
    .join('');

  return `<svg class="hero-network" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">
<g>${edgeSvg}</g><g>${spokeSvg}</g>
<circle class="ripple" cx="${CX}" cy="${CY}" r="40"/><circle class="ripple r2" cx="${CX}" cy="${CY}" r="40"/><circle class="ripple r3" cx="${CX}" cy="${CY}" r="40"/>
<g>${nodeSvg}</g>
<circle class="core-glow" cx="${CX}" cy="${CY}" r="30"/><circle class="core" cx="${CX}" cy="${CY}" r="14"/>
${chip(12, 12, 'a', 'Price-sensitive', 146, 0)}${chip(390, 12, 'b', 'Brand-loyal', 118, -2)}${chip(340, 418, 'c', 'Budget-constrained', 168, -4)}${chip(12, 418, 'a', 'Counterfactual run', 166, -1)}
</svg>`;
}
