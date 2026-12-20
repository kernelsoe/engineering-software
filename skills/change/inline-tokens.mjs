#!/usr/bin/env node
// Makes a change page stand alone: copies every design token it uses, and the tokens those refer to,
// from a tokens.css into the page, between the /* kine-tokens:start */ and /* kine-tokens:end */
// markers. Run it again after editing the page; it replaces what it wrote before.
// Usage: node <this skill's folder>/inline-tokens.mjs <tokens.css> <page.html>...

import fs from 'node:fs';

const [tokensPath, ...pages] = process.argv.slice(2);
if (!tokensPath || pages.length === 0) {
  console.error('Usage: inline-tokens.mjs <tokens.css> <page.html>...');
  process.exit(1);
}

const defs = new Map();
for (const m of fs.readFileSync(tokensPath, 'utf8').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
  if (!defs.has(m[1])) defs.set(m[1], m[2].trim()); // The first, :root, definition wins.
}
const refs = (text) => [...text.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1]);
const START = '/* kine-tokens:start */';
const END = '/* kine-tokens:end */';

for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const a = html.indexOf(START);
  const b = html.indexOf(END);
  if (a < 0 || b < a) { console.error(`${page}: no ${START} ... ${END} markers`); process.exitCode = 1; continue; }
  const rest = html.slice(0, a) + html.slice(b + END.length);

  const needed = new Set();
  const queue = refs(rest);
  while (queue.length) {
    const name = queue.pop();
    if (needed.has(name) || !defs.has(name)) continue;
    needed.add(name);
    queue.push(...refs(defs.get(name)));
  }
  const missing = [...new Set(refs(rest))].filter((n) => !defs.has(n) && !/^--(chev|idw|gap|page|at)$/.test(n));
  if (missing.length) console.error(`${page}: not in ${tokensPath}: ${missing.join(', ')}`);

  const block = `${START}\n:root {\n${[...needed].sort().map((n) => `  ${n}: ${defs.get(n)};`).join('\n')}\n}\n${END}`;
  fs.writeFileSync(page, html.slice(0, a) + block + html.slice(b + END.length));
  console.log(`${page}: ${needed.size} tokens inlined`);
}
