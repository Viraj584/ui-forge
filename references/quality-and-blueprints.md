# Anti-AI-Slop Craft Rubric & 2D/3D UI Blueprints

Use this rubric during Design Direction (Phase 1) and Visual QA (Phase 3) to guarantee the UI feels authored by a top design studio rather than generated from a generic template.

---

## 1. Anti-AI-Slop Checklist (Hard Rules)

- **No Generic Purple/Neon Slop**: Avoid default violet-to-cyan gradients, glowing neon drop-shadows on every card, and washed-out glassmorphism blobs. Use intentional, domain-authentic palettes (e.g., matte obsidian + volt lime for athletics; sumi ink + washi ivory + vermilion for editorial/manga; warm alabaster + ink + copper for tools).
- **Real Contrast & Surface Stepping**: Separate ground, card, and interactive surfaces with crisp `1px` hairline borders and deliberate tonal steps rather than muddy shadows. Ensure fixed headers and bottom bars have theme-aware gradient fade masks or adequate scroll padding (`pb-32` on mobile docks) so scrolled content never collides with HUD chrome.
- **Typographic Discipline**: Pair a purposeful display font with a legible UI sans and a tabular monospace (`font-variant-numeric: tabular-nums`) for all timers, weights, percentages, and coordinates.
- **Every Control Must Work**: Zero decorative/dead buttons, fake charts, or placeholder lorem ipsum. Filters must filter, sliders must animate live state, modals must calculate/persist in state, and hover targets must show real telemetry.
- **No External Asset Fragility**: Prefer procedural `<Lightformer>` studio environments over external `.hdr` CDNs, and bundle local optimized `.glb` assets under `public/models/` with proper license attribution.
- **Above-the-Fold Composition**: On standard laptop viewports (`1280×800` / `1440×900`), the hero title, visual focal point, and primary CTA must fit cleanly without crowding or overlap.

---

## 2. Proven UI Forge Architectural Blueprints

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
