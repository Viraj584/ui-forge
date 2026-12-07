---
name: ui-forge
description: >-
  Design and build standout, non-generic 2D and 3D UIs from scratch with a
  mandatory 10-direction proposal gate, Sanzo Wada's 348 color combinations and
  curated anti-slop color systems, 36 visual/WebGL and spatial effects, 34 motion
  design recipes, 32 kinetic text animations, UX design laws and Gestalt design laws,
  65+ GitHub UI/UX design libraries, Figma and Google Stitch MCP connections, and
  coordinated specialist subagents. Use when the user asks to design a UI from
  scratch, redesign an existing app, build an interactive 3D/animated website,
  add kinetic text animation, or invoke UI Forge.
---

# UI Forge — End-to-End UI Design & Multi-Agent Build Skill

Transform a user's plain-language product description into a distinctive, interactive, production-ready UI (2D product app, editorial showcase, or real-time 3D WebGL experience) — **never generic AI slop**.

## Workflow

Follow these four phases in order. Keep context lean by reading the linked `references/` files only when entering each phase.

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
5. **The 10-Direction Proposal Gate applies in every bridge mode**, including code-first. Do not let an MCP screen, an archetype match, or an existing brand palette replace the proposal step.

### Phase 1 — Propose ≥10 Distinct Website Directions & Lock Design Contract
1. Read the full design memory before proposing:
   - [references/direction-proposals.md](./references/direction-proposals.md)
   - [references/color-systems.md](./references/color-systems.md) and [references/data/sanzo-wada-348.json](./references/data/sanzo-wada-348.json)
   - [references/visual-effects.md](./references/visual-effects.md)
   - [references/motion-design.md](./references/motion-design.md)
   - [references/text-animations.md](./references/text-animations.md)
   - [references/design-laws.md](./references/design-laws.md)
   - [references/open-source-toolkits.md](./references/open-source-toolkits.md)
   - [references/ui-inspiration-dataset.md](./references/ui-inspiration-dataset.md)
   - [references/quality-and-blueprints.md](./references/quality-and-blueprints.md)
2. **Classify the user's prompt into an archetype** (§4 of quality-and-blueprints.md): Premium Product Launch, Lusion-Style 3D Narrative, Funky Marketing Landing, Classy Editorial Luxury, Dense SaaS / Dev Tool, or Athletic / Consumer Bento. If the prompt is too vague, ask the clarifying questions (§5) before proceeding.
3. **Mandatory 10-Direction Proposal Gate** (`references/direction-proposals.md`): ALWAYS propose **at least 10 genuinely distinct ways** to build the requested website before writing a contract or code. Use the ten lenses (Editorial Swiss Monograph, Real-Time 3D Narrative Stage, Apple-Style Scroll-Scrubbed Launch, Tactile Athletic Bento, Risograph Indie Studio, High-Density Workbench, Spatial Walkthrough, Luxury Quiet-Craft Lookbook, Kinetic Brutalist Poster, Agentic Live-Build Lab), then differentiate any near-duplicates or add Option 11+.
   Every option must specify:
   - **Layout paradigm & page architecture** — first viewport, section/pane order, mobile arrangement, path to the primary action.
   - **Color system** — an exact Sanzo Wada `SW-###` combination verified against `data/sanzo-wada-348.json`, or a named curated system from `color-systems.md`, with hex values for ground, surface, ink, and accents.
   - **Typography pairing** — display, UI sans, tabular mono (`tnum`), weights, and one visible hierarchy decision.
   - **Kinetic typography** — exact `TA-*` IDs for hero, scroll/emphasis, and micro/numeric slots, with reduced-motion fallbacks and the ≤1 hero + ≤2 micro/scroll budget.
   - **Visual & spatial effects** — exact `FX-*` IDs, trigger, stack/GPU tier, and static/narrow-screen equivalent. One flagship spatial/WebGL effect per viewport.
   - **Motion design** — exact `MD-*` IDs, initiating event, sequence, timing/spring physics, and reduced-motion handling.
   - **Governing design laws** — the named law and the specific decision it governs (Fitts, Doherty, Hick, Miller, WCAG, 60-30-10, Gestalt, etc.).
   - **GitHub stack** — the smallest set of exact owner/repo libraries needed and each one's job.
   - **Best for / trade-off** — the audience task it favors and what it costs in navigation, content, assets, or performance.
4. Present a comparison table (one row per option: number/title, first screen, primary interaction, principal trade-off) followed by every option's full breakdown in stable order.
5. **STOP and wait for the user's explicit selection, remix, or modifications.** Silence, general enthusiasm, or an archetype match is not a selection. Do not lock `design-contract.md`, scaffold code, or dispatch build subagents while the decision is pending.
6. After confirmation, lock the approved option or remix into the **Design Contract** (`references/design-contract.md`), carrying over the chosen direction, user modifications, palette tokens and `SW-###`/curated color system, typography, `TA-*`/`FX-*`/`MD-*` plans and fallbacks, governing design laws, stack, trade-off, and 1–3 matching reference IDs.
7. **Mandatory Anti-Slop Preflight**: Run `node scripts/anti-slop-preflight.mjs /absolute/path/to/project/design-contract.md`. It must exit 0 before any code is generated. If it fails, revise `design-contract.md` and re-run without silently changing the approved direction.

### Phase 2 — Assign Specialist Subagents
Read [references/subagent-orchestration.md](./references/subagent-orchestration.md), then define and invoke specialist subagents with **non-overlapping file scopes**. Every subagent reads the locked contract and honors the user-approved direction; none may re-invent a different palette, layout, or effect budget.

| Subagent | Role | Scope & Responsibility |
| :--- | :--- | :--- |
| `ui-forge-director` | Design Director & MCP Bridge | Runs the 10-direction proposal gate, records the user's selection/remix, and locks `design-contract.md` with the approved `SW-###`/curated palette, typography, `TA-*`/`FX-*`/`MD-*` plans, design-law thresholds, and stack. Uses Figma / Stitch MCP only after the direction is approved. |
| `ui-forge-foundation` | Design System & Motion Architect | Implements the locked palette tokens and color roles, fluid typography, icons, layout shell, navigation, and motion primitives (`Motion` / `GSAP` / `Lenis`) using the contract's `MD-*` physics and `FX-*` host/fallback contracts. Publishes reusable accessible kinetic-text primitives for `TA-*` (split-text ARIA, `prefers-reduced-motion` fallback, mount disposer). |
| `ui-forge-feature` | Interactive Views & 3D Builder | Builds pages, real interactive state, data visualizations, custom SVG/2D art, optional Three.js / R3F / GLSL scenes, and implements the chosen `FX-*`, `MD-*`, and `TA-*` treatments within budget. Meets the measurable Design Laws targets in the contract. |
| `browser` (built-in, `Model: "flash"`) | Visual QA & Anti-Slop Critic | Opens the running app, tests every interactive flow at desktop + narrow widths, inspects console errors, and audits screenshots against the Anti-Slop rubric, Design Laws checklist, and effect/fallback budgets. |

- For small single-page UIs, combine `ui-forge-foundation` and `ui-forge-feature` into one builder subagent to avoid overhead.
- For complex multi-page or 3D experiences, run `ui-forge-director` first, then fan out `ui-forge-foundation` and `ui-forge-feature` on disjoint file paths, then run `browser` QA.
- `ui-forge-foundation` publishes the kinetic-text, `FX-*` host, and motion-token primitives before `ui-forge-feature` applies the chosen treatments, so both phases share one accessible implementation.
- Enforce the approved budgets: ≤1 hero `TA-*` effect and ≤2 micro/scroll effects per viewport, one flagship `FX-*` spatial/WebGL effect per viewport, purposeful `MD-*` choreography, and no stacked text or effect treatments on one node.

### Phase 3 — Build Verification & Visual Vibe Check
1. Run typecheck (`tsc --noEmit` or `tsc -b`) and production build (`npm run build`) and confirm **0 errors**.
2. Re-run `node scripts/anti-slop-preflight.mjs /absolute/path/to/project/design-contract.md` to confirm the locked contract still passes all guardrails, and inspect the built code to verify no slop patterns leaked during implementation.
3. Start the local dev server and invoke the `browser` subagent (`Model: "flash"`) to:
   - Verify **0 console errors** and **0 broken network/asset requests**.
   - Exercise interactive controls (filters, modals, sliders, hover states, transitions, 3D orbit/animations).
   - Inspect screenshots for header/footer overlap, fold framing, contrast, and visual polish.
   - Verify the **Governing Design Laws Checklist**: Fitts targets ≥44×44 CSS px, Doherty p95 input-to-visible response <400 ms, Hick/Miller chunking, WCAG AA/AAA contrast, 60-30-10 area balance, and Gestalt grouping.
   - Verify `TA-*`, `FX-*`, and `MD-*` reduced-motion fallbacks on a live preference switch, plus cleanup of observers, listeners, and frame requests.
   - Score the UI against the **Anti-Slop Scorecard** (§2 of quality-and-blueprints.md); must score **≥85/100**.
4. Fix any visual or design-law defects found in QA, re-verify the build, and present the live preview URL and file links to the user.

## References & Helpers
- **MCP Setup & Preflight**: [references/mcp-connections.md](./references/mcp-connections.md) · [scripts/check_mcp_connections.mjs](./scripts/check_mcp_connections.mjs)
- **10-Direction Proposal Gate**: [references/direction-proposals.md](./references/direction-proposals.md)
- **Color Systems & Sanzo Wada 348**: [references/color-systems.md](./references/color-systems.md) · [references/data/sanzo-wada-348.json](./references/data/sanzo-wada-348.json)
- **36 Visual, Spatial & WebGL Effects**: [references/visual-effects.md](./references/visual-effects.md)
- **34 Motion Design Effects**: [references/motion-design.md](./references/motion-design.md)
- **Kinetic Typography & Text Animations (32 recipes)**: [references/text-animations.md](./references/text-animations.md) · [scripts/text-animations-catalog.html](./scripts/text-animations-catalog.html) (live gallery, open in browser) · [scripts/verify-text-animations.mjs](./scripts/verify-text-animations.mjs) (recipe & reduced-motion verifier)
- **Laws of UX, Gestalt & Visual Design Laws**: [references/design-laws.md](./references/design-laws.md)
- **65+ GitHub UI/UX Design Libraries**: [references/open-source-toolkits.md](./references/open-source-toolkits.md)
- **UI Inspiration Dataset (prompt → reference combos)**: [references/ui-inspiration-dataset.md](./references/ui-inspiration-dataset.md)
- **Subagent Prompts & Handoff Contracts**: [references/subagent-orchestration.md](./references/subagent-orchestration.md)
- **Anti-AI-Slop Rubric & 2D/3D Blueprints**: [references/quality-and-blueprints.md](./references/quality-and-blueprints.md)
- **Design Atlas (live color, FX, MD & law explorer)**: [scripts/design-atlas.html](./scripts/design-atlas.html) (open in browser)
- **Memory Verifier**: [scripts/verify-ui-forge-memory.mjs](./scripts/verify-ui-forge-memory.mjs) (checks every catalog, link, and dataset)
- **Anti-Slop Preflight Gate**: [scripts/anti-slop-preflight.mjs](./scripts/anti-slop-preflight.mjs) (mandatory before build)
- **Slop Score Dashboard**: [scripts/slop-score-dashboard.html](./scripts/slop-score-dashboard.html) (visual scorecard, open in browser)
- **Archetype Classifier**: [scripts/archetype-classifier.html](./scripts/archetype-classifier.html) (interactive questionnaire for non-technical users)
