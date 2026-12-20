#!/usr/bin/env node
// Builds a record's "The changes" section from the real diff and the agent's chapters, between the
// <!-- changes:start --> and <!-- changes:end --> markers. The agent writes only .changes/<id>/chapters.json:
// "base" is the branch the change will merge into, or the commit it started from when working on that branch.
//   { "base": "<ref>", "chapters": [ { "title": "…", "open": true, "note": "<html>",
//       "files": ["path", …], "excerpts": [ { "file": "path", "at": "text on the first line", "lines": 3 } ] } ] }
// An excerpt starts at the one line containing "at" and shows "lines" lines (default 1), with removed lines
// in place and the words that changed within a line marked. Text, not line numbers, so an excerpt follows edits and fails when its line is gone.
// The script pulls the lines, escapes them and counts the files. It fails when a changed file is in no chapter,
// a chapter names a file that didn't change, or an excerpt's text is missing, ambiguous or unchanged.
// It warns when an evidence item or a caption runs past 50 words, or an evidence item is only a gap.
// With --check it writes nothing and also fails when the diff or chapters.json has moved since the build.
// Usage: node <this skill's folder>/changes.mjs [--check] .changes/<id>.html

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const check = args.includes('--check');
const page = args.find((a) => !a.startsWith('--'));
if (!page) { console.error('Usage: changes.mjs [--check] .changes/<id>.html'); process.exit(1); }
const dir = page.replace(/\.html$/, '');
const chapters = fs.readFileSync(path.join(dir, 'chapters.json'), 'utf8');
const spec = JSON.parse(chapters);
// quotePath off: git prints a non-ASCII path as-is, not C-quoted, so it names a real file.
const git = (...a) => {
  try { return execFileSync('git', ['-c', 'core.quotePath=false', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }); }
  catch (e) { if (e.status === 1 && a.includes('--no-index')) return e.stdout; throw e; } // --no-index exits 1 when files differ.
};
const lines = (f) => fs.readFileSync(f, 'utf8').replace(/\n$/, '').split('\n');
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const MAX_LINES = 12, MAX_EXCERPTS = 3;

// The diff: from where this branch left the base to the working tree, so uncommitted edits count and later
// commits on the base don't. Untracked files count as added. A rename counts as a removed and an added file.
const base = spec.base;
const head = git('rev-parse', '--short', 'HEAD').trim();
const start = git('merge-base', base, 'HEAD').trim();
const untracked = git('ls-files', '--others', '--exclude-standard').split('\n').filter((f) => f && !f.startsWith('.changes/'));
const stats = new Map();
for (const line of git('diff', '--no-renames', '--numstat', start).split('\n').filter(Boolean)) {
  const [a, d, file] = line.split('\t');
  stats.set(file, { add: a === '-' ? 0 : +a, del: d === '-' ? 0 : +d, binary: a === '-' });
}
for (const f of untracked) stats.set(f, { add: lines(f).length, del: 0, binary: false, untracked: true });
const dirty = git('status', '--porcelain', '--', ...stats.keys()).trim() !== '';
const at = head + (dirty ? '+dirty' : '');
const patch = git('diff', '--no-renames', start) + untracked.map((f) => git('diff', '--no-index', '--', '/dev/null', f)).join('');
// The hash covers the diff and the chapters, so --check fails when either has moved since the build.
const hash = crypto.createHash('sha256').update(patch).update('\0').update(chapters).digest('hex').slice(0, 12);

// One file's lines in new-file order; a removed line sits before the line that replaced it.
function rows(file) {
  const s = stats.get(file);
  if (s.untracked) return lines(file).map((text, i) => ({ n: i + 1, kind: '+', text }));
  const out = []; let n = 0, body = false;
  for (const l of git('diff', '--no-renames', '-U1000000', start, '--', file).split('\n')) {
    // The header runs to the first @@; after it, a line starting "---" is a removed line, not a header.
    if (!body) { body = l.startsWith('@@'); continue; }
    if (l === '' || l.startsWith('\\ No newline')) continue;
    if (l[0] === '-') out.push({ n: n + 1, kind: '-', text: l.slice(1) });
    else out.push({ n: ++n, kind: l[0] === '+' ? '+' : ' ', text: l.slice(1) });
  }
  // A run of removed lines followed by added ones: pair them in order and mark the words that differ.
  for (let i = 0; i < out.length; ) {
    let d = i; while (d < out.length && out[d].kind === '-') d++;
    let a = d; while (a < out.length && out[a].kind === '+') a++;
    for (let k = 0; k < Math.min(d - i, a - d); k++) words(out[i + k], out[d + k]);
    i = a > i ? a : i + 1;
  }
  return out;
}

// Word-level marks for one removed/added pair, by longest common subsequence of words. A line rewritten
// past recognition (under 40% of its words kept) gets no marks: the whole line is the change.
function words(del, add) {
  const tok = (s) => s.match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu) || [];
  const x = tok(del.text), y = tok(add.text);
  const L = Array.from({ length: x.length + 1 }, () => new Uint16Array(y.length + 1));
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--)
    L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const kx = new Array(x.length).fill(false), ky = new Array(y.length).fill(false);
  for (let i = 0, j = 0; i < x.length && j < y.length; ) {
    if (x[i] === y[j]) { kx[i++] = ky[j++] = true; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const solid = (t, k) => t.filter((w, i) => k[i] && /\S/.test(w)).length;
  const most = Math.max(x.filter((w) => /\S/.test(w)).length, y.filter((w) => /\S/.test(w)).length);
  if (!most || solid(x, kx) / most < 0.4) return;
  const mark = (t, k) => {
    // A space between two changed words joins them into one mark.
    k = k.map((kept, i) => kept && !(/^\s+$/.test(t[i]) && k[i - 1] === false && k[i + 1] === false));
    let html = '';
    for (let i = 0; i < t.length; ) {
      let j = i; while (j < t.length && k[j] === k[i]) j++;
      const run = esc(t.slice(i, j).join(''));
      html += k[i] ? run : `<mark>${run}</mark>`; i = j;
    }
    return html;
  };
  del.html = mark(x, kx); add.html = mark(y, ky);
}
const DEF = /^(export\s+)?(default\s+)?(async\s+)?(function|class|const|let|var|type|interface|enum|def|fn|pub fn|func|impl)\b|^#{1,6} /;

const errors = [], warnings = [];
const counted = new Set();
const signed = (s) => (s.binary ? 'binary' : `+${s.add} −${s.del}`);
let html = '';
spec.chapters.forEach((ch, i) => {
  const id = `C${i + 1}`;
  let add = 0, del = 0;
  for (const f of ch.files) {
    const s = stats.get(f);
    if (!s) { errors.push(`${id} names ${f}, which didn't change`); continue; }
    counted.add(f); add += s.add; del += s.del;
  }
  if ((ch.excerpts || []).length > MAX_EXCERPTS) warnings.push(`${id} has more than ${MAX_EXCERPTS} excerpts`);
  const excerpts = new Map(); // file → its excerpts, shown under the file's row
  (ch.excerpts || []).forEach((x, j) => {
    if (!ch.files.includes(x.file)) { errors.push(`${id} excerpt: ${x.file} isn't one of this chapter's files`); return; }
    if (!stats.has(x.file)) return;
    const count = x.lines || 1, label = `${id} excerpt ${x.file} "${x.at}"`;
    if (count > MAX_LINES) warnings.push(`${label} is longer than ${MAX_LINES} lines`);
    const all = rows(x.file);
    const hits = all.filter((r) => r.kind !== '-' && r.text.includes(x.at));
    if (hits.length !== 1) { errors.push(`${label} matches ${hits.length} lines, not one`); return; }
    const from = hits[0].n, to = from + count - 1;
    // Lines removed just before the first line stay, so a replacement shows what it replaced.
    const shown = all.filter((r) => r.n >= from && r.n <= to);
    if (!shown.some((r) => r.kind !== ' ')) errors.push(`${label} shows no changed line`);
    // Where the excerpt sits: in prose, the heading above it; in code, the top-level definition it is indented
    // under. An excerpt that opens with a heading or definition, or at the top level of code, needs no label.
    const first = shown.find((r) => r.kind !== '-')?.text || '';
    const prose = /\.(md|txt)$/.test(x.file);
    const above = all.filter((r) => r.kind !== '-' && r.n < from);
    const def = DEF.test(first) || (!prose && !/^\s/.test(first)) ? null
      : above.filter((r) => (prose ? /^#{1,6} /.test(r.text) : DEF.test(r.text))).pop();
    const where = def ? `<p class="lbl">in <code>${esc(def.text.trim().slice(0, 60))}</code></p>` : '';
    const body = shown.map((r) => `<span class="l" data-k="${r.kind === '+' ? 'add' : r.kind === '-' ? 'del' : 'ctx'}"><i>${r.kind === '-' ? '' : r.n}</i><b>${r.kind === ' ' ? '' : r.kind === '+' ? '+' : '−'}</b><span>${r.html ?? esc(r.text)}</span></span>`).join('');
    const cls = prose ? ' prose' : '';
    excerpts.set(x.file, (excerpts.get(x.file) || '') + `<div class="x" id="${id}-${j + 1}">${where}<pre class="diff${cls}">${body}</pre></div>`);
  });
  // Every file is a row; a file with excerpts shows them under its row, and those files come first.
  const listed = ch.files.filter((f) => stats.has(f));
  const files = [...listed.filter((f) => excerpts.has(f)), ...listed.filter((f) => !excerpts.has(f))].map((f) => {
    const d = path.dirname(f);
    return `<li><div class="f"><span><code>${esc(path.basename(f))}</code>${d === '.' ? '' : ` <span class="dir">${esc(d)}</span>`}</span><span class="lbl">${signed(stats.get(f))}</span></div>${excerpts.get(f) || ''}</li>`;
  }).join('');
  html += `<details class="ch" id="${id}"${ch.open ? ' open' : ''}><summary><span class="id lbl">${id}</span><span class="t">${esc(ch.title)}</span><span class="lbl fs">${ch.files.length} file${ch.files.length === 1 ? '' : 's'} · +${add} −${del}</span></summary>
<div class="body">
<div class="note-ch">${ch.note}</div>
<ul class="files">${files}</ul>
</div></details>\n`;
});
for (const f of stats.keys()) if (!counted.has(f)) errors.push(`${f} changed but is in no chapter`);

let total = { add: 0, del: 0 };
for (const s of stats.values()) { total.add += s.add; total.del += s.del; }
const section = `<!-- changes:start -->
<div class="changes" data-diff="${hash}">
<p class="lbl summary-line">${stats.size} files · +${total.add} −${total.del} · against <code>${esc(base)}</code> at <code class="sha">${at}</code> · <a href="${esc(path.basename(dir))}/diff.patch">full diff</a></p>
${html}</div>
<!-- changes:end -->`;

const text = fs.readFileSync(page, 'utf8');
const re = /<!-- changes:start -->[\s\S]*?<!-- changes:end -->/;

// Length: an evidence item and a caption each fit in two sentences, and a gap is a check's state, not evidence.
const MAX_WORDS = 50;
const count = (h) => h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
for (const [, id, item] of text.matchAll(/<details class="ev" id="(E\d+)">([\s\S]*?)<\/details>/g)) {
  const [head, body = ''] = item.split('</summary>');
  if (/data-ev="unknown"/.test(head)) warnings.push(`${id} is unknown: a gap is a check's state or a to-do item, not evidence`);
  const n = count(body.replace(/<p class="meta">[\s\S]*?<\/p>/g, ''));
  if (n > MAX_WORDS) warnings.push(`${id} runs ${n} words: give the result and its control in two sentences, and link the raw output`);
}
[...text.matchAll(/<figcaption>([\s\S]*?)<\/figcaption>/g)].forEach(([, cap], i) => {
  const n = count(cap);
  if (n > MAX_WORDS) warnings.push(`caption ${i + 1} runs ${n} words: say how to read the figure in two sentences`);
});
if (!re.test(text)) errors.push(`${page} has no <!-- changes:start --> … <!-- changes:end --> markers`);
if (check) {
  const built = text.match(/data-diff="([0-9a-f]+)"/)?.[1];
  if (built !== hash) errors.push(`the diff or chapters.json has moved since the section was built (${built || 'never built'} → ${hash}); rebuild it`);
}
for (const w of warnings) console.error('warning: ' + w);
if (errors.length) { for (const e of errors) console.error('error: ' + e); process.exit(1); }
if (!check) {
  fs.writeFileSync(page, text.replace(re, () => section)); // a function, so $& in the section stays literal
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'diff.patch'), patch);
}
console.log(`${check ? 'checked' : 'built'}: ${stats.size} files in ${spec.chapters.length} chapters at ${at}`);
