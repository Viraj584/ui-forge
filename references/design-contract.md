# Design Contract — UI Forge

**Project:** {{PROJECT_NAME}}

**Created:** {{DATE}}

**Aesthetic tags:** {{TAGS}}

**Chosen direction:** Option {{NN}} — {{TITLE}} (approved through the mandatory 10-direction proposal gate)

**User modifications / remix:** {{MODIFICATIONS_OR_NONE}}

**Color system:** {{SW_XXX_OR_CURATED_SYSTEM}}

**References sampled:** {{REF_IDS}} (see `references/ui-inspiration-dataset.md`)

---

## 1. Aesthetic Anchor & Palette

**Color system / Sanzo Wada ID:** {{SW_XXX_OR_CURATED_SYSTEM}}

**Pigments in source order:** {{PIGMENT_NAMES_AND_HEX}}

**Dataset verification:** {{VERIFIED_AGAINST_data/sanzo-wada-348.json | curated-system-source}}

**Area budget:** approximately 60% ground, 30% supporting surfaces, 10% combined accents.

| Token | Role | Value | Source / Reference |
|:---|:---|:---|:---|
| `--ground` | Primary ground / page background | {{GROUND_COLOR}} | {{REF}} |
| `--elevated` | Elevated surface (cards, sheets) | {{ELEVATED_COLOR}} | {{REF}} |
| `--border` | Crisp hairline border | {{BORDER_COLOR}} | {{REF}} |
| `--ink` | Primary text and icons | {{INK_COLOR}} | {{REF}} |
| `--accent-1` | Primary accent | {{ACCENT_1}} | {{REF}} |
| `--accent-2` | Secondary accent | {{ACCENT_2}} | {{REF}} |

**Palette rationale (avoid generic purple/neon slop):** {{RATIONALE}}

**Theme support:** {{light-only | dark-only | light+dark with `uLightMix` inversion}}

---

## 2. Typography Pairing

| Role | Font | Source | Weight(s) | Use |
|:---|:---|:---|:---|:---|
| Display | {{DISPLAY_FONT}} | Fontsource / Google Fonts | {{WEIGHTS}} | Hero titles, section headings |
| UI Sans | {{UI_FONT}} | Fontsource / Google Fonts | {{WEIGHTS}} | Body, buttons, navigation |
| Tabular Mono | {{MONO_FONT}} | Fontsource / Google Fonts | {{WEIGHTS}} | Counters, metrics, percentages, coordinates (`font-variant-numeric: tabular-nums`) |

**Fluid scale:** Utopia `clamp()` based, no breakpoint jumps  
**Line length:** 45–75 characters for body readability

---

## 2.5 Kinetic Typography & Text Animation Plan

Choose `TA-*` IDs from `references/text-animations.md` using its Archetype → Text Animation Pairing Matrix. Record one choice per occupied slot; static HTML text remains the accessible source of truth.

| Slot | Chosen ID | Where it runs | `prefers-reduced-motion` fallback |
|:---|:---|:---|:---|
| Hero animation | `{{TA_XX}}` | {{HERO_SLOT}} | {{HERO_FALLBACK}} |
| Scroll / emphasis animation | `{{TA_XX}}` | {{SCROLL_SLOT}} | {{SCROLL_FALLBACK}} |
| Numeric / micro-interaction | `{{TA_XX}}` | {{MICRO_SLOT}} | {{MICRO_FALLBACK}} |

- **Budget:** ≤1 hero effect and ≤2 micro/scroll effects per viewport; never stack RGB Glitch + Gradient Flow + 3D Extrude on one node.
- **Accessibility:** the semantic parent carries `aria-label` with the final text, every split visual span is `aria-hidden="true"`, and the accessible value stays synchronized on data changes.
- **Reduced motion:** render the recipe fallback immediately and on a live media-query change; cancel animations, timers, observers, and frame requests.

---

## 2.6 Visual & Spatial Effects Plan

Choose `FX-*` IDs from `references/visual-effects.md`. One flagship spatial/WebGL effect per viewport; it shares the hero budget with `TA-*`. Record the exact trigger, stack/GPU tier, and static or narrow-screen equivalent.

| Slot / surface | Chosen ID | Trigger | Stack / GPU tier | Static / reduced-motion fallback |
|:---|:---|:---|:---|:---|
| Hero / signature moment | `{{FX_XX}}` | {{FX_TRIGGER}} | {{FX_STACK_TIER}} | {{FX_FALLBACK}} |
| Section / inspection | `{{FX_XX}}` | {{FX_TRIGGER}} | {{FX_STACK_TIER}} | {{FX_FALLBACK}} |
| Navigation / transition | `{{FX_XX}}` | {{FX_TRIGGER}} | {{FX_STACK_TIER}} | {{FX_FALLBACK}} |

- **Asset and performance contract:** local optimized images/models; no external HDRI dependencies; procedural or bundled lighting; pause offscreen, on tab hide, and on route exit; dispose owned geometry, materials, textures, and render targets.
- **Static first:** controls, captions, focus rings, and real links stay in the DOM above decorative layers. A live reduced-motion switch restores every registry fallback immediately.

---

## 2.7 Motion Design Choreography

Choose `MD-*` IDs from `references/motion-design.md`. Use its duration bands, easing presets, and spring presets instead of inventing timings.

| Slot / event | Chosen ID | Sequence / physics | Reduced-motion handling |
|:---|:---|:---|:---|
| Entry / route change | `{{MD_XX}}` | {{MD_SEQUENCE_TIMING}} | {{MD_FALLBACK}} |
| Interaction / state change | `{{MD_XX}}` | {{MD_SEQUENCE_TIMING}} | {{MD_FALLBACK}} |
| Scroll / data feedback | `{{MD_XX}}` | {{MD_SEQUENCE_TIMING}} | {{MD_FALLBACK}} |

- **Budget:** purposeful motion only; one focal motion at a time; no unbounded decorative loops. Prefer `transform`, `opacity`, and simple `clip-path`; avoid animating layout properties unless using a FLIP/WAAPI-managed pattern.
- **Reduced motion:** skip windups and trails, settle to the final state, and cancel timers, observers, and frame requests.

---

## 2.8 Governing Design Laws Checklist

Record the measurable decision for each applicable law in `references/design-laws.md`.

| Law | Decision in this build | Acceptance check |
|:---|:---|:---|
| Fitts's Law | {{FITTS_DECISION}} | Standalone touch targets ≥44×44 CSS px; hit box matches the visible target; frequent mobile actions within thumb reach |
| Doherty Threshold | {{DOHERTY_DECISION}} | p95 input-to-visible response <400 ms, with visible pending feedback for slower work |
| Hick's Law | {{HICK_DECISION}} | Frequent commands have a direct route; compare median selection time and error count |
| Miller's Law / Chunking | {{MILLER_DECISION}} | Fields, menus, and recovery codes grouped into ≤7±2 meaningful chunks; no cross-screen memorization |
| WCAG 2.2 AA/AAA | {{CONTRAST_DECISION}} | Body ≥4.5:1, large text ≥3:1, UI boundaries/state cues ≥3:1 (AAA: 7:1 and 4.5:1); measured in every supported mode |
| 60-30-10 color ratio | {{COLOR_RATIO_DECISION}} | Estimated 60% ground, 30% supporting surfaces, 10% accents on a representative screenshot |
| Gestalt grouping | {{GESTALT_DECISION}} | Proximity, common region, similarity, connectedness, figure-ground, and common fate survive narrow reflow and long labels |
| Jakob's Law / mental model | {{JAKOB_DECISION}} | Standard navigation and browser history behavior preserved; Back restores list query and position |

---

## 3. Interactive Surface Map

| View / Sub-page | State | Interaction | Motion / FX / 3D treatment |
|:---|:---|:---|:---|
| {{VIEW_1}} | default / hover / active | {{INTERACTION}} | {{MOTION}} (`{{FX_XX}}` / `{{MD_XX}}`) |
| {{VIEW_2}} | default / hover / active | {{INTERACTION}} | {{MOTION}} (`{{FX_XX}}` / `{{MD_XX}}`) |
| {{VIEW_3}} | default / hover / active | {{INTERACTION}} | {{MOTION}} (`{{FX_XX}}` / `{{MD_XX}}`) |

**Micro-animations:** {{MICRO_ANIMATION_DESC}}  
**3D centerpiece:** {{THREEJS_MODEL_OR_PROCEDURAL}} (`.glb` under `public/models/` + license attribution)  
**Scroll choreography:** Lenis smooth scroll + GSAP ScrollTrigger (`pin`/`scrub`)  
**Transitions:** clip-path shutter / diagonal curtain between routes (WebGL context stays alive)

---

## 4. Selected UI Forge Stack

| Layer | Library | Version | Purpose |
|:---|:---|:---|:---|
| Framework | React / Next.js / Vite | {{VER}} | App shell |
| Styling | Tailwind CSS v4 | {{VER}} | Utility tokens + `@theme` |
| Components | shadcn/ui (Radix) / Aceternity / Magic UI | {{VER}} | Accessible primitives + motion components |
| Motion | Framer Motion / GSAP + ScrollTrigger | {{VER}} | Springs, shared-element `layoutId`, scroll timelines |
| Smooth scroll | Lenis (`@studio-freight/react-lenis`) | {{VER}} | Inertia scrolling synced to WebGL |
| 3D | Three.js + @react-three/fiber + @react-three/drei | {{VER}} | WebGL scene, `useGLTF`, `OrbitControls`, `Lightformer` |
| Icons | Lucide / Phosphor / Tabler | {{VER}} | Iconography |
| Charts | Recharts / Native SVG / Visx | {{VER}} | Data viz |
| Fonts | Fontsource (@fontsource/*) | {{VER}} | Self-hosted typography |

**License compliance:** All 3D `.glb` assets bundled locally under `public/models/` with attribution recorded here: {{ATTRIBUTION}}

---

## 5. Anti-AI-Slop Guardrails (hard rules)

- [ ] No generic violet-to-cyan gradients or neon drop-shadows on every card
- [ ] Real contrast & surface stepping: crisp `1px` hairline borders, deliberate tonal steps
- [ ] Tabular numerals on all live counters/metrics
- [ ] Every control works — no dead buttons, fake charts, or lorem ipsum
- [ ] No external asset fragility — local `.glb`, procedural `<Lightformer>` over external HDR CDNs
- [ ] Above-the-fold fits on `1280×800` / `1440×900` without crowding
- [ ] `prefers-reduced-motion` respected (Lenis `lerp` forced to `1`, scroll jacking off)
- [ ] Text animation budget respected — ≤1 hero effect, ≤2 micro/scroll effects, no slop stacking (e.g. RGB Glitch + Gradient Flow + 3D Extrude on one node), accessible split-text ARIA (`aria-label` + `aria-hidden` spans)
- [ ] Direction approved by the user (option or named remix) before contract lock and code generation
- [ ] Palette locked to a verified `SW-###` combination or named curated system; WCAG contrast and 60-30-10 area budget measured
- [ ] Visual-effects budget respected — one flagship `FX-*` per viewport, static/narrow fallback recorded, no stacked effect treatments
- [ ] Motion budget respected — `MD-*` durations and physics from the catalog, no infinite decorative loops, reduced-motion settlement recorded
- [ ] Design Laws checklist measured — Fitts ≥44×44, Doherty <400 ms, Hick/Miller chunking, WCAG AA/AAA, 60-30-10

---

## 6. QA Acceptance Criteria

- [ ] `tsc --noEmit` = 0 errors
- [ ] `npm run build` = 0 errors
- [ ] 0 console errors, 0 broken asset requests
- [ ] All interactive flows exercised at desktop + narrow widths
- [ ] Motion/3D matches sampled references ({{REF_IDS}})
- [ ] `TA-*`, `FX-*`, and `MD-*` reduced-motion fallbacks pass a live preference switch
- [ ] Design Laws checklist passes with recorded viewport/state evidence
- [ ] Anti-slop preflight exits 0 and the Anti-Slop Scorecard scores ≥85/100

---

**Director sign-off:** __________   **Date:** __________
