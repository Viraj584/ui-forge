# Anti-AI-Slop Craft Rubric & 2D/3D UI Blueprints (Expanded)

Use this rubric during Design Direction (Phase 1) and Visual QA (Phase 3) to guarantee the UI feels authored by a top design studio rather than generated from a generic template.

Run `node scripts/anti-slop-preflight.mjs` **before** any code is generated. It must pass (exit 0) before the build phase begins.

---

## 1. Anti-AI-Slop Hard Rules (Fail the build if violated)

| # | Rule | What "slop" looks like | What exceptional looks like |
|---|:---|:---|:---|
| 1 | **No Generic Purple/Neon Slop** | Default violet-to-cyan gradients, neon drop-shadows on every card, washed-out glassmorphism blobs | Domain-authentic palettes: matte obsidian + volt lime (athletics); sumi ink + washi ivory + vermilion (editorial/manga); warm alabaster + ink + copper (tools) |
| 2 | **Real Contrast & Surface Stepping** | Muddy box-shadows everywhere, no distinction between ground/card/interactive | Separate ground, card, and interactive surfaces with crisp `1px` hairline borders and deliberate tonal steps |
| 3 | **Typographic Discipline** | Single system font, no tabular numbers on metrics | Display + UI Sans + Tabular Mono (`font-variant-numeric: tabular-nums`) for all timers, weights, percentages, coordinates |
| 4 | **Every Control Must Work** | Decorative/dead buttons, fake charts, lorem ipsum, non-functional sliders | Filters filter, sliders animate live state, modals calculate/persist in state, hover targets show real telemetry |
| 5 | **No External Asset Fragility** | External `.hdr` CDNs, hotlinked images, broken model URLs | Procedural `<Lightformer>` studio envs; local optimized `.glb` under `public/models/` with license attribution |
| 6 | **Above-the-Fold Composition** | Hero title/CTA/visual crowded or overlapping on `1280×800` | Hero title, visual focal point, and primary CTA fit cleanly without crowding or overlap |
| 7 | **Motion Has Purpose** | Everything bounces, spins, or fades on load; no easing discipline | Physics-based timing (100ms hover ease-out, 350ms page transition ease-in-out); `prefers-reduced-motion` respected |
| 8 | **Reference-Driven** | UI invented from scratch with no real-world reference | At least 1–3 references from `ui-inspiration-dataset.md` Part B recorded in `design-contract.md` |
| 9 | **Text Animation Discipline & Accessibility** | Every heading animates on load, stacked treatments (RGB glitch + gradient flow + 3D extrude), split text invisible to assistive tech, motion forced under reduced-motion | One hero effect + at most two micro/scroll effects per viewport; semantic text keeps an `aria-label` parent with `aria-hidden` split spans; `prefers-reduced-motion` renders the static fallback |
| 10 | **Design Laws & Color System Discipline** | Palettes invented ad hoc, accents chosen by vibe, controls below 44px, feedback slower than 400ms, arbitrary spacing/type, ignored WCAG contrast or 60-30-10 balance | Palette locked to a verified Sanzo Wada `SW-###` combination or named curated system with measured contrast; Fitts ≥44×44 CSS px, Doherty <400ms, Hick/Miller chunking, 8pt grid, 45–75ch measure, 60-30-10 area budget, Gestalt grouping checked at narrow widths |
| 11 | **10-Direction Proposal Before Build** | Jumping straight into one layout or writing code, assuming the first idea is the brief, presenting three near-duplicates, silent selection | At least 10 genuinely distinct directions, each with layout paradigm, `SW-###`/curated palette, typography, `TA-*`/`FX-*`/`MD-*`, governing laws, GitHub stack and trade-off; present all options, then wait for explicit selection, remix, or modifications before locking `design-contract.md` or generating code |

---

## 2. Anti-Slop Scorecard (0–100)

Score the design contract before building. **Must score ≥85 to proceed.**

| Criterion | Weight | Points |
|:---|:---:|:---:|
| Palette avoids generic purple/neon | 20 | /20 |
| Surface hierarchy (ground/elevated/border) | 15 | /15 |
| Typography pairing (display + UI + mono + tnum) | 15 | /15 |
| Motion is purposeful + physics-based | 15 | /15 |
| Every control is functional (no dead UI) | 10 | /10 |
| References sampled from dataset | 10 | /10 |
| Local 3D assets + license attribution | 10 | /10 |
| `prefers-reduced-motion` support | 5 | /5 |
| **Total** | **100** | **/100** |

---

## 3. Proven UI Forge Architectural Blueprints

### Blueprint A — Lusion-Style Real-Time 3D Narrative Website
- **Reference Implementation**: `https://github.com/Viraj584/3d-ui-demo` (Live: `https://viraj584.github.io/3d-ui-demo/`)
- **4-Layer Architecture**:
  1. **Zero-Re-Render Mutable Motion Store**: Sync Lenis scroll progress (`0..1`), scroll velocity, pointer NDC, active route, and impulse events into a plain mutable object read inside Three.js `useFrame` at 60–120fps.
  2. **Continuous Fixed WebGL Canvas**: Domain-warped GLSL background shader (supporting smooth dark↔light theme inversion via `uLightMix`), vertex-displaced cloth/silk ribbons, GPU particle systems, and a sculpted procedural or GLB 3D centerpiece.
  3. **Editorial DOM & Persistent HUD**: Asymmetric typography with generous open canvas breathing room, magnetic dual-layer cursor, vertical index rail, `INSPECT 3D` free-orbit toggle, and optional Web Audio procedural soundscape.
  4. **Clip-Path Shutter Transitions**: Diagonal or masked curtain transitions between hash/history routes while keeping the WebGL context alive with zero reloads.

### Blueprint B — Dribbble Athletic / Consumer Bento Product UI
- **Reference Implementation**: Ascend Web Companion (`web/` in `rushabhp-droid/Ascend#1`)
- **4-Layer Architecture**:
  1. **Dual-Shell Navigation**: Slim desktop left rail + floating mobile bottom pill dock with `framer-motion` `layoutId` spring indicator and one-click Dark/Light chalk mode toggle.
  2. **Bento Telemetry Dashboard**: Animated SVG progress rings, color-coded readiness pills, quick-log tactile widgets, and clean module cards.
  3. **Live Stateful Workspace**: Sticky live telemetry bar (stopwatch, countdown timer, live volume/totals), inline numeric inputs with instant PR/milestone detection, and visual domain calculators (e.g., color-coded barbell loader).
  4. **Interactive Visual & 3D Domain Education**: Real open-source 3D `.glb` inspection (e.g., 177-muscle BodyParts3D anatomy with hover raycasting) paired with sculpted 2D biomechanical Correct-vs-Mistake form simulators.

### Blueprint C — High-Density Productivity & Developer Workbench
- **Stack**: Tailwind v4 + shadcn/ui (Radix) + Radix Colors + Lucide/Phosphor + `Geist` / `JetBrains Mono`.
- **Patterns**: Keyboard-first command palette (`⌘K`), split master-detail panes, URL-synced filter state, instant optimistic updates, and reduced-motion (`prefers-reduced-motion`) settlement.

---

## 4. Archetype Templates (for non-technical users)

When a user gives a plain-English prompt, classify it into one of these archetypes first. Each archetype locks in a stack, palette direction, and motion language so the AI cannot drift into generic slop.

| Archetype | Keywords in prompt | Locked stack | Palette direction | Motion language | Text animations (TA-*) |
|:---|:---|:---|:---|:---|:---|
| **Premium Product Launch** | apple, premium, launch, product, smooth | React + Tailwind v4 + R3F + Drei + GSAP ScrollTrigger + Lenis | Matte obsidian + single accent + washi ivory | Pin + scrub scroll, frame-sequence canvas, single-message-at-a-time | Hero `TA-04`/`TA-17` · Scroll `TA-11` · Micro `TA-31` |
| **Lusion-Style 3D Narrative** | lusion, 3d, narrative, webgl, morphing, interactive | React + Tailwind v4 + Three.js + R3F + Drei + Custom GLSL + GSAP + Lenis | Deep ink + domain-warped shader + metallics | Mutable motion store synced to `useFrame`, vertex-displaced ribbons, GPU particles | Hero `TA-16`/`TA-24` · Scroll `TA-28` · Micro `TA-22` |
| **Funky Marketing Landing** | funky, bold, animated, bento, shimmer, marquee | React + Tailwind + Framer Motion + Aceternity/Magic UI | Saturated intentional accents (not generic purple) | `layoutId` shared-element transitions, magnetic cursor, shimmer heroes | Hero `TA-10`/`TA-20` · Scroll `TA-06` · Micro `TA-21` |
| **Classy Editorial Luxury** | classy, editorial, luxury, fashion, magazine | React + Tailwind v4 + Motion + Radix + Cormorant Garamond/Inter/JetBrains Mono | Cream + ink + gold/copper accent | Restrained fade-in scroll reveals, micro-interactions, generous whitespace | Hero `TA-19`/`TA-25` · Scroll `TA-04` · Micro `TA-15` |
| **Dense SaaS / Dev Tool** | saas, dashboard, developer, admin, dense | React + Tailwind v4 + shadcn/ui (Radix) + TanStack Table + Geist/JetBrains Mono | Slate + hairline borders + single accent | Instant optimistic updates, URL-synced filters, keyboard-first `⌘K` | Hero `TA-02` · Scroll `TA-04` · Micro `TA-09`/`TA-01` |
| **Athletic / Consumer Bento** | athletic, fitness, consumer, bento, telemetry | Tailwind v4 + framer-motion `layoutId` + Radix + open 3D `.glb` | Matte black + volt lime + chalk dark/light | Spring indicator pill, live telemetry bar, color-coded readiness pills | Hero `TA-26`/`TA-06` · Scroll `TA-12` · Micro `TA-09`/`TA-32` |

Text animation IDs mirror the pairing matrix in [`text-animations.md`](./text-animations.md). Choose one candidate per occupied slot and stay within the budget: one hero effect, at most two micro/scroll effects per viewport.

**Archetype → color system, spatial effect and motion pairings.** Choose one `SW-###` (verify against [`data/sanzo-wada-348.json`](./data/sanzo-wada-348.json)) or a named curated system from [`color-systems.md`](./color-systems.md), then one signature `FX-*` per viewport and the `MD-*` choreography from their registries. These are starting points; the 10-direction gate must still produce genuinely different options.

| Archetype | Color system (`SW-###` / curated) | Signature `FX-*` | Signature `MD-*` | Design-law focus |
|:---|:---|:---|:---|:---|
| **Premium Product Launch** | `SW-002` Yellow Orange + Dark Tyrian Blue, derived obsidian/ivory ground (or Dieter Rams / Braun precision) | `FX-22` exploded view, `FX-31` stacking card deck, `FX-15` genie scroll | `MD-01` zoom through, `MD-09` parallax, `MD-06` mask transition | Von Restorff (one primary CTA), Doherty, 60-30-10 |
| **Lusion-Style 3D Narrative** | `SW-286` Burnt Sienna / Orange Yellow / Peacock Blue / Violet Blue, or `SW-211` | `FX-28` ribbon wave, `FX-34` domain-warped shader, `FX-10` walkthrough zoom | `MD-01` zoom through, `MD-09` parallax, `MD-23` capped stagger | Figure-ground, Doherty, live reduced-motion fallback |
| **Funky Marketing Landing** | `SW-276` Eosine Pink / Seashell Pink / Yellow Green / Black, or `SW-141` | `FX-25` metaball cluster, `FX-32` editorial fan-spread, `FX-23` curtain wipe | `MD-02` pop in, `MD-03` liquid transition, `MD-18` overshoot | Hick (group commands), Von Restorff, Fitts |
| **Classy Editorial Luxury** | `SW-126` Ivory Buff / Yellow Ocher / Deep Lyons Blue, or `SW-016` / `SW-101` | `FX-08` book flip, `FX-04` record wall, `FX-18` clip-path reveal | `MD-17` line draw, `MD-19` light sweep, `MD-23` capped stagger | Optimal measure (45–75ch), proximity, WCAG AAA |
| **Dense SaaS / Dev Tool** | `SW-281` Pale Lemon Yellow / Benzol Green / Cobalt Green / Antwarp Blue, or `SW-006` | `FX-29` infinite canvas, `FX-21` magnetic dock, `FX-35` bento spotlight border | `MD-27` skeleton settle, `MD-29` focus glide, `MD-28` accordion spring | Fitts ≥44px, Doherty <400ms, Hick/Miller chunking, Jakob |
| **Athletic / Consumer Bento** | `SW-046` Orange + Black, or `SW-326`, with chalk-light inversion | `FX-13` object momentum, `FX-35` bento spotlight, `FX-22` exploded view | `MD-18` overshoot, `MD-24` rubber-band, `MD-26` scroll-velocity skew | Fitts thumb reach, Goal-Gradient, Doherty, 60-30-10 |

Effect IDs mirror [`visual-effects.md`](./visual-effects.md); motion IDs mirror [`motion-design.md`](./motion-design.md). Open [`../scripts/design-atlas.html`](../scripts/design-atlas.html) to compare color, effect, and motion candidates visually.

**How to use (Phase 1):**
1. Read the prompt and classify it against the archetype table above.
2. If no archetype fits or the brief is vague, ask the clarifying questions (see §5).
3. Read `direction-proposals.md`, `color-systems.md`, `visual-effects.md`, `motion-design.md`, and `design-laws.md`.
4. Run the **mandatory 10-direction proposal gate**: present at least 10 genuinely distinct directions using the ten lenses, each with layout, `SW-###`/curated palette, typography, `TA-*`, `FX-*`, `MD-*`, governing laws, stack, and trade-off.
5. **Wait for explicit user selection, remix, or modifications.** Do not lock the contract or build while the decision is pending.
6. Lock the approved archetype/direction and modifications in `design-contract.md`, including palette tokens, effect and motion budgets, and measurable Design Laws thresholds.
7. Pick 1–3 references from Part B matching the approved direction.
8. Record hero/scroll/micro `TA-*` IDs plus reduced-motion fallbacks in `design-contract.md` §2.5, `FX-*` in §2.6, and `MD-*` in §2.7.
9. Run anti-slop preflight → build → QA.

---

## 5. Clarifying Questions for Non-Technical Users

When a prompt is too vague ("make a cool website"), **do not guess**. Ask:

1. **Vibe/feeling**: Premium like Apple, funky/experimental, classy/luxury, or athletic/energetic?
2. **Purpose**: Product launch, portfolio, SaaS dashboard, editorial story, or 3D experience?
3. **3D or 2D**: Do you want interactive 3D models (like lusion.co), or a polished 2D marketing site?
4. **Industry/domain**: Fashion, tech, fitness, finance, music, education, food? (drives palette)
5. **Dark or light**: Dark mode, light mode, or both?

Record answers in `design-contract.md` under "Aesthetic Anchor & Palette" and "Archetype".

---

## How this feeds ui-forge (updated)

1. **Phase 1 (Design Brief):** Classify prompt → run the mandatory 10-direction proposal gate with `SW-###`/curated palettes, `TA-*`/`FX-*`/`MD-*`, and design laws → wait for the user's selection/remix → lock `design-contract.md` → run `node scripts/anti-slop-preflight.mjs /absolute/path/to/project/design-contract.md` (must pass).
2. **Phase 2 (Subagents):** `ui-forge-foundation` implements the locked palette tokens, motion physics, `FX-*` hosts/fallbacks, and accessible kinetic-text primitives; `ui-forge-feature` builds pages + Three.js/R3F scenes and applies the chosen `FX-*`/`MD-*`/`TA-*` treatments within budget.
3. **Phase 3 (QA):** `browser` subagent checks 0 console errors, broken assets, anti-slop scorecard ≥85, effect/fallback budgets, measurable Design Laws thresholds, and motion/3D match with the approved references.
