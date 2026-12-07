# UI Forge — Antigravity UI Design Skill

An installable **Antigravity Skill** for designing and building standout, non-generic 2D and 3D user interfaces from scratch using:

- **Mandatory 10-Direction Proposal Gate** — every brief starts with at least 10 genuinely distinct website directions (layout, color, type, `TA-*`, `FX-*`, `MD-*`, design laws, GitHub stack, trade-off) and an explicit user selection or remix before the contract is locked or code is generated
- **Sanzo Wada 348 + Anti-Slop Color Systems** — all 348 combinations from *A Dictionary of Color Combinations* with `SW-001`..`SW-348` IDs, 159 pigments, a machine-readable dataset, plus curated Nippon, Bauhaus, Risograph, Dieter Rams, Swiss, Flexoki, Catppuccin, Nord, Gruvbox and OKLCH systems ([Figma source](https://www.figma.com/design/509ovM80smi4FEWSXVsxMP/A-Dictionary-of-Color-Combinations-%E2%80%93-Sanzo-Wada---All-348-Color-Combos--Community-?node-id=0-1&m=dev&t=kJkFbfQZdsm1z79p-1) · [open dataset](https://github.com/mattdesl/dictionary-of-colour-combinations))
- **36 Visual, Spatial & WebGL Effects** (`FX-01`..`FX-36`) — dot-matrix reveals, liquid distortion, particle morphs, record walls, rift transitions, cylinder carousels, exploded views, infinite canvases, depth-map parallax, ribbon waves, domain-warped shader grounds, and more, each with GPU tier and reduced-motion fallback
- **34 Motion Design Effects** (`MD-01`..`MD-34`) — zoom-through, pop-in, liquid transitions, count-up, mask transitions, shape morphs, FLIP, stagger cascades, rubber-band physics, magnetic pull, scroll-velocity skew, and more, with timing bands, easing curves, spring presets, and reduced-motion handling
- **32 Kinetic Typography & Text Animations** (`TA-01`..`TA-32`) — Split-Flap, Typewriter, Scramble Decode, Masked Rise, Gradient Flow, Word Stagger, Variable Weight, Marker Highlight, Number Count-Up, Rotating Word, Scroll Reveal, Outline to Fill, RGB Glitch, Text on Path, Squiggle Underline, 3D Extrude, Text Mask, Strike & Replace, and 14 modern web UI patterns
- **21+ Laws of UX + 8 Gestalt Design Laws** — Fitts, Doherty, Hick, Miller, Jakob, Tesler, Aesthetic-Usability, Peak-End, Goal-Gradient, Von Restorff, Serial Position, Occam, Parkinson, Postel, Zeigarnik, Pareto, proximity, similarity, common region, uniform connectedness, closure, figure-ground, Prägnanz, common fate, plus WCAG 2.2, 60-30-10, 8pt grid, and typographic measure checks
- **65+ GitHub UI/UX Design Libraries** — accessible primitives, styled systems, creative registries, motion engines, text-splitting tools, 3D/WebGL renderers, color science, icons, charts, tables, and design tooling
- **Figma MCP & Google Stitch MCP** connection preflight + guided workflows
- **Specialist Subagent Orchestration** (`ui-forge-director`, `ui-forge-foundation`, `ui-forge-feature`, and live `browser` Visual QA)
- **Anti-AI-Slop Quality Rubric & 2D/3D Blueprints**

## Install in Antigravity

Clone directly into your global Antigravity skills directory:

```bash
git clone https://github.com/Viraj584/ui-forge.git ~/.agents/skills/ui-forge
```

Or add it to a specific project workspace:

```bash
git clone https://github.com/Viraj584/ui-forge.git .agents/skills/ui-forge
```

## Check Figma & Google Stitch MCP Connections

```bash
node ~/.agents/skills/ui-forge/scripts/check_mcp_connections.mjs
```

See [references/mcp-connections.md](./references/mcp-connections.md) for Figma plugin sign-in and Google Stitch MCP (`@_davideast/stitch-mcp`) setup instructions.

## Structure

```text
ui-forge/
├── SKILL.md                           # Master 4-phase Antigravity workflow + 10-direction proposal gate
├── references/
│   ├── mcp-connections.md             # Figma & Google Stitch MCP setup & rules
│   ├── direction-proposals.md         # Mandatory ≥10 distinct website directions before build
│   ├── color-systems.md               # Sanzo Wada 348 mapping, curated palettes, WCAG & 60-30-10
│   ├── data/
│   │   └── sanzo-wada-348.json        # All 348 combinations, 159 pigments, hex + contrast metadata
│   ├── visual-effects.md              # 36 visual/spatial/WebGL effects (FX-01..FX-36) + fallbacks
│   ├── motion-design.md               # 34 motion recipes & physics (MD-01..MD-34) + fallbacks
│   ├── text-animations.md             # 32 kinetic typography recipes (TA-01..TA-32) + accessibility contract
│   ├── design-laws.md                 # Laws of UX, Gestalt principles, visual/color/type rules
│   ├── open-source-toolkits.md        # 65+ GitHub UI/UX design libraries & recipe stacks
│   ├── subagent-orchestration.md      # Specialist subagent prompts & handoff waves
│   ├── ui-inspiration-dataset.md      # Prompt → exceptional UI reference combos (3D, Apple-style, funky, classy, smooth)
│   ├── design-contract.md             # Template: direction, palette, typography, TA/FX/MD, laws, stack
│   └── quality-and-blueprints.md      # Anti-AI-slop rubric & 2D/3D UI blueprints
└── scripts/
    ├── check_mcp_connections.mjs      # Zero-dependency MCP preflight script
    ├── anti-slop-preflight.mjs        # Mandatory anti-AI-slop gate (runs before build)
    ├── verify-text-animations.mjs     # Verifies all 32 TA-* recipes + reduced-motion fallbacks
    ├── verify-ui-forge-memory.mjs     # Verifies color, FX, MD, laws, libraries, links & atlas
    ├── scrape_inspiration.sh          # Weekly inspiration gallery scraper (automation)
    ├── design-atlas.html              # Interactive SW-348 / FX / MD / design-law explorer
    ├── text-animations-catalog.html   # Interactive TA-01..TA-32 recipe gallery (open in browser)
    ├── slop-score-dashboard.html      # Visual anti-slop scorecard (open in browser)
    └── archetype-classifier.html      # Interactive archetype questionnaire for non-technical users
```
