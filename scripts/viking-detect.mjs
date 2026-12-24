#!/usr/bin/env node
/**
 * Eye of Mimir: Viking Design Slop Detector
 * Deterministic detection of design anti-patterns.
 *
 * Usage: viking-detect <file-or-folder> [...more]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Stock purples and blues that AI tools reach for: Tailwind's 500/600 shades,
// plus the #667eea -> #764ba2 pair.
const PURPLE_HEX = /#(?:8b5cf6|7c3aed|a855f7|9333ea|d946ef|764ba2)/i;
const BLUE_HEX = /#(?:3b82f6|2563eb|6366f1|4f46e5|667eea)/i;

// Tailwind gradient stops, e.g. from-purple-500, via-violet-600/50, to-blue-500.
const STOP = '(?<![\\w-])(?:from|via|to)-';
const PURPLE_STOP = `${STOP}(?:purple|violet|fuchsia)-\\d+`;
const BLUE_STOP = `${STOP}(?:blue|indigo|sky|cyan)-\\d+`;
// Stay inside one class string or @apply line.
const SAME_CLASS_LIST = '[^"\'`;{}<>]*?';

// Each regex finds candidates; the optional `where` narrows them.
export const RULES = [
  {
    name: 'Generic AI Purple Gradient',
    // One level of nested parens, so rgb() and var() stops don't end the match early.
    regex: /(?:linear|radial|conic)-gradient\((?:[^()]|\([^()]*\))*\)/i,
    where: match => PURPLE_HEX.test(match) && BLUE_HEX.test(match),
    message: 'REJECT: Found generic AI-marketing purple/blue gradient. Use functional, brand-aware colors instead.'
  },
  {
    name: 'Generic AI Purple Gradient',
    regex: new RegExp(`${PURPLE_STOP}${SAME_CLASS_LIST}${BLUE_STOP}|${BLUE_STOP}${SAME_CLASS_LIST}${PURPLE_STOP}`),
    message: 'REJECT: Found generic AI-marketing purple/blue gradient. Use functional, brand-aware colors instead.'
  },
  {
    name: 'Bouncy Animation',
    regex: /transition:.*(?:bounce|elastic|cubic-bezier\(.*0\..*1\..*\))/i,
    message: 'REJECT: Viking law forbids bouncy easing. Use exponential ease-out (ease-out-expo) for resilient motion.'
  },
  {
    name: 'Side-Stripe Accents',
    regex: /border-(?:left|right):\s*[2-9]px/i,
    message: 'REJECT: Side-stripe borders > 1px are banned. Use full borders or background tints.'
  },
  {
    name: 'Gradient Text',
    // A -webkit- line next to the standard one is a single violation.
    regex: /background-clip:\s*text(?:\s*;\s*(?:-webkit-)?background-clip:\s*text)?/i,
    message: 'REJECT: Gradient text is decorative slop. Use single solid colors and font-weight for emphasis.'
  },
  {
    name: 'Excessive Inter Usage',
    // Whole name only: not Interstate, and not `cursor: pointer` in minified CSS.
    regex: /font-family:[^;{}<>]*?(?:(?<![\w-])|--font-)Inter(?:Variable)?(?![\w-])/i,
    message: 'NOTICE: Overused font "Inter" detected. Verify if "Geist" or a high-character alternative is more Viking-appropriate.'
  }
];

export const SCAN_EXTENSIONS = ['.css', '.scss', '.less', '.html', '.htm', '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte'];
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage']);

export function collectFiles(target) {
  if (!fs.existsSync(target)) return [];
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  if (!stat.isDirectory()) return [];

  const files = [];
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    const abs = path.join(target, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) files.push(...collectFiles(abs));
    } else if (SCAN_EXTENSIONS.includes(path.extname(entry.name).toLowerCase())) {
      files.push(abs);
    }
  }
  return files;
}

export function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  return RULES
    .flatMap(rule => findMatches(rule, content).map(index => ({
      file: filePath,
      line: content.slice(0, index).split('\n').length,
      rule: rule.name,
      message: rule.message
    })))
    .sort((a, b) => a.line - b.line);
}

// matchAll needs /g and works on its own copy, so no lastIndex carries over
// from one file to the next.
function findMatches({ regex, where = () => true }, content) {
  return [...content.matchAll(new RegExp(regex, `${regex.flags}g`))]
    .filter(m => where(m[0]))
    .map(m => m.index);
}

export function scan(targets) {
  return targets.flatMap(collectFiles).flatMap(scanFile);
}

function run() {
  const targets = process.argv.slice(2);
  if (targets.length === 0) targets.push('.');

  const files = targets.flatMap(collectFiles);
  const violations = files.flatMap(scanFile);

  if (violations.length > 0) {
    console.log('🛡️  EYE OF MIMIR: Design Slop Detected');
    console.log('------------------------------------');
    violations.forEach(v => {
      console.log(`[${v.rule}] ${v.file}:${v.line}: ${v.message}`);
    });
    process.exitCode = 1;
  } else {
    console.log(`✅ No design slop detected in ${files.length} file(s). The Council is pleased.`);
  }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run();
}
