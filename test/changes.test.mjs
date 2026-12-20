// Regression tests for skills/change/changes.mjs. Each case builds a scratch git repo and runs the script.
// Run: node --test test/*.test.mjs   (CHANGES_MJS=<path> runs them against another copy of the script.)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const script = path.resolve(process.env.CHANGES_MJS || new URL('../skills/change/changes.mjs', import.meta.url).pathname);

function repo(files) {
  const dir = fs.mkdtempSync(path.join(process.env.TEST_TMP || os.tmpdir(), 'changes-'));
  const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: dir, encoding: 'utf8' });
  const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), s); };
  git('init', '-q', '-b', 'main');
  for (const [f, s] of Object.entries(files)) write(f, s);
  git('add', '-A'); git('commit', '-qm', 'base');
  const page = '.changes/r.html';
  const r = {
    dir, git, write,
    base: git('rev-parse', '--short', 'HEAD').trim(),
    chapters(spec) { write('.changes/r/chapters.json', JSON.stringify(spec)); },
    page(html = '<p>OLD</p><!-- changes:start -->OLDSECTION<!-- changes:end -->') { write(page, html); },
    run(...a) { return spawnSync(process.execPath, [script, ...a, page], { cwd: dir, encoding: 'utf8' }); },
    html() { return fs.readFileSync(path.join(dir, page), 'utf8'); },
  };
  write('.git/info/exclude', '.changes/\n');
  return r;
}
const chapter = (files, extra = {}) => ({ title: 'T', note: 'n', files, ...extra });

test('a changed file in no chapter fails the build', () => {
  const r = repo({ 'a.txt': 'a\n' });
  r.write('a.txt', 'b\n'); r.write('b.txt', 'new\n');
  r.chapters({ base: r.base, chapters: [chapter(['a.txt'])] }); r.page();
  const out = r.run();
  assert.equal(out.status, 1);
  assert.match(out.stderr, /b\.txt changed but is in no chapter/);
});

test('a rename can be put in a chapter under both paths', () => {
  const r = repo({ 'docs/g.md': 'a\n' });
  r.git('mv', 'docs/g.md', 'g.md');
  r.chapters({ base: r.base, chapters: [chapter(['docs/g.md', 'g.md'])] }); r.page();
  assert.equal(r.run().status, 0, r.run().stderr);
});

test('$& in a note stays literal', () => {
  const r = repo({ 'a.txt': 'a\n' });
  r.write('a.txt', 'b\n');
  r.chapters({ base: r.base, chapters: [chapter(['a.txt'], { note: 'x $& y' })] }); r.page();
  assert.equal(r.run().status, 0);
  assert.match(r.html(), /x \$& y/);
  assert.doesNotMatch(r.html(), /OLDSECTION/);
});

test('a removed line starting "-- " shows in its excerpt', () => {
  const r = repo({ 'q.sql': '-- old comment\nkeep\n' });
  r.write('q.sql', 'keep\n');
  r.chapters({ base: r.base, chapters: [chapter(['q.sql'], { excerpts: [{ file: 'q.sql', at: 'keep' }] })] }); r.page();
  const out = r.run();
  assert.equal(out.status, 0, out.stderr);
  assert.match(r.html(), /old comment/);
});

test('an untracked file with a non-ASCII name builds', () => {
  const r = repo({ 'a.txt': 'a\n' });
  r.write('メモ.md', 'hi\n');
  r.chapters({ base: r.base, chapters: [chapter(['メモ.md'])] }); r.page();
  const out = r.run();
  assert.equal(out.status, 0, out.stderr);
});

test('new commits on the base branch do not move the record', () => {
  const r = repo({ 'a.txt': 'a\n' });
  r.git('checkout', '-q', '-b', 'feat'); r.write('a.txt', 'b\n'); r.git('commit', '-qam', 'feat');
  r.chapters({ base: 'main', chapters: [chapter(['a.txt'])] }); r.page();
  assert.equal(r.run().status, 0);
  r.git('checkout', '-q', 'main'); r.write('other.txt', 'x\n'); r.git('add', 'other.txt'); r.git('commit', '-qm', 'other');
  r.git('checkout', '-q', 'feat');
  const out = r.run('--check');
  assert.equal(out.status, 0, out.stderr);
});

test('--check fails when the diff moves after the build', () => {
  const r = repo({ 'a.txt': 'a\n' });
  r.write('a.txt', 'b\n');
  r.chapters({ base: r.base, chapters: [chapter(['a.txt'])] }); r.page();
  assert.equal(r.run().status, 0);
  r.write('a.txt', 'c\n');
  assert.equal(r.run('--check').status, 1);
});

test('--check fails when chapters.json changes after the build', () => {
  const r = repo({ 'a.txt': 'a\n' });
  r.write('a.txt', 'b\n');
  r.chapters({ base: r.base, chapters: [chapter(['a.txt'], { title: 'Old title' })] }); r.page();
  assert.equal(r.run().status, 0);
  assert.equal(r.run('--check').status, 0);
  r.chapters({ base: r.base, chapters: [chapter(['a.txt'], { title: 'New title' })] });
  const out = r.run('--check');
  assert.equal(out.status, 1);
  assert.match(out.stderr, /has moved/);
});

test('long evidence and a gap recorded as evidence warn, without failing', () => {
  const r = repo({ 'a.txt': 'a\n' });
  r.write('a.txt', 'b\n');
  r.chapters({ base: r.base, chapters: [chapter(['a.txt'])] });
  const long = 'word '.repeat(60);
  r.page(`<details class="ev" id="E1"><summary>E1 <span data-ev="verified">Verified</span></summary><div class="body"><p>${long}</p></div></details>
<details class="ev" id="E2"><summary>E2 <span data-ev="unknown">Unknown</span></summary><div class="body"><p>short</p></div></details>
<!-- changes:start --><!-- changes:end -->`);
  const out = r.run();
  assert.equal(out.status, 0);
  assert.match(out.stderr, /E1 runs 60 words/);
  assert.match(out.stderr, /E2 is unknown/);
});
