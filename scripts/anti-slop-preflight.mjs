#!/usr/bin/env node
// ui-forge anti-slop preflight gate
// Runs in Phase 1 (Design Brief) BEFORE any code is generated.
// Exits non-zero if the design contract contains AI-slop indicators,
// forcing the designer/subagent to revise before building.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));

const CLI_ARGS = process.argv.slice(2);
const ALLOW_TEMPLATE = CLI_ARGS.includes('--allow-template');
const EXPLICIT_ARG = CLI_ARGS.find((a) => !a.startsWith('--')) || null;

function resolveContractPath() {
  if (EXPLICIT_ARG) {
    // Never silently fall through when the caller passed an explicit path.
    return path.resolve(process.cwd(), EXPLICIT_ARG);
  }
  const candidates = [
    path.resolve(process.cwd(), 'design-contract.md'),
    path.resolve(process.cwd(), 'references', 'design-contract.md'),
  ];
  if (ALLOW_TEMPLATE) {
    candidates.push(path.resolve(SCRIPT_DIR, '..', 'references', 'design-contract.md'));
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return candidates[0];
}

const CONTRACT = resolveContractPath();

const SLOP_TEXT_PATTERNS = [
  { name: 'Generic purple/neon gradient', re: /(violet|purple|neon|cyan|magenta).{0,30}(gradient|glow|drop-shadow)/i },
  { name: 'Washed-out glassmorphism blobs', re: /(backdrop-blur|glassmorphism|frosted-glass|blur-xl)/i },
  { name: 'Lorem ipsum placeholder', re: /lorem ipsum|ipsum|placeholder text|fake content/i },
];

const SLOP_LITERAL_PATTERNS = [
  { name: 'Dead/decorative button', re: /(?:<a\b[^>]*href\s*=\s*["']#["']|href\s*=\s*["']#["']|javascript:void\s*\(|onclick\s*=\s*["']alert\s*\()/i },
  { name: 'External HDR/CDN asset fragility', re: /(https?:\/\/).*(\.hdr|\.hdri|\.exr)/i },
  { name: 'Generic AI slop accent', re: /(#(6366f1|8b5cf6|a855f7|c084fc|d8b4fe)|#(06b6d4|22d3ee|67e8f9|818cf8|a5b4fc))/i },
];

const COPY_AND_AI_SLOP_PATTERNS = [
  {
    name: 'AI marketing buzzword slop',
    re: /\b(supercharge|unlock the power of|revolutionize|seamless experience|delve into|elevate your workflow|next-generation synergy|cutting-edge paradigm)\b/i,
  },
  {
    name: 'Generic AI purple/neon sparkle cliché',
    re: /(purple|violet|neon).{0,25}(sparkle|✨)|(sparkle|✨).{0,25}(purple|violet|neon|gradient)/i,
  },
];

const REQUIRED_SECTIONS = [
  'Aesthetic Anchor & Palette',
  'Typography Pairing',
  'Interactive Surface Map',
  'Selected UI Forge Stack',
  'Anti-AI-Slop Guardrails',
];

const PALETTE_WARN = [
  '--ground', '--elevated', '--border', '--accent-1', '--accent-2',
];

function readContract() {
  if (!fs.existsSync(CONTRACT) || !fs.statSync(CONTRACT).isFile()) {
    console.error(`❌ No readable design contract file found. Checked: ${CONTRACT}`);
    console.error('   Pass a file path, or run from a project containing design-contract.md.');
    console.error('   Example: node scripts/anti-slop-preflight.mjs references/design-contract.md');
    process.exit(1);
  }
  return fs.readFileSync(CONTRACT, 'utf8');
}

function contentForSlopScan(content) {
  // Exclude Anti-AI-Slop Guardrails section cleanly through the next top-level heading or EOF.
  const lines = content.split(/\r?\n/);
  const out = [];
  let inGuardrails = false;
  for (const line of lines) {
    if (/^##\s+(?:\d+\.\s*)?Anti-AI-Slop Guardrails\b/i.test(line)) {
      inGuardrails = true;
      continue;
    }
    if (inGuardrails && /^##\s+/.test(line)) {
      inGuardrails = false;
    }
    if (!inGuardrails) out.push(line);
  }
  return out.join('\n');
}

function stripNegatedClauses(content) {
  // Strip only negated/prohibition clauses (bounded by punctuation/separators) so
  // rules like `Avoid purple gradients; do not use "supercharge"` do not false-positive,
  // while mixed lines like `No purple — supercharge your workflow!` still catch `supercharge`.
  const stackingProhibition = /\b(never\s+stack|no\s+slop\s+stacking|do\s+not\s+stack|avoid\s+stacking|forbidden\s+combo|prohibited)\b/i;
  const negatedClauseRe = /\b(?:no|zero|avoid|avoiding|ban|banned|forbid|forbidden|disallow|disallowed|reject|never\s+use|do\s+not\s+use|don't\s+use)\s+[^.;|—–\n]+/gi;

  return content
    .split(/\r?\n/)
    .map((line) => {
      if (stackingProhibition.test(line)) return '';
      return line.replace(negatedClauseRe, '');
    })
    .join('\n');
}

function checkSlop(content) {
  const scanContent = contentForSlopScan(content);
  const cleanScanContent = stripNegatedClauses(scanContent);
  const hits = [];
  for (const { name, re } of SLOP_TEXT_PATTERNS) {
    if (re.test(cleanScanContent)) hits.push(name);
  }
  for (const { name, re } of SLOP_LITERAL_PATTERNS) {
    if (re.test(scanContent)) hits.push(name);
  }
  for (const { name, re } of COPY_AND_AI_SLOP_PATTERNS) {
    if (re.test(cleanScanContent)) hits.push(name);
  }
  return hits;
}

function checkSections(content) {
  return REQUIRED_SECTIONS.filter((s) => !content.includes(s));
}

function checkPalette(content) {
  return PALETTE_WARN.filter((t) => !content.includes(t));
}

function checkKineticTypography(content) {
  const issues = [];
  const warnings = [];
  const scanContent = stripNegatedClauses(contentForSlopScan(content));
  const taIds = content.match(/\bTA-(?:0[1-9]|[12]\d|3[0-2])\b/g) || [];
  const mentionsTextAnimation = /\b(text[- ]animation|kinetic typography|text-animations\.md)\b/i.test(content) || taIds.length > 0;

  // Stacking: detect RGB Glitch + Gradient Flow + 3D Extrude combined on the same slot/line.
  for (const line of scanContent.split(/\r?\n/)) {
    const hasRgbGlitch = /\brgb[- ]glitch\b|\bTA-13\b/i.test(line);
    const hasGradientFlow = /\bgradient[- ]flow\b|\bTA-05\b/i.test(line);
    const hasExtrude = /\b3d[- ]extrude\b|\bTA-16\b/i.test(line);
    if (hasRgbGlitch && hasGradientFlow && hasExtrude) {
      issues.push('Forbidden stacking detected on one slot: rgb-glitch (TA-13) + gradient-flow (TA-05) + 3d-extrude (TA-16). Pick one hero text effect.');
      break;
    }
  }

  // Obvious anti-slop motion smells (excluding guardrail/prohibition text).
  if (/\binfinite\s+bounce\b/i.test(scanContent) || /\b(bounce|wiggle|pulse)\b.{0,40}\binfinite\b/i.test(scanContent)) {
    issues.push('Motion slop detected: "infinite bounce" style looping is not allowed for text/CTA emphasis.');
  }
  if (/\banimat(e|ion)\s+everything\b/i.test(scanContent) || /\beverything\s+animat/i.test(scanContent)) {
    issues.push('Motion slop detected: "animate everything" violates the one-hero-effect budget.');
  }

  // Reduced-motion contract when text animation is in play.
  const hasReducedMotion = /prefers-reduced-motion/i.test(content);
  if (mentionsTextAnimation && !hasReducedMotion) {
    issues.push('Text animation is referenced (TA IDs / kinetic text) but `prefers-reduced-motion` is not mentioned.');
  } else if (!mentionsTextAnimation && !hasReducedMotion) {
    // Keep non-breaking for contracts that don't mention text animation at all.
    warnings.push('No text-animation references detected; reduced-motion check skipped (mention TA IDs or text-animations.md to enforce).');
  }

  return {
    mentionsTextAnimation,
    taCount: new Set(taIds).size,
    hasReducedMotion,
    issues,
    warnings,
  };
}

function checkTemplatePlaceholders(content) {
  if (ALLOW_TEMPLATE) return [];
  const matches = content.match(/\{\{[A-Z0-9_]+\}\}/g) || [];
  return [...new Set(matches)];
}

function checkMemoryIds(content) {
  const validSw = new Set();
  const validTa = new Set();
  const validFx = new Set();
  const validMd = new Set();
  const validCr = new Set();
  const validAi = new Set();
  const validDs = new Set();
  const validPc = new Set();
  const invalidIds = [];

  const idScanContent = contentForSlopScan(content);

  for (const match of idScanContent.matchAll(/\b(SW|TA|FX|MD|CR|AI|DS|PC)-(\d+)\b/g)) {
    const [, prefix, digits] = match;
    const id = `${prefix}-${digits}`;
    const num = Number(digits);
    if (prefix === 'SW') {
      if (digits.length === 3 && num >= 1 && num <= 348) validSw.add(id);
      else invalidIds.push(`${id} (valid: SW-001..SW-348)`);
    } else if (prefix === 'TA') {
      if (digits.length === 2 && num >= 1 && num <= 32) validTa.add(id);
      else invalidIds.push(`${id} (valid: TA-01..TA-32)`);
    } else if (prefix === 'FX') {
      if (digits.length === 2 && num >= 1 && num <= 36) validFx.add(id);
      else invalidIds.push(`${id} (valid: FX-01..FX-36)`);
    } else if (prefix === 'MD') {
      if (digits.length === 2 && num >= 1 && num <= 34) validMd.add(id);
      else invalidIds.push(`${id} (valid: MD-01..MD-34)`);
    } else if (prefix === 'CR') {
      if (digits.length === 2 && num >= 1 && num <= 24) validCr.add(id);
      else invalidIds.push(`${id} (valid: CR-01..CR-24)`);
    } else if (prefix === 'AI') {
      if (digits.length === 2 && num >= 1 && num <= 20) validAi.add(id);
      else invalidIds.push(`${id} (valid: AI-01..AI-20)`);
    } else if (prefix === 'DS') {
      if (digits.length === 2 && num >= 1 && num <= 4) validDs.add(id);
      else invalidIds.push(`${id} (valid: DS-01..DS-04)`);
    } else if (prefix === 'PC') {
      if (digits.length === 2 && num >= 1 && num <= 16) validPc.add(id);
      else invalidIds.push(`${id} (valid: PC-01..PC-16)`);
    }
  }

  const hasReducedMotion = /prefers-reduced-motion/i.test(content);
  const issues = [];

  if (invalidIds.length > 0) {
    issues.push(`Invalid catalog IDs: ${[...new Set(invalidIds)].join(', ')}`);
  }
  if ((validFx.size > 0 || validMd.size > 0) && !hasReducedMotion) {
    issues.push(
      'Visual/motion effects are referenced (FX/MD IDs) but `prefers-reduced-motion` is not mentioned.',
    );
  }
  if (validAi.has('AI-07') && !hasReducedMotion) {
    issues.push(
      'Progressive token stream (AI-07) is referenced but `prefers-reduced-motion` is not mentioned.',
    );
  }

  return {
    swCount: validSw.size,
    taCount: validTa.size,
    fxCount: validFx.size,
    mdCount: validMd.size,
    crCount: validCr.size,
    aiCount: validAi.size,
    dsCount: validDs.size,
    pcCount: validPc.size,
    hasReducedMotion,
    issues,
  };
}

function main() {
  const content = readContract();
  const placeholders = checkTemplatePlaceholders(content);
  const slop = checkSlop(content);
  const missing = checkSections(content);
  const missingPalette = checkPalette(content);
  const kinetic = checkKineticTypography(content);
  const memory = checkMemoryIds(content);

  let failures = 0;

  const displayPath = (() => {
    const rel = path.relative(process.cwd(), CONTRACT);
    return rel && !rel.startsWith('..' + path.sep + '..') ? rel : CONTRACT;
  })();

  console.log('🔍 UI Forge Anti-Slop Preflight');
  console.log('==============================');
  console.log(`Contract: ${displayPath}`);

  if (placeholders.length > 0) {
    failures++;
    console.log('\n❌ UNFILLED TEMPLATE PLACEHOLDERS DETECTED:');
    console.log(`   • Found ${placeholders.length} unfilled placeholder(s): ${placeholders.slice(0, 8).join(', ')}${placeholders.length > 8 ? '…' : ''}`);
    console.log('   Fill out a real project design-contract.md (or pass --allow-template for template validation).');
  }

  if (slop.length > 0) {
    failures++;
    console.log('\n❌ AI-SLOP DETECTED:');
    for (const s of slop) console.log(`   • ${s}`);
    console.log('   Remove or justify these before building.');
  } else {
    console.log('\n✅ No AI-slop patterns detected.');
  }

  if (missing.length > 0) {
    failures++;
    console.log('\n❌ MISSING CONTRACT SECTIONS:');
    for (const s of missing) console.log(`   • ${s}`);
    console.log('   Complete all sections in design-contract.md.');
  } else {
    console.log('\n✅ All contract sections present.');
  }

  if (missingPalette.length > 0) {
    failures++;
    console.log('\n⚠️  PALETTE TOKENS NOT DEFINED:');
    for (const t of missingPalette) console.log(`   • ${t}`);
    console.log('   Define ground/elevated/border/accent tokens in the palette table.');
  } else {
    console.log('\n✅ Palette tokens defined.');
  }

  // Kinetic typography / text animation guardrails (smart, non-breaking when not referenced).
  if (kinetic.issues.length > 0) {
    failures++;
    console.log('\n❌ KINETIC TYPOGRAPHY GUARDRAILS:');
    for (const issue of kinetic.issues) console.log(`   • ${issue}`);
    console.log('   Keep text motion intentional: one hero effect, reduced-motion fallback, no stacking.');
  } else {
    const detail = kinetic.mentionsTextAnimation
      ? `TA refs: ${kinetic.taCount || 'named'}; reduced-motion: ${kinetic.hasReducedMotion ? 'present' : 'n/a'}`
      : 'no TA refs detected';
    console.log(`\n✅ Kinetic Typography guardrails: OK (${detail}).`);
  }
  for (const warning of kinetic.warnings) {
    console.log(`   ℹ️  ${warning}`);
  }

  // Upgraded-memory reference recognition (Color / Text / Visual / Motion / Craft / AI-UX / Schools / Polish).
  if (memory.issues.length > 0) {
    failures++;
    console.log('\n❌ CATALOG ID / REDUCED-MOTION GUARDRAILS:');
    for (const issue of memory.issues) console.log(`   • ${issue}`);
    console.log('   Fix invalid catalog IDs and add a static `prefers-reduced-motion` fallback for referenced FX/MD/AI-07 items.');
  } else {
    console.log('\n✅ Catalog & effect references recognized.');
  }
  const totalRefs = memory.swCount + kinetic.taCount + memory.fxCount + memory.mdCount
    + memory.crCount + memory.aiCount + memory.dsCount + memory.pcCount;
  console.log(
    `   Detected → Color (SW-###): ${memory.swCount} · Text (TA-*): ${kinetic.taCount}`
    + ` · Visual (FX-*): ${memory.fxCount} · Motion (MD-*): ${memory.mdCount}`
    + ` · Craft (CR-*): ${memory.crCount} · AI-UX (AI-*): ${memory.aiCount}`
    + ` · Schools (DS-*): ${memory.dsCount} · Polish (PC-*): ${memory.pcCount}`
    + `${totalRefs === 0 ? ' (no catalog IDs referenced)' : ''}`,
  );

  console.log(`\n${failures === 0 ? '✅ PREFLIGHT PASSED — safe to build' : '⛔ PREFLIGHT FAILED — fix issues above'}`);
  process.exit(failures === 0 ? 0 : 1);
}

main();
