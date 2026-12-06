#!/usr/bin/env node
/**
 * Minimal static server for previewing dist/ locally (no dependencies).
 * Usage: node scripts/serve.mjs   → http://localhost:4173  (PORT env to change)
 */
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.env.PORT) || 4173;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

const server = http.createServer(async (req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }
  const target = normalize(join(dist, pathname));
  if (target !== dist && !target.startsWith(dist + sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  let file = target;
  if (pathname.endsWith('/')) file = join(target, 'index.html');
  else if (!extname(pathname) && (await isFile(join(target, 'index.html')))) {
    res.writeHead(301, { Location: `${pathname}/` }).end();
    return;
  }
  if (await isFile(file)) {
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
    return;
  }
  res.writeHead(404, { 'Content-Type': TYPES['.html'] });
  res.end(await readFile(join(dist, '404.html')).catch(() => 'Not found'));
});

server.listen(port, () => console.log(`Serving dist/ at http://localhost:${port}`));
