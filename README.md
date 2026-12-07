# UI Forge — Antigravity UI Design Skill

An installable **Antigravity Skill** for designing and building standout, non-generic 2D and 3D user interfaces from scratch using:

- **Figma MCP & Google Stitch MCP** connection preflight + guided workflows
- **Curated Open-Source UI Designing Toolkits & Helpers** (`shadcn/ui`, `Radix UI`, `Base UI`, `React Aria`, `Tailwind CSS v4`, `Radix Colors`, `Motion`, `GSAP`, `Lenis`, `Three.js` / `React Three Fiber`, `Fontsource`, `Lucide`, `Phosphor`, `Penpot`, `Excalidraw`, `OKLCH`, `Utopia`, and more)
- **Specialist Subagent Orchestration** (`ui-forge-director`, `ui-forge-foundation`, `ui-forge-feature`, and live `browser` Visual QA)
- **32-Effect Kinetic Typography & Text Animation Catalog** (`TA-01`..`TA-32`, including Split-Flap, Typewriter, Scramble Decode, Masked Rise, Gradient Flow, Word Stagger, Variable Weight, Marker Highlight, Number Count-Up, Rotating Word, Scroll Reveal, Outline to Fill, RGB Glitch, Text on Path, Squiggle Underline, 3D Extrude, Text Mask, Strike & Replace + 14 modern web UI patterns)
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
├── SKILL.md                           # Master 4-phase Antigravity workflow
├── references/
│   ├── mcp-connections.md             # Figma & Google Stitch MCP setup & rules
│   ├── open-source-toolkits.md        # Curated open-source UI toolkits & recipe stacks
│   ├── text-animations.md             # 32 kinetic typography recipes (TA-01..TA-32) + accessibility contract
│   ├── subagent-orchestration.md      # Specialist subagent prompts & handoff waves
│   ├── ui-inspiration-dataset.md      # Prompt → exceptional UI reference combos (3D, Apple-style, funky, classy, smooth)
│   ├── design-contract.md             # Template: aesthetic anchor, palette, typography, motion, 3D, stack
│   └── quality-and-blueprints.md      # Anti-AI-slop rubric & 2D/3D UI blueprints
└── scripts/
    ├── check_mcp_connections.mjs      # Zero-dependency MCP preflight script
    ├── anti-slop-preflight.mjs        # Mandatory anti-AI-slop gate (runs before build)
    ├── verify-text-animations.mjs     # Verifies all 32 TA-* recipes + reduced-motion fallbacks
    ├── scrape_inspiration.sh          # Weekly inspiration gallery scraper (automation)
    ├── text-animations-catalog.html   # Interactive TA-01..TA-32 recipe gallery (open in browser)
    ├── slop-score-dashboard.html      # Visual anti-slop scorecard (open in browser)
    └── archetype-classifier.html      # Interactive archetype questionnaire for non-technical users
```
