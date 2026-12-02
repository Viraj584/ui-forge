export type ResourceCategory =
  | 'component-libraries'
  | 'icons'
  | 'fonts'
  | 'css-styling'
  | 'animation'
  | 'ai-tools'
  | 'design-tools'
  | 'color-palettes'

export type Resource = {
  id: string
  name: string
  tagline: string
  description: string
  category: ResourceCategory
  url: string
  source: 'github' | 'web' | 'both'
  license: string
  cost: 'free' | 'freemium' | 'paid'
  tags: string[]
}

/**
 * Free and open-source resources for building user interfaces.
 * Every entry is a real, publicly available project or service.
 * URLs point to the project home / GitHub repo.
 */
export const RESOURCES: Resource[] = [
  // ── Component libraries ──────────────────────────────────────────────
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    tagline: 'Copy-and-paste React components, Tailwind + Radix',
    description:
      'A collection of accessible, reusable components you copy directly into your project. Built on Tailwind CSS and Radix UI primitives, fully configurable via tailwind.config.js. No npm install of a component package — you own the code.',
    category: 'component-libraries',
    url: 'https://ui.shadcn.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'tailwind', 'radix', 'accessible', 'copy-paste', 'components'],
  },
  {
    id: 'radix-ui',
    name: 'Radix UI Primitives',
    tagline: 'Headless, accessible UI primitives for React',
    description:
      'Unstyled, fully accessible components (dialogs, popovers, tabs, accordions, etc.) that you style yourself. The foundation behind shadcn/ui and many design systems.',
    category: 'component-libraries',
    url: 'https://www.radix-ui.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'headless', 'accessibility', 'primitives', 'unstyled'],
  },
  {
    id: 'mantine',
    name: 'Mantine',
    tagline: 'Full-featured React component library',
    description:
      'Over 100 customizable components and 50 hooks with built-in theming, forms, notifications, and a rich ecosystem. Batteries-included but modular.',
    category: 'component-libraries',
    url: 'https://mantine.dev',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'components', 'theming', 'hooks', 'forms'],
  },
  {
    id: 'chakra-ui',
    name: 'Chakra UI',
    tagline: 'Simple, modular, accessible React components',
    description:
      'A popular component library with strict accessibility, easy theming via theme UI, and a strong focus on developer experience and design-system consistency.',
    category: 'component-libraries',
    url: 'https://chakra-ui.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'accessible', 'theming', 'modular'],
  },
  {
    id: 'headless-ui',
    name: 'Headless UI',
    tagline: 'Unstyled accessible components from Tailwind Labs',
    description:
      'Completely unstyled, fully accessible React components (Dialog, Popover, Switch, Tabs) designed to pair with Tailwind CSS.',
    category: 'component-libraries',
    url: 'https://headlessui.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'tailwind', 'headless', 'accessibility'],
  },
  {
    id: 'mui',
    name: 'MUI (Material UI)',
    tagline: 'React components implementing Google Material Design',
    description:
      'One of the most widely used React component libraries, with a complete Material Design implementation, theming, and a large ecosystem of templates.',
    category: 'component-libraries',
    url: 'https://mui.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'material-design', 'components', 'ecosystem'],
  },
  {
    id: 'ant-design',
    name: 'Ant Design',
    tagline: 'Enterprise-class React UI component library',
    description:
      'A comprehensive design system and component library geared toward enterprise applications, with strong internationalization and a pro-table ecosystem.',
    category: 'component-libraries',
    url: 'https://ant.design',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'enterprise', 'components', 'i18n'],
  },
  {
    id: 'primereact',
    name: 'PrimeReact',
    tagline: 'Open-source React UI component suite',
    description:
      'A rich set of React components with multiple theme options (Material, Bootstrap, Tailwind), data tables, charts, and templates.',
    category: 'component-libraries',
    url: 'https://primereact.org',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'components', 'themes', 'data-table'],
  },
  {
    id: 'aceternity-ui',
    name: 'Aceternity UI',
    tagline: 'Copy-and-paste React components with motion',
    description:
      'Production-ready, animated React components (marquees, hero sections, UI kits) built with Tailwind and Framer Motion, ready to drop into landing pages.',
    category: 'component-libraries',
    url: 'https://ui.aceternity.com',
    source: 'github',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'tailwind', 'framer-motion', 'animated', 'landing-page'],
  },
  {
    id: 'react-spectrum',
    name: 'React Spectrum',
    tagline: 'Adobe\'s accessible React component libraries',
    description:
      'Adobe\'s collection of libraries (React Aria, React Stately, React Native Aria) for building accessible, adaptive user experiences across web and native.',
    category: 'component-libraries',
    url: 'https://react-spectrum.adobe.com',
    source: 'both',
    license: 'Apache-2.0',
    cost: 'free',
    tags: ['react', 'adobe', 'accessibility', 'aria', 'adaptive'],
  },

  // ── Icons ────────────────────────────────────────────────────────────
  {
    id: 'lucide',
    name: 'Lucide',
    tagline: 'Clean, consistent open-source icon set',
    description:
      'A community-maintained fork of Feather Icons with hundreds of clean, stroke-based SVG icons, tree-shakeable and ready for React, Vue, and web.',
    category: 'icons',
    url: 'https://lucide.dev',
    source: 'both',
    license: 'ISC',
    cost: 'free',
    tags: ['svg', 'react', 'clean', 'tree-shakeable', 'community'],
  },
  {
    id: 'tabler-icons',
    name: 'Tabler Icons',
    tagline: 'Over 5,000 customizable MIT icons',
    description:
      'A large, carefully designed open-source icon set with multiple stroke widths, available as SVG, webfont, React, Vue, Figma, and more.',
    category: 'icons',
    url: 'https://tabler-icons.io',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['svg', 'react', 'webfont', 'figma', 'large-set'],
  },
  {
    id: 'phosphor-icons',
    name: 'Phosphor Icons',
    tagline: 'Flexible icon family for interfaces and presentations',
    description:
      'A versatile icon family with six coordinated weights (thin to duotone), ideal for diagrams, UI, and presentations. Publishes @phosphor-icons/web.',
    category: 'icons',
    url: 'https://phosphoricons.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['svg', 'weights', 'diagrams', 'web-component'],
  },
  {
    id: 'heroicons',
    name: 'Heroicons',
    tagline: 'Hand-crafted SVG icons by Tailwind Labs',
    description:
      'Beautiful, hand-crafted SVG icons designed to pair with Tailwind UI, available in outline and solid styles for free.',
    category: 'icons',
    url: 'https://heroicons.com',
    source: 'github',
    license: 'MIT',
    cost: 'free',
    tags: ['svg', 'tailwind', 'outline', 'solid'],
  },
  {
    id: 'remix-icon',
    name: 'Remix Icon',
    tagline: 'Open-source neutral icon system',
    description:
      'A neutral, open-source icon system with over 2,500 icons optimized for interface design, available as SVG and webfont under Apache 2.0.',
    category: 'icons',
    url: 'https://remixicon.com',
    source: 'both',
    license: 'Apache-2.0',
    cost: 'free',
    tags: ['svg', 'neutral', 'webfont', 'apache'],
  },
  {
    id: 'fontawesome-free',
    name: 'Font Awesome Free',
    tagline: 'The classic web icon toolkit (free tier)',
    description:
      'The most widely used icon set on the web. The free tier includes hundreds of icons as SVG or web fonts; Pro requires a subscription.',
    category: 'icons',
    url: 'https://fontawesome.com',
    source: 'web',
    license: 'CC BY 4.0 / Free license',
    cost: 'freemium',
    tags: ['svg', 'webfont', 'classic'],
  },

  // ── Fonts ────────────────────────────────────────────────────────────
  {
    id: 'inter',
    name: 'Inter',
    tagline: 'Typeface designed for computer screens',
    description:
      'A highly legible open-source font optimized for user interfaces, with excellent small-size rendering and a large character set. Default choice for many modern apps.',
    category: 'fonts',
    url: 'https://rsms.me/inter',
    source: 'both',
    license: 'SIL OFL',
    cost: 'free',
    tags: ['ui', 'legible', 'google-fonts', 'variable'],
  },
  {
    id: 'jetbrains-mono',
    name: 'JetBrains Mono',
    tagline: 'Free monospace font for developers',
    description:
      'A clear, readable monospace font designed for code, with programming ligatures and multiple weights. Great for code editors and terminals.',
    category: 'fonts',
    url: 'https://www.jetbrains.com/lp/mono',
    source: 'both',
    license: 'SIL OFL',
    cost: 'free',
    tags: ['monospace', 'code', 'ligatures', 'developer'],
  },
  {
    id: 'geist',
    name: 'Geist',
    tagline: 'Vercel\'s sans and mono typefaces',
    description:
      'Geist Sans and Geist Mono, designed by Vercel, clean and modern for UI and code. Open-source and used across Vercel\'s own products.',
    category: 'fonts',
    url: 'https://vercel.com/font',
    source: 'both',
    license: 'SIL OFL',
    cost: 'free',
    tags: ['sans', 'mono', 'vercel', 'modern'],
  },
  {
    id: 'atkinson-hyperlegible',
    name: 'Atkinson Hyperlegible',
    tagline: 'Font designed for readability',
    description:
      'Created by the Braille Institute to maximize legibility for readers with low vision; letterforms are distinctly different to avoid confusion.',
    category: 'fonts',
    url: 'https://brailleinstitute.org/freefont',
    source: 'web',
    license: 'SIL OFL',
    cost: 'free',
    tags: ['accessibility', 'legibility', 'low-vision'],
  },
  {
    id: 'google-fonts',
    name: 'Google Fonts',
    tagline: 'Hundreds of free, open-source font families',
    description:
      'The largest catalog of free web fonts, easy to embed via CSS or the Fontsource npm packages. All fonts are open-source and free to use.',
    category: 'fonts',
    url: 'https://fonts.google.com',
    source: 'web',
    license: 'SIL OFL / Apache',
    cost: 'free',
    tags: ['catalog', 'webfont', 'open-source', 'embed'],
  },

  // ── CSS / Styling ────────────────────────────────────────────────────
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    tagline: 'Utility-first CSS framework',
    description:
      'The most popular utility-first CSS framework. Rapidly build custom designs without leaving your HTML, with a powerful JIT compiler and plugin ecosystem.',
    category: 'css-styling',
    url: 'https://tailwindcss.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['utility-first', 'css', 'jit', 'plugins'],
  },
  {
    id: 'unocss',
    name: 'UnoCSS',
    tagline: 'Instant on-demand atomic CSS engine',
    description:
      'A highly configurable, performant atomic CSS engine with presets for Tailwind, Windi, and more. Works with any framework or vanilla HTML.',
    category: 'css-styling',
    url: 'https://unocss.dev',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['atomic', 'on-demand', 'presets', 'framework-agnostic'],
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    tagline: 'The world\'s most popular front-end component library',
    description:
      'A battle-tested HTML, CSS, and JS framework with a grid system, prebuilt components, and utilities. Fast for prototypes and admin dashboards.',
    category: 'css-styling',
    url: 'https://getbootstrap.com',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['css', 'js', 'grid', 'components', 'prototype'],
  },

  // ── Animation ────────────────────────────────────────────────────────
  {
    id: 'anime-js',
    name: 'Anime.js',
    tagline: 'Lightweight JavaScript animation engine',
    description:
      'A lightweight JavaScript animation library (v5) that animates CSS properties, SVG, DOM attributes, HTML, WebGL, WebGPU, and Canvas2D objects via ES modules. It includes timeline sequencing, staggers, draggable interactions, scroll triggers, and a visual editor.',
    category: 'animation',
    url: 'https://animejs.com',
    source: 'github',
    license: 'MIT',
    cost: 'free',
    tags: ['javascript', 'animation', 'timeline', 'svg', 'canvas'],
  },
  {
    id: 'framer-motion',
    name: 'Framer Motion',
    tagline: 'Production-ready motion library for React',
    description:
      'Declarative animations and gestures for React with layout transitions, scroll-driven animations, and AnimatePresence for mount/unmount choreography.',
    category: 'animation',
    url: 'https://www.framer.com/motion',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'animation', 'gestures', 'layout-transitions'],
  },
  {
    id: 'motion',
    name: 'Motion',
    tagline: 'Animation library for JS, React, and Vue',
    description:
      'The successor to Framer Motion, combining a JavaScript spring engine with native Web Animations API acceleration for layout transitions and gestures.',
    category: 'animation',
    url: 'https://motion.dev',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'vue', 'spring-physics', 'scroll-linked'],
  },
  {
    id: 'gsap',
    name: 'GSAP',
    tagline: 'Professional-grade JavaScript animation',
    description:
      'A high-performance animation library for timelines, scroll triggers (ScrollTrigger), and complex sequences. Core is free; club plugins are paid.',
    category: 'animation',
    url: 'https://gsap.com',
    source: 'github',
    license: 'MIT',
    cost: 'freemium',
    tags: ['timeline', 'scrolltrigger', 'performance', 'javascript'],
  },
  {
    id: 'react-spring',
    name: 'React Spring',
    tagline: 'Spring-physics based animation for React',
    description:
      'A spring-physics animation library from pmndrs that feels natural, with hooks for useSpring, useTransition, and useTrail.',
    category: 'animation',
    url: 'https://www.react-spring.io',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['react', 'spring-physics', 'hooks', 'natural'],
  },

  // ── AI tools ─────────────────────────────────────────────────────────
  {
    id: 'v0',
    name: 'v0 by Vercel',
    tagline: 'AI-generated React + Tailwind UIs from prompts',
    description:
      'Generate production-quality React and Tailwind code from a text prompt or image, then iterate and copy the result. Free tier available.',
    category: 'ai-tools',
    url: 'https://v0.dev',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['ai', 'react', 'tailwind', 'text-to-ui', 'image-to-ui'],
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new by StackBlitz',
    tagline: 'AI full-stack app generator in the browser',
    description:
      'Prompt-to-production full-stack web apps entirely in the browser, with Node.js and npm support. Generate, edit, and deploy UI-heavy apps.',
    category: 'ai-tools',
    url: 'https://bolt.new',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['ai', 'full-stack', 'browser', 'deploy'],
  },
  {
    id: 'lovable',
    name: 'Lovable',
    tagline: 'AI software engineer that builds full-stack apps',
    description:
      'Describe an app in plain English and get a working full-stack React + Supabase application you can edit, sync to GitHub, and deploy.',
    category: 'ai-tools',
    url: 'https://lovable.dev',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['ai', 'react', 'supabase', 'github', 'full-stack'],
  },
  {
    id: 'vercel-ai-sdk',
    name: 'Vercel AI SDK',
    tagline: 'TypeScript toolkit for AI-powered UIs',
    description:
      'Open-source SDK for building AI-generated and AI-driven user interfaces with streaming, tool use, and framework adapters for React, Next.js, and more.',
    category: 'ai-tools',
    url: 'https://sdk.vercel.ai',
    source: 'both',
    license: 'MIT',
    cost: 'free',
    tags: ['typescript', 'streaming', 'react', 'nextjs', 'tool-use'],
  },
  {
    id: 'cursor',
    name: 'Cursor',
    tagline: 'AI-first code editor for building software',
    description:
      'An AI-native fork of VS Code that understands your codebase, generates and edits UI code, and ships with Composer for multi-file changes. Free tier available.',
    category: 'ai-tools',
    url: 'https://cursor.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['ide', 'ai', 'vscode', 'composer'],
  },

  // ── Design tools ─────────────────────────────────────────────────────
  {
    id: 'figma',
    name: 'Figma',
    tagline: 'Interface design and prototyping (free starter)',
    description:
      'The leading collaborative design tool for UI, with auto-layout, components, and a massive plugin/community ecosystem. Free for individuals.',
    category: 'design-tools',
    url: 'https://figma.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['design', 'prototyping', 'collaborative', 'plugins'],
  },
  {
    id: 'penpot',
    name: 'Penpot',
    tagline: 'Open-source design and prototyping platform',
    description:
      'The first open-source design tool based on open web standards (SVG/CSS), built for collaboration between designers and developers. Self-hostable.',
    category: 'design-tools',
    url: 'https://penpot.app',
    source: 'both',
    license: 'Apache-2.0 / MPL-2.0',
    cost: 'free',
    tags: ['open-source', 'svg', 'css', 'self-hosted', 'design-to-code'],
  },
  {
    id: 'penpot-github',
    name: 'Penpot (GitHub)',
    tagline: 'Open-source design platform source',
    description: 'Penpot source repository for self-hosting and contributing.',
    category: 'design-tools',
    url: 'https://github.com/penpot/penpot',
    source: 'github',
    license: 'Apache-2.0 / MPL-2.0',
    cost: 'free',
    tags: ['github', 'self-hosted', 'open-source'],
  },

  // ── Color & palettes ─────────────────────────────────────────────────
  {
    id: 'coolors',
    name: 'Coolors',
    tagline: 'Super fast color palettes generator',
    description:
      'Generate, save, and share color palettes in seconds. Great for finding accessible color combinations for UI projects.',
    category: 'color-palettes',
    url: 'https://coolors.co',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['palette', 'generator', 'accessibility'],
  },
  {
    id: 'adobe-color',
    name: 'Adobe Color',
    tagline: 'Create color themes and palettes',
    description:
      'Adobe\'s color wheel for creating harmonious color themes, extracting palettes from images, and checking contrast for accessibility.',
    category: 'color-palettes',
    url: 'https://color.adobe.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['color-wheel', 'extract', 'contrast', 'themes'],
  },

  // ── Design & planning tools ────────────────────────────────────────────
  {
    id: 'excalidraw',
    name: 'Excalidraw',
    tagline: 'Open-source virtual whiteboard for sketching',
    description:
      'A hand-drawn style collaborative whiteboard for wireframes, flowcharts, and UI sketches. Fully open-source, end-to-end encrypted, with no account required to start drawing.',
    category: 'design-tools',
    url: 'https://excalidraw.com',
    source: 'github',
    license: 'MIT',
    cost: 'free',
    tags: ['whiteboard', 'wireframe', 'sketch', 'collaborative', 'open-source'],
  },
  {
    id: 'diagrams-net',
    name: 'diagrams.net (draw.io)',
    tagline: 'Free open-source diagramming',
    description:
      'Open-source diagramming for flowcharts, sitemaps, wireframes, and system architecture. Stores files locally or to Google Drive, OneDrive, and GitHub. No account required.',
    category: 'design-tools',
    url: 'https://app.diagrams.net',
    source: 'github',
    license: 'Apache-2.0',
    cost: 'free',
    tags: ['diagrams', 'flowchart', 'sitemap', 'open-source'],
  },
  {
    id: 'miro',
    name: 'Miro',
    tagline: 'Online collaborative whiteboard',
    description:
      'An infinite canvas for planning user flows, wireframes, and workshops with sticky notes, shapes, and templates. Free for small teams; paid plans for larger workspaces.',
    category: 'design-tools',
    url: 'https://miro.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['whiteboard', 'planning', 'workshop', 'templates'],
  },
  {
    id: 'lucidchart',
    name: 'Lucidchart',
    tagline: 'Intelligent diagramming application',
    description:
      'Cloud-based diagramming for flowcharts, UML, sitemaps, and wireframes with real-time collaboration and integrations across Google Workspace, Microsoft, and Atlassian.',
    category: 'design-tools',
    url: 'https://www.lucidchart.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['diagrams', 'uml', 'sitemap', 'collaboration'],
  },
  {
    id: 'whimsical',
    name: 'Whimsical',
    tagline: 'Wireframes, flowcharts, and sticky notes',
    description:
      'A fast workspace for wireframes, flowcharts, mind maps, and sticky notes built for product teams. Includes a component library and templates for quick UI planning.',
    category: 'design-tools',
    url: 'https://whimsical.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['wireframe', 'flowchart', 'mind-map', 'product'],
  },
  {
    id: 'figjam',
    name: 'FigJam',
    tagline: 'Figma\'s online whiteboard for teams',
    description:
      'Figma\'s collaborative whiteboard for brainstorming, user-flow mapping, and planning, with stamps, stickers, and timer widgets. Works alongside Figma designs.',
    category: 'design-tools',
    url: 'https://www.figma.com/figjam',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['whiteboard', 'figma', 'brainstorm', 'user-flow'],
  },
  {
    id: 'wireframe-cc',
    name: 'Wireframe.cc',
    tagline: 'Simple, no-fuss wireframing',
    description:
      'A minimal browser-based wireframe tool with a constrained palette, ideal for quick low-fidelity page layouts. No account needed for basic use.',
    category: 'design-tools',
    url: 'https://wireframe.cc',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['wireframe', 'low-fidelity', 'browser'],
  },
  {
    id: 'framer',
    name: 'Framer',
    tagline: 'Design and publish sites visually',
    description:
      'A visual site builder that designs and publishes production websites. Combines a design canvas with responsive layouts, CMS, and deployment. Free tier for hobby sites.',
    category: 'design-tools',
    url: 'https://www.framer.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['design', 'publish', 'responsive', 'cms'],
  },
  {
    id: 'webflow',
    name: 'Webflow',
    tagline: 'No-code visual web development',
    description:
      'A visual development platform for designing, building, and launching responsive websites without writing code. Includes hosting and a CMS.',
    category: 'design-tools',
    url: 'https://webflow.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['no-code', 'responsive', 'hosting', 'cms'],
  },
  {
    id: 'spline',
    name: 'Spline',
    tagline: '3D design for the web',
    description:
      'A browser-based 3D design tool for creating interactive 3D scenes, objects, and animations that export to the web. Free tier available.',
    category: 'design-tools',
    url: 'https://spline.design',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['3d', 'interactive', 'web', 'animation'],
  },
  {
    id: 'rive',
    name: 'Rive',
    tagline: 'Real-time interactive animation',
    description:
      'A tool for designing interactive animations that run in apps and websites, with state machines and runtime SDKs for React, web, iOS, and Android. Free tier available.',
    category: 'animation',
    url: 'https://rive.app',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['animation', 'interactive', 'react', 'runtime'],
  },
  {
    id: 'lottiefiles',
    name: 'LottieFiles',
    tagline: 'Lottie animation platform',
    description:
      'A platform to create, edit, test, and ship Lottie animations. Includes a free library of animations and plugins for Figma, After Effects, and the web.',
    category: 'animation',
    url: 'https://lottiefiles.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['lottie', 'animation', 'figma', 'after-effects'],
  },
  {
    id: 'mobbin',
    name: 'Mobbin',
    tagline: 'Mobile and web design inspiration',
    description:
      'A library of real mobile and web app screens and user flows from popular products, organized by category and flow. Great for UI pattern research.',
    category: 'design-tools',
    url: 'https://mobbin.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'freemium',
    tags: ['inspiration', 'user-flows', 'mobile', 'web'],
  },
  {
    id: 'siteinspire',
    name: 'SiteInspire',
    tagline: 'Web design inspiration gallery',
    description:
      'A curated gallery of web design organized by style, type, and subject. Useful for discovering layout trends and UI patterns across industries.',
    category: 'design-tools',
    url: 'https://www.siteinspire.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['inspiration', 'gallery', 'layout', 'patterns'],
  },
  {
    id: 'dribbble',
    name: 'Dribbble',
    tagline: 'Design inspiration and community',
    description:
      'A community where designers share work-in-progress shots and finished UI designs. Browse for inspiration on color, typography, and layout patterns.',
    category: 'design-tools',
    url: 'https://dribbble.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['inspiration', 'community', 'ui-patterns'],
  },
  {
    id: 'behance',
    name: 'Behance',
    tagline: 'Adobe\'s creative portfolio platform',
    description:
      'Adobe\'s platform for showcasing and discovering creative work, including UI/UX case studies, branding, and product design portfolios.',
    category: 'design-tools',
    url: 'https://www.behance.net',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['inspiration', 'case-studies', 'portfolio'],
  },
  {
    id: 'fontpair',
    name: 'Fontpair',
    tagline: 'Google Font pairings for design',
    description:
      'A curated collection of Google Font pairings to help choose complementary heading and body fonts for UI projects.',
    category: 'fonts',
    url: 'https://fontpair.co',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['fonts', 'pairing', 'typography', 'google-fonts'],
  },
  {
    id: 'ui-gradients',
    name: 'UI Gradients',
    tagline: 'Beautiful color gradients for design',
    description:
      'A curated collection of beautiful color gradients with copyable CSS, useful for backgrounds, buttons, and UI accents.',
    category: 'color-palettes',
    url: 'https://uigradients.com',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['gradients', 'css', 'background', 'accents'],
  },
  {
    id: 'uxtools',
    name: 'uxtools.co',
    tagline: 'Annual survey of UX design tools',
    description:
      'A community-run survey of the tools UX designers actually use, covering design, prototyping, research, and handoff. Helpful for choosing a stack.',
    category: 'design-tools',
    url: 'https://uxtools.co',
    source: 'web',
    license: 'Proprietary',
    cost: 'free',
    tags: ['survey', 'ux', 'research', 'handoff'],
  },
]
