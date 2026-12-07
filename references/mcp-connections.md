# Figma & Google Stitch MCP Connections Guide

UI Forge treats **Figma MCP** and **Google Stitch MCP** as first-class design bridges. Always run the preflight check first before asking the user to connect or configure them.

## 1. Automated Preflight Check

Run:
```bash
node ~/.agents/skills/ui-forge/scripts/check_mcp_connections.mjs
```
And call `list_plugin_accounts` to check live sign-in status for the installed **Figma** plugin.

---

## 2. Figma MCP Setup & Rules

- **Plugin ID**: `antigravity-plugins-partners/plugin/figma` (exposes `figma_figma` MCP tools).
- **Auth Verification**: Check `list_plugin_accounts` or call `whoami` on `figma_figma`. If signed out, instruct the user to reconnect Figma in the Antigravity Plugins Manager.
- **Mandatory Prerequisite Skills** (load before calling the matching tool):
  - `figma-use` → before every `use_figma` call
  - `figma-design-to-code` → before every `get_design_context` call
  - `figma-create-new-file` → before every `create_new_file` call
  - `figma-generate-design` → when translating a page/view into Figma
  - `figma-generate-library` → when creating variables, tokens, or component sets in Figma
  - `figma-generate-diagram` → before every `generate_diagram` call
- **Recommended Workflow with Figma**:
  1. Create or open a dedicated Figma file (`create_new_file` or user-supplied Figma URL).
  2. Define color/spacing/type variables first (`figma-generate-library` + `use_figma`), then assemble frames incrementally (`figma-generate-design`).
  3. Capture visual confirmation (`get_screenshot`) and extract exact code specs (`get_design_context`) before handing off to code-building subagents.

---

## 3. Google Stitch MCP Setup & Rules

Google Stitch (`https://stitch.withgoogle.com`) generates multi-screen, high-fidelity UI explorations and design systems from prompts or wireframes, then exposes them to Antigravity over MCP.

### How to Connect Google Stitch MCP
If `stitch` is not yet registered in `~/.gemini/config/mcp_config.json` (or workspace `.agents/mcp_config.json`), guide the user through these 3 steps:

1. **Get a Stitch API Key**:
   - Open [Google Stitch](https://stitch.withgoogle.com), sign in, click your profile avatar → **Stitch Settings**, and create/copy an API key.
2. **Register the Stitch MCP Server** in `~/.gemini/config/mcp_config.json`:
   ```json
   {
     "mcpServers": {
       "stitch": {
         "command": "npx",
         "args": ["@_davideast/stitch-mcp", "proxy"],
         "env": {
           "STITCH_API_KEY": "YOUR_STITCH_API_KEY_HERE"
         }
       }
     }
   }
   ```
3. **Verify Auth (optional CLI test)**:
   ```bash
   npx @_davideast/stitch-mcp init
   ```
   Reload Antigravity MCP servers so the `stitch` tools become available.

### Recommended Workflow with Stitch + Figma Together
1. **Explore in Stitch**: Generate 2–3 layout directions or multi-screen flows from the user's description and pull the winning screen structure & tokens via the `stitch` MCP server.
2. **Systematize in Figma**: Push tokens and key screens into Figma via `figma_figma` so the user has an editable source of truth.
3. **Implement with UI Forge**: Build the production interactive frontend using the curated open-source toolkits and verify visually in the browser.

---

## 4. Fallback When MCPs Are Not Connected

Never block the user if they choose **Code-First**:
- Proceed immediately with UI Forge's curated open-source stack, real visual inspiration research (`search_web` on Dribbble/Awwwards/SiteInspire), and live browser screenshot QA.
- Still produce `design-contract.md` so the design system can be synced to Figma or Stitch later.

---

## 5. Extended Design MCP Bridges (Research, Components, Specs & Visual Diffs)

Beyond Figma and Google Stitch, `scripts/check_mcp_connections.mjs` also inspects `mcp_config.json` for 8 specialized design MCP servers under the `ecosystemMcps` report key. See [`./ai-ui-ecosystem.md`](./ai-ui-ecosystem.md) for the full 66-entry companion catalog.

### Connected Bridge Roles

- **Research & Real App Screens**:
  - **Lazyweb MCP** (`https://www.lazyweb.com/`): Queries live curated website patterns, layout architectures, and component references during Phase 0 discovery.
  - **Mobbin MCP** (`https://github.com/mobbin/skills`): Pulls real production mobile and web app flows so navigation, onboarding, settings, and empty states reflect proven UX patterns rather than guesswork.
- **Component & Registry Generation**:
  - **21st.dev Magic MCP** (`https://github.com/21st-dev/magic-mcp`): Searches and scaffolds React + Tailwind components from the 21st.dev registry directly into the project.
  - **UI Layouts MCP** (`https://www.ui-layouts.com/mcp`): Fetches responsive section blocks, grid systems, and animated UI primitives over MCP.
  - **AI Canvas MCP** (`https://aicanvas.me/mcp`): Exposes a live visual canvas for iterative layout inspection and component refinement.
  - **daisyUI MCP** (`https://daisyui.com/`): Provides exact semantic class names, theme tokens, and accessible Tailwind component markup for daisyUI stacks.
- **Portable Specs**:
  - **Curio MCP** (`https://designbycurio.com/`): Generates and retrieves portable `DESIGN.md` design system specifications (palette, typography, radii, elevation, component rules) to pair with [`./design-contract.md`](./design-contract.md).
- **Automated Visual Screenshot Diffs**:
  - **UI Verify MCP** (`https://uiverify.ai/`): Captures automated before/after visual screenshot diffs via Playwright, Storybook, or Vitest to catch layout regressions, overflow, and token drift during Phase 3 QA.

### Multi-MCP Pipeline

When multiple MCP servers are active, run them in this fixed sequence:

1. **Research (Phase 0)**: Pull real app flows and reference layouts via **Lazyweb MCP** and **Mobbin MCP** (or fallback to `search_web`).
2. **10-Direction Proposal Gate (Phase 1 — Mandatory)**: Present 10 distinct visual directions and wait for user selection per [`./direction-proposals.md`](./direction-proposals.md). This gate applies in **every** mode (Figma-first, Stitch-first, multi-MCP, or Code-first) — never skip straight to screen generation or coding.
3. **Explore / Generate (Phase 1)**: Generate multi-screen explorations in **Google Stitch MCP** or pull portable `DESIGN.md` specs from **Curio MCP** aligned to the user's chosen direction.
4. **Systematize (Phase 1)**: Write tokens, variables, and source-of-truth frames into **Figma MCP** (`figma-generate-library` + `figma-generate-design`) and emit `design-contract.md`.
5. **Build (Phase 2)**: Assemble production UI code with **21st.dev Magic MCP**, **UI Layouts MCP**, **AI Canvas MCP**, or **daisyUI MCP** alongside UI Forge's curated toolkits — adapting every fetched component to the active `design-contract.md` tokens.
6. **Visual Diff Verify (Phase 3)**: Run **UI Verify MCP** (Playwright / Storybook / Vitest before-and-after screenshot diffs) and resolve visual, contrast, or responsive regressions before shipping.
