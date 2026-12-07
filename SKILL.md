---
name: ui-forge
description: >-
  Design and build standout, non-generic 2D and 3D UIs from scratch using curated
  open-source UI Forge toolkits, kinetic typography and text-animation recipes,
  Figma and Google Stitch MCP connections, and coordinated specialist subagents.
  Use when the user asks to design a UI from scratch, redesign an existing app,
  build an interactive 3D/animated website, add kinetic text animation, or invoke
  UI Forge.
---

# UI Forge — End-to-End UI Design & Multi-Agent Build Skill

Transform a user's plain-language product description into a distinctive, interactive, production-ready UI (2D product app, editorial showcase, or real-time 3D WebGL experience) — **never generic AI slop**.

## Workflow

Follow these five phases in order. Keep context lean by reading the linked `references/` files only when entering each phase.

### Phase 0 — Check & Connect Figma + Google Stitch MCPs
1. Run the connection preflight script:
   ```bash
   node ~/.agents/skills/ui-forge/scripts/check_mcp_connections.mjs
   ```
   Also call `list_plugin_accounts` to verify whether the **Figma** plugin (`figma_figma`) is signed in.
2. Read [references/mcp-connections.md](./references/mcp-connections.md) if either **Figma MCP** or **Google Stitch MCP** is missing or disconnected.
3. Ask the user (via `ask_question`) which design bridge mode they want for this session:
   - **Figma + Google Stitch MCP** (Recommended when both are connected: generate rapid multi-screen directions in Stitch, refine design system & frames in Figma, then build code)
   - **Figma MCP only** (create/read Figma tokens, frames, and screenshots directly)
   - **Google Stitch MCP only** (generate screens/tokens via Stitch MCP and implement)
   - **Code-First (UI Forge Open-Source Stack)** (skip external design MCPs and go straight into the curated open-source stack, while sharing the quick Stitch/Figma setup snippet if requested)
4. **Mandatory Figma Guardrail**: Whenever calling Figma MCP tools (`use_figma`, `get_design_context`, `create_new_file`, `generate_diagram`, etc.), load the corresponding mandatory `figma-*` prerequisite skill first.

### Phase 1 — Design Brief & Open-Source Toolkit Selection
1. Read [references/open-source-toolkits.md](./references/open-source-toolkits.md), [references/ui-inspiration-dataset.md](./references/ui-inspiration-dataset.md), [references/quality-and-blueprints.md](./references/quality-and-blueprints.md), and [references/text-animations.md](./references/text-animations.md).
2. **Classify the user's prompt into an archetype** (§4 of quality-and-blueprints.md): Premium Product Launch, Lusion-Style 3D Narrative, Funky Marketing Landing, Classy Editorial Luxury, Dense SaaS / Dev Tool, or Athletic / Consumer Bento. If the prompt is too vague, ask the clarifying questions (§5) before proceeding.
3. Pick 1–3 reference entries from the UI Inspiration Dataset (Part B) matching the archetype, and sample their motion, layout, palette, and 3D treatment.
4. Distill into a concise **Design Contract** (`design-contract.md`):
   - **Aesthetic Anchor & Palette**: 1 primary ground, 1 elevated surface, 1 crisp border token, 1–2 intentional accents (explicitly avoiding generic purple/neon AI-slop gradients).
   - **Typography Pairing**: Display + UI Sans + Tabular Monospace (`tnum`) from Fontsource / Google Fonts.
   - **Interactive Surface Map**: Views, sub-pages, stateful interactions, micro-animations, and (if requested) 3D WebGL shaders/models.
   - **Kinetic Typography & Text Animation Plan**: Choose domain-appropriate `TA-*` IDs (§2.5 of `design-contract.md`) for the hero, scroll/emphasis, and micro/numeric slots, recording each recipe's `prefers-reduced-motion` fallback. Stay within budget: ≤1 hero effect and ≤2 micro/scroll effects per viewport.
   - **Selected UI Forge Stack**: Exact open-source libraries picked for components, styling, motion, icons, charts, and 3D.
   - **References sampled**: List the Part B reference IDs used.
5. **Mandatory Anti-Slop Preflight**: Run `node scripts/anti-slop-preflight.mjs`. It must exit 0 before any code is generated. If it fails, revise `design-contract.md` and re-run.

### Phase 2 — Assign Specialist Subagents
Read [references/subagent-orchestration.md](./references/subagent-orchestration.md), then define and invoke specialist subagents with **non-overlapping file scopes**:

| Subagent | Role | Scope & Responsibility |
| :--- | :--- | :--- |
| `ui-forge-director` | Design Director & MCP Bridge | Uses Figma / Stitch MCP (if enabled) or web inspiration research to finalize tokens, layout hierarchy, and `design-contract.md`. |
| `ui-forge-foundation` | Design System & Motion Architect | Scaffolds project config, Tailwind/CSS tokens, typography, icons, shared layout shell, navigation, and motion primitives (`Motion` / `GSAP` / `Lenis`), including reusable accessible kinetic-text primitives (split-text ARIA, `prefers-reduced-motion` fallback, mount disposer). |
| `ui-forge-feature` | Interactive Views & 3D Builder | Builds pages, real interactive state, data visualizations, custom SVG/2D art, optional Three.js / R3F / GLSL scenes, and applies the `TA-*` text treatments chosen in `design-contract.md`. |
| `browser` (built-in, `Model: "flash"`) | Visual QA & Anti-Slop Critic | Opens the running app, tests every interactive flow at desktop + narrow widths, inspects console errors, and audits screenshots against the Anti-Slop rubric. |

- For small single-page UIs, combine `ui-forge-foundation` and `ui-forge-feature` into one builder subagent to avoid overhead.
- For complex multi-page or 3D experiences, run `ui-forge-director` first, then fan out `ui-forge-foundation` and `ui-forge-feature` on disjoint file paths, then run `browser` QA.
- `ui-forge-foundation` publishes the kinetic-text primitives before `ui-forge-feature` applies the chosen `TA-*` treatments, so both phases share one accessible split-text implementation.

### Phase 3 — Build Verification & Visual Vibe Check
1. Run typecheck (`tsc --noEmit` or `tsc -b`) and production build (`npm run build`) and confirm **0 errors**.
2. Re-run `node scripts/anti-slop-preflight.mjs` against the built artifact to confirm no slop patterns leaked into the code.
3. Start the local dev server and invoke the `browser` subagent (`Model: "flash"`) to:
   - Verify **0 console errors** and **0 broken network/asset requests**.
   - Exercise interactive controls (filters, modals, sliders, hover states, transitions, 3D orbit/animations).
   - Inspect screenshots for header/footer overlap, fold framing, contrast, and visual polish.
   - Score the UI against the **Anti-Slop Scorecard** (§2 of quality-and-blueprints.md); must score **≥85/100**.
4. Fix any visual defects found in QA, re-verify the build, and present the live preview URL and file links to the user.

## References & Helpers
- **MCP Setup & Preflight**: [references/mcp-connections.md](./references/mcp-connections.md) · [scripts/check_mcp_connections.mjs](./scripts/check_mcp_connections.mjs)
- **Curated Open-Source UI Toolkits**: [references/open-source-toolkits.md](./references/open-source-toolkits.md)
- **Kinetic Typography & Text Animations (32 recipes)**: [references/text-animations.md](./references/text-animations.md) · [scripts/text-animations-catalog.html](./scripts/text-animations-catalog.html) (live gallery, open in browser) · [scripts/verify-text-animations.mjs](./scripts/verify-text-animations.mjs) (recipe & reduced-motion verifier)
- **UI Inspiration Dataset (prompt → reference combos)**: [references/ui-inspiration-dataset.md](./references/ui-inspiration-dataset.md)
- **Subagent Prompts & Handoff Contracts**: [references/subagent-orchestration.md](./references/subagent-orchestration.md)
- **Anti-AI-Slop Rubric & 2D/3D Blueprints**: [references/quality-and-blueprints.md](./references/quality-and-blueprints.md)
- **Anti-Slop Preflight Gate**: [scripts/anti-slop-preflight.mjs](./scripts/anti-slop-preflight.mjs) (mandatory before build)
- **Slop Score Dashboard**: [scripts/slop-score-dashboard.html](./scripts/slop-score-dashboard.html) (visual scorecard, open in browser)
- **Archetype Classifier**: [scripts/archetype-classifier.html](./scripts/archetype-classifier.html) (interactive questionnaire for non-technical users)
