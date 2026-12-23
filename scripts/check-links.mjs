/**
 * Checks every internal link, anchor and asset in dist/. Run after a build.
 * External links are checked by the "Check external links" workflow.
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const pages = walk(dist).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((p) => [p, readFileSync(p, 'utf8')]));
const home = html.get(join(dist, 'index.html'));
const base = home.match(/data-base="([^"]*)"/)[1].replace(/\/$/, '');
const ids = new Map(
  [...html].map(([p, h]) => [p, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]),
);
const problems = [];
let count = 0;

function check(from, raw) {
  const href = raw.replaceAll('&amp;', '&');
  if (/^(https?:|mailto:|data:)/.test(href)) return;
  count++;
  const [path, hash] = href.split('#');
  let file = from;
  if (path) {
    if (path.startsWith('/') && !path.startsWith(`${base}/`))
      return problems.push([from, raw, 'missing base path']);
    file = path.startsWith('/') ? join(dist, path.slice(base.length)) : join(dirname(from), path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return problems.push([from, raw, 'no such page or file']);
  }
  if (hash && !ids.get(file)?.has(hash)) problems.push([from, raw, 'no such anchor']);
}

for (const [page, text] of html) {
  for (const m of text.matchAll(/\s(?:href|src)="([^"]*)"/g)) check(page, m[1]);
}
for (const e of JSON.parse(readFileSync(join(dist, 'search-index.json'), 'utf8'))) {
  check(join(dist, 'search-index.json'), base + e.p);
}

for (const [from, href, why] of problems) console.error(`${relative(dist, from)}: ${href} (${why})`);
console.log(`${count} internal links checked on ${pages.length} pages, ${problems.length} problems.`);
process.exit(problems.length ? 1 : 0);
