#!/usr/bin/env node
// UI Forge upgraded-memory verifier.
// Validates every Wave 1 memory dimension: the Sanzo Wada 348 dataset, color systems,
// visual effects, motion design, design laws, the open-source toolkit encyclopedia, the
// ten-direction proposal gate, core memory link integrity, and the design-atlas HTML.
// Zero dependencies; ESM Node.js.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
// Resolve repo root reliably from the script location; optional argv[2] allows explicit override.
const REPO_ROOT = path.resolve(process.argv[2] || path.resolve(SCRIPT_DIR, '..'));

// ---------------------------------------------------------------------------
// Catalog expectations
// ---------------------------------------------------------------------------

const SW_IDS = Array.from({ length: 348 }, (_, i) => `SW-${String(i + 1).padStart(3, '0')}`);
const FX_IDS = Array.from({ length: 36 }, (_, i) => `FX-${String(i + 1).padStart(2, '0')}`);
const MD_IDS = Array.from({ length: 34 }, (_, i) => `MD-${String(i + 1).padStart(2, '0')}`);

const FIGMA_TOKEN = '509ovM80smi4FEWSXVsxMP';
const SANZO_DATASET = 'references/data/sanzo-wada-348.json';
const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;

const FX_MANDATORY_SLUGS = [
  'dot-matrix-reveal',
  'liquid-distortion',
  'particle-morph',
  'record-wall',
  'rift-transition',
  'floral-scramble',
  'grid-collage',
  'book-flip',
  'warped-grid',
  'walkthrough-zoom',
  'liquid-cursor-reveal',
  '3d-page-flythrough',
  'object-click-momentum',
  'particle-disintegration',
  'genie-scroll',
  '3d-product-flip',
  'hyperspace-tunnel',
  'clip-path-reveal',
  'cylinder-carousel',
  'agentic-build',
];

const FX_WEB_SLUGS = [
  'magnetic-dock',
  'exploded-view-scroll',
  'curtain-shutter-wipe',
  'holographic-foil-tilt',
  'metaball-gooey-cluster',
  'pixel-sort-glitch-wipe',
  'depth-map-parallax',
  'ribbon-cloth-wave',
  'infinite-canvas-pan',
  'ascii-dither-lens',
  'stacking-card-deck',
  'accordion-fan-spread',
  'dom-to-webgl-plane',
  'aurora-mesh-shader',
  'bento-spotlight-border',
  'origami-fold-scroll',
];

const MD_MANDATORY_SLUGS = [
  'zoom-through',
  'pop-in',
  'liquid-transition',
  'count-up',
  'particles',
  'mask-transition',
  'kinetic-typography',
  'shape-morph',
  'parallax',
  'glitch',
  'burst',
  'shape-transition',
  'typewriter',
  'motion-trail',
  'flip',
  'liquid-motion',
  'line-draw',
  'overshoot',
  'light-sweep',
  'impact-shakes',
];

const MD_WEB_SLUGS = [
  'shared-element-view-transition',
  'anticipation-windup',
  'stagger-cascade',
  'elastic-rubberband',
  'magnetic-pull',
  'scroll-velocity-skew',
  'skeleton-shimmer-settle',
  'accordion-height-spring',
  'focus-ring-glide',
  'radial-ripple-feedback',
  'parallax-card-tilt',
  'scroll-linked-progress',
  'physics-drag-throw',
  'breathing-idle-pulse',
];

// Required color-system families; each entry maps to one or more accepted phrasings.
const COLOR_SYSTEMS = [
  { name: 'Sanzo Wada', needles: ['sanzo wada', 'sanzo-wada'] },
  { name: 'Nippon traditional colors', needles: ['nippon'] },
  { name: 'Bauhaus', needles: ['bauhaus'] },
  { name: 'Risograph', needles: ['risograph', 'riso '] },
  { name: 'Dieter Rams', needles: ['dieter rams', 'braun'] },
  { name: 'Swiss International', needles: ['swiss'] },
  { name: 'Flexoki', needles: ['flexoki'] },
  { name: 'Catppuccin', needles: ['catppuccin'] },
  { name: 'Nord', needles: ['nord'] },
  { name: 'Gruvbox', needles: ['gruvbox'] },
  { name: 'OKLCH', needles: ['oklch'] },
];

// Required Laws of UX, Gestalt principles, and visual laws (accent-insensitive).
const LAW_NAMES = [
  { label: 'Hick’s Law', needles: ['hick'] },
  { label: 'Fitts’s Law', needles: ['fitts'] },
  { label: 'Jakob’s Law', needles: ['jakob'] },
  { label: 'Miller’s Law', needles: ['miller'] },
  { label: 'Tesler’s Law', needles: ['tesler'] },
  { label: 'Doherty Threshold', needles: ['doherty'] },
  { label: 'Aesthetic-Usability Effect', needles: ['aesthetic-usability', 'aesthetic usability'] },
  { label: 'Peak-End Rule', needles: ['peak-end', 'peak end'] },
  { label: 'Goal-Gradient Effect', needles: ['goal-gradient', 'goal gradient'] },
  { label: 'Von Restorff Effect', needles: ['von restorff'] },
  { label: 'Serial Position Effect', needles: ['serial position'] },
  { label: 'Occam’s Razor', needles: ['occam'] },
  { label: 'Parkinson’s Law', needles: ['parkinson'] },
  { label: 'Postel’s Law', needles: ['postel'] },
  { label: 'Zeigarnik Effect', needles: ['zeigarnik'] },
  { label: 'Pareto Principle', needles: ['pareto'] },
  { label: 'Choice Overload', needles: ['choice overload'] },
  { label: 'Chunking', needles: ['chunking'] },
  { label: 'Cognitive Load', needles: ['cognitive load'] },
  { label: 'Mental Model', needles: ['mental model'] },
  { label: 'Working Memory', needles: ['working memory'] },
];

const GESTALT_NAMES = [
  { label: 'Proximity', needles: ['proximity'] },
  { label: 'Similarity', needles: ['similarity'] },
  { label: 'Common Region', needles: ['common region'] },
  { label: 'Uniform Connectedness', needles: ['uniform connectedness'] },
  { label: 'Closure', needles: ['closure'] },
  { label: 'Figure-Ground', needles: ['figure-ground', 'figure ground'] },
  { label: 'Prägnanz / Pragnanz', needles: ['prägnanz', 'pragnanz'] },
  { label: 'Common Fate', needles: ['common fate'] },
];

const VISUAL_LAW_CHECKS = [
  { label: '60-30-10 composition ratio', test: (t) => /60\s*[-–—]\s*30\s*[-–—]\s*10/.test(t) },
  { label: 'WCAG contrast guidance', test: (t) => /\bWCAG\b/i.test(t) && /\b4\.5:1\b|\b3:1\b|\b7:1\b/.test(t) },
  { label: 'Dieter Rams principles', test: (t) => /dieter rams|dieter-rams|\brams\b/i.test(t) },
];

// Category anchors for the toolkit encyclopedia: each bucket must match >= 1 verified repo.
const TOOLKIT_CATEGORIES = [
  {
    name: 'primitives',
    anchors: [
      'radix-ui/primitives',
      'mui/base-ui',
      'react-aria',
      'headlessui',
      'ark-ui',
      'zag-js',
    ],
  },
  {
    name: 'components',
    anchors: [
      'shadcn-ui/ui',
      'daisyui',
      'mui/material-ui',
      'mantine',
      'chakra-ui',
      'Primereact',
      'vuetifyjs',
      'skeletonlabs',
    ],
  },
  {
    name: 'motion',
    anchors: [
      'motiondivision/motion',
      'framer/motion',
      'greensock/gsap',
      'darkroomengineering/lenis',
      'theatre-js/theatre',
      'pmndrs/react-spring',
      'Popmotion/popmotion',
      'anime.js',
      'rive-app',
    ],
  },
  {
    name: '3d-webgl',
    anchors: [
      'mrdoob/three.js',
      'pmndrs/react-three-fiber',
      'pmndrs/drei',
      'babylonjs',
      'pixijs/pixijs',
      'Tresjs/tres',
      'threlte/threlte',
      'processing/p5.js',
      'shadergradient',
    ],
  },
  {
    name: 'color-tokens',
    anchors: [
      'radix-ui/colors',
      'style-dictionary',
      'argyleink/open-props',
      'danburzo/culori',
      'unocss',
      'vanilla-extract',
      'oklch',
    ],
  },
  {
    name: 'icons-charts',
    anchors: [
      'lucide-icons/lucide',
      'phosphor-icons',
      'tabler/tabler-icons',
      'tailwindlabs/heroicons',
      'recharts/recharts',
      'airbnb/visx',
      'plouc/nivo',
      'tremorlabs/tremor',
    ],
  },
];

const TOOLKIT_MIN_DISTINCT = 65;

const MIN_DIRECTIONS = 10;

// Known AI-slop accent hexes that must never appear in the design atlas.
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

// ---------------------------------------------------------------------------
// Report plumbing
// ---------------------------------------------------------------------------

const results = [];

function record(name, ok, details = []) {
  results.push({ name, ok, details });
}

function readText(relPath) {
  const abs = path.join(REPO_ROOT, relPath);
  if (!fs.existsSync(abs)) return { abs, text: null, error: `missing file: ${relPath}` };
  return { abs, text: fs.readFileSync(abs, 'utf8'), error: null };
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasId(text, id) {
  return new RegExp(`\\b${escapeRegExp(id)}\\b`).test(text);
}

function missingIds(text, ids) {
  return ids.filter((id) => !hasId(text, id));
}

// Accent-insensitive, punctuation-insensitive lowercase haystack for law names.
function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/\s+/g, ' ');
}

function anyNeedle(haystack, needles) {
  return needles.some((n) => haystack.includes(normalize(n)));
}

// Extract the backticked slug from a `### FX-01 — Name (`slug`)` / `### MD-01 — Name (`slug`)` heading.
function headingSlugs(text, prefix) {
  const slugs = new Set();
  const re = new RegExp(`^### ${prefix}-\\d+\\b[^\\n]*`, 'gm');
  for (const match of text.matchAll(re)) {
    const line = match[0];
    const tick = line.match(/`([^`]+)`/);
    if (tick) {
      slugs.add(tick[1].trim());
      continue;
    }
    const paren = line.match(/\(([^)]+)\)\s*$/);
    if (paren) slugs.add(paren[1].trim());
  }
  return slugs;
}

function checkSlugCoverage(label, text, prefix, mandatory, web) {
  const headings = headingSlugs(text, prefix);
  const missingMandatory = mandatory.filter((s) => !headings.has(s));
  record(`${label} mandatory slugs (${mandatory.length})`, missingMandatory.length === 0,
    missingMandatory.length === 0
      ? [`all ${mandatory.length} mandatory slugs present in ${prefix} headings`]
      : missingMandatory.map((s) => `missing mandatory ${prefix} slug heading: ${s}`));

  const missingWeb = web.filter((s) => !headings.has(s));
  record(`${label} web/addition slugs (${web.length})`, missingWeb.length === 0,
    missingWeb.length === 0
      ? [`all ${web.length} addition slugs present in ${prefix} headings`]
      : missingWeb.map((s) => `missing addition ${prefix} slug heading: ${s}`));

  // Belt-and-braces: every required slug must also be literal text somewhere in the file.
  const absentEverywhere = [...mandatory, ...web].filter((s) => !text.includes(s));
  record(`${label} slugs present in body`, absentEverywhere.length === 0,
    absentEverywhere.length === 0
      ? [`all ${mandatory.length + web.length} required slugs appear in the file`]
      : absentEverywhere.map((s) => `slug text absent from file: ${s}`));
}

function countTag(text, tag) {
  const opens = (text.match(new RegExp(`<${tag}\\b`, 'gi')) || []).length;
  const closes = (text.match(new RegExp(`</${tag}\\s*>`, 'gi')) || []).length;
  return { opens, closes };
}

// ---------------------------------------------------------------------------
// a. Sanzo Wada 348 dataset
// ---------------------------------------------------------------------------

function checkSanzoDataset() {
  const rel = SANZO_DATASET;
  const { abs, text, error } = readText(rel);
  if (error) {
    record('Sanzo Wada dataset present & valid JSON', false, [error]);
    record('Sanzo Wada totalCombinations === 348', false, ['skipped: file missing']);
    record('Sanzo Wada SW-001..SW-348 complete', false, ['skipped: file missing']);
    record('Sanzo Wada hex + Figma source valid', false, ['skipped: file missing']);
    return;
  }

  let data;
  try {
    data = JSON.parse(text);
    record('Sanzo Wada dataset present & valid JSON', true, [`${rel} parses (${text.length} bytes)`]);
  } catch (err) {
    record('Sanzo Wada dataset present & valid JSON', false, [`invalid JSON in ${rel}: ${err.message}`]);
    record('Sanzo Wada totalCombinations === 348', false, ['skipped: invalid JSON']);
    record('Sanzo Wada SW-001..SW-348 complete', false, ['skipped: invalid JSON']);
    record('Sanzo Wada hex + Figma source valid', false, ['skipped: invalid JSON']);
    return;
  }

  record('Sanzo Wada totalCombinations === 348', data.totalCombinations === 348,
    data.totalCombinations === 348
      ? ['totalCombinations is 348']
      : [`expected totalCombinations 348, found ${JSON.stringify(data.totalCombinations)}`]);

  const combos = Array.isArray(data.combinations) ? data.combinations : [];
  const byId = new Map();
  for (const combo of combos) {
    if (combo && typeof combo.id === 'string') byId.set(combo.id, combo);
  }
  const missing = SW_IDS.filter((id) => !byId.has(id));
  const wrongCount = combos.length !== 348;
  const ok = missing.length === 0 && !wrongCount;
  const details = [];
  if (ok) details.push('SW-001..SW-348 all present exactly once');
  if (wrongCount) details.push(`combinations array length is ${combos.length}, expected 348`);
  for (const id of missing.slice(0, 12)) details.push(`missing combination ${id}`);
  if (missing.length > 12) details.push(`…and ${missing.length - 12} more missing IDs`);
  record('Sanzo Wada SW-001..SW-348 complete', ok, details);

  // Validate every colour hex and the Figma URL.
  const badHex = [];
  const badColor = [];
  for (const combo of combos) {
    if (!Array.isArray(combo.colors) || combo.colors.length === 0) {
      badColor.push(`${combo.id}: no colors[]`);
      continue;
    }
    for (const color of combo.colors) {
      if (!color || typeof color.name !== 'string' || !color.name.trim()) {
        badColor.push(`${combo.id}: unnamed pigment`);
      }
      if (!color || !HEX_PATTERN.test(String(color.hex || ''))) {
        badHex.push(`${combo.id}: ${JSON.stringify(color && color.hex)}`);
      }
    }
  }
  const figmaUrl = String(data.figmaReference || '');
  const figmaOk = figmaUrl.includes(FIGMA_TOKEN) && /^https:\/\/www\.figma\.com\//.test(figmaUrl);
  const okHex = badHex.length === 0 && badColor.length === 0 && figmaOk;
  const hexDetails = [];
  if (okHex) hexDetails.push('all swatch hexes match #rrggbb and every color is named');
  if (!figmaOk) hexDetails.push(`figmaReference missing ${FIGMA_TOKEN}: ${figmaUrl || '(empty)'}`);
  for (const b of badHex.slice(0, 10)) hexDetails.push(`invalid hex ${b}`);
  for (const b of badColor.slice(0, 10)) hexDetails.push(`color issue ${b}`);
  record('Sanzo Wada hex + Figma source valid', okHex, hexDetails);
}

// ---------------------------------------------------------------------------
// b. color-systems.md
// ---------------------------------------------------------------------------

function checkColorSystems() {
  const rel = 'references/color-systems.md';
  const { text, error } = readText(rel);
  if (error) {
    record('color-systems.md present', false, [error]);
    record('color-systems.md Sanzo Wada Figma + dataset wiring', false, ['skipped: file missing']);
    record('color-systems.md WCAG contrast + 60-30-10 mapping', false, ['skipped: file missing']);
    record(`color-systems.md ${COLOR_SYSTEMS.length} color systems`, false, ['skipped: file missing']);
    return;
  }
  record('color-systems.md present', true, [rel]);

  const hasFigma = text.includes(FIGMA_TOKEN);
  const hasDataset = text.includes('./data/sanzo-wada-348.json') || text.includes('data/sanzo-wada-348.json');
  record('color-systems.md Sanzo Wada Figma + dataset wiring', hasFigma && hasDataset,
    hasFigma && hasDataset
      ? [`links Figma ${FIGMA_TOKEN} and ./data/sanzo-wada-348.json`]
      : [
        hasFigma ? null : `missing Figma token ${FIGMA_TOKEN}`,
        hasDataset ? null : 'missing ./data/sanzo-wada-348.json reference',
      ].filter(Boolean));

  const hasWcag = /\bWCAG\b/i.test(text) && /4\.5:1/.test(text) && /3:1/.test(text);
  const has603010 = /60\s*%?\s*[^\n]{0,40}?30\s*%?\s*[^\n]{0,40}?and\s+10\s*%/.test(text)
    || /60\s*%?\s*[-–—/]\s*30\s*%?\s*[-–—/]\s*10/.test(text)
    || /60-30-10/.test(text);
  record('color-systems.md WCAG contrast + 60-30-10 mapping', hasWcag && has603010,
    hasWcag && has603010
      ? ['WCAG 4.5:1 / 3:1 thresholds and 60-30-10 allocation documented']
      : [
        hasWcag ? null : 'missing WCAG 4.5:1 and 3:1 contrast thresholds',
        has603010 ? null : 'missing 60-30-10 area allocation',
      ].filter(Boolean));

  const haystack = normalize(text);
  const missingSystems = COLOR_SYSTEMS.filter((sys) => !anyNeedle(haystack, sys.needles));
  record(`color-systems.md ${COLOR_SYSTEMS.length} color systems`, missingSystems.length === 0,
    missingSystems.length === 0
      ? [`all ${COLOR_SYSTEMS.length - 1} non-slop systems plus Sanzo Wada present`]
      : missingSystems.map((s) => `missing color system: ${s.name}`));
}

// ---------------------------------------------------------------------------
// c. visual-effects.md
// ---------------------------------------------------------------------------

function checkVisualEffects() {
  const rel = 'references/visual-effects.md';
  const { text, error } = readText(rel);
  if (error) {
    record('visual-effects.md present', false, [error]);
    record('visual-effects.md FX-01..FX-36 IDs', false, ['skipped: file missing']);
    record('visual-effects.md per-ID ### headings', false, ['skipped: file missing']);
    record('visual-effects.md reduced-motion guidance', false, ['skipped: file missing']);
    record('visual-effects.md mandatory slugs (20)', false, ['skipped: file missing']);
    record('visual-effects.md web/addition slugs (16)', false, ['skipped: file missing']);
    return;
  }
  record('visual-effects.md present', true, [rel]);

  const missing = missingIds(text, FX_IDS);
  record('visual-effects.md FX-01..FX-36 IDs', missing.length === 0,
    missing.length === 0 ? ['all 36 IDs present'] : missing.map((id) => `missing ${id}`));

  const missingHeadings = FX_IDS.filter((id) => !new RegExp(`^### ${id}\\b`, 'm').test(text));
  record('visual-effects.md per-ID ### headings', missingHeadings.length === 0,
    missingHeadings.length === 0 ? ['all 36 ### FX-XX headings present'] : missingHeadings.map((id) => `missing "### ${id}" heading`));

  checkSlugCoverage('visual-effects.md', text, 'FX', FX_MANDATORY_SLUGS, FX_WEB_SLUGS);
  record('visual-effects.md reduced-motion guidance', /prefers-reduced-motion/i.test(text),
    /prefers-reduced-motion/i.test(text)
      ? ['prefers-reduced-motion guidance present']
      : ['missing prefers-reduced-motion guidance']);
}

// ---------------------------------------------------------------------------
// d. motion-design.md
// ---------------------------------------------------------------------------

function checkMotionDesign() {
  const rel = 'references/motion-design.md';
  const { text, error } = readText(rel);
  if (error) {
    record('motion-design.md present', false, [error]);
    record('motion-design.md MD-01..MD-34 IDs', false, ['skipped: file missing']);
    record('motion-design.md per-ID ### headings', false, ['skipped: file missing']);
    record('motion-design.md reduced-motion guidance', false, ['skipped: file missing']);
    record('motion-design.md mandatory slugs (20)', false, ['skipped: file missing']);
    record('motion-design.md web/addition slugs (14)', false, ['skipped: file missing']);
    return;
  }
  record('motion-design.md present', true, [rel]);

  const missing = missingIds(text, MD_IDS);
  record('motion-design.md MD-01..MD-34 IDs', missing.length === 0,
    missing.length === 0 ? ['all 34 IDs present'] : missing.map((id) => `missing ${id}`));

  const missingHeadings = MD_IDS.filter((id) => !new RegExp(`^### ${id}\\b`, 'm').test(text));
  record('motion-design.md per-ID ### headings', missingHeadings.length === 0,
    missingHeadings.length === 0 ? ['all 34 ### MD-XX headings present'] : missingHeadings.map((id) => `missing "### ${id}" heading`));

  checkSlugCoverage('motion-design.md', text, 'MD', MD_MANDATORY_SLUGS, MD_WEB_SLUGS);
  record('motion-design.md reduced-motion guidance', /prefers-reduced-motion/i.test(text),
    /prefers-reduced-motion/i.test(text)
      ? ['prefers-reduced-motion guidance present']
      : ['missing prefers-reduced-motion guidance']);
}

// ---------------------------------------------------------------------------
// e. design-laws.md
// ---------------------------------------------------------------------------

function checkDesignLaws() {
  const rel = 'references/design-laws.md';
  const { text, error } = readText(rel);
  if (error) {
    record('design-laws.md present', false, [error]);
    record('design-laws.md Laws of UX (16 key)', false, ['skipped: file missing']);
    record('design-laws.md 8 Gestalt principles', false, ['skipped: file missing']);
    record('design-laws.md visual laws (60-30-10 / WCAG / Rams)', false, ['skipped: file missing']);
    return;
  }
  record('design-laws.md present', true, [rel]);

  const haystack = normalize(text);
  const missingLaws = LAW_NAMES.filter((law) => !anyNeedle(haystack, law.needles));
  record(`design-laws.md Laws of UX (${LAW_NAMES.length} required)`, missingLaws.length === 0,
    missingLaws.length === 0
      ? [`all ${LAW_NAMES.length} required UX laws present`]
      : missingLaws.map((l) => `missing law: ${l.label}`));

  const missingGestalt = GESTALT_NAMES.filter((g) => !anyNeedle(haystack, g.needles));
  record('design-laws.md 8 Gestalt principles', missingGestalt.length === 0,
    missingGestalt.length === 0
      ? ['all 8 Gestalt principles present']
      : missingGestalt.map((g) => `missing Gestalt principle: ${g.label}`));

  const missingVisual = VISUAL_LAW_CHECKS.filter((c) => !c.test(text));
  record('design-laws.md visual laws (60-30-10 / WCAG / Rams)', missingVisual.length === 0,
    missingVisual.length === 0
      ? ['60-30-10, WCAG thresholds, and Dieter Rams all present']
      : missingVisual.map((c) => `missing visual law: ${c.label}`));
}

// ---------------------------------------------------------------------------
// f. open-source-toolkits.md
// ---------------------------------------------------------------------------

function githubRepos(text) {
  const repos = new Map();
  const re = /https:\/\/github\.com\/([A-Za-z0-9][A-Za-z0-9._-]*)\/([A-Za-z0-9._-]+)/g;
  for (const match of text.matchAll(re)) {
    const owner = match[1];
    const repo = match[2].replace(/\.git$/i, '').replace(/[.,;:!?]+$/, '');
    if (!owner || !repo) continue;
    repos.set(`${owner}/${repo}`.toLowerCase(), `${owner}/${repo}`);
  }
  return repos;
}

function checkToolkits() {
  const rel = 'references/open-source-toolkits.md';
  const { text, error } = readText(rel);
  if (error) {
    record('open-source-toolkits.md present', false, [error]);
    record(`toolkits >= ${TOOLKIT_MIN_DISTINCT} distinct GitHub libraries`, false, ['skipped: file missing']);
    record('toolkits cover primitives/components/motion/3D/color/icons', false, ['skipped: file missing']);
    return;
  }
  record('open-source-toolkits.md present', true, [rel]);

  const repos = githubRepos(text);
  const ok = repos.size >= TOOLKIT_MIN_DISTINCT;
  record(`toolkits >= ${TOOLKIT_MIN_DISTINCT} distinct GitHub libraries`, ok,
    ok
      ? [`${repos.size} distinct https://github.com/<owner>/<repo> links`]
      : [`only ${repos.size} distinct GitHub links, need >= ${TOOLKIT_MIN_DISTINCT}`]);

  const missing = [];
  for (const category of TOOLKIT_CATEGORIES) {
    const hit = category.anchors.some((anchor) =>
      [...repos.keys()].some((key) => key.includes(anchor.toLowerCase())));
    if (!hit) missing.push(category.name);
  }
  record('toolkits cover primitives/components/motion/3D/color/icons', missing.length === 0,
    missing.length === 0
      ? [`all ${TOOLKIT_CATEGORIES.length} categories have verified libraries`]
      : missing.map((c) => `no verified library found for category: ${c}`));
}

// ---------------------------------------------------------------------------
// g. direction-proposals.md + SKILL.md proposal gate
// ---------------------------------------------------------------------------

function checkDirectionGate() {
  const rel = 'references/direction-proposals.md';
  const { text, error } = readText(rel);
  const details = [];
  let fileOk = false;
  if (error) {
    details.push(error);
  } else {
    fileOk = true;
    details.push(rel);
  }
  record('direction-proposals.md present', fileOk, details);
  if (!fileOk) {
    record(`direction-proposals.md ${MIN_DIRECTIONS} direction lenses`, false, ['skipped: file missing']);
    record('SKILL.md enforces proposal gate before building', false, ['skipped: file missing']);
    return;
  }

  const optionNumbers = new Set(
    [...text.matchAll(/Option\s+(\d{2})\b/g)].map((m) => Number(m[1])),
  );
  const missingOptions = [];
  for (let n = 1; n <= MIN_DIRECTIONS; n += 1) {
    if (!optionNumbers.has(n)) missingOptions.push(`Option ${String(n).padStart(2, '0')}`);
  }
  const mandatesTen = /at least (ten|10)\b/i.test(text);
  const gateOk = mandatesTen && missingOptions.length === 0;
  const gateDetails = [];
  if (gateOk) gateDetails.push(`"at least ${MIN_DIRECTIONS}" gate plus Option 01..Option ${String(MIN_DIRECTIONS).padStart(2, '0')} all present`);
  if (!mandatesTen) gateDetails.push('missing explicit "at least ten/10" proposal requirement');
  for (const m of missingOptions) gateDetails.push(`missing direction ${m}`);
  record(`direction-proposals.md ${MIN_DIRECTIONS} direction lenses`, gateOk, gateDetails);

  // Explicit user-choice + modification/remix step must exist before any build.
  const choiceOk = /(which direction should we build|pick 1|accept a clear selection|explicit user choice|user confirmation)/i.test(text);
  const remixOk = /(combine named elements|request changes|remix|revised option|request changes to palette)/i.test(text);
  const handoffOk = /(preflight|design-contract\.md)/i.test(text);
  const skill = readText('SKILL.md');
  if (skill.error) {
    record('SKILL.md enforces proposal gate before building', false, [skill.error]);
    return;
  }
  const skillText = skill.text;
  const linksGate = /direction-proposals\.md/.test(skillText);
  const mandatesStopInSkill = /at least (ten|10)|≥\s*10/i.test(skillText)
    && /\b(stop and wait|wait for the user|do not lock|explicit selection)\b/i.test(skillText);
  const ok = choiceOk && remixOk && handoffOk && linksGate && mandatesStopInSkill;
  const skillDetails = [];
  if (ok) skillDetails.push('user choice + remix step present and SKILL.md enforces the >=10 stop/wait proposal gate');
  if (!linksGate) skillDetails.push('SKILL.md does not link ./references/direction-proposals.md');
  if (!mandatesStopInSkill) skillDetails.push('SKILL.md does not explicitly mandate >=10 proposals AND stopping for user selection before building');
  if (!choiceOk) skillDetails.push('missing explicit user choice / selection confirmation step');
  if (!remixOk) skillDetails.push('missing combine/remix/request-changes modification step');
  if (!handoffOk) skillDetails.push('missing handoff to design-contract.md / anti-slop preflight');
  record('SKILL.md enforces proposal gate before building', ok, skillDetails);
}

// ---------------------------------------------------------------------------
// h. core memory relative link resolution
// ---------------------------------------------------------------------------

function markdownLinks(text) {
  const links = [];
  const re = /\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  for (const match of text.matchAll(re)) links.push(match[1].trim());
  return links;
}

function checkCoreLinks() {
  const refDir = path.join(REPO_ROOT, 'references');
  const refFiles = fs.existsSync(refDir)
    ? fs.readdirSync(refDir).filter((f) => f.endsWith('.md')).map((f) => `references/${f}`)
    : [];
  const files = ['SKILL.md', 'README.md', ...refFiles];
  const broken = [];
  let total = 0;
  for (const rel of files) {
    const { abs, text, error } = readText(rel);
    if (error) {
      broken.push(error);
      continue;
    }
    for (const link of markdownLinks(text)) {
      if (/^(https?:|mailto:|tel:|#)/i.test(link)) continue;
      const target = link.split('#')[0].split('?')[0];
      if (!target) continue;
      total += 1;
      let decoded = target;
      try {
        decoded = decodeURIComponent(target);
      } catch {
        // keep the raw target if it is not valid percent-encoding
      }
      const resolved = path.resolve(path.dirname(abs), decoded);
      if (!fs.existsSync(resolved)) broken.push(`${rel} -> ${link}`);
    }
  }
  const ok = broken.length === 0;
  record('all relative markdown links resolve', ok,
    ok
      ? [`all ${total} relative links across SKILL.md, README.md, and ${refFiles.length} reference files resolve`]
      : broken.map((b) => `broken link: ${b}`));
}

// ---------------------------------------------------------------------------
// i. scripts/design-atlas.html
// ---------------------------------------------------------------------------

function extractInlineScripts(html) {
  const scripts = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  for (const match of html.matchAll(re)) {
    const attrs = match[1] || '';
    if (/\bsrc\s*=/i.test(attrs)) continue;
    scripts.push({ attrs, body: match[2] || '' });
  }
  return scripts;
}

function checkAtlas() {
  const rel = 'scripts/design-atlas.html';
  const { text, error } = readText(rel);
  if (error) {
    record('design-atlas.html present', false, [error]);
    record('design-atlas.html balanced <script>/<style>', false, ['skipped: file missing']);
    record('design-atlas.html embedded JS syntax', false, ['skipped: file missing']);
    record('design-atlas.html SW-001..SW-348', false, ['skipped: file missing']);
    record('design-atlas.html FX-01..FX-36 + MD-01..MD-34', false, ['skipped: file missing']);
    record('design-atlas.html reduced-motion handling', false, ['skipped: file missing']);
    record('design-atlas.html banned AI-slop hex colors', false, ['skipped: file missing']);
    return;
  }
  record('design-atlas.html present', true, [rel]);

  const scriptTags = countTag(text, 'script');
  const styleTags = countTag(text, 'style');
  const balanced = scriptTags.opens === scriptTags.closes && styleTags.opens === styleTags.closes
    && scriptTags.opens > 0 && styleTags.opens > 0;
  const tagDetails = [
    `<script> opens=${scriptTags.opens} closes=${scriptTags.closes}`,
    `<style> opens=${styleTags.opens} closes=${styleTags.closes}`,
  ];
  if (!balanced) tagDetails.push('unbalanced or missing <script>/<style> tags');
  record('design-atlas.html balanced <script>/<style>', balanced, tagDetails);

  const scripts = extractInlineScripts(text);
  const scriptErrors = [];
  for (const [index, script] of scripts.entries()) {
    const isModule = /\btype\s*=\s*["']?module/i.test(script.attrs)
      || /\bimport\s|\bexport\s/.test(script.body);
    const source = isModule ? `(async () => {\n${script.body}\n})` : script.body;
    try {
      // Compile-only: never executes the atlas JavaScript.
      new vm.Script(source, { filename: `${rel}#inline-${index + 1}` });
    } catch (err) {
      scriptErrors.push(`inline script #${index + 1}: ${err.message}`);
    }
  }
  const jsOk = scriptErrors.length === 0 && scripts.length > 0;
  const jsDetails = [];
  if (jsOk) jsDetails.push(`${scripts.length} inline script block(s) compile cleanly`);
  if (scripts.length === 0) jsDetails.push('no inline <script> blocks found');
  for (const e of scriptErrors) jsDetails.push(e);
  record('design-atlas.html embedded JS syntax', jsOk, jsDetails);

  const missingSw = missingIds(text, SW_IDS);
  record('design-atlas.html SW-001..SW-348', missingSw.length === 0,
    missingSw.length === 0
      ? ['all 348 Sanzo Wada combination IDs embedded']
      : [
        `missing ${missingSw.length} SW IDs (first: ${missingSw.slice(0, 8).join(', ')})`,
      ]);

  const missingFx = missingIds(text, FX_IDS);
  const missingMd = missingIds(text, MD_IDS);
  const catalogOk = missingFx.length === 0 && missingMd.length === 0;
  const catalogDetails = [];
  if (catalogOk) catalogDetails.push('all 36 FX and 34 MD effect IDs embedded');
  if (missingFx.length) catalogDetails.push(`missing FX IDs: ${missingFx.slice(0, 8).join(', ')}${missingFx.length > 8 ? '…' : ''}`);
  if (missingMd.length) catalogDetails.push(`missing MD IDs: ${missingMd.slice(0, 8).join(', ')}${missingMd.length > 8 ? '…' : ''}`);
  record('design-atlas.html FX-01..FX-36 + MD-01..MD-34', catalogOk, catalogDetails);

  const hasMedia = /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/i.test(text);
  const hasJs = /matchMedia\(\s*['"]\(prefers-reduced-motion:\s*reduce\)['"]\s*\)/i.test(text);
  const hasText = /prefers-reduced-motion/i.test(text);
  const reducedOk = hasText && (hasMedia || hasJs);
  record('design-atlas.html reduced-motion handling', reducedOk,
    reducedOk
      ? [`CSS media=${hasMedia}, JS matchMedia=${hasJs}`]
      : ['missing prefers-reduced-motion handling (needs CSS media query and/or JS matchMedia)']);

  const lower = text.toLowerCase();
  const foundBanned = BANNED_HEX.filter((hex) => lower.includes(hex));
  record('design-atlas.html banned AI-slop hex colors', foundBanned.length === 0,
    foundBanned.length === 0
      ? ['no banned AI-slop hex colors found']
      : foundBanned.map((hex) => `banned color present: ${hex}`));
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

function printReport() {
  const nameWidth = Math.max('Check'.length, ...results.map((r) => r.name.length));
  const statusWidth = 6; // PASS/FAIL
  const line = (left, mid, right, fill) => left + fill.repeat(nameWidth + 2) + mid + fill.repeat(statusWidth + 2) + right;

  console.log('UI Forge Upgraded-Memory Verification');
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
  checkSanzoDataset();
  checkColorSystems();
  checkVisualEffects();
  checkMotionDesign();
  checkDesignLaws();
  checkToolkits();
  checkDirectionGate();
  checkCoreLinks();
  checkAtlas();
  printReport();
  const failed = results.some((r) => !r.ok);
  process.exit(failed ? 1 : 0);
}

main();
