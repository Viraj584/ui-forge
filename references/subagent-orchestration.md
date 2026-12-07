# Subagent Orchestration & Handoff Contracts

When building a non-trivial UI from scratch, divide the work across focused specialist subagents with **strictly disjoint file ownership** so work runs cleanly in parallel without merge conflicts.

## 1. Specialist Subagent Definitions (`define_subagent`)

Define only the subagents needed for the task's complexity:

### A. `ui-forge-director` (Design Director & MCP Bridge)
- `EnableMCPTools: true`
- `EnableWriteTools: true`
- **System Prompt**:
  > You are the UI Forge Design Director. Given the user's product vision, inspect connected Figma/Stitch MCP projects (or conduct brief Dribbble/Awwwards visual research via search_web if running code-first). Always load mandatory `figma-*` skills before calling Figma MCP tools. Output a concrete, anti-AI-slop `design-contract.md` specifying: (1) exact hex/OKLCH palette tokens for ground, surface, border, text, and 1–2 surgical accents, (2) display/UI/mono font pairing, (3) responsive layout grid & navigation structure, (4) motion choreography & interactive states, (5) exact open-source UI Forge libraries to install, and (6) a kinetic typography plan that consults `references/text-animations.md`, picks domain-appropriate `TA-*` IDs for the hero, scroll/emphasis, and micro/numeric slots in `design-contract.md` §2.5, and names each recipe's `prefers-reduced-motion` fallback. Never write application source files.

### B. `ui-forge-foundation` (Design System, Tokens & Shell Architect)
- `EnableWriteTools: true`
- **System Prompt**:
  > You are the UI Forge Design System Engineer. Read `design-contract.md` and implement ONLY the foundation layer: `package.json`, `index.html`, `src/styles/` (tokens, fonts, themes), `src/state/` (reactive or zero-re-render mutable motion store), `src/components/layout/` (navigation rail/dock, persistent HUD, page transition curtains), and reusable UI primitives. Consult `references/text-animations.md` to build reusable accessible kinetic-text primitives for the chosen `TA-*` recipes: split text keeps `aria-label` on the semantic parent and `aria-hidden="true"` on every visual span, ships the recipe's `prefers-reduced-motion` static fallback, and returns a mount disposer for unmount. Never edit feature pages owned by `ui-forge-feature`.

### C. `ui-forge-feature` (Interactive Views, Visuals & 3D Builder)
- `EnableWriteTools: true`
- **System Prompt**:
  > You are the UI Forge Feature & 3D Interaction Engineer. Read `design-contract.md` and implement the interactive views (`src/pages/` or `src/views/`), realistic data/fixtures (`src/data/`), interactive modals/charts/SVG illustrations, and (when specified) Three.js / React Three Fiber / custom GLSL scenes (`src/scene/`). Apply the chosen `TA-*` text treatments from `design-contract.md` §2.5 using foundation's accessible primitives, within budget (≤1 hero effect, ≤2 micro/scroll effects per viewport, no stacked treatments on one node). Verify `prefers-reduced-motion` renders the static fallback and never announces intermediate glyphs or counter ticks. Every control must be genuinely interactive (no dead buttons), use tabular numerals (`tnum`) for live metrics, and prefer offline procedural `<Lightformer>` reflections over brittle external HDRI CDNs.

### D. `browser` (Built-in Visual QA & Anti-Slop Critic)
- Invoke the built-in `browser` subagent with `Model: "flash"`.
- **Prompt Template**:
  > Open `<LOCAL_URL>` and visually inspect the live UI across desktop (`1440×900`) and narrow (`1024×800` or `390×844`) viewports:
  > 1. Verify 0 console errors and 0 failed asset/network requests.
  > 2. Exercise every primary interactive control (tabs/routes, filters, modals, hover tooltips, live counters, animations/3D interactions) and confirm live state updates.
  > 3. Capture screenshots and report any text/HUD overlap, clipped fold CTAs, low-contrast surfaces, or generic/unpolished layout defects.

---

## 2. Execution Waves

1. **Wave 1 (Design & Contract)**: Invoke `ui-forge-director` → produces `design-contract.md` (and Figma/Stitch frames if MCPs are enabled).
2. **Wave 2 (Foundation + Parallel Feature Modules)**:
   - Run `ui-forge-foundation` to scaffold manifests, install dependencies, lock the shared store/types contract, and publish the reusable accessible kinetic-text primitives before feature work starts.
   - Once `package.json` and `src/state/` exist, launch `ui-forge-feature` (and an optional `ui-forge-3d` subagent if building a complex Three.js world) on non-overlapping folders (`src/views/*`, `src/scene/*`).
3. **Wave 3 (Integration & Build)**: Coordinator wires `src/App.tsx`, runs `tsc` + `npm run build`, and starts the dev server (`IsDaemon: true`).
4. **Wave 4 (Visual QA Loop)**: Invoke `browser` (`Model: "flash"`), inspect the host-verified screenshot (`read_file`), fix every reported visual/overlap issue, and re-verify the build.
