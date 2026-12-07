# UI Inspiration Dataset — UI Forge

**Purpose:** turn a plain-English website description into an exceptional UI by sampling from verified real-world references and open-source repos.  
**How to use (Phase 1):** read the user's description → match it to one or more **aesthetic tags** below → pick 1–3 reference entries → sample their motion, layout, palette, and 3D treatment → record the choices in `design-contract.md` → build with the open-source stack in `open-source-toolkits.md`.

Each reference entry lists: what makes it exceptional, the live URL, the open-source repo (if any), the stack/techniques to copy, and which plain-English prompts it samples best for.

---

## Part A — Open-Source 3D Model & Asset Repos (web-ready, verified)

Use these for the **3D centerpiece / interactive models** layer. Prefer `.glb` / `glTF 2.0`, compress with `gltf-transform`, and bundle locally under `public/models/` (never fragile external CDNs per the Anti-Slop rubric).

| Repo / Source | License | What it gives you | Best for | Link |
| :--- | :--- | :--- | :--- | :--- |
| **pmndrs / react-three-fiber** | MIT | Declarative React renderer for Three.js; `useFrame` loops, `useGLTF`, pointer events | Interactive 3D scenes in React | https://github.com/pmndrs/react-three-fiber |
| **pmndrs / @react-three/drei** | MIT | Production helpers: `OrbitControls`, `Environment`, `Lightformer`, `Center`, `Html`, `useVideoTexture` | Polished 3D staging & lighting | https://github.com/pmndrs/drei |
| **pmndrs / r3f-website** | MIT | The R3F site itself — a great "3D website made with 3D" reference | Site structure + demo patterns | https://github.com/pmndrs/r3f-website |
| **gltf-transform** | MIT | CLI/SDK to compress `.glb` (Draco, Meshopt, KTX2/WebP textures) | Production-ready model optimization | https://gltf-transform.dev |
| **Theatre.js** | Apache-2.0 | Visual keyframe timeline editor for Three.js + DOM scenes | Complex choreographed 3D animation | https://github.com/theatre-io/theatre.js |
| **Polyfork** | Check per-model | 4,030+ free low-poly GLB assets made for three.js, hotlinkable, ES-module models | Quick props, vehicles, nature | https://polyfork.dev |
| **Poly Haven** | CC0 | Photoscanned props, HDRIs, textures | Realistic environments & lighting | https://polyhaven.com |
| **Kenney** | Public domain / CC0 | Cohesive low-poly game kits | Themed packs that look right together | https://kenney.nl |
| **Sketchfab / CGTrader / TurboSquid** | Varies (check) | Millions of models, mixed formats | Photoreal characters & products | sketchfab.com, cgtrader.com, turbosquid.com |
| **BodyParts3D / Z-Anatomy** | CC-BY-SA | Medically accurate open 3D human anatomy GLB/Blender models | Educational / medical 3D UIs | https://github.com/Z-Anatomy/Models-of-human-anatomy |
| **dashersw / liquid-glass-js** | MIT | Apple Liquid Glass–inspired WebGL glass/frost effects | Premium glass surfaces | https://github.com/dashersw/liquid-glass-js |
| **ruucm / shadergradient** | MIT | Moving 3D gradients for React (shape, colour, motion) | Abstract animated backgrounds | https://github.com/ruucm/shadergradient |

---

## Part B — UI Reference Dataset (exceptional websites)

### B1 — Smooth & Premium (Apple-style scroll, cinematic 3D product reveals)

| # | Reference | Exceptional quality | Live URL | Open-source repo | Stack / techniques to sample | Best sampled for prompts like… |
|---|-----------|---------------------|----------|------------------|------------------------------|-------------------------------|
| P-01 | **Apple iPhone / Mac product pages** | Gold-standard premium scroll; canvas frame-sequence (60–150 preloaded frames scrubbed by `scrollY` via `requestAnimationFrame`), pinned sections, single-message-at-a-time focus, GPU-friendly transitions | apple.com | — (closed) | Lenis smooth scroll + GSAP `ScrollTrigger` (`pin` + `scrub`), image-sequence canvas scrub, `prefers-reduced-motion` respect, disciplined pacing | "make it feel like Apple", "premium product launch", "smooth scroll reveal" |
| P-02 | **WhiiteRose / Apple** | Fully scroll-animated 3D MacBook Pro, video textures on the 3D screen synced to text reveals, highlights grid | — | https://github.com/WhiiteRose/Apple | React 18 + Vite, Three.js + R3F + Drei, GSAP ScrollTrigger + `@gsap/react`, Zustand, Tailwind v4 | "Apple-style 3D MacBook showcase", "scroll-synced 3D product video" |
| P-03 | **t-Federer / apple_macbook_clone00** | Responsive Apple-style 3D landing, dynamic lighting, pinned sections, image masking, seamless timelines | — | https://github.com/t-Federer/apple_macbook_clone00 | React + Three.js + GSAP ScrollTrigger + TailwindCSS | "Apple MacBook landing page clone", "pinned scroll sections" |
| P-04 | **Itssanthoshhere / Macbook-Landing-Page** | Cinematic 3D product showcase, scroll-triggered masking/reveal, realistic lighting | — | https://github.com/Itssanthoshhere/Macbook-Landing-Page | React + Three.js + GSAP + TailwindCSS | "immersive 3D product website", "scroll mask transitions" |
| P-05 | **Jlasi17 / gsap_apple** | Interactive 3D MacBook (R3F), video-texture model screen, multi-stage GSAP timelines, tuned easing | — | https://github.com/Jlasi17/gsap_apple | React + Vite, GSAP ScrollTrigger/Timelines, R3F, Zustand, TailwindCSS | "Apple recreation with interactive 3D model" |
| P-06 | **thelookus / gsap-airpods-pro-animation** | Apple AirPods Pro scroll animation: 65-frame canvas sequence, rotate + fade/scale, no build step | — | https://github.com/thelookus/gsap-airpods-pro-animation | HTML5 Canvas + GSAP ScrollTrigger + SplitText, vanilla JS | "AirPods-style rotating product on scroll", "no-framework canvas scroll" |
| P-07 | **Relaxkartikey / prior-gsap-animation-portfolio-website-template** | Canvas frame-scrub hero, parallax fixed video, clip-path reveals, cinematic preloader, A11y | — | https://github.com/Relaxkartikey/prior-gsap-animation-portfolio-website-template | Vanilla HTML/CSS/JS + GSAP ScrollTrigger + Canvas API + Google Fonts (Inter) | "GSAP portfolio template", "clip-path scroll reveals" |
| P-08 | **donnaunbiased716 / scroll-frame-sequence** | Scroll-driven image sequences with hold loops, frame fitting, zero-dependency | — | https://github.com/donnaunbiased716/scroll-frame-sequence | HTML5 Canvas sprite sheets, GSAP/Framer Motion options | "flipbook scroll animation", "frame sequence hero" |

### B2 — 3D Interactive & Lusion-style (WebGL narrative, shaders, real-time 3D)

| # | Reference | Exceptional quality | Live URL | Open-source repo | Stack / techniques | Best sampled for prompts like… |
|---|-----------|---------------------|----------|------------------|--------------------|-------------------------------|
| T-01 | **Lusion (lusion.co)** | Fluid 3D WebGL narrative, morphing geometry, domain-warped shaders, smooth dark↔light theme inversion, sculpted 3D centerpiece + editorial DOM HUD | lusion.co | — (commercial studio) | Mutable motion store synced to Lenis scroll progress read in `useFrame`, GLSL domain-warped background, vertex-displaced ribbons, GPU particles, clip-path shutter route transitions | "lusion-style 3D narrative website", "morphing 3D geometry", "real-time WebGL storytelling" |
| T-02 | **pmndrs r3f demos** (landing-page, scrollcontrols-gltf, floating-instanced-shoes, gltf-animations-tied-to-scroll, dbismut-furniture, starwars) | Battle-tested R3F patterns: scroll-tied GLTF animations, instanced particles, HTML annotations in 3D, cross-fade transitions | pmndrs.github.io/react-three-fiber | https://github.com/pmndrs/react-three-fiber | R3F + Drei + GSAP + `useFrame`, `scrollcontrols-gltf`, `Html` annotations | "3D product configurator", "scroll-tied 3D model animation" |
| T-03 | **hvostenko-dev / iphone-15-pro-3d** | Interactive 3D iPhone 15 Pro viewer: color/size switching, synced video carousel, GSAP scroll cinematics | — | https://github.com/hvostenko-dev/iphone-15-pro-3d | React 19 + Three.js + R3F + GSAP ScrollTrigger + Tailwind CSS | "interactive 3D phone viewer with color switcher" |
| T-04 | **arnobt78 / MacBook-Showcase-Landing-Page--React-Frontend** | Scroll-driven storytelling + interactive 3D (R3F) + Zustand store, no backend | — | https://github.com/arnobt78/MacBook-Showcase-Landing-Page--React-Frontend | React + TS + Vite + GSAP ScrollTrigger + R3F/Drei (`useGLTF`, `useVideoTexture`, `Environment`) + Zustand + Tailwind v4 | "MacBook showcase with global animation state" |

### B3 — Funky / Bold / Experimental (Aceternity/Magic UI energy, marquees, bento, shimmers)

| # | Reference | Exceptional quality | Live URL | Open-source repo | Stack / techniques | Best sampled for prompts like… |
|---|-----------|---------------------|----------|------------------|--------------------|-------------------------------|
| F-01 | **Aceternity UI** | Motion-heavy copy-paste React + Tailwind marketing components: hero sections, bento grids, shimmers, dock navs, marquees | ui.aceternity.com | https://github.com/colinhacks/aceternity-ui (community ports) | Framer Motion `layoutId` shared-element transitions, Tailwind, magnetic cursors | "funky marketing landing page", "bento grid", "shimmer hero" |
| F-02 | **Magic UI** | Animated landing primitives: marquees, dock navs, bento grids, shimmers | magicui.design | https://github.com/colebroz/magic-ui | React + Tailwind + Framer Motion animated primitives | "animated landing page components", "marquee ticker" |
| F-03 | **ruucm / shadergradient** | Moving 3D gradients as React components | — | https://github.com/ruucm/shadergradient | React + GLSL gradient backgrounds | "moving 3D gradient background", "abstract motion" |

### B4 — Classy / Editorial / Luxury (generous whitespace, serif display, restrained motion)

| # | Reference | Exceptional quality | Live URL | Open-source repo | Stack / techniques | Best sampled for prompts like… |
|---|-----------|---------------------|----------|------------------|--------------------|-------------------------------|
| C-01 | **Figma (figma.com)** | Product-as-visual: real interface screenshots, interactive embeds, bright saturated palette, community surfacing | figma.com | — (closed) | Editorial DOM over abstract illustration, real product demos, interactive embeds | "editorial tool website", "show real UI in the site" |
| C-02 | **Spell UI "10 Websites with Great UI"** (Linear, Stripe, etc.) | Breakdown of restrained animation, fade-in scroll reveals, gradient text, technical diagrams that explain | spell.sh/blog/websites-great-ui-inspiration | — (article) | Restrained scroll reveals, micro-interactions, motion as proof of quality | "professional restrained UI", "micro-interactions" |
| C-03 | **Typography pairings (Fontsource / Google Fonts)** | `Cormorant Garamond`/`Instrument Serif` + `Inter` + `JetBrains Mono` for editorial luxury; `Space Grotesk`/`Plus Jakarta Sans` + `Inter` for athletic SaaS | fontsource.org, fonts.google.com | — | Tabular numerals (`tnum`) on all live counters/metrics | "luxury editorial typography", "athletic SaaS type" |

### B5 — Professional SaaS / Developer Tool (high density, keyboard-first, Radix/shadcn)

| # | Reference | Exceptional quality | Live URL | Open-source repo | Stack / techniques | Best sampled for prompts like… |
|---|-----------|---------------------|----------|------------------|--------------------|-------------------------------|
| S-01 | **shadcn/ui** | Copy-paste accessible components you own; clean hairline borders, theme-aware surfaces | ui.shadcn.com | https://github.com/shadcn-ui/ui | React + Tailwind + Radix + Lucide | "dense dashboard", "developer tool UI" |
| S-02 | **Linear (linear.app)** | Restrained animation, polished micro-interactions, site-as-proof-point | linear.app | — (closed) | Fade-in scroll reveals, purposeful motion, crisp surfaces | "SaaS product site", "restrained motion" |
| S-03 | **Mantine** | 100+ components + 50+ hooks for data-rich apps and forms | mantine.dev | https://github.com/mantinedev/mantine | React batteries-included component kit | "data-rich admin dashboard", "forms" |

### B6 — Kinetic Typography & Text Animation Showcases

| # | Reference | Exceptional quality | Live URL | Open-source repo | Stack / techniques to sample | Best sampled for prompts like… |
|---|-----------|---------------------|----------|------------------|------------------------------|-------------------------------|
| K-01 | **React Bits** | Copy-paste React text effects: variable-font pressure, blur-in focus, scramble decode, magnetic/repel characters | reactbits.dev | https://github.com/DavidHDev/react-bits | React + Tailwind + Motion + GSAP; sample `TA-03`, `TA-07`, `TA-19`, `TA-22` | "variable font hover headline", "text scramble decoder", "magnetic letters" |
| K-02 | **Motion Primitives** | Spring-based text transitions: word stagger, rotating/looping words, masked line reveals | motion-primitives.com | https://github.com/ibelick/motion-primitives | Motion (Framer Motion) `AnimatePresence` + custom text components; sample `TA-04`, `TA-06`, `TA-10` | "animated headline transitions", "rotating hero word", "word-by-word reveal" |
| K-03 | **Codrops Typography Demos** | Experimental kinetic type, SVG path lettering, WebGL/mask text and shutter reveals from the Codrops playground | tympanus.net/codrops/tag/typography | — (tutorials; check per-demo assets and license) | Vanilla JS + SVG + GSAP + Three.js/WebGL; sample `TA-14`, `TA-16`, `TA-25`, `TA-28` | "text on a circular path", "3D extruded wordmark", "SVG signature draw" |
| K-04 | **Magic UI Text Animate** | Word/character stagger primitives plus gradient sheen and marquee text for marketing heroes | magicui.design/docs/components/text-animate | https://github.com/magicuidesign/magicui | React + Tailwind + Motion; sample `TA-05`, `TA-06`, `TA-20`, `TA-31` | "animated gradient headline", "staggered marketing copy", "text marquee" |
| K-05 | **NumberFlow** | Spring-rolled, locale-aware numeric transitions with grouping, signs, and unit slots | number-flow.barvian.me | https://github.com/barvian/number-flow | Web Components / React + `Intl.NumberFormat`; sample `TA-01`, `TA-09` | "animated KPI counter", "locale-aware metric roll", "live dashboard numbers" |
| K-06 | **GSAP SplitText** | Production line/word/char splitting with responsive re-splitting; pairs cleanly with ScrollTrigger timelines | gsap.com/docs/v3/Plugins/SplitText | — (GSAP plugin, free under the standard license) | GSAP + ScrollTrigger + SplitText; sample `TA-04`, `TA-06`, `TA-11` | "masked hero title reveal", "scroll-scrubbed headline", "staggered line reveal" |

Recipe implementations, reduced-motion fallbacks, and the archetype pairing matrix live in [`references/text-animations.md`](./text-animations.md). Use these showcases for visual direction and source patterns; pick the concrete `TA-*` IDs from the recipe reference.

---

## Part C — Prompt → Reference Combination Matrix

Use this when the user gives a plain-English prompt. Pick 1–3 rows, combine their techniques, and record in `design-contract.md`.

| User prompt intent | Aesthetic tags | Sample from | Suggested open-source stack |
|---|---|---|---|
| "premium product launch like Apple" | smooth, premium, apple, 3d | P-01 + P-02 + P-06 | React + Vite + Tailwind v4 + Three.js/R3F + Drei + GSAP ScrollTrigger + Lenis + Zustand |
| "lusion-style interactive 3D narrative site" | 3d, webgl, narrative, smooth, funky | T-01 + T-02 + C-03 | React + Tailwind v4 + Three.js + R3F + Drei + Custom GLSL + GSAP + Lenis + Cormorant Garamond/JetBrains Mono |
| "funky animated marketing landing page" | funky, animated, bold | F-01 + F-02 + F-03 | React + Tailwind + Framer Motion + Aceternity/Magic UI primitives + shadergradient |
| "classy editorial luxury site" | classy, editorial, luxury, smooth | C-01 + C-02 + C-03 | React + Tailwind v4 + Motion + Radix + Cormorant Garamond/Inter/JetBrains Mono + OKLCH palette |
| "dense SaaS / developer dashboard" | professional, classy, density | S-01 + S-02 + S-03 | React + Tailwind v4 + shadcn/ui (Radix) + TanStack Table + Lucide/Phosphor + Geist/JetBrains Mono |
| "athletic / consumer bento product UI" | funky, professional, 3d | B- blueprint B (quality-and-blueprints.md) + F-01 | Tailwind v4 + framer-motion `layoutId` + Radix + open 3D `.glb` (BodyParts3D) |
| "smooth scrolling, buttery site" | smooth, transitions | P-01 + Lenis | Lenis + `@studio-freight/react-lenis` + Framer Motion `useScroll` |
| "kinetic typography hero with scroll reveals" | kinetic, typography, animated, smooth | K-01 + K-02 + K-06 + [`text-animations.md`](./text-animations.md) (`TA-04` + `TA-11` + `TA-31`) | React + Tailwind v4 + Motion + GSAP SplitText + Fontsource |
| "editorial magazine with hand-set type motion" | editorial, typography, classy, luxury | K-03 + K-06 + [`text-animations.md`](./text-animations.md) (`TA-19`/`TA-25` + `TA-04` + `TA-15`) | React + Tailwind v4 + Motion + GSAP SplitText + Cormorant Garamond/Inter/JetBrains Mono |
| "dashboard with animated metrics and terminals" | saas, data, kinetic, professional | K-04 + K-05 + [`text-animations.md`](./text-animations.md) (`TA-02` + `TA-09`/`TA-01`) | React + Tailwind v4 + shadcn/ui + NumberFlow + Motion + Geist/JetBrains Mono |

---

## Part D — Example dataset record (JSON schema for prompt retrieval)

Each reference can be stored as a record like this for programmatic lookup:

```json
{
  "id": "P-02",
  "name": "Apple-style 3D MacBook showcase (R3F + GSAP)",
  "url": "https://github.com/WhiiteRose/Apple",
  "tags": ["apple", "3d", "smooth-scroll", "premium", "product"],
  "techniques": ["gsap-scrolltrigger", "r3f", "video-texture", "zustand", "tailwind-v4"],
  "stack": ["react-18", "vite", "three.js", "@react-three/fiber", "@react-three/drei", "gsap"],
  "bestForPrompts": ["apple-style 3D product page", "scroll-synced 3D video texture"],
  "license": "check-repo",
  "openSource": true
}
```

---

## Part E — UI Inspiration Sites Directory (browse & feed into the dataset)

These are live galleries where you can find exceptional UI to sample from. When you discover a standout site, add it to Part B with its stack and prompt tags so ui-forge's combinations keep improving.

| Site | What it gives you | Best for | Link |
|:---|:---|:---|:---|
| **Dribbble** (`dribbble.com/tags/ui`, `/tags/ui-design`, `/tags/ui-ux-design`) | 345k+ designer shots: interfaces, dashboards, mobile apps, landing pages, tags by style | Funky / bold / experimental UI, component-level inspiration (buttons, cards, modals) | https://dribbble.com/tags/ui |
| **Collect UI** (`collectui.com`) | 6,500+ curated entries from Dribbble, organized by interaction type (hero, onboarding, modal, navigation, dark mode, bento, 3D, liquid glass, scroll animation, etc.) | Pattern-level inspiration by UI component; daily curated feed | https://collectui.com |
| **Awwwards** (`cssdesignawards.com` / `awwwards.com`) | Award-winning websites judged by UI/UX experts; Sites of the Day; categories: Best Innovation, UI, UX | Cutting-edge, technically advanced, bold futuristic web design | https://www.cssdesignawards.com |
| **SiteInspire** (`siteinspire.com`) | Curated website showcase with filtering by style (typographic, minimal, editorial), type, subject, platform | Curated web design, typography, layout | https://www.siteinspire.com |
| **Landbook** (`land-book.com`) | Daily-curated website designs; browse by website/components/templates | Website layouts, landing pages, typography, colour combinations | https://land-book.com |
| **Mobbin** (`mobbin.com`) | Real mobile app screens + user flows from popular apps | Product experiences, onboarding, checkout, UX patterns | https://mobbin.com |
| **Pageflows** (`pageflows.com`) | Documented UX flows with videos showing real state-to-state interactions | Interaction flows, transitions, onboarding sequences | https://pageflows.com |
| **SaaSFrame** (`saasframe.io`) | SaaS landing pages, pricing pages, onboarding flows | SaaS marketing site structure | https://saasframe.io |
| **Really Good UX** (`reallygoodux.io`) | Inspiring UX across topics/products | UX patterns, product design | https://reallygoodux.io |
| **Behance** (`behance.net`) | Designer portfolios with detailed case studies showing process | Understanding design process, not just visuals | https://behance.net |
| **Pinterest** (`pinterest.com`) | Broad visual moodboarding across UI, 3D, typography, color | Moodboards, style exploration | https://pinterest.com |
| **Designspiration** (`designspiration.net`) | Visual design inspiration across disciplines | Broad creative research | https://designspiration.net |
| **Are.na** (`are.na`) | Connected research channels for design | Thematic research collections | https://are.na |
| **One Page Love** (`onepagelove.com`) | One-page website inspiration | Landing pages, single-page sites | https://onepagelove.com |
| **Lapa Ninja** (`lapa.ninja`) | Landing page designs updated daily | Landing page inspiration | https://lapa.ninja |
| **Godly** (`godly.website`) | Curated website design inspiration | General web design inspiration | https://godly.website |
| **CSS Design Awards** (`cssdesignawards.com`) | Daily/monthly/annual awards; elite judging panel | High-impact visuals, cutting-edge UX | https://www.cssdesignawards.com |
| **UI Design References** (`uidesign.refactoring.ui`) | Curated UI design references | UI design patterns | https://uidesign.refactoring.ui |
| **Mobbin** (web app patterns) | Web app design library from real SaaS apps | SaaS web UI | https://mobbin.com |

### How to feed a discovery into the dataset

When you find an exceptional site on any of these galleries, add a row to Part B:

```
| P-XX | **Site name** | Exceptional quality (one line) | Live URL | Open-source repo (if any) | Stack / techniques | Best sampled for prompts like… |
```

Then update Part C's Prompt → Reference Combination Matrix if it maps to a new intent. Finally, record the chosen references in the project's `design-contract.md` (Part 1, "References sampled").

---

## How this feeds ui-forge

1. **Phase 1 (Design Brief):** match prompt → Part C matrix → select references from Part B + assets from Part A → write `design-contract.md` (aesthetic anchor, palette, typography, motion primitives, 3D models).
2. **Phase 2 (Subagents):** `ui-forge-foundation` scaffolds tokens/motion (Lenis, GSAP, Motion); `ui-forge-feature` builds pages + Three.js/R3F scenes using the sampled models & techniques.
3. **Phase 3 (QA):** `browser` subagent checks 0 console errors, broken asset requests, and that motion/3D matches the selected references at desktop + narrow widths.

**Keep this dataset additive:** whenever you find a new exceptional site or open-source 3D repo, add it here with its stack and prompt tags so ui-forge keeps getting better combinations.


--- Auto-discovered candidates (2026-12-06) ---
0 | Collect UI | CollectUI - Daily Design Inspiration | https://collectui.com | check-repo | cssdesignawards|dribbble|collectui | award-winning / curated UI site | Collect UI-style landing page, curated web inspiration | 2026-12-06 | false
0 | Landbook | Landbook - website design inspiration gallery | https://land-book.com | check-repo | cssdesignawards|dribbble|collectui | award-winning / curated UI site | Landbook-style landing page, curated web inspiration | 2026-12-06 | false

