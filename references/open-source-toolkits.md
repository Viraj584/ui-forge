# Curated Open-Source UI Designing Toolkits & Helpers (UI Forge Catalog)

All entries below are real, verified, free/open-source UI toolkits and design helpers curated for building distinctive, production-grade interfaces. Pick only the minimal subset required for the user's project.

---

## 1. Component Libraries & Accessible Primitives

| Toolkit | License | Best For | Link |
| :--- | :--- | :--- | :--- |
| **shadcn/ui** | MIT | Copy-and-paste accessible React components (Tailwind + Radix); you own every line of code. | https://ui.shadcn.com |
| **Radix UI Primitives** | MIT | Unstyled, keyboard- and screen-reader-accessible dialogs, popovers, tabs, sliders, and menus. | https://www.radix-ui.com |
| **Base UI** | MIT | Unstyled accessible React components by the creators of Radix/Floating UI/MUI. | https://base-ui.com |
| **React Aria (Adobe)** | Apache-2.0 | Ultra-robust accessible hooks & components for complex tables, date pickers, and adaptive UX. | https://react-spectrum.adobe.com/react-aria |
| **Headless UI** | MIT | Minimal unstyled Tailwind Labs primitives (Dialog, Combobox, Switch, Popover). | https://headlessui.com |
| **Ark UI** | MIT | Framework-agnostic headless state-machine UI components (React, Solid, Vue). | https://ark-ui.com |
| **Mantine** | MIT | Batteries-included 100+ React components & 50+ hooks for data-rich apps and forms. | https://mantine.dev |
| **Aceternity UI** | MIT | Copy-and-paste motion-heavy React + Tailwind marketing & hero components. | https://ui.aceternity.com |
| **Magic UI** | MIT | Animated landing-page primitives (marquees, dock navs, bento grids, shimmers). | https://magicui.design |

---

## 2. Styling, Tokens & Layout Helpers

| Toolkit | License | Best For | Link |
| :--- | :--- | :--- | :--- |
| **Tailwind CSS v4** | MIT | CSS-first utility engine with `@theme` design tokens and zero-config Vite plugin. | https://tailwindcss.com |
| **UnoCSS** | MIT | Instant on-demand atomic CSS engine with custom presets. | https://unocss.dev |
| **Radix Colors** | MIT | Perceptually uniform 12-step light & dark color scales with guaranteed WCAG contrast pairings. | https://www.radix-ui.com/colors |
| **Open Props** | MIT | Pure CSS custom-property tokens for easings, shadows, grids, and animations. | https://open-props.style |
| **Style Dictionary** | Apache-2.0 | Multi-platform design-token compiler (Figma/JSON → CSS, Tailwind, iOS, Android). | https://styledictionary.com |
| **CVA + tailwind-merge** | Apache-2.0 / MIT | Type-safe component variant APIs with clean class conflict resolution. | https://cva.style |
| **Utopia** | Open Web Helper | Fluid CSS `clamp()` typography & spacing scale generator without breakpoint jumps. | https://utopia.fyi |

---

## 3. Motion, Physics & Scroll Choreography

| Toolkit | License | Best For | Link |
| :--- | :--- | :--- | :--- |
| **Motion (Framer Motion)** | MIT | Spring physics, `layoutId` shared-element tabs/docks, gestures, and `AnimatePresence`. | https://motion.dev |
| **GSAP + ScrollTrigger** | Free Core / Standard | Precision timeline choreography, scrubbed scroll animations, and split-text reveals. | https://gsap.com |
| **Lenis** | MIT | Silky Lusion-style inertia smooth scrolling synced cleanly to WebGL & ScrollTrigger. | https://lenis.darkroom.engineering |
| **Anime.js** | MIT | Lightweight engine for SVG path drawing, numeric counters, and coordinated CSS/Canvas timelines. | https://animejs.com |
| **React Spring** | MIT | Physics-based springs (`useSpring`, `useTrail`) from pmndrs. | https://www.react-spring.io |
| **AutoAnimate** | MIT | Zero-config automatic layout animations for lists, accordions, and filters. | https://auto-animate.formkit.com |

---

## 3.5 Kinetic Typography & Text Animation Libraries

Dedicated text-motion tooling for the 32 recipes in [`references/text-animations.md`](./text-animations.md). Use the existing project stack first; each entry is verified free/open-source or free-to-use at the time of curation.

| Toolkit | License | Best For | Link |
| :--- | :--- | :--- | :--- |
| **GSAP SplitText** | Free (GSAP Standard License) | Responsive line/word/char splitting for masked rise (`TA-04`), word stagger (`TA-06`), and ScrollTrigger-synchronized reveals. | https://gsap.com/docs/v3/Plugins/SplitText/ |
| **React Bits** | MIT | Copy-paste React text effects: variable-font pressure (`TA-07`), blur-in (`TA-19`), scramble decode (`TA-03`), magnetic scatter (`TA-22`). | https://reactbits.dev |
| **Motion Primitives** | MIT | Motion (Framer Motion) text transitions for rotating words (`TA-10`), word stagger (`TA-06`), and masked reveals (`TA-04`). | https://motion-primitives.com |
| **NumberFlow** | MIT | Locale-aware animated digits for KPIs (`TA-09`), including grouping, signs, and unit slots. | https://number-flow.barvian.me |
| **SplitType** | MIT | Dependency-free line/word/char wrappers for `TA-04` and `TA-06`; revert splits during teardown. | https://github.com/lukePeavey/SplitType |
| **Splitting.js** | MIT | Indexed word/char spans exposed as CSS variables for stagger, wave (`TA-29`), and tracking effects. | https://splitting.js.org |

Pair every library with the shared accessibility contract in `references/text-animations.md`: `aria-label` on the semantic parent, `aria-hidden="true"` on split spans, tabular numerals on numeric recipes, and a static `prefers-reduced-motion` fallback.

---

## 4. 3D WebGL, Shaders & Open-Source 3D Assets

| Toolkit | License | Best For | Link |
| :--- | :--- | :--- | :--- |
| **Three.js** | MIT | Core real-time 3D WebGL/WebGPU rendering, procedural geometry, and custom GLSL shaders. | https://threejs.org |
| **React Three Fiber** | MIT | Declarative React renderer for Three.js with `useFrame` zero-overhead animation loops. | https://r3f.docs.pmnd.rs |
| **@react-three/drei** | MIT | Production helpers (`OrbitControls`, `Environment`, `Lightformer`, `Center`, `useGLTF`). | https://drei.docs.pmnd.rs |
| **gltf-transform** | MIT | CLI & SDK to compress/optimize `.glb` models (Draco, Meshopt, KTX2/WebP textures). | https://gltf-transform.dev |
| **Theatre.js** | Apache-2.0 | Visual keyframe animation timeline editor for Three.js and DOM scenes. | https://www.theatrejs.com |
| **BodyParts3D / Z-Anatomy** | CC-BY-SA | Open-source medically accurate 3D human anatomy GLB/Blender models (e.g., `organui/muscles-3d`). | https://github.com/Z-Anatomy/Models-of-human-anatomy |

---

## 5. Typography & Open-Source Font Pairings

Always prefer self-hosted **Fontsource** (`@fontsource/*`) or Google Fonts with `font-variant-numeric: tabular-nums` on all live counters/metrics:
- **Modern Athletic / SaaS**: `Space Grotesk` or `Plus Jakarta Sans` (display) + `Inter` (UI) + `JetBrains Mono` (metrics)
- **Editorial / Luxury / Storytelling**: `Cormorant Garamond` or `Instrument Serif` + `Inter` + `JetBrains Mono`
- **Japanese / Woodblock / Manga**: `Shippori Mincho` + `Cormorant Garamond` + `JetBrains Mono`
- **Developer / Technical**: `Geist` (Sans + Mono) or `Inter` + `JetBrains Mono`
- **High-Accessibility**: `Atkinson Hyperlegible` (Braille Institute)

---

## 6. Open-Source Icons & Data Visualization

- **Icons**: **Lucide** (`lucide-react`, ISC), **Phosphor Icons** (6 coordinated weights, MIT), **Tabler Icons** (5,000+ icons, MIT), **Heroicons** (MIT), **Remix Icon** (Apache-2.0).
- **Charts & Graphs**: **Recharts** (MIT), **Visx** (Airbnb low-level D3+React primitives, MIT), **Apache ECharts** (Apache-2.0), **Observable Plot** (ISC), **React Flow / XYFlow** (MIT, interactive node graphs), **Native SVG** (zero bloat for custom rings, heatmaps, sparklines, and anatomical maps).

---

## 7. Open-Source Visual Design, Wireframing & Color Helpers

| Helper | License | Use Case | Link |
| :--- | :--- | :--- | :--- |
| **Penpot** | MPL-2.0 / Apache-2.0 | Open-source Figma alternative using native SVG/CSS/Flex/Grid standards. | https://penpot.app |
| **Excalidraw** | MIT | Rapid collaborative hand-drawn wireframes, user flows, and architecture diagrams. | https://excalidraw.com |
| **OKLCH Color Picker** | MIT | Perceptually uniform color selection & gamut-safe palettes. | https://oklch.com |
| **Realtime Colors** | Free Web Helper | Live preview of contrast, surface hierarchy, and accent balance on real UI layouts. | https://www.realtimecolors.com |
| **Fontpair** | Free Web Helper | Curated open-source heading/body typography pairings. | https://fontpair.co |

---

## 8. Proven Recipe Stacks (Pick by Archetype)

1. **Consumer / Fitness / Dashboard App**: React + Tailwind v4 + Motion (`framer-motion`) + Radix UI + Lucide + Native SVG/Recharts + `Space Grotesk` / `Plus Jakarta Sans` / `JetBrains Mono`.
2. **Lusion-Style 3D Interactive Website**: React + Tailwind v4 + Three.js + React Three Fiber + Drei (`Lightformer` offline studio reflections) + Custom GLSL + GSAP ScrollTrigger + Lenis + `Cormorant Garamond` / `JetBrains Mono`.
3. **Dense SaaS / Developer Tool**: React + Tailwind v4 + shadcn/ui (Radix) + TanStack Table + Phosphor/Lucide + `Geist` / `JetBrains Mono`.
