#!/usr/bin/env node
// UI Forge text-animation memory verifier.
// Validates the text-animation reference, core memory file wiring, and the catalog HTML.
// Zero dependencies; ESM Node.js.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
// Resolve repo root reliably from the script location; optional argv[2] allows explicit override.
const REPO_ROOT = path.resolve(process.argv[2] || path.resolve(SCRIPT_DIR, '..'));

const TA_IDS = Array.from({ length: 32 }, (_, i) => `TA-${String(i + 1).padStart(2, '0')}`);

const MANDATORY_SLUGS = [
  'split-flap',
  'typewriter',
  'scramble-decode',
  'masked-rise',
  'gradient-flow',
  'word-stagger',
  'variable-weight',
  'marker-highlight',
  'number-count-up',
  'rotating-word',
  'scroll-reveal',
  'outline-to-fill',
  'rgb-glitch',
  'text-on-path',
  'squiggle-underline',
  '3d-extrude',
  'text-mask',
  'strike-and-replace',
];

const WEB_ADDITION_SLUGS = [
  'blur-in-reveal',
  'kinetic-marquee',
  'slot-roll-hover',
  'magnetic-scatter',
  'spotlight-reveal',
  'gooey-morph',
  'stroke-draw',
  'perspective-flip',
  'tracking-breathe',
  'shutter-reveal',
  'wave-bounce',
  'slice-hover',
  'specular-shimmer',
  'elastic-stretch',
];

const ALL_SLUGS = [...MANDATORY_SLUGS, ...WEB_ADDITION_SLUGS];

const CORE_MEMORY_FILES = [
  'SKILL.md',
  'README.md',
  'references/design-contract.md',
  'references/open-source-toolkits.md',
  'references/quality-and-blueprints.md',
  'references/subagent-orchestration.md',
  'references/ui-inspiration-dataset.md',
];

const BANNED_HEX = [
  '#6366f1',
  '#8b5cf6',
  '#a855f7',
  '#c084fc',
  '#d8b4fe',
  '#06b6d4',
  '#22d3ee',
  '#67e8f9',
  '#818cf8',
  '#a5b4fc',
];

const results = [];

function record(name, ok, details = []) {
  results.push({ name, ok, details });
}

function readText(relPath) {
  const abs = path.join(REPO_ROOT, relPath);
  if (!fs.existsSync(abs)) return { abs, text: null, error: `missing file: ${relPath}` };
  return { abs, text: fs.readFileSync(abs, 'utf8'), error: null };
}

function hasRecipeHeading(text, slug) {
  // Accept headings like "### TA-01 · Split-Flap (`split-flap`)" or any heading containing the backticked slug.
  const backticked = new RegExp(`^#{2,6} .*\\\`${escapeRegExp(slug)}\\\``, 'm');
  if (backticked.test(text)) return true;
  // Fallback: a heading line that contains the slug as a token.
  const headingLine = new RegExp(`^#{2,6} .*\\b${escapeRegExp(slug)}\\b`, 'mi');
  return headingLine.test(text);
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function countTag(text, tag) {
  const opens = (text.match(new RegExp(`<${tag}\\b`, 'gi')) || []).length;
  const closes = (text.match(new RegExp(`</${tag}\\s*>`, 'gi')) || []).length;
  return { opens, closes };
}

function checkTextAnimationsReference() {
  const rel = 'references/text-animations.md';
  const { text, error } = readText(rel);
  const details = [];
  if (error) {
    record('text-animations.md present', false, [error]);
    record('text-animations.md IDs (TA-01..TA-32)', false, ['skipped: file missing']);
    record('text-animations.md mandatory slugs (18)', false, ['skipped: file missing']);
    record('text-animations.md web addition slugs (14)', false, ['skipped: file missing']);
    record('text-animations.md reduced-motion guidance', false, ['skipped: file missing']);
    record('text-animations.md recipe headings', false, ['skipped: file missing']);
    return;
  }
  record('text-animations.md present', true, [rel]);

  const missingIds = TA_IDS.filter((id) => !new RegExp(`\\b${id}\\b`).test(text));
  record('text-animations.md IDs (TA-01..TA-32)', missingIds.length === 0,
    missingIds.length === 0 ? ['all 32 IDs present'] : missingIds.map((id) => `missing ${id}`));

  const missingMandatory = MANDATORY_SLUGS.filter((s) => !text.includes(s));
  record('text-animations.md mandatory slugs (18)', missingMandatory.length === 0,
    missingMandatory.length === 0 ? ['all 18 mandatory slugs present'] : missingMandatory.map((s) => `missing slug: ${s}`));

  const missingWeb = WEB_ADDITION_SLUGS.filter((s) => !text.includes(s));
  record('text-animations.md web addition slugs (14)', missingWeb.length === 0,
    missingWeb.length === 0 ? ['all 14 web addition slugs present'] : missingWeb.map((s) => `missing slug: ${s}`));

  const hasReducedMotion = /prefers-reduced-motion/i.test(text) && /reduced[- ]motion/i.test(text);
  record('text-animations.md reduced-motion guidance', hasReducedMotion,
    hasReducedMotion ? ['prefers-reduced-motion guidance present'] : ['missing prefers-reduced-motion guidance']);

  const missingHeadings = ALL_SLUGS.filter((slug) => !hasRecipeHeading(text, slug));
  record('text-animations.md recipe headings', missingHeadings.length === 0,
    missingHeadings.length === 0 ? ['all 32 slugs have recipe headings'] : missingHeadings.map((s) => `missing recipe heading for slug: ${s}`));

  // Extra sanity: ensure IDs appear in a registry/table context and are unique as headings.
  const headingIds = TA_IDS.filter((id) => new RegExp(`^### ${id}\\b`, 'm').test(text));
  if (headingIds.length !== TA_IDS.length) {
    const missing = TA_IDS.filter((id) => !headingIds.includes(id));
    details.push(...missing.map((id) => `missing "### ${id}" heading`));
  }
  if (details.length > 0) {
    // Attach as a non-fatal-ish but explicit check; make it a real failure to be actionable.
    record('text-animations.md per-ID headings', false, details);
  } else {
    record('text-animations.md per-ID headings', true, ['all 32 TA IDs have ### headings']);
  }
}

function checkCoreMemoryFiles() {
  const missingFiles = [];
  const missingRefs = [];
  const brokenLinks = [];
  for (const rel of CORE_MEMORY_FILES) {
    const { abs, text, error } = readText(rel);
    if (error) {
      missingFiles.push(`${rel} (${error})`);
      continue;
    }
    if (!/\btext-animations\.md\b/.test(text)) {
      missingRefs.push(rel);
      continue;
    }
    // Verify any markdown link targeting text-animations.md actually resolves on disk.
    const linkMatches = text.matchAll(/\[[^\]]+\]\(([^)]*text-animations\.md(?:#[^)]*)?)\)/g);
    for (const match of linkMatches) {
      const target = match[1].split('#')[0];
      const resolved = path.resolve(path.dirname(abs), target);
      if (!fs.existsSync(resolved)) {
        brokenLinks.push(`${rel} -> ${target}`);
      }
    }
  }
  const ok = missingFiles.length === 0 && missingRefs.length === 0 && brokenLinks.length === 0;
  const details = [];
  if (ok) {
    details.push(`all ${CORE_MEMORY_FILES.length} core memory files cleanly reference text-animations.md`);
  }
  for (const f of missingFiles) details.push(`missing file: ${f}`);
  for (const f of missingRefs) details.push(`missing text-animations.md reference: ${f}`);
  for (const b of brokenLinks) details.push(`broken markdown link: ${b}`);
  record('core memory files reference text-animations.md', ok, details);
}

function checkCatalog() {
  const rel = 'scripts/text-animations-catalog.html';
  const { text, error } = readText(rel);
  if (error) {
    record('text-animations catalog present', false, [error]);
    record('catalog contains TA-01..TA-32', false, ['skipped: file missing']);
    record('catalog reduced-motion handling', false, ['skipped: file missing']);
    record('catalog aria-hidden discipline', false, ['skipped: file missing']);
    record('catalog balanced <script>/<style> tags', false, ['skipped: file missing']);
    record('catalog banned AI-slop hex colors', false, ['skipped: file missing']);
    return;
  }
  record('text-animations catalog present', true, [rel]);

  const missingPairs = [];
  TA_IDS.forEach((id, idx) => {
    const slug = ALL_SLUGS[idx];
    const pairRe = new RegExp(`id\\s*:\\s*['"]${escapeRegExp(id)}['"][\\s\\S]{0,80}?slug\\s*:\\s*['"]${escapeRegExp(slug)}['"]`);
    if (!pairRe.test(text)) {
      missingPairs.push(`${id} (${slug})`);
    }
  });
  record('catalog contains TA-01..TA-32 paired slugs', missingPairs.length === 0,
    missingPairs.length === 0 ? ['all 32 TA ID + slug pairs verified'] : missingPairs.map((p) => `missing/mismatched pair: ${p}`));

  const hasReducedMotion = /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/i.test(text) && /matchMedia\(\s*['"]\(prefers-reduced-motion:\s*reduce\)['"]\s*\)/i.test(text);
  record('catalog reduced-motion handling', hasReducedMotion,
    hasReducedMotion ? ['CSS media query + JS matchMedia reduced-motion handling present'] : ['missing CSS or JS prefers-reduced-motion handling']);

  const hasAriaHiddenTrue = /aria-hidden\s*=\s*["']true["']|setAttribute\(\s*['"]aria-hidden['"]\s*,\s*['"]true['"]\s*\)/i.test(text);
  record('catalog aria-hidden="true" discipline', hasAriaHiddenTrue,
    hasAriaHiddenTrue ? ['aria-hidden="true" split-text discipline present'] : ['missing aria-hidden="true" accessibility discipline']);

  const scriptTags = countTag(text, 'script');
  const styleTags = countTag(text, 'style');
  const balanced = scriptTags.opens === scriptTags.closes && styleTags.opens === styleTags.closes;
  const tagDetails = [
    `<script> opens=${scriptTags.opens} closes=${scriptTags.closes}`,
    `<style> opens=${styleTags.opens} closes=${styleTags.closes}`,
  ];
  if (!balanced) tagDetails.push('unbalanced script/style tags');
  record('catalog balanced <script>/<style> tags', balanced, tagDetails);

  const lower = text.toLowerCase();
  const foundBanned = BANNED_HEX.filter((hex) => lower.includes(hex.toLowerCase()));
  record('catalog banned AI-slop hex colors', foundBanned.length === 0,
    foundBanned.length === 0 ? ['no banned AI-slop hex colors found'] : foundBanned.map((hex) => `banned color present: ${hex}`));
}

function printReport() {
  const nameWidth = Math.max('Check'.length, ...results.map((r) => r.name.length));
  const statusWidth = 6; // PASS/FAIL
  const line = (left, mid, right, fill) => left + fill.repeat(nameWidth + 2) + mid + fill.repeat(statusWidth + 2) + right;

  console.log('UI Forge Text Animation Verification');
  console.log(`Repo root: ${REPO_ROOT}`);
  console.log('');
  console.log(line('┌', '┬', '┐', '─'));
  console.log(`│ ${'Check'.padEnd(nameWidth)} │ ${'Status'.padEnd(statusWidth)} │`);
  console.log(line('├', '┼', '┤', '─'));
  for (const r of results) {
    const status = r.ok ? 'PASS' : 'FAIL';
    console.log(`│ ${r.name.padEnd(nameWidth)} │ ${status.padEnd(statusWidth)} │`);
  }
  console.log(line('└', '┴', '┘', '─'));

  const failures = results.filter((r) => !r.ok);
  console.log('');
  console.log(`Summary: ${results.length - failures.length}/${results.length} checks passed, ${failures.length} failed.`);

  if (failures.length > 0) {
    console.log('');
    console.log('Failure details:');
    for (const r of failures) {
      console.log(`- ${r.name}`);
      for (const detail of r.details.length ? r.details : ['(no details)']) {
        console.log(`  - ${detail}`);
      }
    }
  }
}

function main() {
  checkTextAnimationsReference();
  checkCoreMemoryFiles();
  checkCatalog();
  printReport();
  const failed = results.some((r) => !r.ok);
  process.exit(failed ? 1 : 0);
}

main();
