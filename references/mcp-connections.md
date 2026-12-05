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
