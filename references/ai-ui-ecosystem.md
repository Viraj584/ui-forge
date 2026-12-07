# AI UI Ecosystem & Companion Catalog

Phase-mapped index of 66 skills, apps, MCP servers, design tools, and reference libraries curated from [maxbogo/awesome-ai-tools-for-ui](https://github.com/maxbogo/awesome-ai-tools-for-ui).

UI Forge absorbs the core rules, checklists, design schools, and interaction craft from these sources directly into its local reference modules so agents do not need to re-fetch external guides on every build. Use the **Integration Status** column below to distinguish capabilities **Distilled in UI Forge** from **External Companion** apps, registries, and MCP servers.

---

## Phase-to-Tool Quick Routing Table

| UI Forge Phase | Primary Goal | Distilled UI Forge Reference | External Companion Tools / MCPs |
| --- | --- | --- | --- |
| **Phase 0: Research & MCP Preflight** | Check live MCP bridges, audit real production screens, gather domain references, inspect existing brand styles | [`./mcp-connections.md`](./mcp-connections.md), [`./design-laws.md`](./design-laws.md), [`./ui-inspiration-dataset.md`](./ui-inspiration-dataset.md) | **Lazyweb MCP**, **Mobbin MCP**, Craftwork, Logosystem, Design Resources for AI Agents, AI Website Cloner |
| **Phase 1: Direction, Strategy & Specs** | Propose 10 distinct directions, define conversion hierarchy, lock aesthetic school, emit `design-contract.md` / `DESIGN.md` | [`./direction-proposals.md`](./direction-proposals.md), [`./design-md-and-schools.md`](./design-md-and-schools.md), [`./conversion-and-design-review.md`](./conversion-and-design-review.md), [`./design-contract.md`](./design-contract.md), [`./color-systems.md`](./color-systems.md) | **Stitch by Google**, **Curio MCP**, Variant, Superdesign, Open Design, Khroma, Realtime Colors, StyleSeed, Hallmark |
| **Phase 2: Component, Visual & AI UX Build** | Build components, tactile motion, shaders, AI-native interfaces, and responsive layout grids | [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./ai-ux-patterns.md`](./ai-ux-patterns.md), [`./open-source-toolkits.md`](./open-source-toolkits.md), [`./motion-design.md`](./motion-design.md), [`./visual-effects.md`](./visual-effects.md) | **Magic MCP (21st.dev)**, **UI Layouts MCP**, **AI Canvas MCP**, **daisyUI MCP**, prompt-kit, Paper Shaders, Transitions.dev, SVG Loaders, SVG Backgrounds, FontCrafter, Ditther, Noyzzi, Pryzm, Book of Shapes, Brik, UIZZE |
| **Phase 3: Review, Audits & Visual Diffs** | Run automated design critique, accessibility/layout audits, anti-slop checks, and before/after screenshot diffs | [`./conversion-and-design-review.md`](./conversion-and-design-review.md), [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./quality-and-blueprints.md`](./quality-and-blueprints.md) | **UI Verify MCP**, Design and Refine, Interface Design, Claude Code Design Review Workflow |

---

## 1. Skills (25)

| # | Name | URL | Phase | Integration Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | **Impeccable** | https://impeccable.style/ | Phase 2–3 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./conversion-and-design-review.md`](./conversion-and-design-review.md) | Anti-slop directives, typography/spacing discipline, and polish commands for frontend agents. |
| 2 | **UserInterface.wiki Skill** | https://www.userinterface.wiki/skill | Phase 2 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md) | Practical UI engineering heuristics covering borders, concentric radii, shadows, and interactive feel. |
| 3 | **UI UX Pro Max Skill** | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | Phase 1–2 | Distilled in UI Forge → [`./design-laws.md`](./design-laws.md), [`./design-md-and-schools.md`](./design-md-and-schools.md) | Structured style taxonomy, font pairings, and UX checklist rules across product verticals. |
| 4 | **Anthropic Frontend Design Skill** | https://github.com/anthropics/skills/tree/main/skills/frontend-design | Phase 1–2 | Distilled in UI Forge → [`./direction-proposals.md`](./direction-proposals.md), [`./design-engineering-craft.md`](./design-engineering-craft.md) | Anti-generic aesthetics, decisive typography, atmospheric depth, and intentional color restraint. |
| 5 | **Make Interfaces Feel Better** | https://github.com/jakubkrehel/make-interfaces-feel-better | Phase 2 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./motion-design.md`](./motion-design.md) | Optical alignment, tactile transitions, subtle border treatments, and micro-interaction craft. |
| 6 | **shadcn/ui Skills** | https://ui.shadcn.com/docs/skills | Phase 2 | Distilled in UI Forge → [`./open-source-toolkits.md`](./open-source-toolkits.md) | Official CLI, registry, theming, and accessible primitive composition patterns for shadcn/ui. |
| 7 | **Web Design Guidelines Skill** | https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md | Phase 2–3 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./quality-and-blueprints.md`](./quality-and-blueprints.md) | High-density web interface audit rules covering focus states, forms, typography, and layout resilience. |
| 8 | **Emil Kowalski Skills** | https://github.com/emilkowalski/skills | Phase 2–3 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./motion-design.md`](./motion-design.md), [`./design-md-and-schools.md`](./design-md-and-schools.md) | Spring physics, interruptible animations, `mobile-native`, `break-ui`, `remove-animations`, and `learn-taste` session capture. |
| 9 | **Unslop Skill** | https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md | Phase 3 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./conversion-and-design-review.md`](./conversion-and-design-review.md) | Systematic removal of generic AI layout clichés, filler gradients, and redundant UI chrome. |
| 10 | **Refactoring UI Skill** | https://github.com/s0xDk/refactoring-ui-skill | Phase 1–2 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./color-systems.md`](./color-systems.md) | Visual hierarchy, spacing scales, de-emphasizing secondary copy, and pragmatic color systems. |
| 11 | **Taste Skill** | https://www.tasteskill.dev/ | Phase 1–2 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md) | Tunable aesthetic dials for density, motion restraint, and editorial restraint. |
| 12 | **Designer Skills Collection** | https://github.com/Owl-Listener/designer-skills | Phase 1–3 | External Companion | Multi-skill repository bundling product design, UX critique, and visual system prompts. |
| 13 | **TypeUI Design Skills** | https://www.typeui.sh/design-skills | Phase 2 | External Companion | Typography-forward component and layout skill pack for modern web applications. |
| 14 | **YC Web Design Strategy Skill** | https://github.com/maxbogo/yc-web-design-strategy-skill | Phase 1, 3 | Distilled in UI Forge → [`./conversion-and-design-review.md`](./conversion-and-design-review.md) | Above-the-fold clarity, positioning copy, proof blocks, and conversion-focused landing page architecture. |
| 15 | **Swiss Design System** | https://swiss.ziki.boo/ | Phase 1 | Distilled in UI Forge → [`./design-md-and-schools.md`](./design-md-and-schools.md) | International Typographic Style grid geometry, asymmetric alignment, and strict typographic hierarchy. |
| 16 | **Bencium Marketplace** | https://github.com/bencium/bencium-marketplace | Phase 1–3 | External Companion | Curated skill marketplace for UX workflows, design systems, and frontend craft plugins. |
| 17 | **Three.js Skills** | https://github.com/CloudAI-X/threejs-skills | Phase 2 | Distilled in UI Forge (installed locally as `threejs-*` skills; indexed in [`./visual-effects.md`](./visual-effects.md)) | Modular WebGL/WebGPU, R3F, shader, lighting, geometry, and performance skills for Three.js. |
| 18 | **Awesome DESIGN.md** | https://github.com/VoltAgent/awesome-design-md | Phase 1 | Distilled in UI Forge → [`./design-md-and-schools.md`](./design-md-and-schools.md), [`./design-contract.md`](./design-contract.md) | Portable `DESIGN.md` token-and-rule specification format and real-world design system examples. |
| 19 | **StyleSeed** | https://github.com/bitjaru/styleseed | Phase 2–3 | Distilled in UI Forge → [`./conversion-and-design-review.md`](./conversion-and-design-review.md), [`./design-engineering-craft.md`](./design-engineering-craft.md) | Craft rule sets and a 0–100 render-score-revise gate enforcing visual coherence, hierarchy, and UX writing. |
| 20 | **Claude Code Design Review Workflow** | https://github.com/OneRedOak/claude-code-workflows/tree/main/design-review | Phase 3 | Distilled in UI Forge → [`./conversion-and-design-review.md`](./conversion-and-design-review.md) | Playwright-driven multi-viewport visual inspection, console error checks, and structured review passes. |
| 21 | **Huashu Design** | https://github.com/alchaincyf/huashu-design | Phase 1–2 | External Companion | HTML-native design skill for generating prototypes, slides, animations, and design reviews from prompts. |
| 22 | **Nothing Design Skill** | https://github.com/dominikmartn/nothing-design-skill | Phase 1 | Distilled in UI Forge → [`./design-md-and-schools.md`](./design-md-and-schools.md) | Industrial dot-matrix, monochrome-plus-signal-red hardware aesthetic system. |
| 23 | **Hallmark** | https://github.com/nutlope/hallmark | Phase 1, 3 | Distilled in UI Forge → [`./conversion-and-design-review.md`](./conversion-and-design-review.md), [`./quality-and-blueprints.md`](./quality-and-blueprints.md), [`./design-engineering-craft.md`](./design-engineering-craft.md) | Three-tier Floor/Reflex/Finish anti-slop gates, hero-first cold review, and `--before`/`--kept` redesign preservation. |
| 24 | **Material Design 3 Skill** | https://github.com/hamen/material-3-skill | Phase 1–2 | Distilled in UI Forge → [`./design-md-and-schools.md`](./design-md-and-schools.md) | Material 3 tonal surface hierarchy, dynamic color roles, shape tokens, and elevation rules. |
| 25 | **Scandinavian Design Skill** | https://github.com/ericzakariasson/scandinavian-design | Phase 1 | Distilled in UI Forge → [`./design-md-and-schools.md`](./design-md-and-schools.md) | Quiet Nordic utility, generous negative space, warm neutrals, and restrained typographic pacing. |

---

## 2. Apps (13)

| # | Name | URL | Phase | Integration Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 26 | **21st.dev** | https://21st.dev/home | Phase 2 | External Companion (bridged via Magic MCP in [`./mcp-connections.md`](./mcp-connections.md) & [`./open-source-toolkits.md`](./open-source-toolkits.md)) | Community registry of React + Tailwind UI components installable via CLI or MCP. |
| 27 | **AI Website Cloner** | https://github.com/JCodesMore/ai-website-cloner-template | Phase 0 | External Companion | Reference workflow for capturing target site structure and styles to accelerate redesign analysis. |
| 28 | **Superdesign** | https://app.superdesign.dev/ | Phase 1–2 | External Companion | IDE-integrated AI design canvas for rapid visual prototyping and layout exploration. |
| 29 | **Variant** | https://variant.com/ | Phase 1 | External Companion | Generates multiple visual variations of an interface concept for side-by-side direction selection. |
| 30 | **Stitch by Google** | https://stitch.withgoogle.com/ | Phase 1 | External Companion (first-class MCP in [`./mcp-connections.md`](./mcp-connections.md)) | Multi-screen UI generation and token export connected directly over the Stitch MCP bridge. |
| 31 | **Open Design** | https://github.com/nexu-io/open-design | Phase 1–2 | External Companion | Open-source collaborative visual design canvas tailored for AI-assisted UI iteration. |
| 32 | **Khroma** | https://www.khroma.co/ | Phase 1 | External Companion (complement to [`./color-systems.md`](./color-systems.md)) | Preference-trained color palette generator for exploring contrast-checked pairings. |
| 33 | **Noyzzi** | https://noyzzi.com/ | Phase 0–1 | External Companion | Growing collection of interactive UI designs with prompts you can copy and adapt. |
| 34 | **Design Resources for AI Agents** | https://styles.refero.design/ai-agents/design-resources | Phase 0–1 | External Companion | Agent-readable directory of style references and production UI patterns from Refero. |
| 35 | **prompt-kit** | https://www.prompt-kit.com/ | Phase 2 | External Companion (patterns distilled in [`./ai-ux-patterns.md`](./ai-ux-patterns.md)) | Copy-paste React/Tailwind primitives for chat inputs, streaming markdown, reasoning drawers, and tool cards. |
| 36 | **Brik** | https://brik.space/ | Phase 2 | External Companion | Component and layout block builder for assembling modular web sections. |
| 37 | **UIZZE** | https://uizze.com | Phase 0–1 | External Companion | AI-powered design research tool for studying real interface patterns and UX flows. |
| 38 | **Curio** | https://designbycurio.com/ | Phase 1 | External Companion (MCP bridged in [`./mcp-connections.md`](./mcp-connections.md); spec format in [`./design-md-and-schools.md`](./design-md-and-schools.md)) | Generates and serves structured `DESIGN.md` design system specs via web app and MCP. |

---

## 3. MCP Servers & Plugins (8)

| # | Name | URL | Phase | Integration Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 39 | **Magic MCP** | https://github.com/21st-dev/magic-mcp | Phase 2 | External Companion → [`./mcp-connections.md`](./mcp-connections.md) | 21st.dev MCP server that searches, generates, and inserts React/Tailwind components on demand. |
| 40 | **UI Layouts MCP** | https://www.ui-layouts.com/mcp | Phase 2 | External Companion → [`./mcp-connections.md`](./mcp-connections.md) | Serves responsive section layouts, animated blocks, and interactive UI primitives over MCP. |
| 41 | **Lazyweb** | https://www.lazyweb.com/ | Phase 0 | External Companion → [`./mcp-connections.md`](./mcp-connections.md) | Design research MCP indexing curated live websites, layout patterns, and component inspiration. |
| 42 | **Design and Refine** | https://github.com/0xdesign/design-plugin | Phase 2–3 | External Companion | Coding-agent plugin for structured visual iteration and iterative UI polish passes. |
| 43 | **Interface Design** | https://github.com/Dammyjay93/interface-design | Phase 1–3 | Distilled in UI Forge → [`./design-md-and-schools.md`](./design-md-and-schools.md) (plus External Companion plugin) | Cross-session design memory, persistent system tokens, spacing rules, and UI consistency checks. |
| 44 | **AI Canvas** | https://aicanvas.me/mcp | Phase 2 | External Companion → [`./mcp-connections.md`](./mcp-connections.md) | MCP server searching an open-source (MIT) registry of animated React components, blocks, and design systems with shadcn CLI install commands. |
| 45 | **UI Verify** | https://uiverify.ai/ | Phase 3 | External Companion → [`./mcp-connections.md`](./mcp-connections.md) | Automated before/after screenshot diffing over Playwright, Storybook, and Vitest for visual regression checks. |
| 46 | **Mobbin** | https://github.com/mobbin/skills | Phase 0 | External Companion → [`./mcp-connections.md`](./mcp-connections.md) | Real-world mobile and web app screen flows for evidence-backed UX and information architecture research. |

---

## 4. Design Tools (12)

| # | Name | URL | Phase | Integration Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 47 | **FontCrafter** | https://arcade.pirillo.com/fontcrafter.html | Phase 2 | External Companion | Interactive browser tool for sketching and exporting custom display bitmap/vector fonts. |
| 48 | **SVG Loaders** | https://magecdn.com/tools/svg-loaders | Phase 2 | External Companion | Lightweight inline SVG loading indicators with zero JS runtime overhead. |
| 49 | **SVG Backgrounds** | https://www.svgbackgrounds.com/set/free-svg-backgrounds-and-patterns/ | Phase 2 | External Companion | Customizable vector patterns and geometric CSS background textures. |
| 50 | **Realtime Colors** | https://www.realtimecolors.com/ | Phase 1 | External Companion (complement to [`./color-systems.md`](./color-systems.md)) | Live website previewer for testing background, surface, primary, secondary, and accent contrast in context. |
| 51 | **Transitions.dev** | https://transitions.dev/ | Phase 2 | External Companion (complement to [`./motion-design.md`](./motion-design.md)) | Reference gallery and code snippets for View Transitions API and motion recipes. |
| 52 | **Beautiful HTML Templates** | https://github.com/zarazhangrui/beautiful-html-templates | Phase 2 | External Companion | Clean single-file HTML/CSS templates for editorial articles, slides, and standalone reports. |
| 53 | **daisyUI** | https://daisyui.com/ | Phase 2 | External Companion (indexed in [`./open-source-toolkits.md`](./open-source-toolkits.md) & [`./mcp-connections.md`](./mcp-connections.md)) | Semantic Tailwind CSS component classes and multi-theme system with official MCP support. |
| 54 | **Paper Shaders** | https://github.com/paper-design/shaders | Phase 2 | External Companion (indexed in [`./visual-effects.md`](./visual-effects.md)) | Zero-dependency WebGL mesh gradients, grain, dithering, and organic shader backgrounds for React/JS. |
| 55 | **Pryzm** | https://www.pryzm.design/ | Phase 2 | External Companion | Interactive gradient, lighting, and optical color treatment generator. |
| 56 | **Logosystem** | https://logosystem.co/ | Phase 0–1 | External Companion | Curated archive of brand marks and geometric identity systems for logo/mark direction research. |
| 57 | **Ditther** | https://www.ditther.com/ | Phase 2 | External Companion | Ordered, Floyd-Steinberg, and halftone image dithering tool for retro/editorial art direction. |
| 58 | **Book of Shapes** | https://bookofshapes.com/?tag=flow | Phase 2 | External Companion | Curated library of modular vector shapes and organic flow geometry for visual accents. |

---

## 5. Resources (8)

| # | Name | URL | Phase | Integration Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 59 | **Laws of UX** | https://lawsofux.com/ | Phase 0–1 | Distilled in UI Forge → [`./design-laws.md`](./design-laws.md) | Empirical psychology laws (Hick, Fitts, Jakob, Miller, Doherty, Gestalt) applied to UI decisions. |
| 60 | **UserInterface.wiki** | https://www.userinterface.wiki/ | Phase 2 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md) | Living technical handbook of interface engineering details, optics, and interactive mechanics. |
| 61 | **Craftwork** | https://craftwork.design/curated/websites/ | Phase 0 | External Companion | Hand-picked gallery of high-craft production websites for art-direction benchmarking. |
| 62 | **Zajno Motion** | https://motion.zajno.com/ | Phase 2 | External Companion (complement to [`./motion-design.md`](./motion-design.md)) | Studio catalog of expressive web motion studies, scroll choreography, and micro-interactions. |
| 63 | **The Shape of AI** | https://www.shapeof.ai/ | Phase 1–2 | Distilled in UI Forge → [`./ai-ux-patterns.md`](./ai-ux-patterns.md) | Taxonomy of AI UX patterns: wayfinders, inputs, tuners, governors, trust signals, and inline generation. |
| 64 | **aiux.courses** | https://aiux.courses | Phase 1–2 | Distilled in UI Forge → [`./ai-ux-patterns.md`](./ai-ux-patterns.md) | Applied curriculum on designing agentic, multimodal, and conversational product interfaces. |
| 65 | **Delightful Frontend** | https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4 | Phase 1–3 | Distilled in UI Forge → [`./design-engineering-craft.md`](./design-engineering-craft.md), [`./conversion-and-design-review.md`](./conversion-and-design-review.md) | Engineering playbook for steering frontier models toward cohesive layout systems and real visual verification. |
| 66 | **Vibe Coding UI Specification** | https://horizonx.so/resources/vibe-coding-ui-specification | Phase 1 | Distilled in UI Forge → [`./design-contract.md`](./design-contract.md), [`./design-md-and-schools.md`](./design-md-and-schools.md) | Structured specification template for constraining layout, tokens, states, and edge cases before code generation. |
