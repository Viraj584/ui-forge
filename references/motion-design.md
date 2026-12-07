# UI Forge motion design effects, physics & choreography memory

## Overview & Quick Selection Rules

Record the effect ID, trigger, UI slot, and expected motion intent in the Interactive Surface Map of the [Design Contract](./design-contract.md). IDs and slugs are permanent lookup keys. Each recipe has one primary category, even when it can also serve another trigger/context.

- Pick **purposeful** motion: every animation must answer a question (where did it come from, what changed, what happened). Decorative loops are rare and must be clearly ambient.
- Prefer **compositor-friendly** properties: `transform`, `opacity`, and `clip-path` (with care). Avoid animating layout properties (`width`, `height`, `top`, `left`, `margin`) unless using FLIP/WAAPI-managed patterns (see `MD-15`, `MD-28`).
- Use the **Motion Physics & Timing Scale** below. Do not invent arbitrary durations or easing curves.
- Match motion energy to archetype (from [quality-and-blueprints.md](./quality-and-blueprints.md)): Premium/Editorial = restrained and precise; Funky/Athletic = snappier springs and bolder reveals; Lusion = cinematic, layered, often scroll-choreographed; SaaS = fast, subtle, clarity-first.
- Reserve heavy motion (particles, glitch, liquid filters, 3D tilt stacks) for key moments; keep **one hero motion effect** and **at most one or two micro/scroll effects per viewport** (see Anti-Slop Motion Budget).

## Motion Physics & Timing Scale

### Duration bands (use these defaults)

- **Micro**: `100–160ms` — hover/press feedback, focus rings, small toggles, subtle icon nudges.
- **UI state**: `200–280ms` — dropdowns, tooltips, tab switches, small reveals, ripple settle.
- **Layout / modal**: `300–420ms` — dialogs, drawers, accordions, shared-element container morphs, route curtains.
- **Cinematic scene**: `500–850ms` — hero entrances, shutter/scroll chapters, liquid/mask scene transitions.

### CSS easing presets (copy-pasteable)

Use these named curves consistently:

- `--ease-out-micro: cubic-bezier(0.2, 0, 0, 1);` (snappy exit)
- `--ease-out-ui: cubic-bezier(0.18, 0.8, 0.24, 1);` (default UI)
- `--ease-in-out-layout: cubic-bezier(0.4, 0, 0.2, 1);` (balanced)
- `--ease-emphasized: cubic-bezier(0.2, 0.9, 0.2, 1);` (hero emphasis)
- `--ease-anticipate: cubic-bezier(0.36, 0, 0.66, -0.56);` (windup pullback; use sparingly)

Example:
```css
:root {
  --ease-out-micro: cubic-bezier(0.2, 0, 0, 1);
  --ease-out-ui: cubic-bezier(0.18, 0.8, 0.24, 1);
  --ease-in-out-layout: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-emphasized: cubic-bezier(0.2, 0.9, 0.2, 1);
  --ease-anticipate: cubic-bezier(0.36, 0, 0.66, -0.56);
}
```

### Motion spring presets (Framer Motion / Motion for React)

Prefer spring physics for interactive and layout motion. Use these presets:

- **Micro spring**: `{ type: "spring", stiffness: 500, damping: 40, mass: 0.8 }`
- **UI spring**: `{ type: "spring", stiffness: 380, damping: 32, mass: 1 }`
- **Layout spring**: `{ type: "spring", stiffness: 280, damping: 26, mass: 1 }`
- **Bouncy (controlled)**: `{ type: "spring", stiffness: 420, damping: 18, mass: 1 }` (use only for playful archetypes; never for critical confirmations)

### Disney's 12 Principles adapted to UI

1. **Squash & Stretch** — subtle on buttons/cards (`scaleX/scaleY` micro ranges), never grotesque.
2. **Anticipation** — short windup before big moves (`MD-22`).
3. **Staging** — one focal motion at a time; dim/quieten background.
4. **Straight Ahead vs Pose-to-Pose** — use keyframes/poses for UI states; avoid noisy frame-by-frame jitter.
5. **Follow Through & Overlapping Action** — stagger related elements (`MD-23`), let shadows/overlays settle after main move.
6. **Slow In / Slow Out** — default to ease-out for entrances, ease-in-out for layout swaps.
7. **Arc** — prefer curved trajectories for hero elements (SVG/path or transform composition) over purely linear diagonals.
8. **Secondary Action** — pair primary motion with small supporting cues (glow, underline draw, shadow shift).
9. **Timing** — use duration bands above; faster = lighter, slower = heavier.
10. **Exaggeration** — restrained; amplify only for playful archetypes and key delight moments.
11. **Solid Drawing** — maintain depth cues (shadows, blur layers) consistent with lighting model.
12. **Appeal** — motion must feel intentional, smooth, and on-brand.

## Master Registry Table (MD-01..MD-34)
| ID | Slug | Name | Category | Trigger | Curve/Physics | Recommended Stack | Best Archetypes | Reduced-Motion Fallback |
|---|---|---|---|---|---|---|---|---|
| MD-01 | `zoom-through` | Zoom Through | Scene/Navigation | Entry or route change | Cinematic 500–850ms; ease `--ease-emphasized` or spring layout 280/26/1 | CSS transforms + WAAPI/GSAP; R3F camera dolly for 3D | Lusion, Premium Product Launch | Crossfade (opacity) to destination, no Z push |
| MD-02 | `pop-in` | Pop In | Micro/Entry | Entry or mount | 160–240ms; spring micro `{stiffness:500,damping:40,mass:0.8}` or `cubic-bezier(.2,1.4,.3,1)` overshoot | CSS/WAAPI or Motion | Funky, Athletic, Premium | Instant show (opacity 1), no scale |
| MD-03 | `liquid-transition` | Liquid Transition | Scene/Transition | Route/view change | 500–750ms; ease-in-out layout + SVG filter turbulence animated | SVG feTurbulence + feDisplacementMap + WAAPI/GSAP | Lusion, Funky | Simple crossfade |
| MD-04 | `count-up` | Count Up | Numeric/Data | Data change or entry | 400–700ms; ease-out `--ease-out-ui` or spring UI | WAAPI/JS (tabular nums) or NumberFlow-style | SaaS, Athletic, Premium | Show final value immediately |
| MD-05 | `particles` | Particles | Ambient/Celebration | Event or ambient | Emission bursts 200–400ms, decay eased; ambient drift low-rate | Canvas 2D or WebGL/points (R3F) | Funky, Lusion, Athletic | Static accent dots or none |
| MD-06 | `mask-transition` | Mask Transition | Scene/Transition | Route/view change | 300–500ms; `--ease-in-out-layout` | CSS `clip-path` + WAAPI/GSAP | Premium, Lusion, Editorial | Crossfade |
| MD-07 | `kinetic-typography` | Kinetic Typography | Typography Choreography | Entry/scroll/focus | Follows `text-animations.md` timing bands; coordinate with layout beats | DOM + WAAPI/Motion per TA recipes | All (match archetype) | Render final text, no motion (per TA fallbacks) |
| MD-08 | `shape-morph` | Shape Morph | Shape/Icon | State change | 240–360ms; `--ease-out-ui` or spring UI | SVG path morph (WAAPI/FLIP paths) or Motion `layout`/path | Funky, Lusion, SaaS | Instant shape swap |
| MD-09 | `parallax` | Parallax | Scroll | Scroll progress | Tie to scroll (rAF/throttled); small deltas, no layout shift | GSAP ScrollTrigger or CSS scroll-timeline (subtle) + transforms | Lusion, Premium, Editorial | No parallax offset (static layers) |
| MD-10 | `glitch` | Glitch | Editorial/Transition | Entry/event pulse | 120–220ms burst; stepped/keyframed slices | DOM layers + WAAPI (clip/translate) | Lusion, Funky | Single static layer |
| MD-11 | `burst` | Burst | Micro/Celebration | Action success | 220–360ms; ease-out, quick decay | CSS/WAAPI particles or SVG shards | Funky, Athletic | No burst (show success state) |
| MD-12 | `shape-transition` | Shape Transition | Layout/Shared Element | Route/state change | 300–420ms; spring layout or `--ease-in-out-layout` | Motion `layoutId`, View Transitions API, or FLIP | Premium, Lusion, SaaS | Instant layout swap / crossfade |
| MD-13 | `typewriter` | Typewriter | Typography/Data | Entry | 30–70ms per char; caret blink independent | DOM + WAAPI/JS (see TA-02) | SaaS, Editorial | Complete text immediately |
| MD-14 | `motion-trail` | Motion Trail | Pointer/Micro | Pointer or motion | Trail lifespan 120–280ms; ease-out fade | Canvas overlay or duplicated nodes with delayed transforms | Lusion, Funky | No trail |
| MD-15 | `flip` | Flip (FLIP + 3D) | Layout/Card | State/hover/route | Layout FLIP 240–360ms `--ease-out-ui`; 3D axis 320–480ms `--ease-emphasized` | WAAPI FLIP or Motion layout + CSS `rotateY/X` + `perspective` | Athletic, Premium, Lusion | Instant state change; 3D becomes flat swap |
| MD-16 | `liquid-motion` | Liquid Motion | Surface/Indicator | State change | 300–500ms; spring UI or viscous easing `cubic-bezier(.4,0,.2,1.2)` feel | Motion layout + rounded morph or SVG | Funky, SaaS, Premium | Instant move/resize |
| MD-17 | `line-draw` | Line Draw | SVG/Diagram | Entry or reveal | 500–900ms; `--ease-in-out-layout` | SVG `stroke-dasharray/offset` + WAAPI | Editorial, SaaS, Lusion | Fully drawn lines |
| MD-18 | `overshoot` | Overshoot | Micro/Physics | Hover/press/settle | 220–340ms; underdamped spring or `cubic-bezier(.22,1.45,.38,1)` | CSS/WAAPI or Motion spring | Athletic, Funky, Premium | Settle to final (no overshoot) |
| MD-19 | `light-sweep` | Light Sweep | Surface/Emphasis | Entry/hover | 600–900ms pass; ease-in-out | CSS gradient mask/`background-position` or pseudo-element + WAAPI | Premium, Editorial, SaaS | No sweep (static surface) |
| MD-20 | `impact-shakes` | Impact Shakes | Feedback/Error | Event (error/collision/drop) | 180–320ms; damped sine via keyframes (3–5 cycles) | WAAPI keyframes on `transform` | Athletic, SaaS (errors), Lusion | No shake (show error state statically) |
| MD-21 | `shared-element-view-transition` | Native View Transitions API Cross-Route Morph | Route/Scene | Route change (same-doc or supported MPA) | 240–420ms; `--ease-in-out-layout` | View Transitions API + CSS view-transition-name | Premium, Lusion, SaaS | Fallback to `MD-12`/crossfade |
| MD-22 | `anticipation-windup` | Pre-Action Anticipation Pullback | Micro/Choreography | Before primary action | 120–180ms windup + 200–320ms release | WAAPI/Motion sequence | Lusion, Athletic, Funky | Skip windup, play release only |
| MD-23 | `stagger-cascade` | Capped-Delay Grid/List Stagger Cascade | List/Entry | Entry or batch reveal | 40–80ms step, cap total ≤600ms; `--ease-out-ui` | WAAPI stagger or Motion `staggerChildren` | All archetypes | Show all immediately |
| MD-24 | `elastic-rubberband` | Boundary Resistance Rubber-Band Physics | Gesture/Scroll | Overscroll or drag boundary | Spring back 240–380ms; tension curve `cubic-bezier(.2,.8,.2,1)` | Pointer + transform with resistance formula; Motion dragConstraints | Athletic, Funky, Mobile-first | Hard stop (no elasticity) |
| MD-25 | `magnetic-pull` | Cursor Attraction Field on Primary Controls | Pointer/Micro | Pointer proximity | 120–200ms follow ease; reset 180–260ms | JS pointer tracking + `transform: translate()` (throttled) | Funky, Premium, Lusion | No movement (static control) |
| MD-26 | `scroll-velocity-skew` | Scroll-Velocity Coupled Tilt & Settle | Scroll | Scroll velocity | Immediate skew response; settle 180–260ms ease-out | rAF scroll velocity → `skewX/rotate` then spring settle | Athletic, Funky, Lusion | No skew |
| MD-27 | `skeleton-shimmer-settle` | Doherty-Threshold Skeleton-to-Content Crossfade | Loading | Data ready | Shimmer loop 1200–1800ms; settle crossfade 200–280ms | CSS shimmer gradient + opacity crossfade | SaaS, Premium, all | Static skeleton or instant content |
| MD-28 | `accordion-height-spring` | Jank-Free Grid/Spring Height Expansion | Layout/Disclosure | Toggle open/close | 280–420ms; spring layout or `--ease-in-out-layout` | CSS Grid `grid-template-rows: 0fr→1fr` + WAAPI fallback; Motion `layout` | SaaS, Editorial, Premium | Instant open/close |
| MD-29 | `focus-ring-glide` | Shared-Element Active Pill / Focus Ring Glide | Navigation/Focus | Active tab/route change | 200–300ms; spring UI or `--ease-out-ui` | Motion `layoutId` or FLIP on indicator | SaaS, Premium, Funky | Instant position jump |
| MD-30 | `radial-ripple-feedback` | Pointer-Origin Tactile Ripple Feedback | Micro/Feedback | Click/tap | 320–520ms; ease-out, fade to 0 | Pseudo-element or span + WAAPI scale/opacity | SaaS, Athletic, Funky | No ripple (rely on color/press state) |
| MD-31 | `parallax-card-tilt` | Pointer-Coupled 3D Tilt with Specular Tracking | Card/Pointer | Pointer move (hover) | 120–200ms tilt follow; reset 200–280ms | JS pointer → `rotateX/Y` + specular gradient position | Premium, Lusion, Athletic | No tilt (flat card) |
| MD-32 | `scroll-linked-progress` | CSS Scroll-Driven Progress Timeline | Scroll/Progress | Scroll progress | Driven by scroll timeline (no duration) | CSS `animation-timeline: scroll()` / view() | Editorial, Premium, SaaS docs | Static progress bar at 100% or hidden |
| MD-33 | `physics-drag-throw` | Inertia Momentum Flick & Snap-to-Target | Gesture/Carousel | Drag release | Momentum decay + snap 240–400ms spring | Pointer drag + velocity projection + spring snap (Motion/draggable) | Athletic, Funky, Lusion | Disable drag or instant snap |
| MD-34 | `breathing-idle-pulse` | Restrained Ambient Live-Status Pulse | Ambient/Status | Idle (continuous) | 1600–2800ms loop; ease-in-out, low amplitude | CSS animation or WAAPI loop (pause when offscreen) | SaaS, Premium, Athletic | Static dot/badge |

## Detailed Recipes

### MD-01 — Zoom Through (`zoom-through`)

**Intent:** Create a spatial “dive” through a focal subject into the next view/state. Use for hero transitions, route changes, or focus shifts where depth sells the narrative.

**When to use:** Lusion-style narratives, premium product launches, portfolio case transitions. Avoid for dense data tables or small inline UI.

**Snippet (CSS/WAAPI for DOM layers):**
```html
<div class="zt-stage" data-md="zoom-through">
  <div class="zt-layer zt-from">From view</div>
  <div class="zt-layer zt-to" aria-hidden="true">To view</div>
</div>
```
```css
.zt-stage { position: relative; overflow: hidden; perspective: 900px; }
.zt-layer { position: absolute; inset: 0; display: grid; place-items: center; will-change: transform, opacity; }
.zt-to { opacity: 0; transform: translateZ(-200px) scale(0.9); }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playZoomThrough(fromEl, toEl) {
  if (reduce.matches) {
    fromEl.style.display = "none";
    toEl.style.opacity = "1";
    toEl.style.transform = "none";
    return;
  }
  const t = 650; // cinematic band
  fromEl.animate(
    [{ transform: "translateZ(0) scale(1)", opacity: 1 }, { transform: "translateZ(220px) scale(1.08)", opacity: 0 }],
    { duration: t, easing: "cubic-bezier(0.2, 0.9, 0.2, 1)", fill: "forwards" }
  );
  toEl.animate(
    [{ transform: "translateZ(-240px) scale(0.92)", opacity: 0 }, { transform: "translateZ(0) scale(1)", opacity: 1 }],
    { duration: t, easing: "cubic-bezier(0.2, 0.9, 0.2, 1)", fill: "forwards" }
  );
}
```

**Reduced-motion fallback:** Crossfade only (`opacity` 0→1), no Z translation/scale push.

**Notes:** For true 3D scenes, prefer a R3F camera dolly + fog/DOF cues over DOM scaling. Keep motion budgeted (one per viewport transition).

### MD-02 — Pop In (`pop-in`)

**Intent:** Crisp micro-entrance for cards, badges, toasts, or icons: quick scale + fade with a controlled settle.

**When to use:** Entry of UI elements, success chips, feature callouts. Avoid stacking many pops at once without stagger (use `MD-23`).

**Snippet (CSS/WAAPI):**
```html
<div class="pop-in" data-md="pop-in">New</div>
```
```css
.pop-in { display: inline-flex; will-change: transform, opacity; }
@keyframes pop-in-kf {
  0% { opacity: 0; transform: scale(0.92); }
  70% { opacity: 1; transform: scale(1.03); }
  100% { opacity: 1; transform: scale(1); }
}
.pop-in[data-play="true"] { animation: pop-in-kf 200ms cubic-bezier(0.2, 1.4, 0.3, 1) both; }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playPop(el) {
  if (reduce.matches) { el.style.opacity = "1"; el.style.transform = "none"; return; }
  el.animate(
    [{ opacity: 0, transform: "scale(0.92)" }, { opacity: 1, transform: "scale(1.03)", offset: 0.7 }, { opacity: 1, transform: "scale(1)" }],
    { duration: 200, easing: "cubic-bezier(0.2, 1.4, 0.3, 1)", fill: "both" }
  );
}
```

**Reduced-motion fallback:** Instant show (`opacity: 1`, no scale).

**Notes:** Keep overshoot small (≤1.04). For lists, pair with `MD-23` and cap total stagger.

### MD-03 — Liquid Transition (`liquid-transition`)

**Intent:** Organic, viscous state/view transition using SVG displacement or morphing liquid surfaces.

**When to use:** Bold hero/section transitions (Lusion/Funky). Use sparingly due to paint cost.

**Snippet (SVG filter + WAAPI):**
```html
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <filter id="liquidFilter">
    <feTurbulence id="turb" type="fractalNoise" baseFrequency="0.01" numOctaves="2" seed="2"/>
    <feDisplacementMap id="disp" in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</svg>
<div class="liquid-wrap" style="filter:url(#liquidFilter)">
  <div class="panel-a">A</div>
  <div class="panel-b" style="opacity:0">B</div>
</div>
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
async function liquidSwap(panelA, panelB, turbEl, dispEl) {
  if (reduce.matches) { panelA.style.opacity = "0"; panelB.style.opacity = "1"; return; }
  dispEl.setAttribute("scale", "0");
  const anim = dispEl.animate(
    [{ attr: "scale", value: "0" }, { attr: "scale", value: "60" }, { attr: "scale", value: "0" }],
    { duration: 650, easing: "ease-in-out", fill: "forwards" }
  );
  await new Promise(r => setTimeout(r, 325));
  panelA.style.opacity = "0";
  panelB.style.opacity = "1";
  await anim.finished.catch(() => {});
}
```
> Note: attribute animation support varies; if unsupported, animate a JS proxy and set `setAttribute("scale", value)` in `requestAnimationFrame`.

**Reduced-motion fallback:** Simple crossfade (opacity).

**Notes:** Isolate filter to the transitioning container. Avoid on large full-page areas on low-end devices; provide static fallback if jank detected.

### MD-04 — Count Up (`count-up`)

**Intent:** Animate numeric changes with tabular numerals for KPIs, prices, or stats.

**When to use:** Dashboard KPIs, result counters, pricing reveal. Avoid for rapidly updating live telemetry (noisy).

**Snippet (JS + WAAPI):**
```html
<output class="count-up" data-md="count-up" aria-live="polite" style="font-variant-numeric: tabular-nums;">0</output>
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function countUp(el, to, opts = {}) {
  const from = Number(el.dataset.value || "0");
  const duration = opts.duration ?? 520;
  el.dataset.value = String(to);
  if (reduce.matches) { el.textContent = new Intl.NumberFormat().format(to); return; }
  const start = performance.now();
  const fmt = new Intl.NumberFormat();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
    const val = Math.round(from + (to - from) * eased);
    el.textContent = fmt.format(val);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
```

**Reduced-motion fallback:** Render final formatted value immediately.

**Notes:** Use `font-variant-numeric: tabular-nums` (and prefer a tabular mono for dense data). Keep accessible text in sync (use `aria-live="polite"` for non-critical updates).

### MD-05 — Particles (`particles`)

**Intent:** Lightweight celebratory or ambient particle emitters (canvas/GPU) for emphasis moments.

**When to use:** Success bursts, festive accents, ambient hero dust (subtle). Avoid on low-power devices or as constant background without controls.

**Snippet (Canvas 2D minimal burst):**
```html
<canvas class="particles" data-md="particles" width="320" height="200" aria-hidden="true"></canvas>
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function burstParticles(canvas, x, y) {
  if (reduce.matches) return;
  const ctx = canvas.getContext("2d");
  const parts = Array.from({ length: 24 }, () => ({
    x, y, vx: (Math.random() - 0.5) * 3.2, vy: (Math.random() - 0.8) * 3.2, life: 1, r: 1.5 + Math.random() * 2
  }));
  let raf;
  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= 0.02;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (parts.some(p => p.life > 0)) raf = requestAnimationFrame(frame);
    else cancelAnimationFrame(raf);
  }
  raf = requestAnimationFrame(frame);
}
```

**Reduced-motion fallback:** No particles (show static success/decoration or nothing).

**Notes:** Cap particle count, pause when offscreen (`IntersectionObserver`), and prefer a single short burst over continuous emission unless explicitly ambient and subtle.

### MD-06 — Mask Transition (`mask-transition`)

**Intent:** Directional or radial wipe between views using `clip-path` or SVG masks.

**When to use:** Section reveals, route transitions, image/story swaps. Works well with editorial/premium aesthetics.

**Snippet (CSS clip-path + WAAPI):**
```html
<div class="mask-stage" data-md="mask-transition">
  <img class="mask-from" src="a.jpg" alt=""/>
  <img class="mask-to" src="b.jpg" alt=""/>
</div>
```
```css
.mask-stage { position: relative; overflow: hidden; }
.mask-stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.mask-to { clip-path: inset(0 100% 0 0); }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playMask(toEl) {
  if (reduce.matches) { toEl.style.clipPath = "inset(0 0 0 0)"; return; }
  toEl.animate(
    [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
    { duration: 420, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
  );
}
```

**Reduced-motion fallback:** Crossfade (opacity) or instant swap.

**Notes:** Use `inset()` wipes for performance. Avoid complex `path()` clip animations on very large elements without profiling.

### MD-07 — Kinetic Typography (`kinetic-typography`)

**Intent:** Choreographed typographic motion grammar that coordinates `TA-01`..`TA-32` (from `text-animations.md`) with layout beats and scene timing.

**When to use:** Hero headlines, section intros, editorial emphasis moments. Always follow the Text Animation Discipline rules.

**Snippet (orchestration pattern):**
```html
<h2 data-ta="masked-rise" data-md="kinetic-typography" aria-label="Design with intent">Design with intent</h2>
```
```js
// Orchestrate: run text reveal after a short scene settle, never block first paint.
// 1) Ensure text is visible by default (no-JS/reduced-motion safe).
// 2) Trigger TA recipe at the right beat (e.g., after MD-01 completes).
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function choreoKineticText(el, playTa) {
  if (reduce.matches) { /* TA recipe's own fallback should render final text */ return; }
  // Example beat: delay 120ms after scene transition
  setTimeout(() => playTa(el), 120);
}
```

**Reduced-motion fallback:** Render final text immediately with no motion (defer to each `TA-*` fallback).

**Notes:** Budget: **one hero kinetic effect** and **at most one or two micro/scroll effects per viewport**. Never combine conflicting text FX on the same node (e.g., RGB glitch + gradient flow + 3D extrude). See `text-animations.md` Accessibility & Performance Contract.

### MD-08 — Shape Morph (`shape-morph`)

**Intent:** Smooth SVG path/geometric morph between icons, blobs, or containers.

**When to use:** Icon state changes (play/pause), blob background shifts, illustrative transitions.

**Snippet (SVG path morph via WAAPI where supported, else crossfade):**
```html
<svg viewBox="0 0 100 100" data-md="shape-morph" aria-hidden="true">
  <path id="morphPath" d="M10,50 C10,10 90,10 90,50 C90,90 10,90 10,50" fill="currentColor"/>
</svg>
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function morphShape(pathEl, dFrom, dTo) {
  if (reduce.matches || !pathEl.animate) { pathEl.setAttribute("d", dTo); return; }
  // Simple approach: animate via CSS variable not supported; use JS interpolation or a lib.
  // Fallback-safe: crossfade two paths stacked.
  pathEl.setAttribute("d", dTo); // Replace with proper morph lib if available (e.g., flubber) in project stack.
}
```

**Reduced-motion fallback:** Instant shape swap (no interpolation).

**Notes:** True path morphing requires matching point counts or a morphing utility. If not available, use opacity crossfade between two SVG layers as a graceful fallback.

### MD-09 — Parallax (`parallax`)

**Intent:** Multi-plane scroll depth differential synced to scroll progress without layout thrash.

**When to use:** Lusion/Premium/Editorial landing sections with layered imagery/shapes. Avoid on text-heavy reading flows.

**Snippet (rAF + transform, throttled by scroll):**
```html
<section class="parallax" data-md="parallax">
  <div class="layer back" data-depth="0.2">Back</div>
  <div class="layer front" data-depth="0.6">Front</div>
</section>
```
```css
.parallax { position: relative; overflow: clip; }
.layer { will-change: transform; }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function initParallax(root) {
  if (reduce.matches) return () => {};
  const layers = [...root.querySelectorAll("[data-depth]")];
  let raf = 0;
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const center = (rect.top + rect.height / 2);
      const vh = innerHeight || 1;
      const norm = (center / vh - 0.5) * -1; // simple center-based offset
      layers.forEach(el => {
        const d = Number(el.dataset.depth || "0.3");
        el.style.transform = `translate3d(0, ${norm * 40 * d}px, 0)`;
      });
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  return () => removeEventListener("scroll", onScroll);
}
```

**Reduced-motion fallback:** No offset; layers stay static.

**Notes:** Keep deltas small. Never animate layout properties; use `transform3d`. Pause/disable when section is offscreen for long pages.

### MD-10 — Glitch (`glitch`)

**Intent:** Brief chromatic/slice digital glitch pulse for editorial/audio/tech transitions.

**When to use:** Short identity flashes, hover accents on tech brands. Avoid repeated looping glitches (fatiguing).

**Snippet (layered slices + WAAPI):**
```html
<div class="glitch" data-md="glitch" data-text="SIGNAL">SIGNAL</div>
```
```css
.glitch { position: relative; display: inline-block; }
.glitch::before, .glitch::after {
  content: attr(data-text); position: absolute; inset: 0; pointer-events: none; opacity: 0;
}
.glitch::before { color: #c33139; clip-path: inset(10% 0 60% 0); transform: translateX(2px); }
.glitch::after  { color: #07838a; clip-path: inset(55% 0 15% 0); transform: translateX(-2px); }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playGlitch(el) {
  if (reduce.matches) return;
  const keyframes = [
    { opacity: 0, offset: 0 },
    { opacity: 0.9, offset: 0.2 },
    { opacity: 0, offset: 1 }
  ];
  el.animate(keyframes, { duration: 160, easing: "steps(2,end)" });
  // Also animate pseudo elements by toggling a class that triggers WAAPI on children if needed.
}
```

**Reduced-motion fallback:** Single static layer (no glitch).

**Notes:** Keep bursts short (120–220ms). Ensure text remains legible; do not use for body copy.

### MD-11 — Burst (`burst`)

**Intent:** Radial micro-particle or geometric ring celebration burst on action completion.

**When to use:** Button success, task completion, like/save confirmation.

**Snippet (CSS ring burst):**
```html
<button class="burst-btn" data-md="burst">Complete</button>
```
```css
.burst-btn { position: relative; overflow: visible; }
.burst-btn::after {
  content: ""; position: absolute; left: 50%; top: 50%; width: 8px; height: 8px;
  border: 2px solid currentColor; border-radius: 999px; transform: translate(-50%,-50%) scale(0.4); opacity: 0;
}
.burst-btn[data-burst="true"]::after { animation: burst-ring 320ms ease-out both; }
@keyframes burst-ring {
  0% { transform: translate(-50%,-50%) scale(0.4); opacity: 0.8; }
  100% { transform: translate(-50%,-50%) scale(2.4); opacity: 0; }
}
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playBurst(btn) {
  if (reduce.matches) return;
  btn.dataset.burst = "true";
  setTimeout(() => delete btn.dataset.burst, 360);
}
```

**Reduced-motion fallback:** No burst animation; show success state (color/check) only.

**Notes:** Keep it subtle. For richer bursts, combine with `MD-05` particles sparingly.

### MD-12 — Shape Transition (`shape-transition`)

**Intent:** Shared-element container morph (e.g., button → dialog, card → hero) via `layoutId` / View Transitions API.

**When to use:** Route/detail expansions, modal openings, card focus states. Prefer Motion `layoutId` in React or View Transitions API where supported.

**Snippet (Motion/Framer Motion concept):**
```jsx
// Pseudocode (React + Motion)
<motion.button layoutId="card-1" onClick={open}>Open</motion.button>
...
<motion.div layoutId="card-1" className="dialog">Content</motion.div>
```
```js
// View Transitions API (vanilla) sketch
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
async function vtNavigate(update) {
  if (reduce.matches || !document.startViewTransition) { update(); return; }
  document.startViewTransition(() => update());
}
```

**Reduced-motion fallback:** Instant layout swap or simple crossfade (no shared-element morph).

**Notes:** Ensure both elements share the same `layoutId`/view-transition-name semantics. Keep durations in 300–420ms band.

### MD-13 — Typewriter (`typewriter`)

**Intent:** Stepped character cadence with caret rhythm for command/editorial beats.

**When to use:** CLI-like prompts, code intros, editorial reveal lines. See also `TA-02`.

**Snippet:** Refer to `TA-02` recipe in `text-animations.md` for the canonical implementation (grapheme stepping, caret blink, reduced-motion completes text).

**Reduced-motion fallback:** Show complete text immediately.

**Notes:** Keep to short single lines. Never use for long paragraphs (hurts readability).

### MD-14 — Motion Trail (`motion-trail`)

**Intent:** Interpolated ghosted afterimages trailing a pointer or moving UI token.

**When to use:** Playful cursors, draggable tokens, Lusion/Funky accents. Avoid in productivity UIs.

**Snippet (simple delayed duplicates):**
```html
<div class="trail-root" data-md="motion-trail">
  <div class="trail-head">●</div>
</div>
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function initTrail(root) {
  if (reduce.matches) return;
  const head = root.querySelector(".trail-head");
  const trail = [];
  const N = 5;
  for (let i = 0; i < N; i++) {
    const g = head.cloneNode(true);
    g.style.opacity = String(0.25 - i * 0.04);
    g.style.position = "absolute";
    root.appendChild(g);
    trail.push({ el: g, x: 0, y: 0 });
  }
  let mx = 0, my = 0;
  root.addEventListener("pointermove", e => {
    const r = root.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
  }, { passive: true });
  function loop() {
    let px = mx, py = my;
    trail.forEach((t, i) => {
      t.x += (px - t.x) * (0.35 - i * 0.04);
      t.y += (py - t.y) * (0.35 - i * 0.04);
      t.el.style.transform = `translate(${t.x}px, ${t.y}px)`;
      px = t.x; py = t.y;
    });
    requestAnimationFrame(loop);
  }
  loop();
}
```

**Reduced-motion fallback:** No trail (only the primary element moves).

**Notes:** Keep small and short-lived. Dispose on unmount; avoid on touch-only contexts.

### MD-15 — Flip (FLIP + 3D) (`flip`)

**Intent:** FLIP layout technique for smooth position/size changes, plus optional 3D axis card flips.

**When to use:** List reorder animations, card flips (front/back), masonry reflows with continuity.

**Snippet (FLIP outline, layout):**
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function flipMove(el, mutate) {
  const first = el.getBoundingClientRect();
  mutate();
  const last = el.getBoundingClientRect();
  const dx = first.left - last.left;
  const dy = first.top - last.top;
  const dw = first.width / last.width || 1;
  const dh = first.height / last.height || 1;
  if (reduce.matches || (dx === 0 && dy === 0 && dw === 1 && dh === 1)) return;
  el.animate([
    { transform: `translate(${dx}px, ${dy}px) scale(${dw}, ${dh})` },
    { transform: "translate(0,0) scale(1,1)" }
  ], { duration: 280, easing: "cubic-bezier(0.18, 0.8, 0.24, 1)" });
}
```
```css
/* 3D card flip */
.flip-card { perspective: 900px; }
.flip-inner { transform-style: preserve-3d; transition: transform 420ms cubic-bezier(0.2, 0.9, 0.2, 1); }
.flip-card[data-flipped="true"] .flip-inner { transform: rotateY(180deg); }
.flip-face { backface-visibility: hidden; }
.flip-back { transform: rotateY(180deg); }
```

**Reduced-motion fallback:** Instant state change; 3D flips become an instant show/hide swap.

**Notes:** For complex shared layouts, prefer Motion `layout` in React. Always batch reads before writes.

### MD-16 — Liquid Motion (`liquid-motion`)

**Intent:** Continuous buoyant viscosity physics for fluid pills, indicators, and surface waves.

**When to use:** Tab indicator blobs, floating nav pills, playful toggles (Funky/Premium accents).

**Snippet (Motion layout pill example):**
```jsx
// React + Motion
{items.map(it => (
  <button key={it.id} onClick={() => setActive(it.id)} style={{ position: "relative" }}>
    {active === it.id && (
      <motion.span layoutId="liquid-pill" style={{ position: "absolute", inset: 0, borderRadius: 999 }}
        transition={{ type: "spring", stiffness: 380, damping: 32, mass: 1 }} />
    )}
    <span style={{ position: "relative" }}>{it.label}</span>
  </button>
))}
```

**Reduced-motion fallback:** Instant move/resize (no spring animation).

**Notes:** Use spring UI preset. Avoid excessive wobble in enterprise/SaaS contexts.

### MD-17 — Line Draw (`line-draw`)

**Intent:** SVG `stroke-dasharray`/`stroke-dashoffset` diagram, connector, and signature draw-in.

**When to use:** Onboarding diagrams, signatures, tech illustrations, section connectors.

**Snippet:**
```html
<svg viewBox="0 0 200 60" data-md="line-draw" aria-hidden="true">
  <path id="drawPath" d="M5 50 Q60 5 120 30 T195 10" fill="none" stroke="currentColor" stroke-width="2"
        pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
</svg>
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function drawLine(pathEl) {
  if (reduce.matches) { pathEl.style.strokeDashoffset = "0"; return; }
  pathEl.animate(
    [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }],
    { duration: 700, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
  );
}
```

**Reduced-motion fallback:** Lines fully drawn (no animation).

**Notes:** Set `pathLength="1"` for easier math. Use `prefers-reduced-motion` to show final state instantly.

### MD-18 — Overshoot (`overshoot`)

**Intent:** Underdamped spring anticipation & crisp overshoot settle curve for playful or energetic feedback.

**When to use:** Athletic/Funky UI accents, CTA hovers, icon bounces. Use sparingly in Premium/Editorial (keep subtle).

**Snippet (CSS):**
```css
.overshoot { transition: transform 280ms cubic-bezier(0.22, 1.45, 0.38, 1); }
.overshoot:hover, .overshoot:focus-visible { transform: translateY(-2px) scale(1.02); }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
if (reduce.matches) {
  document.querySelectorAll(".overshoot").forEach(el => el.style.transition = "none");
}
```

**Reduced-motion fallback:** Settle to final state with no overshoot (or disable transition).

**Notes:** Keep overshoot small. Never use on critical error/success confirmations where clarity matters more than delight.

### MD-19 — Light Sweep (`light-sweep`)

**Intent:** Diagonal specular highlight passing across surfaces, buttons, or badges.

**When to use:** Premium CTAs, metallic badges, featured cards (subtle). Avoid overuse.

**Snippet (CSS pseudo-element sweep):**
```html
<button class="sweep" data-md="light-sweep">Get Started</button>
```
```css
.sweep { position: relative; overflow: hidden; }
.sweep::after {
  content: ""; position: absolute; inset: -20% -40%;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%);
  transform: translateX(-120%);
  pointer-events: none;
}
.sweep[data-sweep="true"]::after { animation: sweep-move 750ms ease-in-out both; }
@keyframes sweep-move { to { transform: translateX(120%); } }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playSweep(el) {
  if (reduce.matches) return;
  el.dataset.sweep = "true";
  setTimeout(() => delete el.dataset.sweep, 800);
}
```

**Reduced-motion fallback:** No sweep; static surface.

**Notes:** Tune highlight opacity to background contrast (check on actual palette). Trigger once on entry or on hover (not continuously).

### MD-20 — Impact Shakes (`impact-shakes`)

**Intent:** Short damped micro-shake for validation errors, collisions, or tactile drops.

**When to use:** Form error feedback, invalid drag release, collision cues in playful UIs.

**Snippet:**
```html
<input class="shake-target" data-md="impact-shakes" aria-invalid="true"/>
```
```css
@keyframes impact-shake {
  0%,100% { transform: translateX(0); }
  20% { transform: translateX(-4px); }
  40% { transform: translateX(4px); }
  60% { transform: translateX(-3px); }
  80% { transform: translateX(3px); }
}
.shake-target[data-shake="true"] { animation: impact-shake 240ms ease-out; }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playShake(el) {
  if (reduce.matches) return;
  el.dataset.shake = "true";
  el.addEventListener("animationend", () => delete el.dataset.shake, { once: true });
}
```

**Reduced-motion fallback:** No shake; show error state (color/border/message) statically.

**Notes:** Keep amplitude small (2–5px). Do not shake large layout regions.

### MD-21 — Shared Element View Transition (Native) (`shared-element-view-transition`)

**Intent:** Native cross-route morph using the View Transitions API for smooth page/route continuity.

**When to use:** Modern browsers supporting View Transitions for SPA/MPA route changes. Prefer for Premium/Lusion/SaaS transitions.

**Snippet:**
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
async function navigateWithVT(updateDOM) {
  if (reduce.matches || !document.startViewTransition) {
    updateDOM();
    return;
  }
  const vt = document.startViewTransition(() => updateDOM());
  try { await vt.finished; } catch {}
}
```
```css
/* Tag shared elements */
.hero-title { view-transition-name: hero-title; }
::view-transition-old(hero-title), ::view-transition-new(hero-title) {
  animation-duration: 320ms;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
```

**Reduced-motion fallback:** Fallback to `MD-12`-style instant swap or crossfade.

**Notes:** Use unique `view-transition-name` values per active element. Test browser support; always provide fallback.

### MD-22 — Anticipation Windup (`anticipation-windup`)

**Intent:** Pre-action pullback/windup before a primary move to make motion feel physical.

**When to use:** Big reveals, hero CTAs, character-like UI moves (Lusion/Athletic/Funky).

**Snippet (WAAPI sequence):**
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
async function anticipateThenMove(el) {
  if (reduce.matches) {
    el.style.transform = "translateX(120px)";
    return;
  }
  await el.animate(
    [{ transform: "translateX(0) scale(1)" }, { transform: "translateX(-6px) scale(0.98)" }],
    { duration: 140, easing: "cubic-bezier(0.36, 0, 0.66, -0.56)", fill: "forwards" }
  ).finished.catch(() => {});
  el.animate(
    [{ transform: "translateX(-6px) scale(0.98)" }, { transform: "translateX(120px) scale(1)" }],
    { duration: 260, easing: "cubic-bezier(0.2, 0.9, 0.2, 1)", fill: "forwards" }
  );
}
```

**Reduced-motion fallback:** Skip windup; play the primary move/result instantly or with a simple ease.

**Notes:** Keep windup tiny (4–8px). Overuse makes UI feel sluggish.

### MD-23 — Stagger Cascade (`stagger-cascade`)

**Intent:** Capped-delay grid/list stagger for entrances so groups feel choreographed, not chaotic.

**When to use:** Card grids, feature lists, menu reveals. Almost universal (tune intensity per archetype).

**Snippet:**
```html
<ul class="stagger" data-md="stagger-cascade">
  <li class="stagger-item">A</li>
  <li class="stagger-item">B</li>
  <li class="stagger-item">C</li>
</ul>
```
```css
.stagger-item { opacity: 0; transform: translateY(8px); will-change: transform, opacity; }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function playStagger(root) {
  const items = [...root.querySelectorAll(".stagger-item")];
  if (reduce.matches) { items.forEach(el => { el.style.opacity = "1"; el.style.transform = "none"; }); return; }
  items.forEach((el, i) => {
    const delay = Math.min(i * 60, 420); // cap total delay feel
    el.animate(
      [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 260, delay, easing: "cubic-bezier(0.18, 0.8, 0.24, 1)", fill: "forwards" }
    );
  });
}
```

**Reduced-motion fallback:** Show all items immediately (no stagger, no transform).

**Notes:** Cap total added delay (≤~600ms). Prefer row/column-aware staggering for grids when possible.

### MD-24 — Elastic Rubberband (`elastic-rubberband`)

**Intent:** Boundary resistance rubber-band physics for overscroll/drag edges.

**When to use:** Mobile-like panels, carousels, custom scroll containers (Athletic/Funky). Use carefully on web.

**Snippet (pointer drag resistance sketch):**
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function applyRubber(el, overflow) {
  if (reduce.matches) { el.style.transform = "none"; return; }
  // overflow > 0 means dragged past boundary; apply diminishing returns
  const resisted = Math.sign(overflow) * (1 - Math.exp(-Math.abs(overflow) / 120)) * 80;
  el.style.transform = `translateX(${resisted}px)`;
}
function releaseRubber(el) {
  if (reduce.matches) { el.style.transform = "none"; return; }
  el.animate(
    [{ transform: el.style.transform }, { transform: "translateX(0)" }],
    { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
  ).onfinish = () => { el.style.transform = "none"; };
}
```

**Reduced-motion fallback:** Hard stop at boundaries (no elasticity).

**Notes:** Use resistance curves (exponential/log) so it feels physical. Avoid fighting native scroll unless necessary.

### MD-25 — Magnetic Pull (`magnetic-pull`)

**Intent:** Cursor attraction field on primary controls (subtle pull toward pointer).

**When to use:** Hero CTAs, key buttons (Funky/Premium/Lusion). Limit to a few controls per view.

**Snippet:**
```html
<a class="magnetic" data-md="magnetic-pull" href="/start">Start</a>
```
```css
.magnetic { display: inline-flex; will-change: transform; transition: transform 160ms ease-out; }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function initMagnetic(el, strength = 0.35) {
  if (reduce.matches) return () => {};
  function onMove(e) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = (e.clientX - cx) * strength;
    const dy = (e.clientY - cy) * strength;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }
  function onLeave() { el.style.transform = "translate(0,0)"; }
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);
  return () => { el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); };
}
```

**Reduced-motion fallback:** No movement; control stays static.

**Notes:** Keep translation small (≤6–10px). Respect `hover: hover` and ignore touch. Ensure focus styles remain visible.

### MD-26 — Scroll-Velocity Coupled Tilt & Settle (`scroll-velocity-skew`)

**Intent:** Couple scroll speed to a brief tilt/skew, then settle smoothly.

**When to use:** Athletic/Funky/Lusion sections with moving cards or ribbons. Avoid on long reading text.

**Snippet:**
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function initVelocityTilt(el) {
  if (reduce.matches) return () => {};
  let lastY = scrollY, lastT = performance.now(), vel = 0, raf = 0;
  function onScroll() {
    const now = performance.now();
    const dy = scrollY - lastY;
    const dt = Math.max(16, now - lastT);
    vel = dy / dt; // px/ms
    lastY = scrollY; lastT = now;
    if (!raf) raf = requestAnimationFrame(apply);
  }
  function apply() {
    raf = 0;
    const skew = Math.max(-2.5, Math.min(2.5, vel * 12));
    el.style.transform = `skewX(${skew}deg)`;
    // settle
    clearTimeout(apply._t);
    apply._t = setTimeout(() => { el.style.transform = "skewX(0deg)"; }, 140);
  }
  addEventListener("scroll", onScroll, { passive: true });
  return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); clearTimeout(apply._t); };
}
```

**Reduced-motion fallback:** No skew/tilt.

**Notes:** Clamp values aggressively. Apply to small containers, not entire pages.

### MD-27 — Skeleton Shimmer Settle (`skeleton-shimmer-settle`)

**Intent:** Doherty-threshold friendly loading: shimmer while waiting, then smooth crossfade to content.

**When to use:** Cards, lists, dashboards, any async-loaded content blocks.

**Snippet:**
```html
<div class="skel" data-md="skeleton-shimmer-settle" data-state="loading">
  <div class="skel-block"></div>
</div>
<div class="real" style="opacity:0">Loaded content</div>
```
```css
.skel-block {
  height: 16px; border-radius: 6px;
  background: linear-gradient(90deg, #e6e6e6 25%, #f2f2f2 37%, #e6e6e6 63%);
  background-size: 400% 100%;
  animation: skel-shimmer 1400ms ease-in-out infinite;
}
@keyframes skel-shimmer { 0% { background-position: 100% 0; } 100% { background-position: 0 0; } }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function settleContent(skelEl, realEl) {
  skelEl.querySelectorAll(".skel-block").forEach(b => b.style.animation = "none");
  if (reduce.matches) { skelEl.style.display = "none"; realEl.style.opacity = "1"; return; }
  realEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out", fill: "forwards" });
  skelEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: "ease-out", fill: "forwards" })
    .onfinish = () => { skelEl.style.display = "none"; };
}
```

**Reduced-motion fallback:** Show static skeleton briefly or swap instantly to content (no shimmer animation preferred if distracting).

**Notes:** Keep shimmer subtle. Match skeleton layout to final content to avoid layout shift.

### MD-28 — Accordion Height Spring (`accordion-height-spring`)

**Intent:** Jank-free height expansion/collapse using grid rows or measured heights with spring/eased timing.

**When to use:** FAQs, disclosure panels, collapsible sections.

**Snippet (CSS Grid method):**
```html
<button class="acc-btn" aria-expanded="false">Toggle</button>
<div class="acc-panel" data-md="accordion-height-spring" style="display:grid; grid-template-rows: 0fr;">
  <div style="overflow:hidden;"><div class="acc-inner">Content...</div></div>
</div>
```
```css
.acc-panel { transition: grid-template-rows 320ms cubic-bezier(0.4, 0, 0.2, 1); }
.acc-panel[data-open="true"] { grid-template-rows: 1fr; }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function toggleAcc(panel, btn, open) {
  btn.setAttribute("aria-expanded", String(open));
  if (reduce.matches) {
    panel.style.transition = "none";
    panel.dataset.open = open ? "true" : "false";
    return;
  }
  panel.dataset.open = open ? "true" : "false";
}
```

**Reduced-motion fallback:** Instant open/close (no transition).

**Notes:** Grid `0fr→1fr` avoids animating `height:auto` pitfalls. Ensure inner content has no top/bottom margin collapse issues.

### MD-29 — Focus Ring Glide (`focus-ring-glide`)

**Intent:** Shared-element active pill/focus ring that glides between items (tabs, segmented controls).

**When to use:** Tab bars, segmented filters, nav highlights.

**Snippet (FLIP indicator):**
```html
<div class="tabs" data-md="focus-ring-glide">
  <button class="tab" data-active="true">One</button>
  <button class="tab">Two</button>
  <span class="tab-indicator" aria-hidden="true"></span>
</div>
```
```css
.tabs { position: relative; display: flex; gap: 8px; }
.tab-indicator { position: absolute; height: 100%; border-radius: 999px; background: rgba(0,0,0,0.08); left: 0; top: 0; width: 0; transition: transform 240ms cubic-bezier(0.18, 0.8, 0.24, 1), width 240ms cubic-bezier(0.18, 0.8, 0.24, 1); pointer-events: none; }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function moveIndicator(tabsEl, activeBtn) {
  const ind = tabsEl.querySelector(".tab-indicator");
  const r = activeBtn.getBoundingClientRect();
  const pr = tabsEl.getBoundingClientRect();
  if (reduce.matches) ind.style.transition = "none";
  ind.style.width = `${r.width}px`;
  ind.style.transform = `translateX(${r.left - pr.left}px)`;
}
```

**Reduced-motion fallback:** Instant position/size jump (no transition).

**Notes:** Update indicator on resize/orientation changes. Keep indicator behind text with proper z-index.

### MD-30 — Radial Ripple Feedback (`radial-ripple-feedback`)

**Intent:** Pointer-origin tactile ripple feedback on click/tap.

**When to use:** Buttons, list items, interactive tiles (material-like feedback) when appropriate to brand.

**Snippet:**
```html
<button class="ripple-host" data-md="radial-ripple-feedback">Press</button>
```
```css
.ripple-host { position: relative; overflow: hidden; }
.ripple {
  position: absolute; border-radius: 50%; transform: translate(-50%, -50%) scale(0);
  background: rgba(255,255,255,0.35); pointer-events: none; animation: ripple-out 420ms ease-out forwards;
}
@keyframes ripple-out { to { transform: translate(-50%, -50%) scale(1); opacity: 0; } }
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function addRipple(host, e) {
  if (reduce.matches) return;
  const r = host.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 1.2;
  const el = document.createElement("span");
  el.className = "ripple";
  el.style.width = el.style.height = `${size}px`;
  el.style.left = `${e.clientX - r.left}px`;
  el.style.top = `${e.clientY - r.top}px`;
  host.appendChild(el);
  el.addEventListener("animationend", () => el.remove(), { once: true });
}
```

**Reduced-motion fallback:** No ripple; rely on existing press/active styles.

**Notes:** Keep ripple subtle and short. Remove nodes after animation to avoid DOM growth.

### MD-31 — Parallax Card Tilt (`parallax-card-tilt`)

**Intent:** Pointer-coupled 3D tilt with specular highlight tracking for premium cards.

**When to use:** Product cards, portfolio tiles, featured media (Premium/Lusion/Athletic accents).

**Snippet:**
```html
<div class="tilt-card" data-md="parallax-card-tilt">
  <div class="tilt-inner">Card</div>
</div>
```
```css
.tilt-card { perspective: 800px; }
.tilt-inner {
  transform-style: preserve-3d; will-change: transform;
  background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
  border-radius: 12px; padding: 24px;
}
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function initTilt(el) {
  if (reduce.matches) return () => {};
  const inner = el.querySelector(".tilt-inner");
  function onMove(e) {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 10;
    const ry = (px - 0.5) * 12;
    inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    inner.style.background = `radial-gradient(circle at ${px*100}% ${py*100}%, rgba(255,255,255,0.25), transparent 55%)`;
  }
  function onLeave() { inner.style.transform = "rotateX(0) rotateY(0)"; }
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);
  return () => { el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); };
}
```

**Reduced-motion fallback:** No tilt or specular tracking (flat card).

**Notes:** Keep angles small (≤12°). Disable on touch devices if it feels awkward.

### MD-32 — Scroll-Linked Progress (`scroll-linked-progress`)

**Intent:** CSS Scroll-Driven Animations for progress bars/timelines tied to scroll position.

**When to use:** Reading progress, section progress, documentation scroll meters.

**Snippet:**
```html
<div class="scroll-progress" data-md="scroll-linked-progress" aria-hidden="true"></div>
```
```css
.scroll-progress {
  position: fixed; top: 0; left: 0; height: 3px; width: 100%;
  transform-origin: 0 50%;
  background: currentColor;
  animation: progress-grow linear both;
  animation-timeline: scroll();
}
@keyframes progress-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```
```css
/* Reduced-motion: show full bar or hide */
@media (prefers-reduced-motion: reduce) {
  .scroll-progress { animation: none; transform: scaleX(1); opacity: 0.6; }
}
```

**Reduced-motion fallback:** Static bar at full width or slightly dimmed (or hidden if purely decorative).

**Notes:** Check browser support for `animation-timeline: scroll()`. Provide a JS fallback (rAF scroll listener updating `transform: scaleX`) if needed.

### MD-33 — Physics Drag Throw (`physics-drag-throw`)

**Intent:** Inertia momentum flick and snap-to-target for carousels/lists.

**When to use:** Image carousels, horizontal pickers, swipeable cards (Athletic/Funky/Lusion).

**Snippet (conceptual pointer inertia):**
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function initThrow(el, getTargets) {
  if (reduce.matches) return () => {};
  let startX = 0, startT = 0, lastX = 0, lastV = 0, dragging = false;
  function down(e) { dragging = true; startX = lastX = e.clientX; startT = performance.now(); el.setPointerCapture?.(e.pointerId); }
  function move(e) {
    if (!dragging) return;
    const now = performance.now();
    const dx = e.clientX - lastX;
    lastV = dx / Math.max(8, now - startT);
    lastX = e.clientX; startT = now;
    el.scrollLeft -= dx; // example for horizontal scroll container
  }
  function up() {
    if (!dragging) return; dragging = false;
    const momentum = lastV * 180; // project
    const target = Math.round((el.scrollLeft - momentum) / 300) * 300; // snap grid example
    el.animate([{ scrollLeft: el.scrollLeft }, { scrollLeft: target }], { duration: 320, easing: "cubic-bezier(0.2, 0.9, 0.2, 1)" });
    // Note: animating scrollLeft via WAAPI works in some browsers; else use JS rAF.
  }
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
}
```

**Reduced-motion fallback:** Disable free drag inertia or snap instantly without animation.

**Notes:** Prefer well-tested drag libraries if already in stack (Motion/draggable). Always clamp targets and respect scroll boundaries.

### MD-34 — Breathing Idle Pulse (`breathing-idle-pulse`)

**Intent:** Restrained ambient live-status pulse for “online”, “recording”, or “live” indicators.

**When to use:** Status dots, live badges, subtle presence cues. Keep amplitude low.

**Snippet:**
```html
<span class="live-pulse" data-md="breathing-idle-pulse" aria-label="Live"></span>
```
```css
.live-pulse {
  width: 10px; height: 10px; border-radius: 999px; background: #2ecc71; display: inline-block;
  animation: breathe 2200ms ease-in-out infinite;
}
@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.25); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .live-pulse { animation: none; }
}
```

**Reduced-motion fallback:** Static dot/badge (no scaling/opacity loop).

**Notes:** Pause animation when offscreen to save CPU (`IntersectionObserver`). Avoid using for non-status decorative elements.

## Anti-Slop Motion Budget & Choreography Rules

Follow these rules to keep motion premium and readable:

1. **Doherty Threshold (<400ms responsiveness):** For direct-manipulation feedback (press, toggle, drag start), respond within ~100–200ms. Use Micro/UI duration bands. Avoid blocking interactions behind long intros.
2. **Compositor-only by default:** Animate primarily `transform`, `opacity`, and (carefully) `clip-path`. Use `will-change` sparingly and remove it after animations when practical.
3. **Never animate layout properties blindly:** Do not animate `width`/`height`/`top`/`left`/`margin` directly for large surfaces. Prefer FLIP (`MD-15`), grid row transitions (`MD-28`), or Motion layout animations.
4. **No conflicting motion curves in one moment:** Do not stack different easing “personalities” on the same element simultaneously (e.g., bounce + linear wobble). Choose one curve/spring per action.
5. **Budget per viewport:** Allow **one hero motion effect** and **at most one or two micro/scroll effects per viewport**. A pinned hero and its HUD share this budget.
6. **Scroll motion restraint:** Parallax and scroll-linked effects must be subtle (small deltas). Never make body text rely on scroll-linked reveals to become readable.
7. **Reduce-motion is mandatory:** Every recipe must define a `prefers-reduced-motion` fallback that preserves clarity and function (final state visible, no essential info conveyed only by motion).
8. **Loop discipline:** Ambient loops (`MD-34`, subtle particles) must be low amplitude, pause offscreen, and stop when not needed. No infinite flashy loops.
9. **Event-driven over constant:** Prefer motion on meaningful events (state change, success, navigation) over always-on animation.
10. **Test real contexts:** Verify on low-power devices, 200% zoom, and with forced colors/high-contrast modes; ensure focus/hover equivalents exist for pointer-only effects (`MD-25`, `MD-31`).
