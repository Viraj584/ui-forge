#!/usr/bin/env node
// ui-forge anti-slop preflight gate
// Runs in Phase 1 (Design Brief) BEFORE any code is generated.
// Exits non-zero if the design contract contains AI-slop indicators,
// forcing the designer/subagent to revise before building.

import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/chivda/ui-builder-app';
const CONTRACT = path.join(ROOT, 'references', 'design-contract.md');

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
    console.error('❌ No design-contract.md found. Run Phase 1 (Design Brief) first.');
    process.exit(1);
  }
  return fs.readFileSync(CONTRACT, 'utf8');
}

function checkSlop(content) {
  const hits = [];
  for (const { name, re } of SLOP_PATTERNS) {
    if (re.test(content)) hits.push(name);
  }
  return hits;
}

function checkSections(content) {
  return REQUIRED_SECTIONS.filter((s) => !content.includes(s));
}

function checkPalette(content) {
  return PALETTE_WARN.filter((t) => !content.includes(t));
}

function main() {
  const content = readContract();
  const slop = checkSlop(content);
  const missing = checkSections(content);
  const missingPalette = checkPalette(content);

  let failures = 0;

  console.log('🔍 UI Forge Anti-Slop Preflight');
  console.log('==============================');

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

  console.log(`\n${failures === 0 ? '✅ PREFLIGHT PASSED — safe to build' : '⛔ PREFLIGHT FAILED — fix issues above'}`);
  process.exit(failures === 0 ? 0 : 1);
}

main();
