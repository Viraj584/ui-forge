---
name: ui-forge
description: >-
  Design and build standout, non-generic 2D, 3D, and AI-native UIs from scratch
  with a mandatory 10-direction proposal gate, Sanzo Wada's 348 color
  combinations and curated anti-slop palettes, 36 visual/WebGL effects, 34
  motion recipes, 32 kinetic text animations, 24 micro-craft rules and copy
  unslop passes (CR-01..CR-24, PC-01..PC-16), 20 AI-native UX patterns
  (AI-01..AI-20), YC conversion strategy and 7-phase live design review,
  portable DESIGN.md and 4 signature design schools (DS-01..DS-04), UX/Gestalt
  laws, 65+ GitHub libraries, expanded design MCP bridges (Figma, Stitch,
  Magic, UI Layouts, Lazyweb, Mobbin, AI Canvas, UI Verify, daisyUI, Curio),
  and coordinated specialist subagents. Use when designing a UI from scratch,
  redesigning an existing app, building a 3D/animated or AI-native interface,
  running a design audit/unslop pass, or invoking UI Forge.
---

# UI Forge — End-to-End UI Design & Multi-Agent Build Skill

Transform a user's plain-language product description into a distinctive, interactive, production-ready UI (2D product app, editorial showcase, or real-time 3D WebGL experience) — **never generic AI slop**.

## Workflow

Follow these four phases in order. Keep context lean by reading the linked `references/` files only when entering each phase.

### Phase 0 — Check Design MCP Bridges & Load Project Design Memory
1. Run the connection preflight script:
   ```bash
   node ~/.agents/skills/ui-forge/scripts/check_mcp_connections.mjs
   ```
   It inspects Figma, Google Stitch, and 8 extended ecosystem design MCP bridges (`Magic`, `UI Layouts`, `Lazyweb`, `Mobbin`, `AI Canvas`, `UI Verify`, `daisyUI`, `Curio`). Also call `list_plugin_accounts` to verify whether the **Figma** plugin (`figma_figma`) is signed in.
2. Check for an existing project-root `/DESIGN.md` (or `/.ui-forge/design-contract.md`). If present, read it first and follow the cross-session precedence rules and `## Learned Taste Rules` in [references/design-md-and-schools.md](./references/design-md-and-schools.md).
3. Read [references/mcp-connections.md](./references/mcp-connections.md) if **Figma MCP**, **Google Stitch MCP**, or any extended design bridge is missing or disconnected.
4. Ask the user (via `ask_question`) which design bridge mode they want for this session:
   - **Figma + Google Stitch MCP** (Recommended when both are connected: generate rapid multi-screen directions in Stitch, refine design system & frames in Figma, then build code)
   - **Figma MCP only** (create/read Figma tokens, frames, and screenshots directly)
   - **Google Stitch MCP only** (generate screens/tokens via Stitch MCP and implement)
   - **Code-First (UI Forge Open-Source Stack)** (skip external design MCPs and go straight into the curated open-source stack, while sharing the quick Stitch/Figma setup snippet if requested)
5. **Mandatory Figma Guardrail**: Whenever calling Figma MCP tools (`use_figma`, `get_design_context`, `create_new_file`, `generate_diagram`, etc.), load the corresponding mandatory `figma-*` prerequisite skill first.
6. **The 10-Direction Proposal Gate applies in every bridge mode**, including code-first. Do not let an MCP screen, an archetype match, or an existing brand palette replace the proposal step.

### Phase 1 — Propose ≥10 Distinct Website Directions & Lock Design Contract
1. Read the full design memory before proposing:
   - [references/direction-proposals.md](./references/direction-proposals.md)
   - [references/color-systems.md](./references/color-systems.md) and [references/data/sanzo-wada-348.json](./references/data/sanzo-wada-348.json)
   - [references/visual-effects.md](./references/visual-effects.md)
   - [references/motion-design.md](./references/motion-design.md)
   - [references/text-animations.md](./references/text-animations.md)
   - [references/design-laws.md](./references/design-laws.md)
   - [references/design-engineering-craft.md](./references/design-engineering-craft.md)
   - [references/ai-ux-patterns.md](./references/ai-ux-patterns.md)
   - [references/conversion-and-design-review.md](./references/conversion-and-design-review.md)
   - [references/design-md-and-schools.md](./references/design-md-and-schools.md)
   - [references/open-source-toolkits.md](./references/open-source-toolkits.md)
   - [references/ai-ui-ecosystem.md](./references/ai-ui-ecosystem.md)
   - [references/ui-inspiration-dataset.md](./references/ui-inspiration-dataset.md)
   - [references/quality-and-blueprints.md](./references/quality-and-blueprints.md)
2. **Classify the user's prompt into an archetype** (§4 of quality-and-blueprints.md): Premium Product Launch, Lusion-Style 3D Narrative, Funky Marketing Landing, Classy Editorial Luxury, Dense SaaS / Dev Tool, Athletic / Consumer Bento, or AI-Native / Agentic. For landing or SaaS briefs, set the YC Stage-Aware posture and hero Five-Second Filter (`references/conversion-and-design-review.md`). If the prompt is too vague, ask the clarifying questions (§5) before proceeding.
3. **Mandatory 10-Direction Proposal Gate** (`references/direction-proposals.md`): ALWAYS propose **at least 10 genuinely distinct ways** to build the requested website before writing a contract or code. Use the ten lenses (Editorial Swiss Monograph, Real-Time 3D Narrative Stage, Apple-Style Scroll-Scrubbed Launch, Tactile Athletic Bento, Risograph Indie Studio, High-Density Workbench, Spatial Walkthrough, Luxury Quiet-Craft Lookbook, Kinetic Brutalist Poster, Agentic Live-Build Lab), drawing on signature Design Schools (`DS-01`..`DS-04`) where fitting, then differentiate any near-duplicates or add Option 11+.
   Every option must specify:
   - **Layout paradigm & page architecture** — first viewport (including YC Five-Second Filter framing for landing/SaaS and `AI-*` patterns for AI/agentic UI), section/pane order, mobile arrangement, path to the primary action.
   - **Color system** — an exact Sanzo Wada `SW-###` combination verified against `data/sanzo-wada-348.json`, a named curated system from `color-systems.md`, or a signature Design School (`DS-01`..`DS-04`), with hex values for ground, surface, ink, and accents.
   - **Typography pairing** — display, UI sans, tabular mono (`tnum`), weights, and one visible hierarchy decision.
   - **Kinetic typography** — exact `TA-*` IDs for hero, scroll/emphasis, and micro/numeric slots, with reduced-motion fallbacks and the ≤1 hero + ≤2 micro/scroll budget.
   - **Visual & spatial effects** — exact `FX-*` IDs, trigger, stack/GPU tier, and static/narrow-screen equivalent. One flagship spatial/WebGL effect per viewport.
   - **Motion design** — exact `MD-*` IDs, initiating event, sequence, timing/spring physics, and reduced-motion handling.
   - **Governing design laws & micro-craft** — the named law and the specific decision it governs (Fitts, Doherty, Hick, Miller, WCAG, 60-30-10, Gestalt, etc.) plus key `CR-*` constraints (`CR-01`..`CR-24`).
   - **GitHub stack** — the smallest set of exact owner/repo libraries needed and each one's job.
   - **Best for / trade-off** — the audience task it favors and what it costs in navigation, content, assets, or performance.
4. Present a comparison table (one row per option: number/title, first screen, primary interaction, principal trade-off) followed by every option's full breakdown in stable order.
5. **STOP and wait for the user's explicit selection, remix, or modifications.** Silence, general enthusiasm, or an archetype match is not a selection. Do not lock `design-contract.md`, scaffold code, or dispatch build subagents while the decision is pending.
6. After confirmation, lock the approved option or remix into the **Design Contract** (`references/design-contract.md`), carrying over the chosen direction, user modifications, palette tokens and `SW-###`/curated/`DS-*` color system, typography, `TA-*`/`FX-*`/`MD-*`/`CR-*`/`AI-*` plans and fallbacks, YC Five-Second Filter summary, governing design laws, stack, trade-off, `--before` wiring inventory (for redesigns), and 1–3 matching reference IDs. Optionally emit project-root `/DESIGN.md` (`references/design-md-and-schools.md`).
7. **Mandatory Anti-Slop Preflight**: Run `node scripts/anti-slop-preflight.mjs /absolute/path/to/project/design-contract.md`. It must exit 0 before any code is generated. If it fails, revise `design-contract.md` and re-run without silently changing the approved direction.

### Phase 2 — Assign Specialist Subagents
Read [references/subagent-orchestration.md](./references/subagent-orchestration.md), then define and invoke specialist subagents with **non-overlapping file scopes**. Every subagent reads the locked contract (and `/DESIGN.md` if present) and honors the user-approved direction; none may re-invent a different palette, layout, or effect budget.

| Subagent | Role | Scope & Responsibility |
| :--- | :--- | :--- |
| `ui-forge-director` | Design Director & MCP Bridge | Runs the 10-direction proposal gate, records the user's selection/remix, and locks `design-contract.md` (and optional `/DESIGN.md`) with the approved `SW-###`/curated/`DS-*` palette, typography, `TA-*`/`FX-*`/`MD-*`/`CR-*`/`AI-*` plans, YC conversion framing, design-law thresholds, and stack. Uses Figma / Stitch / Curio / Mobbin / Lazyweb MCPs only after the direction is approved. |
| `ui-forge-foundation` | Design System & Motion Architect | Implements the locked palette tokens and color roles, fluid typography, icons, layout shell, navigation, `CR-01`..`CR-24` token/elevation/9-state primitives, and motion primitives (`Motion` / `GSAP` / `Lenis`) using the contract's `MD-*` physics and `FX-*` host/fallback contracts. Publishes reusable accessible kinetic-text primitives for `TA-*` (split-text ARIA, `prefers-reduced-motion` fallback, mount disposer). |
| `ui-forge-feature` | Interactive Views & 3D Builder | Builds pages (hero first for cold verification), real interactive state, data visualizations, custom SVG/2D art, optional Three.js / R3F / GLSL scenes, and `AI-01`..`AI-20` flows for AI/agentic products. Enforces `CR-01`..`CR-24` micro-craft, copy unslop (`PC-04`), and the chosen `FX-*`, `MD-*`, and `TA-*` treatments within budget while meeting measurable Design Laws targets. |
| `browser` (built-in, `Model: "flash"`) | Visual QA & Live Telemetry Probe | Opens the running app across 5 viewports (`1440×900`, `1280×800`, `768×1024`, `390×844`, `320×568`), exercises pointer + keyboard flows, captures screenshots / visual diffs, checks console/asset errors, and verifies reduced-motion fallbacks and Design Laws measurements. |
| `ui-forge-reviewer` | Fresh-Context Design Reviewer & Deslop Critic | Executes the 7-phase live design review cold from rendered captures, `design-contract.md`, and `/DESIGN.md`: triages `Floor`/`Reflex`/`Finish` gates, audits `break-ui` (`CR-13`), copy unslop (`PC-04`), YC Five-Second Filter, `AI-*` rules, and `--kept` redesign parity, scores the Anti-Slop Scorecard, and proposes `/learn-taste` rules. |

- For small single-page UIs, combine `ui-forge-foundation` and `ui-forge-feature` into one builder subagent to avoid overhead.
- For complex multi-page or 3D experiences, run `ui-forge-director` first, then fan out `ui-forge-foundation` and `ui-forge-feature` on disjoint file paths, then run `browser` + `ui-forge-reviewer` QA.
- `ui-forge-foundation` publishes the kinetic-text, `FX-*` host, `CR-*` token/state, and motion-token primitives before `ui-forge-feature` applies the chosen treatments, so both phases share one accessible implementation.
- Enforce the approved budgets and rules: ≤1 hero `TA-*` effect and ≤2 micro/scroll effects per viewport, one flagship `FX-*` spatial/WebGL effect per viewport, purposeful `MD-*` choreography, no stacked text or effect treatments on one node, token-only `CR-*` styling with zero banned AI buzzword copy, and `AI-*` stop/recovery/approval guarantees for AI UIs.

### Phase 3 — Build Verification, 7-Phase Live Design Review & Taste Capture
1. Run typecheck (`tsc --noEmit` or `tsc -b`) and production build (`npm run build`) and confirm **0 errors**.
2. Re-run `node scripts/anti-slop-preflight.mjs /absolute/path/to/project/design-contract.md` to confirm the locked contract still passes all guardrails, and inspect the built code to verify no slop patterns leaked during implementation.
3. Start the local dev server and execute the **7-Phase Live Design Review** ([references/conversion-and-design-review.md](./references/conversion-and-design-review.md)) via `browser` (`Model: "flash"`) + `ui-forge-reviewer`:
   - Verify **0 console errors**, **0 uncaught page errors**, and **0 broken network/asset requests** across `1440×900`, `1280×800`, `768×1024`, `390×844`, and `320×568` (plus Playwright or UI Verify MCP before/after screenshot diffs when iterating).
   - Exercise interactive controls via pointer and keyboard (`Tab`, `Enter`, `Space`, `Esc`, arrow keys), checking `:focus-visible`, real state updates, and `--kept` wiring parity on redesigns.
   - Run the `break-ui` (`PC-08` / `CR-13`) worst-case data stress test (40-char names, 1-char names, unusual emails, 0-item empty states, `999,999+` counts, wrapped labels, missing avatars) and slow-network CLS check (`PC-10` / `CR-14`).
   - Run the copy unslop check (`PC-04`), YC Five-Second Filter audit, and AI-UI hard rules audit (when AI-native).
   - Verify the **Governing Design Laws Checklist**: Fitts targets ≥44×44 CSS px, Doherty p95 input-to-visible response <400 ms, Hick/Miller chunking, WCAG AA/AAA contrast, 60-30-10 area balance, and Gestalt grouping.
   - Verify `TA-*`, `FX-*`, and `MD-*` reduced-motion fallbacks on a live preference switch, plus cleanup of observers, listeners, and frame requests.
   - Classify all findings under Hallmark's **Floor / Reflex / Finish** gates (0 `Floor` failures, 0 unrecorded `Reflex` patterns) and score the **Anti-Slop Scorecard** (§2 of quality-and-blueprints.md); must score **≥85/100**.
4. Apply any targeted **16 Named Polish & Audit Passes (`PC-01`..`PC-16`)** from [references/design-engineering-craft.md](./references/design-engineering-craft.md) (`/audit`, `/critique`, `/polish`, `/unslop`, `/clarify`, `/distill`, `/harden`, `/break-ui`, `/mobile-native`, `/fix-layout-shift`, `/remove-animations`, `/typeset`, `/colorize`, `/harden-states`, `/learn-taste`, `/redesign-preserve`) to fix `[Blocker]` and `[High-Priority]` defects in a bounded Render-Score-Revise loop (max 3 rounds).
5. Re-verify the build, optionally export/sync portable project-root `/DESIGN.md` and capture session-end `/learn-taste` rules ([references/design-md-and-schools.md](./references/design-md-and-schools.md)), and present the live preview URL and file links to the user.

## References & Helpers
- **MCP Setup & Preflight**: [references/mcp-connections.md](./references/mcp-connections.md) · [scripts/check_mcp_connections.mjs](./scripts/check_mcp_connections.mjs)
- **10-Direction Proposal Gate**: [references/direction-proposals.md](./references/direction-proposals.md)
- **Color Systems & Sanzo Wada 348**: [references/color-systems.md](./references/color-systems.md) · [references/data/sanzo-wada-348.json](./references/data/sanzo-wada-348.json)
- **36 Visual, Spatial & WebGL Effects**: [references/visual-effects.md](./references/visual-effects.md)
- **34 Motion Design Effects**: [references/motion-design.md](./references/motion-design.md)
- **Kinetic Typography & Text Animations (32 recipes)**: [references/text-animations.md](./references/text-animations.md) · [scripts/text-animations-catalog.html](./scripts/text-animations-catalog.html) (live gallery, open in browser) · [scripts/verify-text-animations.mjs](./scripts/verify-text-animations.mjs) (recipe & reduced-motion verifier)
- **Laws of UX, Gestalt & Visual Design Laws**: [references/design-laws.md](./references/design-laws.md)
- **Design Engineering Craft (`CR-01`..`CR-24`, Copy Unslop & `PC-01`..`PC-16`)**: [references/design-engineering-craft.md](./references/design-engineering-craft.md)
- **AI-Native & Agentic UX Patterns (`AI-01`..`AI-20`)**: [references/ai-ux-patterns.md](./references/ai-ux-patterns.md)
- **YC Conversion Strategy, Hallmark Gates & 7-Phase Live Design Review**: [references/conversion-and-design-review.md](./references/conversion-and-design-review.md)
- **Portable `DESIGN.md`, Cross-Session Memory & Signature Schools (`DS-01`..`DS-04`)**: [references/design-md-and-schools.md](./references/design-md-and-schools.md)
- **AI UI Ecosystem & Companion Catalog (66 tools/skills/MCPs)**: [references/ai-ui-ecosystem.md](./references/ai-ui-ecosystem.md)
- **65+ GitHub UI/UX Design Libraries**: [references/open-source-toolkits.md](./references/open-source-toolkits.md)
- **UI Inspiration Dataset (prompt → reference combos)**: [references/ui-inspiration-dataset.md](./references/ui-inspiration-dataset.md)
- **Subagent Prompts & Handoff Contracts**: [references/subagent-orchestration.md](./references/subagent-orchestration.md)
- **Anti-AI-Slop Rubric & 2D/3D/AI Blueprints**: [references/quality-and-blueprints.md](./references/quality-and-blueprints.md)
- **Design Atlas (live color, FX, MD & law explorer)**: [scripts/design-atlas.html](./scripts/design-atlas.html) (open in browser)
- **Memory Verifier**: [scripts/verify-ui-forge-memory.mjs](./scripts/verify-ui-forge-memory.mjs) (checks every catalog, link, and dataset)
- **Anti-Slop Preflight Gate**: [scripts/anti-slop-preflight.mjs](./scripts/anti-slop-preflight.mjs) (mandatory before build)
- **Slop Score Dashboard**: [scripts/slop-score-dashboard.html](./scripts/slop-score-dashboard.html) (visual scorecard, open in browser)
- **Archetype Classifier**: [scripts/archetype-classifier.html](./scripts/archetype-classifier.html) (interactive questionnaire for non-technical users)
