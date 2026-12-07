# UI Forge · Interactive, Spatial & WebGL Visual Animation Effects Memory

## Overview & performance budget

Record the stable FX ID, trigger, surface, asset owner and static state in the Interactive Surface Map of the [Design Contract](./design-contract.md). Choose the effect that explains an interaction. An exploded view earns its space when the reader can identify the parts. A route wipe belongs at a real navigation boundary.

- Allow **one flagship spatial/WebGL effect per viewport**. Count a pinned scene until it actually exits. Share the hero budget with [text animations](./text-animations.md). Keep controls, captions and focus rings in the DOM.
- **Low** means a few DOM transforms, opacity changes or a simple clip. **Medium** covers bounded Canvas 2D, masks, paint-heavy surfaces and short CSS 3D stacks. **High** covers shader passes, textured meshes or large spatial scenes. Tiers estimate cost at the specified surface size. Measure scrolling and input on the slowest supported device.
- Start canvas work at ≤1.5 device pixel ratio, cap backing-store area, reuse buffers and sample source pixels once. Aim to fit all page work within 16.7 ms at 60 Hz. Reduce resolution, point count or filter area before sacrificing input responsiveness.
- Use IntersectionObserver to pause offscreen, suspend on page hide, and resume with a fresh time delta. Unmount listeners, observers and frame requests on route exit. Dispose owned geometry, materials, textures, render targets and renderers. Release shared assets only after the last consumer detaches.
- Use local optimized images, models and depth maps. **Zero external HDRI dependencies**. Use procedural studio lights, painted gradients or a bundled environment with a local poster. Keep that poster visible through asset loading, context loss and shader failure.
- Author the static state first. Preserve tab order, touch scrolling, contrast and real links. Give persistent ambient motion a pause control. A live switch to `prefers-reduced-motion: reduce` must immediately restore the registry fallback, including navigation and access to every face or panel.

## Master Registry Table

Archetypes follow the [six UI Forge templates](./quality-and-blueprints.md). P = Premium Product Launch, L = Lusion-Style 3D Narrative, F = Funky Marketing Landing, E = Classy Editorial Luxury, D = Dense SaaS / Dev Tool, A = Athletic / Consumer Bento.

| ID | Slug | Name | Category | Trigger | Stack | GPU Tier | Best Archetypes | Reduced-Motion Fallback |
|---|---|---|---|---|---|---|---|---|
| FX-01 | `dot-matrix-reveal` | Dot Matrix Reveal | Reveal | Entry | CSS mask | Medium | P, A | Full image or title |
| FX-02 | `liquid-distortion` | Liquid Distortion | Surface | Pointer / focus | SVG filter | Medium | L, F | Undistorted image |
| FX-03 | `particle-morph` | Particle Morph | Particles | Scroll | Canvas 2D | Medium | L, P, F | Target silhouette |
| FX-04 | `record-wall` | Record Wall | Collection | Hover / focus | CSS 3D | Medium | E, F | Linked sleeves |
| FX-05 | `rift-transition` | Rift Transition | Transition | Scene entry | DOM + WAAPI | Medium | L | Destination scene |
| FX-06 | `floral-scramble` | Floral Scramble | Reveal | Entry | DOM + WAAPI | Low | E, F | Settled bloom |
| FX-07 | `grid-collage` | Grid Collage | Collection | Scroll / focus | CSS grid + JS | Medium | E, F | Editorial grid |
| FX-08 | `book-flip` | Book Flip | Spatial | Disclosure | CSS 3D + WAAPI | Medium | E | Openable spread |
| FX-09 | `warped-grid` | Warped Grid | Surface | Pointer velocity | Canvas 2D | Medium | L, D | Straight grid poster |
| FX-10 | `walkthrough-zoom` | Walkthrough Zoom | Spatial | Scroll | CSS 3D | High | L, P | Corridor elevation |
| FX-11 | `liquid-cursor-reveal` | Liquid Cursor Reveal | Mask | Pointer | CSS mask + JS | Medium | F, E | Alternate image and caption |
| FX-12 | `3d-page-flythrough` | 3D Page Flythrough | Spatial | Scroll | CSS 3D | High | L | Ordered page stack |
| FX-13 | `object-click-momentum` | Object Click Momentum | Physics | Click / drag | DOM + JS | Low | A, F | Still object |
| FX-14 | `particle-disintegration` | Particle Disintegration | Particles | Activation | Canvas 2D | Medium | L, F | Intact source |
| FX-15 | `genie-scroll` | Genie Scroll | Spatial | Scroll | Canvas 2D | Medium | P, L | Full panel |
| FX-16 | `3d-product-flip` | 3D Product Flip | Inspection | Disclosure | CSS 3D | Medium | P, A | Native specs disclosure |
| FX-17 | `hyperspace-tunnel` | Hyperspace Tunnel | Spatial | Entry | Canvas 2D | Medium | L, A | Still tunnel poster |
| FX-18 | `clip-path-reveal` | Clip Path Reveal | Reveal | Entry | CSS clip + WAAPI | Low | P, E | Open curtain |
| FX-19 | `cylinder-carousel` | Cylinder Carousel | Collection | Drag / wheel / keys | CSS 3D + JS | Medium | P, F | Linked gallery |
| FX-20 | `agentic-build` | Agentic Build | Construction | Build milestone | DOM + WAAPI | Low | D, F | Current build preview |
| FX-21 | `magnetic-dock` | Magnetic Dock Magnification | Navigation | Pointer / focus | CSS + JS | Low | D, A | Fixed icons |
| FX-22 | `exploded-view-scroll` | Scroll-Scrubbed Hardware Exploded View | Inspection | Scroll | CSS 3D | Medium | P, A | Labeled assembly diagram |
| FX-23 | `curtain-shutter-wipe` | Diagonal Curtain Shutter Route Wipe | Transition | Route commit | DOM + WAAPI | Medium | L, F | Immediate destination |
| FX-24 | `holographic-foil-tilt` | Specular / Metallic Foil Tilt Card | Surface | Pointer | CSS gradients + 3D | Medium | P, E | Printed finish |
| FX-25 | `metaball-gooey-cluster` | Metaball / Gooey Viscous Cluster | Surface | Pointer | SVG filter + DOM | Medium | F, L | Separate dots |
| FX-26 | `pixel-sort-glitch-wipe` | Luminance Pixel-Sort Transition Wipe | Transition | Entry | Canvas 2D | Medium | L, F | Clean destination |
| FX-27 | `depth-map-parallax` | 2.5D Depth-Map Pointer Parallax | Inspection | Pointer | WebGL + depth map | High | P, E | Flat photograph |
| FX-28 | `ribbon-cloth-wave` | Vertex-Displaced Cloth / Silk Ribbon Wave | Spatial | Entry | WebGL + GLSL | High | L, E | Still ribbon poster |
| FX-29 | `infinite-canvas-pan` | Zoomable Spatial Infinite Canvas Board | Collection | Pan / zoom | DOM + JS | Medium | D, F | Scrollable board |
| FX-30 | `ascii-dither-lens` | Real-Time Bayer Dither / ASCII Cursor Lens | Surface | Pointer | Canvas 2D | Medium | D, F | Clean image |
| FX-31 | `stacking-card-deck` | Scroll-Pinned Stacking Card Deck | Collection | Scroll | CSS sticky | Low | P, A | Sequential cards |
| FX-32 | `accordion-fan-spread` | Overlapping Editorial Fan-Spread Cards | Collection | Hover / focus | CSS transforms | Low | E, F | Linked card row |
| FX-33 | `dom-to-webgl-plane` | Synced DOM-to-WebGL Textured Shader Plane | Surface | Scroll / pointer | WebGL + DOM | High | L, P | DOM image |
| FX-34 | `aurora-mesh-shader` | Domain-Warped FBM Shader Ground (Dark/Light Invertible) | Surface | Entry / theme | WebGL + GLSL | High | L, P | Theme ground |
| FX-35 | `bento-spotlight-border` | Cursor-Tracked Hairline Bento Spotlight Border | Surface | Pointer / focus | CSS mask + JS | Medium | A, D | Token hairline |
| FX-36 | `origami-fold-scroll` | 3D Hinged Origami Accordion Scroll Reveal | Spatial | Scroll | Nested CSS 3D | Medium | E, L | Unfolded sequence |

## Recipe mounting pattern

Copy the shared module once and append the selected recipe blocks after the host DOM exists. Each `fx` call returns a disposer for the component's unmount hook. Scope the selector to the component root when mounting several instances separately. Supply the markup named in each recipe. A host reserves its finished size. A direct `[data-art]` child holds the visual, and `[data-part]` marks individual pieces. Keep controls outside decorative layers. For Canvas/WebGL image recipes, mount after local, same-origin images have decoded. Match source and host aspect ratios unless a recipe specifies another fit.

```html
<figure data-fx="dot-matrix-reveal">
  <img data-art src="/images/edition.webp" alt="Copper edition, front elevation">
  <figcaption>Edition 04</figcaption>
</figure>
```

```css
[data-fx] { position: relative }
[data-fx] > img[data-art] { display: block; max-width: 100%; height: auto }
[data-fx] :focus-visible { outline: 2px solid currentColor; outline-offset: 3px }
```

The scheduler coalesces scroll, resize and pointer events. A paint callback returns `true` only while another frame is needed. The first intersection starts enhancement. Subsequent exits pause its clock and owned animations. `progress` measures passage through the viewport. For a sticky scene, use a tall outer host and put the art in its sticky child.

```js
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
function fx(slug, build, root = document) {
  if (!window.IntersectionObserver || !window.ResizeObserver) return () => {};
  const hosts = root.querySelectorAll('[data-fx="' + slug + '"]');
  const disposers = Array.from(hosts, host => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false, started = false, frame = 0, previous, time = 0, paint;
    let cleanup = [], animations = [];
    const active = () => seen && !document.hidden && !reduce.matches;
    function stop() {
      cancelAnimationFrame(frame); frame = 0; previous = undefined;
      animations.forEach(a => a.cancel()); animations = [];
      cleanup.reverse().forEach(fn => fn()); cleanup = [];
      started = false; paint = undefined; time = 0;
    }
    function tick(now) {
      frame = 0;
      const dt = previous === undefined ? 0 : Math.min(.05, (now - previous) / 1000);
      previous = now; time += dt;
      const rect = host.getBoundingClientRect();
      const progress = clamp((innerHeight - rect.top) / (innerHeight + rect.height));
      try {
        if (paint?.({ rect, progress, time, dt }) === true) wake();
        else previous = undefined;
      } catch (error) {
        stop(); console.warn(slug, error);
      }
    }
    function wake() { if (started && active() && !frame) frame = requestAnimationFrame(tick); }
    function mount() {
      started = true;
      const controller = new AbortController();
      cleanup.push(() => controller.abort());
      const on = (el, name, fn, opts = {}) =>
        el.addEventListener(name, fn, { ...opts, signal: controller.signal });
      const point = { x: .5, y: .5, inside: false };
      on(host, "pointermove", e => {
        if (e.pointerType === "touch") return;
        const r = host.getBoundingClientRect();
        Object.assign(point, { x: clamp((e.clientX-r.left)/Math.max(1,r.width)),
          y: clamp((e.clientY-r.top)/Math.max(1,r.height)), inside: true }); wake();
      });
      const reset = () => { Object.assign(point, { x: .5, y: .5, inside: false }); wake(); };
      on(host, "pointerleave", reset); on(host, "pointercancel", reset);
      on(host, "focusin", wake); on(host, "focusout", wake);
      on(document, "scroll", wake, { capture: true, passive: true });
      const resize = new ResizeObserver(wake); resize.observe(host);
      cleanup.push(() => resize.disconnect());
      const saved = new WeakMap();
      function style(el, props) {
        if (!saved.has(el)) saved.set(el, new Set());
        for (const [key, value] of Object.entries(props)) {
          if (!saved.get(el).has(key)) {
            const original = el.style[key]; cleanup.push(() => { el.style[key] = original; });
            saved.get(el).add(key);
          }
          el.style[key] = value;
        }
      }
      function layer(tag = "div", parent = host) {
        const el = document.createElement(tag);
        el.setAttribute("aria-hidden", "true");
        Object.assign(el.style, { position: "absolute", inset: "0", pointerEvents: "none" });
        parent.append(el); cleanup.push(() => el.remove()); return el;
      }
      function animate(el, frames, options = {}) {
        const a = el.animate(frames, { duration: 480, easing: "ease-out", ...options });
        animations.push(a);
        a.onfinish = () => { animations = animations.filter(item => item !== a); a.cancel(); };
        if (!active()) a.pause();
        return a;
      }
      const art = host.querySelector("[data-art]") || host;
      const parts = Array.from(host.querySelectorAll("[data-part]"));
      paint = build({ host, art, parts, style, point, on, layer, animate, wake, cleanup });
    }
    function sync() {
      if (reduce.matches) { stop(); return; }
      if (active()) {
        if (!started) {
          try { mount(); } catch (error) { stop(); console.warn(slug, error); return; }
        }
        animations.forEach(a => { if (a.playState === "paused") a.play(); }); wake();
      } else {
        cancelAnimationFrame(frame); frame = 0; previous = undefined;
        animations.forEach(a => a.pause());
      }
    }
    const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); });
    observer.observe(host);
    reduce.addEventListener("change", sync); document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect(); reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync); stop();
    };
  });
  return () => disposers.forEach(fn => fn());
}

// Canvas exercises draw in a 320 × 200 design space. Use an 8:5 art-only host.
function surface(layer) {
  const canvas = layer("canvas");
  canvas.width = 640; canvas.height = 400;
  Object.assign(canvas.style, { width: "100%", height: "100%" });
  const g = canvas.getContext("2d");
  if (!g) throw Error("Canvas 2D unavailable");
  g.scale(2, 2); return g;
}
function sample(img, w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, w, h); return g.getImageData(0, 0, w, h);
}
```

## Detailed recipes

### FX-01 — Dot Matrix Reveal (`dot-matrix-reveal`)

Tile a radial mask across an image or display line. Grow each LED past half the tile diagonal so the final frame has no seams. The semantic image or text stays in place.

**Reduced motion** · Full image or title via the shared `prefers-reduced-motion` guard.

```js
fx("dot-matrix-reveal", ({ art, style }) => {
  style(art, { maskSize: "10px 10px", maskRepeat: "repeat" });
  return ({ time }) => {
    const radius = 8 * clamp(time / .55);
    style(art, { maskImage: time < .55
      ? "radial-gradient(circle, black " + radius + "px, transparent " + (radius + .5) + "px)"
      : "none" });
    return time < .55;
  };
});
```

### FX-02 — Liquid Distortion (`liquid-distortion`)

Put a zero-size inline SVG beside the image with a uniquely identified `<filter>` containing `<feTurbulence baseFrequency=".018 .035" numOctaves="2" result="noise"/>` followed by `<feDisplacementMap in="SourceGraphic" in2="noise" xChannelSelector="R" yChannelSelector="G"/>`. Grow its bounds by 10% per side. Pointer travel changes the noise scale as the displacement eases in.

**Reduced motion** · Undistorted image via the shared `prefers-reduced-motion` guard.

```js
fx("liquid-distortion", ({ host, art, point, style, cleanup }) => {
  const filter = host.querySelector("filter"), map = filter.querySelector("feDisplacementMap");
  const noise = filter.querySelector("feTurbulence");
  const scale = map.getAttribute("scale"), frequency = noise.getAttribute("baseFrequency");
  cleanup.push(() => {
    if (scale === null) map.removeAttribute("scale"); else map.setAttribute("scale", scale);
    noise.setAttribute("baseFrequency", frequency);
  });
  let amount = 0;
  return () => {
    const target = point.inside || host.matches(":focus-within") ? 12 : 0;
    amount += (target - amount) * .18;
    map.setAttribute("scale", amount.toFixed(2));
    noise.setAttribute("baseFrequency", (.012 + point.x * .015) + " .035");
    style(art, { filter: amount > .1 ? "url(#" + filter.id + ")" : "none" });
    return Math.abs(amount - target) > .05;
  };
});
```

### FX-03 — Particle Morph (`particle-morph`)

Use a poster of the second silhouette under an opaque canvas. Give each particle a stable index in both outlines. This maps a ring to a five-lobed outline without per-frame sampling or random reassignment.

**Reduced motion** · Target silhouette via the shared `prefers-reduced-motion` guard.

```js
fx("particle-morph", ({ layer }) => {
  const g = surface(layer);
  const pairs = Array.from({ length: 360 }, (_, i) => {
    const a = i * Math.PI / 180, r = 60 + 22 * Math.cos(5*a);
    return [72*Math.cos(a), 72*Math.sin(a), r*Math.cos(a), r*Math.sin(a)];
  });
  return ({ progress: p }) => {
    const t = p*p*(3-2*p);
    g.fillStyle = "#191a18"; g.fillRect(0,0,320,200); g.fillStyle = "#efcf9d";
    for (const [x,y,u,v] of pairs)
      g.fillRect(160+x+(u-x)*t, 100+y+(v-y)*t, 2, 2);
  };
});
```

### FX-04 — Record Wall (`record-wall`)

Lay out linked square sleeves on a shelf with room above the row. Mark each link `data-part` and put its cover inside an image. Translate and tilt the cover while the link keeps its hit area.

**Reduced motion** · Linked sleeves via the shared `prefers-reduced-motion` guard.

```js
fx("record-wall", ({ host, parts, on, style }) => {
  style(host, { perspective: "800px" });
  for (const link of parts) {
    const cover = link.querySelector("img");
    const update = () => {
      const open = link.matches(":hover, :focus-within");
      style(cover, { transformOrigin: "bottom left", transition: "transform 220ms ease-out",
        transform: open ? "perspective(600px) translateY(-12%) rotateY(-18deg) rotateZ(-3deg)" :
          "perspective(600px) rotateY(-7deg)" });
    };
    for (const event of ["pointerenter","pointerleave","focusin","focusout"]) on(link,event,update);
    update();
  }
});
```

### FX-05 — Rift Transition (`rift-transition`)

At scene entry, place a local outgoing-scene poster in `data-from` on the destination host. Two complementary jagged clips meet along the tear. Pull them toward opposite edges to expose the already committed destination.

**Reduced motion** · Destination scene via the shared `prefers-reduced-motion` guard.

```js
fx("rift-transition", ({ host, layer, animate, style }) => {
  style(host, { overflow: "clip" });
  for (const side of [-1,1]) {
    const pane = layer();
    const seam = "51% 0, 46% 32%, 54% 47%, 48% 73%, 52% 100%";
    Object.assign(pane.style, { background: 'center / cover url("' + host.dataset.from + '")',
      backgroundColor: "#211f1d",
      clipPath: "polygon(" + (side < 0 ? "0 0," + seam + ",0 100%" : "100% 0," + seam + ",100% 100%") + ")",
      opacity: "0" });
    animate(pane, [{ opacity: 1, transform: "none" },
      { opacity: 0, transform: "perspective(800px) translateX(" + side*55 + "%) rotateY(" + side*18 + "deg)" }]);
  }
});
```

### FX-06 — Floral Scramble (`floral-scramble`)

Arrange petal-shaped `data-part` spans around a botanical seal using absolute offsets and CSS `rotate`. Animate the independent translate and scale properties so the authored angles survive settlement.

**Reduced motion** · Settled bloom via the shared `prefers-reduced-motion` guard.

```js
fx("floral-scramble", ({ parts, animate }) => {
  parts.forEach((petal, i) => {
    const angle = i * 2.39996;
    animate(petal, [{ translate: Math.cos(angle)*64 + "px " + Math.sin(angle)*48 + "px",
      rotate: (i%2 ? 45 : -45) + "deg", scale: ".35", opacity: 0 }, {}],
      { duration: 560, delay: Math.min(160,i*12), fill: "backwards" });
  });
});
```

### FX-07 — Grid Collage (`grid-collage`)

Author an asymmetric image grid with varied row spans. Mark links `data-part` and clip their overflowing images. Offset alternating crops in opposite directions and expand the focused crop inside its stationary cell.

**Reduced motion** · Editorial grid via the shared `prefers-reduced-motion` guard.

```js
fx("grid-collage", ({ parts, style, on, wake }) => {
  const images = parts.map(link => link.querySelector("img"));
  for (const link of parts) {
    style(link, { overflow: "hidden" });
    on(link,"pointerenter",wake); on(link,"pointerleave",wake);
  }
  return ({ progress }) => images.forEach((img,i) => {
    const active = parts[i].matches(":hover, :focus-within");
    const drift = (progress-.5)*(i%2 ? 8 : -8);
    style(img, { transform: "translateY(" + drift + "%) scale(" + (active ? 1.22 : 1.12) + ")",
      transition: "transform 140ms ease-out" });
  });
});
```

### FX-08 — Book Flip (`book-flip`)

Use native `<details>` with a summary labeled “Turn page” and a spread inside. Give its art panel the local page illustration and a left-hand binding. On opening, turn the incoming leaf and roll the binding shadow off its face.

**Reduced motion** · Openable spread via the shared `prefers-reduced-motion` guard.

```js
fx("book-flip", ({ host, art, on, animate, style }) => {
  const book = host.matches("details") ? host : host.querySelector("details");
  style(art, { transformOrigin: "left center", backfaceVisibility: "hidden" });
  on(book,"toggle", () => {
    if (book.open) animate(art, [
      { transform: "perspective(900px) rotateY(-88deg)", boxShadow: "inset 48px 0 32px -16px #20181099" },
      { transform: "perspective(900px) rotateY(0deg)", boxShadow: "inset 2px 0 4px #20181022" }
    ], { duration: 520 });
  });
});
```

### FX-09 — Warped Grid (`warped-grid`)

Paint a receding grid on a canvas above its poster. Pointer velocity bends nearby intersections. Exponential damping returns the grid to its resting perspective after the pointer stops.

**Reduced motion** · Straight grid poster via the shared `prefers-reduced-motion` guard.

```js
fx("warped-grid", ({ layer, point }) => {
  const g = surface(layer); let last = .5, speed = 0;
  return ({ dt }) => {
    speed = clamp(speed*Math.exp(-12*dt)+(point.x-last)*150,-24,24); last = point.x;
    g.fillStyle="#191b1a"; g.fillRect(0,0,320,200); g.strokeStyle="#acae9d"; g.beginPath();
    function vertex(i,j) {
      const d = j/12, x = 160+(i-8)*(5+23*d), y = 30+165*d*d;
      const near = Math.exp(-Math.hypot(x-320*point.x,y-200*point.y)/60);
      return [x+speed*near,y+speed*.6*near];
    }
    for (let i=0;i<=16;i++) for (let j=0;j<=12;j++) {
      const p=vertex(i,j);
      if (i<16) { g.moveTo(...p); g.lineTo(...vertex(i+1,j)); }
      if (j<12) { g.moveTo(...p); g.lineTo(...vertex(i,j+1)); }
    }
    g.stroke(); return Math.abs(speed)>.08;
  };
});
```

### FX-10 — Walkthrough Zoom (`walkthrough-zoom`)

Use a tall scroll track with a sticky, clipped stage (`data-art`). Center a series of concentric architectural frames (`data-part`) on its floor line. Advancing the virtual camera changes each frame's apparent size and clips it as it passes the eye. Keep an elevation drawing beneath the stage.

**Reduced motion** · Corridor elevation via the shared `prefers-reduced-motion` guard.

```js
fx("walkthrough-zoom", ({ art, parts, style }) => {
  style(art, { perspective: "600px", perspectiveOrigin: "50% 58%", overflow: "clip" });
  return ({ progress }) => parts.forEach((frame,i) => {
    const z = progress * parts.length*240 - i*240;
    style(frame, { position: "absolute", inset: "12%", border: "4px solid currentColor",
      transform: "translateZ(" + z + "px)", opacity: String(clamp((570-z)/100)) });
  });
});
```

### FX-11 — Liquid Cursor Reveal (`liquid-cursor-reveal`)

Stack two same-size images in a CSS grid. The top, alternate image is `data-art` and carries a caption in the static layout. Cut three soft lobes into its mask. Use this for decorative variants of the same subject. For meaningful before/after comparisons, retain a labeled native toggle for touch and keyboard. A lagging lobe stretches the liquid edge during fast movement. For touch, keep the alternate visible.

**Reduced motion** · Alternate image and caption via the shared `prefers-reduced-motion` guard.

```js
fx("liquid-cursor-reveal", ({ art, host, point, style }) => {
  if (!matchMedia("(hover: hover)").matches || !CSS.supports("mask-image","radial-gradient(black,transparent)")) return;
  let x=.5, y=.5;
  return () => {
    x+=(point.x-x)*.22; y+=(point.y-y)*.22;
    const spot = (u,v,r) => "radial-gradient(circle at "+100*u+"% "+100*v+"%, black "+r+"px, transparent "+(r+8)+"px)";
    const mask = [spot(point.x,point.y,42),spot(x,y,32),spot((point.x+x)/2,(point.y+y)/2,36)];
    style(art, { maskImage: host.matches(":focus-within") ? "none" : mask.join(","),
      opacity: point.inside || host.matches(":focus-within") ? "1" : "0" });
    return Math.hypot(x-point.x,y-point.y)>.001;
  };
});
```

### FX-12 — 3D Page Flythrough (`3d-page-flythrough`)

Use a sticky art stage inside a tall chapter. Its `data-part` page illustrations have ordered captions in normal document flow. Stagger the planes along Z and across the optical axis. Each page crosses the near plane before the next page fills the viewport.

**Reduced motion** · Ordered page stack via the shared `prefers-reduced-motion` guard.

```js
fx("3d-page-flythrough", ({ art, parts, style }) => {
  style(art, { perspective: "750px", overflow: "clip" });
  return ({ progress }) => parts.forEach((page,i) => {
    const z=(progress*parts.length-i)*600-450;
    style(page, { position: "absolute", inset: "12% 15%",
      opacity: String(clamp((700-z)/180)*clamp((z+1750)/300)),
      transform: "translate3d("+((i%2 ? 1 : -1)*12)+"%,0,"+z+"px) rotateY("+(i%2 ? -8 : 8)+"deg)" });
  });
});
```

### FX-13 — Object Click Momentum (`object-click-momentum`)

Wrap the decorative object in a native spin button. A click adds angular velocity. Horizontal drag distance sets the release impulse. Integrate angular velocity by elapsed seconds and stop the loop after friction settles the object.

**Reduced motion** · Still object via the shared `prefers-reduced-motion` guard.

```js
fx("object-click-momentum", ({ host, art, on, style, wake }) => {
  let start, dragged=false, angle=0, velocity=0;
  style(host,{touchAction:"pan-y"});
  on(host,"pointerdown",e => { start=e.clientX; dragged=false; host.setPointerCapture(e.pointerId); });
  on(host,"pointerup",e => {
    if (start===undefined) return;
    const dx=e.clientX-start; start=undefined; dragged=Math.abs(dx)>5;
    if (dragged) { velocity=clamp(dx*4,-720,720); wake(); }
  });
  on(host,"pointercancel",() => { start=undefined; dragged=false; });
  on(host,"click",e => { if (!dragged || e.detail===0) velocity+=240; dragged=false; wake(); });
  return ({ dt }) => {
    angle=(angle+velocity*dt)%360; velocity*=Math.exp(-4*dt);
    style(art,{transform:"perspective(700px) rotateY("+angle+"deg)"});
    return Math.abs(velocity)>.3;
  };
});
```

### FX-14 — Particle Disintegration (`particle-disintegration`)

Use a same-origin image in an 8:5 native replay button. Sample opaque pixels into colored fragments once. On activation, hide the original, advect fragments to the right under gravity, then restore the intact image for replay.

**Reduced motion** · Intact source via the shared `prefers-reduced-motion` guard.

```js
fx("particle-disintegration", ({ host, art, layer, style, on, wake }) => {
  const data=sample(art,80,50).data, g=surface(layer), bits=[];
  for (let i=0;i<data.length;i+=4) if (data[i+3]>64) {
    bits.push({x:i/4%80*4,y:Math.floor(i/320)*4,vx:20+Math.random()*100,
      vy:-60*Math.random(),color:"rgb("+data.slice(i,i+3).join(",")+")"});
  }
  let age=1;
  on(host,"click",()=>{ age=0; wake(); });
  return ({ dt }) => {
    age=Math.min(1,age+dt); g.clearRect(0,0,320,200);
    style(art,{opacity:age<1 ? "0" : "1"});
    if (age>=1) return;
    g.globalAlpha=1-age;
    for (const b of bits) {
      g.fillStyle=b.color; g.fillRect(b.x+b.vx*age,b.y+b.vy*age+84*age*age,4,4);
    }
    g.globalAlpha=1; return true;
  };
});
```

### FX-15 — Genie Scroll (`genie-scroll`)

Put a panel screenshot in an 8:5 stage and mark its lower-right destination with a separate labeled anchor. Resample horizontal strips along quadratic Bézier paths. The leading edge reaches the anchor first and the trailing edge catches up.

**Reduced motion** · Full panel via the shared `prefers-reduced-motion` guard.

```js
fx("genie-scroll", ({ art, layer, style }) => {
  const g=surface(layer), rows=80;
  style(art,{opacity:"0"});
  const bez=(a,b,c,t)=>(1-t)*(1-t)*a+2*t*(1-t)*b+t*t*c;
  return ({ progress }) => {
    g.clearRect(0,0,320,200);
    for (let i=0;i<rows;i++) {
      const v=i/rows, t=clamp(progress*1.5-(1-v)*.5);
      const x=bez(0,20,290,t), y=bez(v*200,190,194,t);
      const width=bez(320,280,8,t), h=art.naturalHeight/rows;
      g.drawImage(art,0,i*h,art.naturalWidth,h,x,y,width,(1-t)*200/rows+1);
    }
  };
});
```

### FX-16 — 3D Product Flip (`3d-product-flip`)

Use native details with a persistent summary and a product illustration outside the collapsible content. Reserve enough height for the taller face in both states. Mark the illustration `data-art` and the specs panel `data-part`. Place the two faces in the same reserved grid cell below the summary. Opening turns the back face toward the viewer and sweeps a narrow highlight across it.

**Reduced motion** · Native specs disclosure via the shared `prefers-reduced-motion` guard.

```js
fx("3d-product-flip", ({ host, art, parts:[specs], style, layer, on, animate }) => {
  const details=host.querySelector("details") || host;
  style(art,{backfaceVisibility:"hidden",transition:"transform 420ms ease-in-out"});
  style(specs,{backfaceVisibility:"hidden",position:"relative"});
  const shine=layer("div",specs);
  Object.assign(shine.style,{opacity:"0",background:"linear-gradient(110deg,transparent 38%,#fff8 48%,transparent 58%)",
    backgroundSize:"240% 100%"});
  function update(play) {
    style(art,{transform:"perspective(800px) rotateY("+(details.open ? 180 : 0)+"deg)"});
    if (play && details.open) {
      animate(specs,[{transform:"perspective(800px) rotateY(-180deg)"},{transform:"perspective(800px) rotateY(0deg)"}],{duration:420});
      animate(shine,[{opacity:0,backgroundPosition:"100% 0"},{opacity:.65,offset:.7},{opacity:0,backgroundPosition:"0% 0"}]);
    }
  }
  on(details,"toggle",()=>update(true)); update(false);
});
```

### FX-17 — Hyperspace Tunnel (`hyperspace-tunnel`)

Use a local tunnel poster under the canvas. Seed stars on rays and project by inverse depth. A short acceleration ramp lengthens streaks before the poster returns. Keep the vanishing point clear of labels.

**Reduced motion** · Still tunnel poster via the shared `prefers-reduced-motion` guard.

```js
fx("hyperspace-tunnel", ({ layer }) => {
  const g=surface(layer);
  const stars=Array.from({length:180},(_,i)=>({a:i*2.39996,r:5+(i*37)%85,z:(i+.5)/180}));
  return ({ time }) => {
    g.clearRect(0,0,320,200); if(time>=1.2) return;
    g.globalAlpha=clamp((1.2-time)/.25); g.fillStyle="#111719"; g.fillRect(0,0,320,200);
    g.strokeStyle="#dfddd2"; g.beginPath();
    for (const s of stars) {
      const z=(s.z+2-time*time*.7)%1+.06, dx=s.r*Math.cos(s.a),dy=s.r*Math.sin(s.a);
      g.moveTo(160+dx/(z+.03+time*.04),100+dy/(z+.03+time*.04));
      g.lineTo(160+dx/z,100+dy/z);
    }
    g.stroke(); g.globalAlpha=1; return true;
  };
});
```

### FX-18 — Clip Path Reveal (`clip-path-reveal`)

Reveal an incoming figure from its caption-side corner. Keep clip shapes compatible across keyframes. An inset curtain can use `inset(0 100% 0 0)` to `inset(0)` with the same timing.

**Reduced motion** · Open curtain via the shared `prefers-reduced-motion` guard.

```js
fx("clip-path-reveal", ({ art, animate }) => {
  animate(art,[{clipPath:"circle(0% at 12% 85%)"},{clipPath:"circle(145% at 12% 85%)"}],
    { duration:480, easing:"cubic-bezier(.2,.75,.25,1)" });
});
```

### FX-19 — Cylinder Carousel (`cylinder-carousel`)

Use 3–12 linked covers (`data-part`) in a reserved art stage. Set equal cover widths in CSS. Focus moves the selected link to the front. Horizontal drags and horizontal wheel gestures step the same selection. Keep vertical wheel and touch scrolling native.

**Reduced motion** · Linked gallery via the shared `prefers-reduced-motion` guard.

```js
fx("cylinder-carousel", ({ host, art, parts, style, on }) => {
  if(parts.length<3) return;
  let index=0,start,blockClick=false,lastWheel=-Infinity;
  style(art,{perspective:"900px",touchAction:"pan-y",overflow:"clip"});
  function select(n) {
    index=(n+parts.length)%parts.length;
    const step=360/parts.length;
    const radius=parts[0].offsetWidth/(2*Math.tan(Math.PI/parts.length));
    parts.forEach((el,i)=>style(el,{position:"absolute",left:"50%",top:"50%",backfaceVisibility:"hidden",
      transition:"transform 300ms ease-out",transform:"translate(-50%,-50%) translateZ("+
        -radius+"px) rotateY("+(i-index)*step+"deg) translateZ("+radius+"px)"}));
  }
  parts.forEach((el,i)=>on(el,"focus",()=>select(i)));
  on(host,"keydown",e=>{
    if(!["ArrowLeft","ArrowRight"].includes(e.key)) return;
    e.preventDefault(); select(index+(e.key==="ArrowLeft"?-1:1)); parts[index].focus();
  });
  on(art,"pointerdown",e=>{start=e.clientX;blockClick=false;});
  on(art,"pointercancel",()=>{start=undefined;});
  on(art,"pointerup",e=>{
    if(start!==undefined && Math.abs(e.clientX-start)>28) {
      blockClick=true; select(index+(e.clientX<start?1:-1));
    }
    start=undefined;
  });
  on(art,"click",e=>{if(blockClick){e.preventDefault();blockClick=false;}},{capture:true});
  on(art,"wheel",e=>{
    if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)) return;
    e.preventDefault();
    if(e.timeStamp-lastWheel>220){select(index+Math.sign(e.deltaX));lastWheel=e.timeStamp;}
  },{passive:false});
  return ()=>{select(index);};
});
```

### FX-20 — Agentic Build (`agentic-build`)

Mark four decorative preview layers `data-part` in wireframe, layout, tokens and final order. Place them in the same grid cell above the semantic preview and hide them with `[data-fx="agentic-build"] [data-part] { visibility: hidden }`. The recipe makes only the active construction layer visible. Keep the current semantic build preview in the app. Dispatch `new CustomEvent("build-step", {detail: n})` on the host after each real milestone (0–3) and persist `n` in `data-step` for remounts. Announce build status once in the app's status region.

**Reduced motion** · Current build preview via the shared `prefers-reduced-motion` guard.

```js
fx("agentic-build", ({ host, parts, style, on, animate }) => {
  function show(value,play) {
    const n=Number(value);
    if(!Number.isInteger(n) || !parts[n]) return;
    parts.forEach((el,i)=>style(el,{visibility:i===n?"visible":"hidden"}));
    if(play) animate(parts[n],[{clipPath:"inset(0 0 100%)",opacity:.6},{clipPath:"inset(0)",opacity:1}],
      {duration:240});
  }
  show(host.dataset.step ?? 3,false);
  on(host,"build-step",e=>show(e.detail,true));
});
```

### FX-21 — Magnetic Dock Magnification (`magnetic-dock`)

Use an evenly spaced dock of links marked `data-part`, each wrapping an icon. Enlarge the focused icon and its neighbors with a Gaussian falloff. Transform only the icon and reserve headroom above the dock.

**Reduced motion** · Fixed icons via the shared `prefers-reduced-motion` guard.

```js
fx("magnetic-dock", ({ host, parts, point, style }) => {
  return () => {
    const focused=parts.findIndex(el=>el.matches(":focus-visible"));
    const center=focused>=0 ? focused : point.x*parts.length-.5;
    parts.forEach((link,i)=>{
      const gain=(point.inside || focused>=0) ? .55*Math.exp(-((i-center)**2)/1.6) : 0;
      style(link.firstElementChild,{display:"inline-block",transformOrigin:"bottom",
        transform:"scale("+(1+gain)+")",transition:"transform 100ms ease-out"});
    });
  };
});
```

### FX-22 — Scroll-Scrubbed Hardware Exploded View (`exploded-view-scroll`)

Export aligned transparent component layers from a single orthographic view. Mark them `data-part` inside a sticky diagram. Provide `data-dx` and `data-dy` in pixels for each part’s exploded offset. Print labels on a separate static diagram or in the legend.

**Reduced motion** · Labeled assembly diagram via the shared `prefers-reduced-motion` guard.

```js
fx("exploded-view-scroll", ({ art, parts, style }) => {
  style(art,{perspective:"1000px"});
  const offsets=parts.map(el=>[Number(el.dataset.dx)||0, Number(el.dataset.dy)||0]);
  return ({progress})=>{
    const p=clamp((progress-.2)/.6), t=p*p*(3-2*p);
    parts.forEach((el,i)=>{
      const [x,y]=offsets[i];
      style(el,{position:"absolute",inset:"0",transform:"translate3d("+x*t+"px,"+
        y*t+"px,"+i*5*t+"px)"});
    });
  };
});
```

### FX-23 — Diagonal Curtain Shutter Route Wipe (`curtain-shutter-wipe`)

Place a reusable overlay host over the route outlet. After committing the route and moving focus to its heading, dispatch `route-commit` on that host. Four overlapping diagonal slats retract in sequence. Give the overlay `pointer-events: none` and an explicit stacking order.

**Reduced motion** · Immediate destination via the shared `prefers-reduced-motion` guard.

```js
fx("curtain-shutter-wipe", ({ host, layer, on, animate, style }) => {
  style(host,{overflow:"clip",pointerEvents:"none"});
  const slats=Array.from({length:4},(_,i)=>{
    const el=layer(), x=i*30-20;
    Object.assign(el.style,{background:"var(--route-curtain,#292622)",opacity:"0",
      clipPath:"polygon("+x+"% 0,"+(x+31)+"% 0,"+(x+51)+"% 100%,"+(x+20)+"% 100%)"});
    return el;
  });
  on(host,"route-commit",()=>slats.forEach((el,i)=>{
    el.getAnimations().forEach(a=>a.finish());
    animate(el,[{opacity:1,translate:"0 0"},{opacity:1,translate:"-21% -101%"}],
      {delay:30*i,duration:300,fill:"backwards"});
  }));
});
```

### FX-24 — Specular / Metallic Foil Tilt Card (`holographic-foil-tilt`)

Use a `data-art` wrapper around the printed card image so its highlight can be clipped to the artwork. Map normalized coordinates to shallow pitch and yaw, then move the metallic band across the print in the opposite direction. Keep the surrounding link stationary.

**Reduced motion** · Printed finish via the shared `prefers-reduced-motion` guard.

```js
fx("holographic-foil-tilt", ({ art, point, layer, style }) => {
  style(art,{position:"relative",overflow:"clip",transition:"transform 120ms ease-out"});
  const foil=layer("div",art);
  Object.assign(foil.style,{mixBlendMode:"screen",backgroundSize:"240% 100%",
    backgroundImage:"linear-gradient(112deg,transparent 32%,#b78c56 45%,#fff4ce 50%,#749c99 56%,transparent 68%)"});
  return ()=>{
    style(art,{transform:"perspective(700px) rotateX("+(.5-point.y)*12+"deg) rotateY("+(point.x-.5)*16+"deg)"});
    foil.style.opacity=point.inside?".48":"0"; foil.style.backgroundPosition=(1-point.x)*100+"% 50%";
  };
});
```

### FX-25 — Metaball / Gooey Viscous Cluster (`metaball-gooey-cluster`)

Use an inline SVG with a uniquely named filter containing `<feGaussianBlur stdDeviation="5"/>` followed by `<feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/>`. Mark a tightly bounded group of colored dots `data-art`, then mark its children `data-part`. Blur joins nearby edges and the alpha threshold restores a crisp outline.

**Reduced motion** · Separate dots via the shared `prefers-reduced-motion` guard.

```js
fx("metaball-gooey-cluster", ({ host, art, parts, point, style }) => {
  style(art,{filter:"url(#"+host.querySelector("filter").id+")"});
  return ()=>parts.forEach((dot,i)=>{
    const lag=1/(1+i*.65);
    style(dot,{translate:(point.x-.5)*62*lag+"px "+(point.y-.5)*48*lag+"px",
      transition:"translate "+(120+i*50)+"ms ease-out"});
  });
});
```

### FX-26 — Luminance Pixel-Sort Transition Wipe (`pixel-sort-glitch-wipe`)

Downsample the destination image once. Sort 16-pixel runs in each row by luminance, then sweep the boundary between sorted and original runs across the frame. The final state uses the original-resolution DOM image.

**Reduced motion** · Clean destination via the shared `prefers-reduced-motion` guard.

```js
fx("pixel-sort-glitch-wipe", ({ art, layer }) => {
  const w=160,h=100,raw=sample(art,w,h),sorted=new ImageData(new Uint8ClampedArray(raw.data),w,h);
  const luma=i=>.2126*raw.data[i]+.7152*raw.data[i+1]+.0722*raw.data[i+2];
  for(let y=0;y<h;y++) for(let x=0;x<w;x+=16) {
    const start=4*(y*w+x);
    const order=Array.from({length:16},(_,j)=>start+4*j).sort((a,b)=>luma(a)-luma(b));
    order.forEach((src,j)=>sorted.data.set(raw.data.subarray(src,src+4),start+j*4));
  }
  const tile=document.createElement("canvas"); tile.width=w; tile.height=h;
  tile.getContext("2d").putImageData(sorted,0,0);
  const g=surface(layer); g.imageSmoothingEnabled=false;
  return ({time})=>{
    g.clearRect(0,0,320,200);
    const x=Math.floor(w*clamp(time/.55));
    if(x===w) return;
    g.drawImage(tile,x,0,w-x,h,2*x,0,(w-x)*2,200); return true;
  };
});
```

#### Shared shader plane for FX-27, FX-28, FX-33 and FX-34

Copy this helper alongside the mounting pattern for shader recipes. It draws into a transparent canvas positioned over the host's CSS box. Supply a borderless host with explicit dimensions and decoded local textures. A single quad suits fragment effects. Subdivide it only for vertex displacement.

```js
function plane({ layer, cleanup, on }, fragment, images = [], vertex, columns = 1, rows = 1) {
  const canvas=layer("canvas");
  Object.assign(canvas.style,{width:"100%",height:"100%",visibility:"hidden"});
  const gl=canvas.getContext("webgl",{alpha:true,antialias:false,depth:false});
  if(!gl) throw Error("WebGL unavailable");
  cleanup.push(()=>gl.getExtension("WEBGL_lose_context")?.loseContext());
  on(canvas,"webglcontextlost",()=>{canvas.style.visibility="hidden";});
  function shader(type,source) {
    const s=gl.createShader(type); cleanup.push(()=>gl.deleteShader(s));
    gl.shaderSource(s,source); gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  const program=gl.createProgram(); cleanup.push(()=>gl.deleteProgram(program));
  const declarations="uniform mediump vec4 inputState; varying mediump vec2 uv;\n";
  gl.attachShader(program,shader(gl.VERTEX_SHADER,"attribute vec2 pos; "+declarations+
    "void main(){ uv=pos*.5+.5; "+(vertex || "gl_Position=vec4(pos,0.,1.);")+" }"));
  gl.attachShader(program,shader(gl.FRAGMENT_SHADER,"precision mediump float; "+declarations+
    "uniform sampler2D photo; uniform sampler2D depthMap;\n"+fragment));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const points=[];
  for(let j=0;j<rows;j++) for(let i=0;i<columns;i++) {
    const x=2*i/columns-1,y=2*j/rows-1,u=x+2/columns,v=y+2/rows;
    points.push(x,y,u,y,x,v,x,v,u,y,u,v);
  }
  const buffer=gl.createBuffer(); cleanup.push(()=>gl.deleteBuffer(buffer));
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,"pos"); gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  images.forEach((img,i)=>{
    if(!img.naturalWidth || Math.max(img.naturalWidth,img.naturalHeight)>gl.getParameter(gl.MAX_TEXTURE_SIZE))
      throw Error("Texture unavailable or too large");
    const tex=gl.createTexture(); cleanup.push(()=>gl.deleteTexture(tex));
    gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.uniform1i(gl.getUniformLocation(program,i===0?"photo":"depthMap"),i);
  });
  if(gl.getError()!==gl.NO_ERROR) throw Error("Plane setup failed");
  const input=gl.getUniformLocation(program,"inputState");
  return (rect,x=.5,y=.5,time=0,amount=0)=>{
    if(gl.isContextLost() || !rect.width || !rect.height) return;
    const scale=Math.min(devicePixelRatio,1.5,Math.sqrt(1000000/(rect.width*rect.height)));
    const w=Math.max(1,Math.round(rect.width*scale)),h=Math.max(1,Math.round(rect.height*scale));
    if(canvas.width!==w || canvas.height!==h) {canvas.width=w;canvas.height=h;}
    gl.viewport(0,0,w,h); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform4f(input,x,1-y,time,amount);
    gl.drawArrays(gl.TRIANGLES,0,points.length/2); canvas.style.visibility="visible";
  };
}
```

### FX-27 — 2.5D Depth-Map Pointer Parallax (`depth-map-parallax`)

Register the photo and a grayscale depth map at the same crop. Keep the map in a hidden `img[data-depth]`. White texels move toward the pointer faster than black texels. Inset the sampling UVs to pay for edge travel. Keep bright foreground boundaries clean in the authored map.

**Reduced motion** · Flat photograph via the shared `prefers-reduced-motion` guard.

```js
fx("depth-map-parallax", ctx => {
  const draw=plane(ctx,`
    void main(){
      float depth=texture2D(depthMap,uv).r;
      vec2 shifted=mix(vec2(.025),vec2(.975),uv)+(inputState.xy-.5)*(depth-.5)*.075;
      gl_FragColor=texture2D(photo,shifted);
    }`,[ctx.art,ctx.host.querySelector("[data-depth]")]);
  return ({rect})=>draw(rect,ctx.point.x,ctx.point.y);
});
```

### FX-28 — Vertex-Displaced Cloth / Silk Ribbon Wave (`ribbon-cloth-wave`)

Subdivide a narrow strip along its length. Two sine waves bend the centerline and twist the width. Shade the fold from its phase and run one short settling wave. Use a local ribbon poster. Match its ground with `[data-fx="ribbon-cloth-wave"] > canvas { background: var(--ribbon-ground, #211b17) }` so the moving silk covers the printed silhouette.

**Reduced motion** · Still ribbon poster via the shared `prefers-reduced-motion` guard.

```js
fx("ribbon-cloth-wave", ctx => {
  const fragment=`
    void main(){
      float fold=.5+.5*cos(uv.x*9.+inputState.z*1.6+uv.y*1.8);
      vec3 silk=mix(vec3(.25,.13,.08),vec3(.93,.73,.48),pow(fold,2.));
      gl_FragColor=vec4(silk,1.);
    }`;
  const vertex=`
    float phase=pos.x*4.5+inputState.z*1.6;
    float center=.23*sin(phase)+.06*sin(2.*phase);
    float breadth=.16+.11*cos(phase);
    gl_Position=vec4(pos.x*.94,center+pos.y*breadth,0.,1.);`;
  const draw=plane(ctx,fragment,[],vertex,80,4);
  return ({rect,time})=>{
    draw(rect,.5,.5,Math.min(time,2)); return time<2;
  };
});
```

### FX-29 — Zoomable Spatial Infinite Canvas Board (`infinite-canvas-pan`)

Place noninteractive art or positioned project links inside a labeled, scrollable board (`data-art`). Give the viewport `tabindex="0"` and an accessible name. Put three native buttons marked `data-zoom="in"`, `out` and `reset` outside its viewport. Initially hide the three enhancement-only buttons with `[data-zoom] { display: none }`. Keep ordinary scrollbars and intrinsic board dimensions for the static version. In enhanced mode, drag empty space to pan arbitrarily far and zoom around the viewport center. Arrow keys pan the focused viewport. Focused links recenter on keyboard navigation.

**Reduced motion** · Scrollable board via the shared `prefers-reduced-motion` guard.

```js
fx("infinite-canvas-pan", ({ host, art, style, on }) => {
  const view=art.parentElement;
  let x=0,y=0,scale=1,drag;
  style(view,{overflow:"hidden",touchAction:"none"});
  style(art,{transformOrigin:"0 0"});
  const paint=()=>style(art,{transform:"translate("+x+"px,"+y+"px) scale("+scale+")"});
  function zoom(factor) {
    const next=clamp(scale*factor,.3,4), k=next/scale;
    x=view.clientWidth/2+(x-view.clientWidth/2)*k;
    y=view.clientHeight/2+(y-view.clientHeight/2)*k;
    scale=next; paint();
  }
  const directions={ArrowLeft:[48,0],ArrowRight:[-48,0],ArrowUp:[0,48],ArrowDown:[0,-48]};
  on(view,"keydown",e=>{
    if(e.target!==view || !Object.hasOwn(directions,e.key)) return;
    e.preventDefault();
    const [dx,dy]=directions[e.key]; x+=dx; y+=dy; paint();
  });
  on(view,"pointerdown",e=>{
    if(e.button || e.target.closest("a,button,input")) return;
    drag=[e.clientX-x,e.clientY-y];view.setPointerCapture(e.pointerId);
  });
  on(view,"pointermove",e=>{if(drag){x=e.clientX-drag[0];y=e.clientY-drag[1];paint();}});
  on(view,"lostpointercapture",()=>{drag=null;});
  on(view,"focusin",e=>{
    if(!e.target.matches(":focus-visible")) return;
    const a=e.target.getBoundingClientRect(),v=view.getBoundingClientRect();
    x+=v.left+(v.width-a.width)/2-a.left; y+=v.top+(v.height-a.height)/2-a.top; paint();
  });
  host.querySelectorAll("[data-zoom]").forEach(button=>{
    style(button,{display:"inline-block"});
    on(button,"click",()=>{
      if(button.dataset.zoom==="reset"){x=y=0;scale=1;paint();}
      else zoom(button.dataset.zoom==="in"?1.25:.8);
    });
  });
});
```

### FX-30 — Real-Time Bayer Dither / ASCII Cursor Lens (`ascii-dither-lens`)

Sample the image into a coarse cell grid once. Under the pointer, compare cell luminance to a 4×4 Bayer threshold, then draw one monospace glyph per cell inside a clipped lens. Clear the overlay on exit.

**Reduced motion** · Clean image via the shared `prefers-reduced-motion` guard.

```js
fx("ascii-dither-lens", ({ art, layer, point }) => {
  const w=64,h=40, pixels=sample(art,w,h).data, g=surface(layer);
  const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  return ()=>{
    g.clearRect(0,0,320,200); if(!point.inside) return;
    const cx=point.x*320,cy=point.y*200;
    g.save();g.beginPath();g.arc(cx,cy,38,0,2*Math.PI);g.clip();
    g.fillStyle="#242521";g.fillRect(cx-38,cy-38,76,76);g.fillStyle="#f1eddb";g.font="6px monospace";
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
      if(Math.abs(x*5-cx)>45 || Math.abs(y*5-cy)>45) continue;
      const i=4*(y*w+x),lum=(.21*pixels[i]+.72*pixels[i+1]+.07*pixels[i+2])/255;
      const rank=(bayer[(y%4)*4+x%4]+.5)/16;
      g.fillText(lum>rank?"#":lum>.25?"+":".",x*5,y*5+5);
    }
    g.restore();
  };
});
```

### FX-31 — Scroll-Pinned Stacking Card Deck (`stacking-card-deck`)

Place sequential articles (`data-part`) in one tall parent with room for the last card to scroll free. Opaque surfaces accumulate at stepped sticky offsets. Use this only when each card fits at the current viewport height. Resize and zoom can switch the deck back to normal flow.

**Reduced motion** · Sequential cards via the shared `prefers-reduced-motion` guard.

```js
fx("stacking-card-deck", ({ parts, style }) => {
  return ()=>{
    const fit=parts.every((card,i)=>card.offsetHeight+24+Math.min(i,4)*8<innerHeight);
    parts.forEach((card,i)=>style(card,{position:fit?"sticky":"relative",
      top:fit?(16+Math.min(i,4)*8)+"px":"auto",zIndex:String(i+1)}));
  };
});
```

### FX-32 — Overlapping Editorial Fan-Spread Cards (`accordion-fan-spread`)

Use a short horizontal row of linked editorial covers. Keep link hit areas in order. Overlap the cover images slightly, hinge them near the bottom edge, and open a gap around the active cover. Reserve space for the full fan.

**Reduced motion** · Linked card row via the shared `prefers-reduced-motion` guard.

```js
fx("accordion-fan-spread", ({ parts, style, on, wake }) => {
  for(const link of parts) {
    on(link,"pointerenter",wake); on(link,"pointerleave",wake);
  }
  return ()=>{
    let active=parts.findIndex(el=>el.matches(":focus-visible"));
    if(active<0) active=parts.findIndex(el=>el.matches(":hover"));
    parts.forEach((el,i)=>{
      const side=active<0?0:Math.sign(i-active), focus=i===active;
      style(el,{position:"relative",zIndex:String(focus?parts.length+1:i+1)});
      style(el.firstElementChild,{transformOrigin:"50% 100%",transition:"transform 220ms ease-out",
        transform:"translateX("+(side*12-i*4)+"%) rotate("+(focus?0:(i-(parts.length-1)/2)*3)+"deg) scale("+
        (focus?1.08:1)+")"});
    });
  };
});
```

### FX-33 — Synced DOM-to-WebGL Textured Shader Plane (`dom-to-webgl-plane`)

Wrap one decoded image in a borderless, padding-free host whose bounds match the image. The plane inherits that layout box, so scrolling, sticky positioning and resize move the texture with the DOM. Use an intrinsic-ratio image with no crop. For `object-fit: cover`, apply the same cover crop to the shader UVs.

**Reduced motion** · DOM image via the shared `prefers-reduced-motion` guard.

```js
fx("dom-to-webgl-plane", ctx => {
  const draw=plane(ctx,`
    void main(){
      vec2 offset=uv-inputState.xy;
      float lens=exp(-18.*dot(offset,offset))*inputState.w;
      vec2 sampleUV=clamp(uv-offset*lens*.12,0.,1.);
      gl_FragColor=texture2D(photo,sampleUV);
    }`,[ctx.art]);
  return ({rect})=>draw(rect,ctx.point.x,ctx.point.y,0,ctx.point.inside?1:0);
});
```

### FX-34 — Domain-Warped FBM Shader Ground (Dark/Light Invertible) (`aurora-mesh-shader`)

Use a solid CSS theme ground under a full-bleed plane. Four octaves of value noise drive a second, warped noise field. Change `data-theme` on the host to `light` or `dark` with the app’s theme switch. Ease the ground between ink and ivory. Keep text and hit targets on their own contrasting surface above the canvas.

**Reduced motion** · Theme ground via the shared `prefers-reduced-motion` guard.

```js
fx("aurora-mesh-shader", ctx => {
  const draw=plane(ctx,`
    float hash(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);
      q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    float fbm(vec2 p){
      float sum=0.,weight=.5;
      for(int i=0;i<4;i++){sum+=weight*noise(p);p=p*2.03+7.1;weight*=.5;}
      return sum;
    }
    void main(){
      vec2 p=uv*3.+vec2(inputState.z*.08,0.);
      vec2 warp=vec2(fbm(p),fbm(p+5.2));
      float n=fbm(p+warp*2.4);
      vec3 ink=mix(vec3(.05,.07,.07),vec3(.19,.30,.27),n);
      vec3 ivory=mix(vec3(.96,.94,.87),vec3(.66,.74,.68),n);
      gl_FragColor=vec4(mix(ink,ivory,inputState.w),1.);
    }`);
  const theme=()=>Number(ctx.host.dataset.theme==="light");
  const observer=new MutationObserver(ctx.wake);
  observer.observe(ctx.host,{attributes:true,attributeFilter:["data-theme"]});
  ctx.cleanup.push(()=>observer.disconnect());
  let mix=theme();
  return ({rect,time,dt})=>{
    mix+=(theme()-mix)*(1-Math.exp(-12*dt));
    draw(rect,.5,.5,Math.min(time,3),mix);
    return time<3 || Math.abs(mix-theme())>.002;
  };
});
```

### FX-35 — Cursor-Tracked Hairline Bento Spotlight Border (`bento-spotlight-border`)

Keep the token hairline as the card’s baseline border. Paint a radial accent on a second, 1px-padded layer. Subtract its content box so only the perimeter can receive the spotlight. Focus lights the top edge without moving the focus outline.

**Reduced motion** · Token hairline via the shared `prefers-reduced-motion` guard.

```js
fx("bento-spotlight-border", ({ host, point, layer }) => {
  if(!CSS.supports("mask-composite","exclude")) return;
  const rim=layer();
  Object.assign(rim.style,{borderRadius:"inherit",padding:"1px",
    mask:"linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
    maskComposite:"exclude"});
  return ()=>{
    const focus=host.matches(":focus-within");
    rim.style.opacity=point.inside || focus?"1":"0";
    const x=focus?50:100*point.x,y=focus?0:100*point.y;
    rim.style.background="radial-gradient(90px circle at "+x+"% "+y+"%, var(--accent-1,#bf8c54), transparent)";
  };
});
```

### FX-36 — 3D Hinged Origami Accordion Scroll Reveal (`origami-fold-scroll`)

Nest one `data-part` flap inside the preceding flap. Give each a fixed equal height, an opaque front and a local illustration slice. In the static layout the child begins immediately below its parent. During scroll, alternate hinge angles in world space by rotating each child relative to its parent. Keep captions in an adjacent ordered list.

**Reduced motion** · Unfolded sequence via the shared `prefers-reduced-motion` guard.

```js
fx("origami-fold-scroll", ({ art, parts, style }) => {
  style(art,{perspective:"1000px",perspectiveOrigin:"50% 0"});
  parts.forEach((flap,i)=>style(flap,{
    position:i?"absolute":"relative",top:i?"100%":"0",width:"100%",
    transformOrigin:"50% 0",transformStyle:"preserve-3d"
  }));
  return ({progress})=>{
    const fold=68*(1-clamp((progress-.15)/.65));
    parts.forEach((flap,i)=>{
      const angle=i===0?fold:(i%2?-2:2)*fold;
      style(flap,{transform:"rotateX("+angle+"deg)",
        boxShadow:"inset 0 6px 9px -6px rgb(20 18 16 / "+(fold/110)+")"});
    });
  };
});
```

## Archetype → Visual Effects Pairing Matrix

Read each row as a set of alternatives across page sections. Give the flagship the viewport to itself. Choose a secondary treatment where it serves a separate task.

| Archetype | Flagship surface | Section or transition | Interaction detail |
|---|---|---|---|
| Premium Product Launch | FX-22 · separate the hardware around its assembly axis | FX-18 · reveal the next finish | FX-16 · turn to specifications |
| Lusion-Style 3D Narrative | FX-10 · advance through the chapter corridor | FX-05 · tear between scenes | FX-33 · inspect a still between chapters |
| Funky Marketing Landing | FX-03 · morph the campaign emblem | FX-26 · resolve a new image | FX-25 · pull a cluster at the CTA |
| Classy Editorial Luxury | FX-07 · sequence photographs in a spread | FX-08 · turn the printed leaf | FX-32 · inspect related editions |
| Dense SaaS / Dev Tool | FX-29 · explore a spatial project board | FX-20 · show completed build milestones | FX-35 · locate the active tile |
| Athletic / Consumer Bento | FX-01 · light a training poster | FX-31 · stack workout chapters | FX-13 · spin an equipment illustration |
