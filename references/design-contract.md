# Design Contract — UI Forge

**Project:** {{PROJECT_NAME}}  
**Created:** {{DATE}}  
**Aesthetic tags:** {{TAGS}}  
**References sampled:** {{REF_IDS}} (see `references/ui-inspiration-dataset.md`)

---

## 1. Aesthetic Anchor & Palette

| Token | Role | Value | Source / Reference |
|:---|:---|:---|:---|
| `--ground` | Primary ground / page background | {{GROUND_COLOR}} | {{REF}} |
| `--elevated` | Elevated surface (cards, sheets) | {{ELEVATED_COLOR}} | {{REF}} |
| `--border` | Crisp hairline border | {{BORDER_COLOR}} | {{REF}} |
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

## 3. Interactive Surface Map

| View / Sub-page | State | Interaction | Motion / 3D treatment |
|:---|:---|:---|:---|
| {{VIEW_1}} | default / hover / active | {{INTERACTION}} | {{MOTION}} |
| {{VIEW_2}} | default / hover / active | {{INTERACTION}} | {{MOTION}} |
| {{VIEW_3}} | default / hover / active | {{INTERACTION}} | {{MOTION}} |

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

---

## 6. QA Acceptance Criteria

- [ ] `tsc --noEmit` = 0 errors
- [ ] `npm run build` = 0 errors
- [ ] 0 console errors, 0 broken asset requests
- [ ] All interactive flows exercised at desktop + narrow widths
- [ ] Motion/3D matches sampled references ({{REF_IDS}})

---

**Director sign-off:** __________   **Date:** __________
