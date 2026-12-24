import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { scan, collectFiles, scanFile } from '../scripts/viking-detect.mjs';
import { extractTokens, mergeTokens, renderDesignMd } from '../scripts/viking-document.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const fixtures = path.join(root, 'tests', 'fixtures');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf-8');
const cli = args => spawnSync(process.execPath, [path.join(root, 'bin', 'viking.js'), ...args], { encoding: 'utf-8' });

test('detector walks folders and flags every rule in every file', () => {
  const violations = scan([path.join(fixtures, 'slop')]);
  const byFile = name => violations.filter(v => v.file.endsWith(name)).map(v => v.rule).sort();

  assert.deepEqual(byFile('hero.css'), ['Excessive Inter Usage', 'Generic AI Purple Gradient', 'Gradient Text']);
  // card.css is scanned second; a stateful /g regex would miss its Gradient Text.
  assert.deepEqual(byFile('card.css'), ['Gradient Text', 'Side-Stripe Accents']);
});

const scanText = (name, text) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'viking-'));
  try {
    const file = path.join(dir, name);
    fs.writeFileSync(file, text);
    return scanFile(file).map(v => `${v.rule}:${v.line}`);
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
};

test('detector reports the line of every match', () => {
  assert.deepEqual(
    scanText('a.css', '.a {\n  border-left: 4px solid;\n}\n.b {\n  border-right: 3px solid;\n}\n'),
    ['Side-Stripe Accents:2', 'Side-Stripe Accents:5']
  );
  const result = cli(['audit', path.join(fixtures, 'slop', 'hero.css')]);
  assert.match(result.stdout, /\[Generic AI Purple Gradient\] .*hero\.css:2: REJECT/);
});

test('detector counts a -webkit- and standard background-clip pair once', () => {
  assert.deepEqual(
    scanText('a.css', '.a {\n  -webkit-background-clip: text;\n  background-clip: text;\n}\n'),
    ['Gradient Text:2']
  );
});

test('detector catches purple/blue gradients in CSS and Tailwind', () => {
  const purple = ['Generic AI Purple Gradient:1'];
  for (const css of [
    'a { background: linear-gradient(90deg, #3b82f6, #8b5cf6); }',
    'a { background: linear-gradient(\n  135deg,\n  #667eea,\n  #764ba2\n); }',
    'a { background: radial-gradient(rgb(0 0 0 / 10%), #7c3aed, #2563eb); }',
    'a { @apply bg-gradient-to-r from-purple-500 to-blue-500; }'
  ]) assert.deepEqual(scanText('a.css', css), purple, css);
  for (const cls of [
    'bg-gradient-to-r from-purple-500 to-blue-500',
    'bg-linear-to-r from-blue-600 via-pink-500 to-violet-600/80',
    'hover:from-fuchsia-500 hover:to-indigo-500'
  ]) assert.deepEqual(scanText('a.jsx', `<div className="${cls}" />`), purple, cls);
});

test('detector leaves other gradients alone', () => {
  for (const css of [
    'a { background: linear-gradient(#8b5cf6, #fff); color: #3b82f6; }',
    'a { background: linear-gradient(#b4532a, #faf8f5); }'
  ]) assert.deepEqual(scanText('a.css', css), [], css);
  for (const html of [
    '<p class="from-purple-500 to-purple-700"></p><p class="from-blue-500"></p>',
    '<p class="text-purple-500 bg-blue-500"></p>'
  ]) assert.deepEqual(scanText('a.html', html), [], html);
});

test('font rule matches Inter by whole name only', () => {
  for (const font of ["'Inter', sans-serif", 'Geist, Inter', 'InterVariable', 'var(--font-inter)']) {
    assert.deepEqual(scanText('a.css', `a { font-family: ${font}; }`), ['Excessive Inter Usage:1'], font);
  }
  for (const css of ['a{font-family:Interstate,sans-serif}', 'a{font-family:Geist;cursor:pointer}']) {
    assert.deepEqual(scanText('a.css', css), [], css);
  }
});

test('detector passes clean files', () => {
  assert.equal(scan([path.join(fixtures, 'clean')]).length, 0);
});

test('detector skips node_modules', () => {
  const files = collectFiles(root);
  assert.ok(files.length > 0);
  assert.ok(files.every(f => !f.includes(`${path.sep}node_modules${path.sep}`)));
});

test('documenter extracts real tokens', () => {
  const css = fs.readFileSync(path.join(fixtures, 'clean', 'tokens.css'), 'utf-8');
  const tokens = mergeTokens([extractTokens(css)]);
  assert.equal(tokens.colors.get('--accent'), '#b4532a');
  assert.deepEqual(tokens.radii, ['8px']);

  const md = renderDesignMd('fixture', tokens, 1);
  assert.match(md, /`--surface` \| `#faf8f5`/);
  assert.match(md, /Geist/);
});

test('CLI prints the Discovery Map and exits 0', () => {
  const result = cli([]);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /Mimir/);
});

test('CLI audit exits 1 on slop and 0 on clean', () => {
  assert.equal(cli(['audit', path.join(fixtures, 'slop')]).status, 1);
  assert.equal(cli(['audit', path.join(fixtures, 'clean')]).status, 0);
});

test('CLI rejects unknown commands', () => {
  assert.equal(cli(['summon-kraken']).status, 1);
});

test('every file SKILL.md points to exists', () => {
  const skill = read('SKILL.md');
  const refs = [...skill.matchAll(/`((?:agents|reference|examples)\/[\w.-]+\.md)`/g)].map(m => m[1]);
  assert.ok(refs.length >= 7);
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(root, ref)), `missing ${ref}`);
  }
});

test('docs use one command name: /viking-design', () => {
  for (const file of ['SKILL.md', 'README.md', 'reference/tooling.md', 'docs/DISTRIBUTION.md']) {
    assert.doesNotMatch(read(file), /\/vikingdesign\b/, file);
  }
});

test('every SKILL.md subcommand is known to the CLI', () => {
  const commands = new Set([...read('SKILL.md').matchAll(/`\/viking-design (\w+)`/g)].map(m => m[1]));
  assert.ok(commands.size >= 9);
  for (const cmd of commands) {
    // --stdout keeps `document` from writing a DESIGN.md into the fixtures.
    const result = cli([cmd, path.join(fixtures, 'clean'), '--stdout']);
    assert.doesNotMatch(result.stderr, /Unknown Viking command/, cmd);
    assert.equal(result.status, 0, cmd);
  }
});

test('SKILL.md description says when to use it', () => {
  const description = read('SKILL.md').match(/^description: (.+)$/m)[1];
  assert.match(description, /Use when/);
});
