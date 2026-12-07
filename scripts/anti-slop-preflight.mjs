#!/usr/bin/env node
// ui-forge anti-slop preflight gate
// Runs in Phase 1 (Design Brief) BEFORE any code is generated.
// Exits non-zero if the design contract contains AI-slop indicators,
// forcing the designer/subagent to revise before building.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));

function resolveContractPath() {
  const arg = process.argv[2];
  if (arg) {
    // Never silently fall through when the caller passed an explicit path.
    return path.resolve(process.cwd(), arg);
  }
  const candidates = [
    path.resolve(process.cwd(), 'design-contract.md'),
    path.resolve(process.cwd(), 'references', 'design-contract.md'),
    path.resolve(SCRIPT_DIR, '..', 'references', 'design-contract.md'),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return candidates[0];
}

const CONTRACT = resolveContractPath();

const SLOP_PATTERNS = [
  { name: 'Generic purple/neon gradient', re: /(violet|purple|neon|cyan|magenta).{0,30}(gradient|glow|drop-shadow)/i },
  { name: 'Washed-out glassmorphism blobs', re: /(backdrop-blur|glassmorphism|frosted-glass|blur-xl)/i },
  { name: 'Lorem ipsum placeholder', re: /lorem ipsum|ipsum|placeholder text|fake content/i },
  { name: 'Dead/decorative button', re: /(btn-primary|button).{0,50}(#|javascript:void|onclick="alert")/i },
  { name: 'External HDR/CDN asset fragility', re: /(https?:\/\/).*(\.hdr|\.hdri|\.exr)/i },
  { name: 'Generic AI slop accent', re: /(#(6366f1|8b5cf6|a855f7|c084fc|d8b4fe)|#(06b6d4|22d3ee|67e8f9|818cf8|a5b4fc))/i },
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
  if (!fs.existsSync(CONTRACT)) {
    console.error(`❌ No design contract found. Checked: ${CONTRACT}`);
    console.error('   Pass a path, or run from a project containing design-contract.md.');
    console.error('   Example: node scripts/anti-slop-preflight.mjs references/design-contract.md');
    process.exit(1);
  }
  return fs.readFileSync(CONTRACT, 'utf8');
}

function contentForSlopScan(content) {
  // Exclude Section 5 (Anti-AI-Slop Guardrails) cleanly through the next top-level heading or EOF.
  const lines = content.split(/\r?\n/);
  const out = [];
  let inGuardrails = false;
  for (const line of lines) {
    if (/^##\s+5\.\s*Anti-AI-Slop Guardrails\b/i.test(line)) {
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

function stripNegationLines(content) {
  // Ignore rule/prohibition lines that document what NOT to do (e.g. "never stack ...").
  return content
    .split(/\r?\n/)
    .filter((line) => !/\b(never\s+stack|no\s+slop\s+stacking|do\s+not\s+stack|avoid\s+stacking|forbidden\s+combo|prohibited)\b/i.test(line))
    .join('\n');
}

function checkSlop(content) {
  const scanContent = contentForSlopScan(content);
  const hits = [];
  for (const { name, re } of SLOP_PATTERNS) {
    if (re.test(scanContent)) hits.push(name);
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
  const scanContent = stripNegationLines(contentForSlopScan(content));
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

function uniqueIds(content, re) {
  return new Set(content.match(re) || []);
}

// Non-breaking recognition of the upgraded memory catalogs.
// Counts Color (SW-###), Visual (FX-*), and Motion (MD-*) references and enforces
// a reduced-motion acknowledgment whenever visual or motion effects are selected.
function checkMemoryIds(content) {
  const swIds = uniqueIds(content, /\bSW-(?:00[1-9]|0[1-9]\d|[12]\d{2}|3[0-4]\d)\b/g);
  const fxIds = uniqueIds(content, /\bFX-(?:0[1-9]|[12]\d|3[0-6])\b/g);
  const mdIds = uniqueIds(content, /\bMD-(?:0[1-9]|[12]\d|3[0-4])\b/g);
  const hasReducedMotion = /prefers-reduced-motion/i.test(content);
  const issues = [];

  if ((fxIds.size > 0 || mdIds.size > 0) && !hasReducedMotion) {
    issues.push(
      'Visual/motion effects are referenced (FX/MD IDs) but `prefers-reduced-motion` is not mentioned.',
    );
  }

  return {
    swCount: swIds.size,
    fxCount: fxIds.size,
    mdCount: mdIds.size,
    hasReducedMotion,
    issues,
  };
}

function main() {
  const content = readContract();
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

  // Upgraded-memory reference recognition (Color / Text / Visual / Motion).
  if (memory.issues.length > 0) {
    failures++;
    console.log('\n❌ EFFECT REDUCED-MOTION GUARDRAILS:');
    for (const issue of memory.issues) console.log(`   • ${issue}`);
    console.log('   Add a static `prefers-reduced-motion` fallback for every referenced FX/MD effect.');
  } else {
    console.log('\n✅ Effect references recognized.');
  }
  const totalRefs = memory.swCount + kinetic.taCount + memory.fxCount + memory.mdCount;
  console.log(
    `   Detected → Color (SW-###): ${memory.swCount} · Text (TA-*): ${kinetic.taCount}`
    + ` · Visual (FX-*): ${memory.fxCount} · Motion (MD-*): ${memory.mdCount}`
    + `${totalRefs === 0 ? ' (no catalog IDs referenced)' : ''}`,
  );

  console.log(`\n${failures === 0 ? '✅ PREFLIGHT PASSED — safe to build' : '⛔ PREFLIGHT FAILED — fix issues above'}`);
  process.exit(failures === 0 ? 0 : 1);
}

main();
