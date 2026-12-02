export interface BlueprintLayer {
  step: string
  title: string
  tools: string[]
  summary: string
}

export interface UIBlueprint {
  id: string
  badge: string
  title: string
  subtitle: string
  inspiration: string
  referenceUrl: string
  referenceLabel: string
  palette: Array<{ name: string; hex: string }>
  installCmd: string
  highlights: string[]
  layers: BlueprintLayer[]
  promptSpec: string
}

export const BLUEPRINTS: UIBlueprint[] = [
  {
    id: 'vagabond-3d-ui',
    badge: 'BLUEPRINT 01 · LIVE DEMO',
    title: 'Vagabond — Ink & Steel 3D Narrative',
    subtitle:
      'A 5-page real-time 3D WebGL storytelling architecture combining Takehiko Inoue’s colored manga aesthetics with Lusion-grade scroll choreography.',
    inspiration: 'Vagabond Manga × Lusion.co',
    referenceUrl: 'https://viraj584.github.io/3d-ui-demo/',
    referenceLabel: 'Open Live 3D Demo',
    palette: [
      { name: 'Sumi Obsidian', hex: '#0A0908' },
      { name: 'Washi Paper', hex: '#F2ECE1' },
      { name: 'Hanko Vermilion', hex: '#B82925' },
      { name: 'Aged Brass', hex: '#C8A86B' },
      { name: 'Blue Damascus', hex: '#2B5282' },
    ],
    installCmd:
      'npm install three @react-three/fiber @react-three/drei gsap lenis lucide-react',
    highlights: [
      'Single persistent 3D WebGL canvas across 5 hash-routed sub-pages (Home, Chronicle, Blade Forge, Duels, Philosophy)',
      'Procedural 6-facet Shinogi-zukuri Blue Damascus steel katana with circular sori-arc Iaidō unsheathing (zero clipping)',
      '5 real-time 3D elemental atmospheres (Earth, Water, Fire, Wind, Void) paired with 2D colored manga button art',
      'Diagonal katana-cut ink shutter transitions, interactive slash canvas with 3D recoil, and pure Web Audio SFX',
    ],
    layers: [
      {
        step: '01',
        title: 'Zero-Re-Render Mutable Motion Store',
        tools: ['Lenis', 'GSAP ScrollTrigger', 'Mutable Ref Store'],
        summary:
          'Sync Lenis inertia scroll progress, velocity, pointer NDC, active route, and slash impulses into a mutable store read inside useFrame at 60–120fps without React re-render lag.',
      },
      {
        step: '02',
        title: 'Custom GLSL Shaders & Procedural 3D Hero',
        tools: ['Three.js', 'React Three Fiber', 'GLSL FBM', 'CanvasTexture'],
        summary:
          'Pair a domain-warped Sumi-e ink ↔ Washi paper background shader, vertex-displaced silk ribbons, and 480 GPU particles with a procedurally textured 3D centerpiece.',
      },
      {
        step: '03',
        title: '2D Colored Manga UI & Editorial HUD',
        tools: ['Tailwind CSS v4', 'Custom SVG Manga Plates', 'Google Fonts'],
        summary:
          'Frame 3D scenes with restrained editorial typography (Shippori Mincho, Cormorant Garamond, JetBrains Mono), halftone manga button art, and gradient-masked fixed chrome.',
      },
      {
        step: '04',
        title: 'Sub-Page Transitions & Interactive Polish',
        tools: ['Clip-Path Shutters', 'Canvas 2D Slash Overlay', 'Web Audio API'],
        summary:
          'Use diagonal clip-path ink curtains between routes, a custom magnetic reticle cursor, Free 3D Orbit inspection mode, and synthesized wind/chime/slash audio.',
      },
    ],
    promptSpec: `Build a multi-page 3D WebGL storytelling website inspired by Vagabond manga & Lusion.co:
- Stack: React, TypeScript, Vite, Tailwind CSS v4, Three.js, @react-three/fiber, @react-three/drei, GSAP, Lenis, Lucide.
- Architecture: One persistent fixed WebGL canvas synced to Lenis scroll via a mutable ref store (zero React re-renders per frame).
- Shaders: Domain-warped Sumi-e ink background shader morphing smoothly to Washi rice-paper light mode (#0A0908 <-> #F2ECE1), vertex-displaced silk ribbons, and GPU particles.
- 3D Hero: Procedural 6-facet Blue Damascus steel katana with circular sori-arc Iaidō unsheathing and 5 selectable 3D elemental atmospheres (Earth, Water, Fire, Wind, Void).
- Sub-Pages: Home (5-chapter scroll), Chronicle (timeline), Blade Forge (Washi 3D studio + manual draw slider), Duels Gallery (2D colored manga panel cards + tactical drawer), Philosophy (Five Rings + Hanko Seal Studio).`,
  },
  {
    id: 'lusion-3d-blueprint',
    badge: 'BLUEPRINT 02 · STUDIO PATTERN',
    title: 'Lusion-Style Real-Time 3D Web Experience',
    subtitle:
      'The core creative-technology blueprint behind award-winning real-time 3D web studios: seamless DOM-to-WebGL sync, GPU physics, and masked scene transitions.',
    inspiration: 'Lusion.co Real-Time WebGL Pipeline',
    referenceUrl: 'https://lusion.co/',
    referenceLabel: 'Visit Lusion.co',
    palette: [
      { name: 'Void Carbon', hex: '#0D0D0F' },
      { name: 'Studio Ivory', hex: '#F4F4F0' },
      { name: 'Cobalt Signal', hex: '#2D5BFF' },
      { name: 'Ash Chrome', hex: '#8A8D98' },
      { name: 'Accent Crimson', hex: '#D93829' },
    ],
    installCmd:
      'npm install three @react-three/fiber @react-three/drei gsap lenis',
    highlights: [
      'Show-don’t-tell full-bleed real-time 3D canvas running at 60fps instead of heavy pre-rendered video loops',
      'Long-scrolling narrative synchronized smoothly with WebGL camera splines and vertex-shader deformations',
      'Seamless masked dark↔light scene transitions and multi-page case-study drawers without WebGL context resets',
      'Intentional micro-interactions: magnetic cursor reticles, live telemetry HUD, and tactile audio feedback',
    ],
    layers: [
      {
        step: '01',
        title: 'Scroll-Jacked / Inertia Camera Spline',
        tools: ['Lenis', 'Three.js Camera Rig', 'Exponential Damping'],
        summary:
          'Map normalized scroll progress (0..1) and scroll velocity into damped 3D camera keyframes and shader stretch uniforms so DOM text and 3D depth move as one unified object.',
      },
      {
        step: '02',
        title: 'GPU Vertex Cloth, Fluid & Particle Simulation',
        tools: ['GLSL Vertex Shaders', 'FBM Noise', 'Instanced / Points GPU'],
        summary:
          'Offload cloth waves, pointer repulsion, and particle turbulence onto the GPU via custom ShaderMaterials to preserve 60fps across laptops and mobile devices.',
      },
      {
        step: '03',
        title: 'Masked Scene Transitions & Theme Inversion',
        tools: ['GLSL Mix Uniforms', 'CSS Clip-Path', 'GSAP Timelines'],
        summary:
          'Avoid hard cuts by blending background shaders between dark obsidian and crisp gallery light mode while animating clip-path shutters across route changes.',
      },
      {
        step: '04',
        title: 'Editorial Typography & Interactive Case Studies',
        tools: ['Display Serif + Mono Telemetry', 'Magnetic Cursor', 'Orbit Mode'],
        summary:
          'Pair oversized display typography with minimal monospace telemetry, filterable project/case-study drawers, and an optional free-orbit 3D inspection mode.',
      },
    ],
    promptSpec: `Build a Lusion.co-inspired real-time 3D interactive web experience:
- Stack: React, TypeScript, Vite, Three.js, React Three Fiber, Custom GLSL, GSAP, Lenis, Tailwind CSS.
- Performance: Real-time procedural geometry and GPU vertex/fragment shaders targeting 60fps; mutable ref state for pointer and scroll velocity.
- Visual System: Full-bleed WebGL canvas bridged with editorial DOM typography, dark-to-light scroll-interpolated theme inversion, magnetic dual-layer cursor, and minimal HUD telemetry.
- Transitions: Clip-path shutter preloader and route transitions with persistent WebGL context across Home, Works/Gallery, Interactive 3D Studio, and About/Philosophy views.`,
  },
]
