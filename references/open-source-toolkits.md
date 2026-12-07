# GitHub design libraries for UI Forge

For every website or UI brief, first follow the [mandatory direction proposal protocol](./direction-proposals.md). Use this catalog to recommend a stack for each option. Lock the stack after the user confirms a direction. The tables link to upstream repositories and identify the ecosystem, license, and task each library fits. Custom terms, font and model exceptions, and hosted resources are called out separately from permissively licensed code. Check the notice shipped with the version or asset you select.

## 1. Headless and accessible primitives

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [Radix UI Primitives](https://github.com/radix-ui/primitives) | MIT | React | Compose a branded settings dialog with focus trapping, escape dismissal, and focus restoration. |
| [Base UI](https://github.com/mui/base-ui) | MIT | React | Build a custom combobox or select with accessible behavior and your own trigger, popup, and list styling. |
| [Ark UI](https://github.com/chakra-ui/ark) | MIT | React, Vue, Solid, Svelte | Use the same anatomy and state-machine behavior for a date picker across multiple framework clients. |
| [React Aria](https://github.com/adobe/react-spectrum) | Apache-2.0 | React | Choose its calendar and date-field primitives when locale, keyboard input, and screen-reader announcements matter. |
| [Headless UI](https://github.com/tailwindlabs/headlessui) | MIT | React, Vue | Add a keyboard-operable dialog, switch, or combobox to an existing Tailwind layout. |
| [Ariakit](https://github.com/ariakit/ariakit) | MIT (React package) | React | Combine menu, popover, and combobox stores for a searchable nested command menu. |
| [Floating UI](https://github.com/floating-ui/floating-ui) | MIT | DOM, React | Anchor a tooltip to a selection or control and keep it visible on scroll with flip and shift middleware. |
| [Zag.js](https://github.com/chakra-ui/zag) | MIT | TypeScript state machines | Connect a slider or editable input machine to a custom renderer when you own the markup. |
| [Bits UI](https://github.com/huntabyte/bits-ui) | MIT | Svelte | Assemble a branded Svelte dialog or dropdown from accessible component parts. |
| [Melt UI](https://github.com/melt-ui/melt-ui) | MIT | Svelte | Attach builder behavior to existing Svelte elements when the project must retain its DOM structure. |
| [Reka UI](https://github.com/unovue/reka-ui) | MIT | Vue | Build a Vue inspector panel with accessible tabs, switches, and tooltips under one primitive system. |

## 2. Styled component systems and Tailwind ecosystems

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [shadcn/ui](https://github.com/shadcn-ui/ui) | MIT | React, Tailwind | Copy the dialog and form source into a product that needs locally owned markup and variants. |
| [Mantine](https://github.com/mantinedev/mantine) | MIT | React | Build a data-entry workspace with coordinated inputs, validation hooks, overlays, and date controls. |
| [HeroUI](https://github.com/heroui-inc/heroui) | Apache-2.0 | React, Tailwind | Use coordinated themed widgets for a customer account area with menus, modals, and form controls. |
| [Chakra UI](https://github.com/chakra-ui/chakra-ui) | MIT | React | Define shared recipes and semantic tokens for branded forms that recur across account and admin screens. |
| [daisyUI](https://github.com/saadeghi/daisyui) | MIT | Tailwind, CSS | Theme plain HTML controls and navigation using component classes across server-rendered pages. |
| [Park UI](https://github.com/chakra-ui/park-ui) (formerly `cschroeter/park-ui`) | MIT | Ark UI, Panda CSS | Apply component recipes to Ark primitives when a team needs a styled starting point and custom tokens. |
| [Ant Design](https://github.com/ant-design/ant-design) | MIT | React | Build an operations console with filterable tables, validation-heavy forms, and date-range queries. |
| [PrimeReact](https://github.com/primefaces/primereact) | MIT | React | Use DataTable in a back-office grid that needs pagination, sorting, and row editing. |
| [Tremor](https://github.com/tremorlabs/tremor) | Apache-2.0 | React, Tailwind | Assemble KPI cards and trend charts for a reporting page with shared spacing and number formats. |
| [Nuxt UI](https://github.com/nuxt/ui) | MIT | Vue, Nuxt, Tailwind | Build a Nuxt dashboard with consistent navigation, forms, and command search. |
| [Skeleton](https://github.com/skeletonlabs/skeleton) | MIT | Svelte or React, Tailwind | Share theme tokens between navigation, overlays, and responsive panels in an application shell. |
| [Vuetify](https://github.com/vuetifyjs/vuetify) | MIT | Vue | Implement a Material Design admin app with coordinated input density, validation, and data tables. |

## 3. Copy-paste creative, animated, and marketing registries

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT | React, Tailwind | Use one marquee for a partner strip or a dock for campaign navigation, with a static equivalent. |
| [Motion Primitives](https://github.com/ibelick/motion-primitives) | MIT | React, Motion | Adapt a rotating word, masked reveal, or layout transition to one headline or state change. |
| [React Bits](https://github.com/DavidHDev/react-bits) | MIT + Commons Clause (restricted) | React, JS/TS, CSS or Tailwind | Choose one variable-font pressure, blur, scramble, or scatter effect for an expressive display heading. |
| [Origin UI / coss ui](https://github.com/cosscom/ui) (formerly `origin-space/originui`) | MIT | React, Tailwind | Start a sign-in or settings flow with editable inputs and accessible controls from the successor registry. |
| [Cult UI](https://github.com/nolly-studio/cult-ui) | MIT | React, Tailwind | Adapt a single animated disclosure or interactive card for a product demonstration. |
| [Kokonut UI](https://github.com/kokonut-labs/kokonutui) | MIT | React, Tailwind | Copy a focused search or input treatment into a landing page where it performs a real action. |
| [Eldora UI](https://github.com/karthikmudunuri/eldoraui) | MIT | React, Tailwind | Use a reveal or spotlight component to introduce one visual feature in a launch sequence. |
| [Neobrutalism Components](https://github.com/ekmas/neobrutalism-components) | MIT | React, Tailwind | Use hard offsets, bold borders, and flat-color buttons consistently across a poster-like event page. |

Aceternity UI offers React/Tailwind motion-heavy hero components through its own registry. The supplied GitHub path `aceternity/ui` returned 404. Select an item under the publisher’s end-product terms and check its redistribution limits. [Registry installation](https://ui.aceternity.com/installation) · [Aceternity License](https://ui.aceternity.com/licence)

Skiper UI offers React/Tailwind interaction studies and components. The supplied GitHub path `skiper-ui/skiper-ui` returned 404. Use the publisher’s catalog to review a carousel or scroll interaction and check the applicable item terms before copying it. [Skiper UI](https://skiper-ui.com) · [Publisher terms](https://www.skiper-ui.com/docs/terms-of-service)

## 4. Motion, physics, scroll, and vector animation engines

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [Motion](https://github.com/motiondivision/motion) | MIT | React, JavaScript | Move a selected tab or dock pill between slots with shared layout animation and coordinate exit states. |
| [GSAP + ScrollTrigger](https://github.com/greensock/GSAP) | GSAP Standard License (custom) | JavaScript, DOM, canvas | Pin and scrub an exploded product view against chapter progress with one owning timeline. |
| [Lenis](https://github.com/darkroomengineering/lenis) | MIT | JavaScript, DOM | Sync smooth scroll position to a canvas camera and ScrollTrigger using a shared animation clock. |
| [Anime.js](https://github.com/juliangarnier/anime) | MIT | JavaScript, SVG, DOM | Sequence path drawing, counter changes, and CSS transforms in an annotated diagram. |
| [React Spring](https://github.com/pmndrs/react-spring) | MIT | React, Three.js | Drive a drag-release object or chained list entrance from interruptible physical springs. |
| [AutoAnimate](https://github.com/formkit/auto-animate) | MIT | DOM, framework adapters | Animate insertions and reordering in a filtered list by attaching one controller to its parent. |
| [Rive React](https://github.com/rive-app/rive-react) | MIT | React, Rive runtime | Bind application state to inputs on a designer-authored interactive .riv artboard. |
| [Lottie Web](https://github.com/airbnb/lottie-web) | MIT | JavaScript, SVG/canvas | Play a Bodymovin JSON illustration in a success state with a static final frame available. |
| [Theatre.js](https://github.com/theatre-js/theatre) | Apache-2.0 core, AGPL-3.0 Studio | JavaScript, Three.js | Let a motion designer keyframe a camera or light in Studio and ship the saved sequence with core. |
| [Barba.js](https://github.com/barbajs/barba) | MIT | JavaScript, multi-page HTML | Choreograph entry and exit between server-rendered pages and rebind page-specific behavior after navigation. |
| [Flubber](https://github.com/veltman/flubber) | MIT | JavaScript, SVG | Interpolate unlike SVG outlines for a shape-changing diagram marker. |
| [Popmotion](https://github.com/Popmotion/popmotion) | MIT | JavaScript | Drive a custom canvas value with spring or decay updates when no framework animation binding is needed. |

## 5. Kinetic typography and text splitting

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [GSAP SplitText](https://github.com/greensock/GSAP) | GSAP Standard License (custom) | JavaScript, DOM | Split lines responsively for a ScrollTrigger-driven masked rise (TA-04) or stagger words for TA-06. |
| [NumberFlow](https://github.com/barvian/number-flow) | MIT | Web components, React, Vue, Svelte | Animate localized KPI value changes while keeping grouping, signs, and units aligned. |
| [SplitType](https://github.com/lukePeavey/SplitType) | ISC | JavaScript, DOM | Split a responsive headline into lines for masked rises, rebuild after reflow, and revert on teardown. |
| [Splitting.js](https://github.com/shshaw/Splitting) | MIT | JavaScript, CSS | Expose character and word indices as CSS variables for stagger, tracking, or wave effects. |

For word rotation and masked reveals, see Motion Primitives in §3. For variable-font pressure, blur, scramble, and scatter, see React Bits and its license in §3. Follow the [text-animation recipes](./text-animations.md) for semantic parent labels, hidden split spans, tabular numeric values, teardown, and a static reduced-motion fallback.

## 6. 3D, WebGL, WebGPU, shaders, and creative canvas

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [Three.js](https://github.com/mrdoob/three.js) | MIT | JavaScript, WebGL/WebGPU | Build a persistent scene for a product model with a camera, lighting, and material controls. |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | MIT | React, Three.js | Keep scene composition in React and update camera or mesh transforms inside the frame loop. |
| [Drei](https://github.com/pmndrs/drei) | MIT | React Three Fiber | Load a local GLB and stage turntable inspection with OrbitControls and a Lightformer environment. |
| [Postprocessing](https://github.com/pmndrs/postprocessing) | Zlib | Three.js, WebGL | Apply selective bloom or depth of field to a focal object through an effect composer. |
| [TresJS](https://github.com/Tresjs/tres) | MIT | Vue, Three.js | Bind a Vue configurator’s selected material or part to a declaratively composed scene. |
| [Threlte](https://github.com/threlte/threlte) | MIT | Svelte, Three.js | Drive scene objects from Svelte state for an interactive exhibit with HTML controls. |
| [OGL](https://github.com/oframe/ogl) | Unlicense | JavaScript, WebGL | Implement a fullscreen fragment shader when the scene needs only a quad, uniforms, and a render loop. |
| [PixiJS](https://github.com/pixijs/pixijs) | MIT | JavaScript, WebGL/WebGPU | Batch textured sprites in a zoomable 2D collection map or dense animated game interface. |
| [Curtains.js](https://github.com/martinlaxenaire/curtainsjs) | MIT | JavaScript, DOM, WebGL | Map DOM image bounds to shader planes for a scroll-aligned displacement gallery. |
| [ShaderGradient](https://github.com/ruucm/shadergradient) | MIT | React, Three.js | Art-direct an animated shader surface behind one campaign stage using camera and color parameters. |
| [Paper Shaders](https://github.com/paper-design/shaders) | Apache-2.0 | JavaScript, React, WebGL | Apply a configurable halftone or paper-like shader to a bounded poster surface. |
| [glTF Transform](https://github.com/donmccurdy/glTF-Transform) | MIT | Node CLI, TypeScript SDK | Inspect a GLB, deduplicate meshes, then compress geometry and textures for its target loader. |
| [Babylon.js](https://github.com/BabylonJS/Babylon.js) | Apache-2.0 | TypeScript, WebGL/WebGPU | Build an interactive showroom that needs scene inspection, asset loading, and engine-level interaction. |
| [p5.js](https://github.com/processing/p5.js) | LGPL-2.1 | JavaScript, canvas/WebGL | Prototype an input-driven generative poster with a sketch, drawing loop, and pointer events. |
| [BodyParts3D / Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) | CC BY-SA 4.0 atlas, CC BY-SA 2.1 JP BodyParts3D, exceptions per mesh | Blender, 3D assets | Export selected meshes to a local GLB for an anatomy atlas and carry each source mesh’s attribution into the viewer. |

## 7. Styling, tokens, color science, and typography

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) | MIT | CSS, build tools | Map product tokens into a v4 theme and compose responsive shells with utility classes. |
| [UnoCSS](https://github.com/unocss/unocss) | MIT | CSS, build tools | Define a custom preset for a product vocabulary and emit only the atomic classes used. |
| [Panda CSS](https://github.com/chakra-ui/panda) | MIT | TypeScript, CSS | Generate typed style recipes and token-driven variants at build time for shared components. |
| [vanilla-extract](https://github.com/vanilla-extract-css/vanilla-extract) | MIT | TypeScript, CSS | Compile typed theme contracts and locally scoped styles for a distributable design system. |
| [Radix Colors](https://github.com/radix-ui/colors) | MIT | CSS, JavaScript | Assign steps of one light/dark scale to surfaces, borders, interactive fills, and text. |
| [Open Props](https://github.com/argyleink/open-props) | MIT | CSS custom properties | Use a small set of spacing, shadow, and easing tokens in a plain CSS site. |
| [Style Dictionary](https://github.com/style-dictionary/style-dictionary) (formerly `amzn/style-dictionary`) | Apache-2.0 | Node.js, JSON tokens | Compile one semantic token source into web variables and native iOS/Android artifacts. |
| [Class Variance Authority (CVA)](https://github.com/joe-bell/cva) | Apache-2.0 | TypeScript | Expose size, intent, and compound variants for a button through a typed class-producing API. |
| [Sanzo Wada JSON](https://github.com/mattdesl/dictionary-of-colour-combinations) | MIT | JSON palette data | Look up historic pigment combinations and map selected swatches to named UI roles. |
| [Flexoki](https://github.com/kepano/flexoki) | MIT | Color tokens, CSS | Build a warm paper-and-ink reading or code surface with coordinated syntax accents. |
| [Catppuccin](https://github.com/catppuccin/catppuccin) | MIT | Cross-platform palette | Share semantic accents between an editor, terminal preview, and dashboard using a named flavor. |
| [Culori](https://github.com/danburzo/culori) (formerly `Evercoder/culori`) | MIT | JavaScript, color science | Interpolate a perceptual scale in OKLCH and test the resulting colors for target gamut. |
| [Fontsource](https://github.com/fontsource/fontsource) | MIT tooling, per-font licenses | npm, CSS, font assets | Self-host only the weights, styles, and language subsets the design uses. |
| [Utopia Core](https://github.com/trys/utopia-core) | ISC | TypeScript, CSS | Calculate fluid type and space endpoints and export clamp expressions between viewport bounds. |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | MIT | JavaScript, Tailwind | Resolve conflicting utility overrides when combining caller classes with CVA output. |
| [OKLCH Color Picker](https://github.com/evilmartians/oklch-picker) | MIT | Browser, color tooling | Inspect sRGB/P3 gamut boundaries while adjusting a palette’s chroma at fixed lightness. |

Use the [Utopia calculator](https://utopia.fyi) to preview the fluid scale. Check surface hierarchy on actual UI with [Realtime Colors](https://www.realtimecolors.com) and explore heading/body combinations with [Fontpair](https://fontpair.co). Both are hosted design aids.

**Font pairings.** Self-host selected weights through Fontsource or use Google Fonts. Apply `font-variant-numeric: tabular-nums` to changing metrics.

- Athletic or SaaS — Space Grotesk or Plus Jakarta Sans for display, Inter for UI, JetBrains Mono for metrics.
- Editorial or luxury — Cormorant Garamond or Instrument Serif for display, Inter for UI, JetBrains Mono for captions and figures.
- Japanese, woodblock, or manga — Shippori Mincho for Japanese text, Cormorant Garamond for Latin display, JetBrains Mono for metrics.
- Developer tools — Geist Sans and Geist Mono, or Inter and JetBrains Mono.
- High accessibility — Atkinson Hyperlegible for readable labels and body copy.

## 8. Icons, charts, tables, and interaction primitives

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [Lucide](https://github.com/lucide-icons/lucide) | ISC, MIT for Feather-derived icons | SVG, framework packages | Choose consistent stroke icons for compact toolbars and import individual glyphs. |
| [Phosphor](https://github.com/phosphor-icons/react) | MIT | React, SVG | Use related weights for navigation states and duotone illustrations in the same icon family. |
| [Tabler Icons](https://github.com/tabler/tabler-icons) | MIT | SVG, framework packages | Cover a broad operations tool with consistent outline icons for domain-specific actions. |
| [Heroicons](https://github.com/tailwindlabs/heroicons) | MIT | SVG, React, Vue | Use size-specific solid and outline assets for tight menus and larger navigation. |
| [Remix Icon](https://github.com/Remix-Design/RemixIcon) | Remix Icon License v1.0 (custom) | SVG, icon font | Choose matching line and filled forms for inactive and active navigation items. |
| [Recharts](https://github.com/recharts/recharts) | MIT | React, SVG | Compose a responsive trend chart with axes, tooltips, and shared product number formats. |
| [visx](https://github.com/airbnb/visx) | MIT | React, D3 utilities | Own the SVG markup for a bespoke chart while reusing scales, axes, and interaction utilities. |
| [Apache ECharts](https://github.com/apache/echarts) | Apache-2.0 | JavaScript, canvas/SVG | Configure zoom, linked series, and tooltips for an exploratory operations dashboard. |
| [Nivo](https://github.com/plouc/nivo) | MIT | React, D3 | Add a responsive heatmap or stream chart when a themed chart component fits the data. |
| [Observable Plot](https://github.com/observablehq/plot) | ISC | JavaScript, SVG | Layer marks and facet data for a compact editorial small-multiples graphic. |
| [XYFlow](https://github.com/xyflow/xyflow) | MIT | React, Svelte | Implement a node editor with custom node views, edge connections, and viewport controls. |
| [TanStack Table](https://github.com/TanStack/table) | MIT | Headless TypeScript, framework adapters | Implement sorting and column visibility while retaining full control of table markup. |
| [Sonner](https://github.com/emilkowalski/sonner) | MIT | React | Announce a completed save or provide a short-lived undo action in a toast. |
| [Vaul](https://github.com/emilkowalski/vaul) | MIT | React | Expose touch-friendly filters in a draggable bottom drawer with snap points. |
| [cmdk](https://github.com/dip/cmdk) (formerly `pacocoursey/cmdk`) | MIT | React | Build a keyboard-first command menu with searchable actions and grouped results. |

For a single ring, sparkline, heatmap, or anatomical overlay with a known coordinate system, native SVG keeps the geometry and accessible labeling under direct control.

## 9. Design, wireframing, and component documentation

| Toolkit and GitHub repository | License | Framework / ecosystem | Best use |
|---|---|---|---|
| [Penpot](https://github.com/penpot/penpot) | MPL-2.0 | Browser, SVG, CSS | Share inspectable flex/grid mockups and component specifications with engineering. |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | MIT | React, canvas | Sketch navigation and state transitions collaboratively before committing to visual styling. |
| [tldraw](https://github.com/tldraw/tldraw) | tldraw SDK license (production key required) | React, canvas SDK | Embed an extensible whiteboard with custom shapes and persistence in a planning tool. |
| [Storybook](https://github.com/storybookjs/storybook) | MIT | Multi-framework, component tooling | Document interactive states and exercise components against loading, error, narrow, and populated fixtures. |

## 10. Proven recipe stacks

Start with the approved primary interaction. Use [color systems](./color-systems.md) for ground, surface, ink, and accent roles, and [design laws](./design-laws.md) to justify hierarchy, grouping, and target size. Select the focal treatment from [visual effects](./visual-effects.md), its trigger and timing from [motion design](./motion-design.md), and accessible headline or numeric behavior from [text animations](./text-animations.md).

- **Consumer, fitness, or dashboard app.** React + Tailwind v4 + Radix + Motion + Lucide. Let a spring pill track the active dock item. Use native SVG for progress rings, Recharts for multi-series trends, and TA-09 for changing metrics. Set Space Grotesk or Plus Jakarta Sans over tabular JetBrains Mono.
- **Lusion-style 3D narrative.** React + Tailwind v4 + Three.js + React Three Fiber + Drei. Stage a local GLB with Lightformer reflections and a custom shader ground. Share one scroll clock between Lenis, GSAP ScrollTrigger, and the camera. Use Cormorant Garamond with JetBrains Mono for chapter markers and supply static chapter art for reduced motion.
- **Dense SaaS or developer workbench.** React + Tailwind v4 + shadcn/ui + TanStack Table + cmdk. Keep filter state in the URL and keyboard focus in the selected pane. Use restrained Radix Colors, Phosphor or Lucide, and Geist with JetBrains Mono.
- **Editorial archive or quiet-craft lookbook.** Use Sanzo Wada JSON, Utopia, and Fontsource to set the reading surface, fluid scale, and image captions. Pair Instrument Serif with Inter. Apply SplitType to a single chapter heading and keep article text static.
- **Generative lab.** Pair p5.js with accessible HTML controls and Culori for a live palette study. Reflect the selected parameters in swatches and a downloadable or reproducible result. Redraw on input when reduced motion is enabled.
