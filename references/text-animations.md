# UI Forge text animations

## Overview & Quick Selection Rules

Record the ID, trigger, UI slot and static reading state in the Interactive Surface Map of the [Design Contract](./design-contract.md). IDs and slugs are permanent lookup keys. Each recipe has one primary category, even when it also suits another trigger.

- For a first impression, animate a short display line once. Use a masked rise for a product name and a word stagger for a sentence with natural beats.
- For navigation, preserve the hit area and accessible name. Put the effect inside an existing link or button and mirror hover on keyboard focus.
- Scrub text only when reading order belongs to the scroll narrative. Body copy, error messages, forms and dense tables should read immediately.
- Give data motion a real event such as a completed set or a settled query. Skip animation on rapid telemetry updates. Reserve ambient motion for a short decorative phrase with room to stand alone.

## Master Registry Table

Archetype keys follow the six [UI Forge templates](./quality-and-blueprints.md). P = Premium Product Launch, L = Lusion-Style 3D Narrative, F = Funky Marketing Landing, E = Classy Editorial Luxury, D = Dense SaaS / Dev Tool, A = Athletic / Consumer Bento. WAAPI means Web Animations API.

| ID | Slug | Name | Category | Primary Trigger | Best UI Slot | Recommended Stack | Best Archetypes | Reduced-Motion Fallback |
|---|---|---|---|---|---|---|---|---|
| TA-01 | `split-flap` | Split-Flap | Numeric & Data | Data change | Departure board | DOM + WAAPI | A, D | Final board |
| TA-02 | `typewriter` | Typewriter | Entry Reveals | Entry | Terminal prompt | DOM + WAAPI | D | Complete prompt |
| TA-03 | `scramble-decode` | Scramble Decode | Entry Reveals | Entry | Chapter code | DOM + JS | L, D | Decoded label |
| TA-04 | `masked-rise` | Masked Rise | Entry Reveals | Entry | Hero title | DOM + WAAPI | P, E, D | Unmasked title |
| TA-05 | `gradient-flow` | Gradient Flow | Continuous & Ambient | Entry | Finish name | CSS + WAAPI | P, F | Solid ink |
| TA-06 | `word-stagger` | Word Stagger | Entry Reveals | Entry | Campaign line | DOM + WAAPI | F, A | Full sentence |
| TA-07 | `variable-weight` | Variable Weight | Interactive & Hover | Pointer proximity | Variable-type specimen | CSS + JS | F, E | Default font axes |
| TA-08 | `marker-highlight` | Marker Highlight | Editorial & Emphasis | Entry | Pull quote phrase | CSS + WAAPI | E, F | Static mark |
| TA-09 | `number-count-up` | Number Count-Up | Numeric & Data | Data change | KPI tile | DOM + WAAPI | D, A | Final value |
| TA-10 | `rotating-word` | Rotating Word | Continuous & Ambient | Entry | Headline slot | DOM + WAAPI | F, P | Primary word |
| TA-11 | `scroll-reveal` | Scroll Reveal | Scroll-Choreographed | Scroll progress | Chapter lead | CSS scroll timeline | P, E | Full ink |
| TA-12 | `outline-to-fill` | Outline to Fill | Editorial & Emphasis | Entry | Edition title | CSS + WAAPI | E, A | Solid lettering |
| TA-13 | `rgb-glitch` | RGB Glitch | Editorial & Emphasis | Entry | Signal ident | DOM + WAAPI | L, F | Single ink layer |
| TA-14 | `text-on-path` | Text on Path | Continuous & Ambient | Entry | Circular seal | Inline SVG | E, F | Plain label |
| TA-15 | `squiggle-underline` | Squiggle Underline | Editorial & Emphasis | Entry | Editorial link | SVG + WAAPI | E, F | Static underline |
| TA-16 | `3d-extrude` | 3D Extrude | 3D / Shader / Mask | Pointer tilt | Sculpted wordmark | CSS + JS | L, A | Flat wordmark |
| TA-17 | `text-mask` | Text Mask | 3D / Shader / Mask | Entry | Material headline | CSS + WAAPI | L, P | Solid lettering |
| TA-18 | `strike-and-replace` | Strike and Replace | Editorial & Emphasis | Entry | Campaign punchline | DOM + WAAPI | F | Final punchline |
| TA-19 | `blur-in-reveal` | Blur-In Focus Reveal | Entry Reveals | Entry | Collection title | CSS + WAAPI | P, E | Crisp title |
| TA-20 | `kinetic-marquee` | Kinetic Marquee & Velocity Skew | Continuous & Ambient | Scroll velocity | Campaign ribbon | DOM + WAAPI | F, A | Single phrase |
| TA-21 | `slot-roll-hover` | Rolling Slot / Twin-Layer Hover Swap | Interactive & Hover | Hover or focus | Nav link | DOM + CSS | F, A | Single label |
| TA-22 | `magnetic-scatter` | Magnetic Scatter & Repel | Interactive & Hover | Pointer proximity | Interactive wordmark | DOM + JS | L, F | Fixed characters |
| TA-23 | `spotlight-reveal` | Spotlight / Torch Cursor Reveal | Interactive & Hover | Pointer move | Feature pull quote | CSS mask + JS | L, E | Full ink |
| TA-24 | `gooey-morph` | Liquid / Gooey SVG Morph | 3D / Shader / Mask | Entry | Display word pair | SVG filter + WAAPI | L, F | Final word |
| TA-25 | `stroke-draw` | Handwriting SVG Stroke Draw | Editorial & Emphasis | Entry | Signature mark | SVG + WAAPI | E | Typeset signature |
| TA-26 | `perspective-flip` | 3D Perspective Flip / Cylinder Roll | 3D / Shader / Mask | Entry | Billboard headline | CSS + WAAPI | L, A | Front-facing line |
| TA-27 | `tracking-breathe` | Kinetic Tracking Breathe | Interactive & Hover | Hover or focus | Edition link | CSS transitions | E, P | Default tracking |
| TA-28 | `shutter-reveal` | Clip-Path Shutter / Venetian Blind Reveal | Scroll-Choreographed | Section entry | Chapter transition | IntersectionObserver + WAAPI | L, P | Open shutters |
| TA-29 | `wave-bounce` | Wavy Sine-Bounce Text | Continuous & Ambient | Entry | Celebration label | DOM + WAAPI | F, A | Still baseline |
| TA-30 | `slice-hover` | Split-Slice Dual-Tone Hover | Interactive & Hover | Hover or focus | Campaign link | DOM + CSS | F, A | Whole label |
| TA-31 | `specular-shimmer` | Specular Shimmer / Linear Sheen | Editorial & Emphasis | Entry | Metallic edition badge | CSS + WAAPI | P, E | Solid badge ink |
| TA-32 | `elastic-stretch` | Elastic Pull / Rubber Stretch | Interactive & Hover | Hover or focus | Action label | DOM + CSS | A, F | Natural proportions |

## Recipe mounting pattern

Copy the shared module below once, then append the JavaScript block for each chosen recipe to the same module. Each block registers existing elements by slug. Mount after rendering the markup. For component routes, register inside the mount hook and call the returned disposer on unmount. For new data, dispose, render the new final text and register again. The name-bearing host contains plain text only. Use a real heading, link, button or named output. Pass any required recipe-specific data attributes alongside the slug.

```html
<h1 data-ta="masked-rise" aria-label="Made for altitude">Made for altitude</h1>
<a href="/editions" data-ta="slot-roll-hover" aria-label="Editions">Editions</a>
<output data-ta="number-count-up" aria-label="84">84</output>
```

```css
[data-ta="number-count-up"], [data-ta="split-flap"] {
  font-variant-numeric: tabular-nums;
}
[data-ta="marker-highlight"] { text-decoration: underline .22em var(--accent-1, goldenrod); }
[data-ta="squiggle-underline"]:not(:has(> span[aria-hidden])) { text-decoration: underline wavy; }
@media (prefers-reduced-motion: reduce) {
  [data-ta] { scroll-behavior: auto; }
}
```

```js
function recipe(slug, build) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const cleanups = Array.from(document.querySelectorAll(`[data-ta="${slug}"]`), host => {
    const original = host.textContent;
    const label = host.getAttribute("aria-label") || original;
    host.setAttribute("aria-label", label);
    let stop = () => {};
    function mount() {
      stop();
      if (reduce.matches || matchMedia("(forced-colors: active)").matches) return;
      const controller = new AbortController();
      const cleanup = [];
      const span = (parent, value = "") => {
        const el = document.createElement("span");
        el.setAttribute("aria-hidden", "true");
        el.style.display = "inline-block";
        el.textContent = value;
        parent.append(el);
        return el;
      };
      host.replaceChildren();
      const v = span(host, original);
      v.style.position = "relative";
      const layer = (value = original) => {
        const el = span(v, value);
        Object.assign(el.style, { position: "absolute", inset: "0", pointerEvents: "none" });
        return el;
      };
      const animate = (el, frames, options = {}) => {
        const a = el.animate(frames, { duration: 420, easing: "ease-out", ...options });
        cleanup.push(() => a.cancel());
        return a;
      };
      const on = (target, event, fn) =>
        target.addEventListener(event, fn, { passive: true, signal: controller.signal });
      const split = (unit = "grapheme") => {
        v.replaceChildren();
        const out = [];
        const segmenter = new Intl.Segmenter(host.lang || document.documentElement.lang || undefined);
        for (const word of original.split(/(\s+)/u)) {
          if (!word || /^\s+$/u.test(word)) { v.append(word); continue; }
          const box = span(v, unit === "word" ? word : "");
          if (unit === "word") out.push(box);
          else for (const { segment } of segmenter.segment(word)) out.push(span(box, segment));
        }
        return out;
      };
      // Cache no viewport coordinates across frames. Read once before writing.
      const pointer = (paint, reset) => {
        let frame = 0, x, y;
        const clear = () => { cancelAnimationFrame(frame); frame = 0; reset(); };
        on(host, "pointermove", e => {
          if (e.pointerType === "touch") return;
          x = e.clientX; y = e.clientY;
          if (!frame) frame = requestAnimationFrame(() => {
            frame = 0;
            const r = host.getBoundingClientRect();
            paint((x - r.left) / Math.max(1, r.width), (y - r.top) / Math.max(1, r.height));
          });
        });
        on(host, "pointerleave", clear);
        on(host, "pointercancel", clear);
        cleanup.push(() => cancelAnimationFrame(frame));
      };
      const hover = fn => {
        const update = () => fn(host.matches(":focus-visible") ||
          (matchMedia("(hover: hover)").matches && host.matches(":hover")));
        for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) on(host, event, update);
        update();
      };
      stop = () => {
        controller.abort();
        cleanup.splice(0).forEach(fn => fn());
        host.textContent = original;
      };
      try {
        build({ host, v, original, layer, span, split, animate, on, cleanup, pointer, hover });
      } catch (error) {
        stop();
        console.warn(`Static fallback for ${slug}`, error);
      }
    }
    const colors = matchMedia("(forced-colors: active)");
    mount();
    reduce.addEventListener("change", mount);
    colors.addEventListener("change", mount);
    return () => {
      reduce.removeEventListener("change", mount);
      colors.removeEventListener("change", mount);
      stop();
    };
  });
  return () => cleanups.forEach(dispose => dispose());
}
```

All recipes below inherit the live media-query teardown. Static copy is the source of truth for first paint, reduced motion, forced colors and unsupported enhancement APIs.

## Entry Reveals

### TA-02 — Typewriter (`typewriter`)

Reveal one grapheme per tick. A trailing caret blinks during the hold. The second pass deletes and retypes once, then settles. Keep the prompt to a single short line.

**Archetype fit** · Dense SaaS / Dev Tool

**Reduced motion** · Complete prompt via the shared `prefers-reduced-motion` guard.

```js
recipe("typewriter", ({ v, original, layer, cleanup }) => {
  // A hidden full line reserves the final size while the overlay types.
  const ink = getComputedStyle(v).color;
  const typed = layer("");
  v.style.color = "transparent";
  typed.style.color = ink;
  typed.style.whiteSpace = "pre";
  const caret = document.createElement("span");
  caret.setAttribute("aria-hidden", "true");
  caret.textContent = "▏";
  const letters = Array.from(new Intl.Segmenter().segment(original), s => s.segment);
  const n = letters.length;
  let tick = 0;
  function render() {
    const count = tick <= n ? tick : tick <= n+5 ? n : tick <= 2*n+5 ? 2*n+5-tick : tick-2*n-5;
    typed.textContent = letters.slice(0,count).join("");
    typed.append(caret);
    caret.style.opacity = tick % 8 < 5 ? "1" : "0";
  }
  render();
  const timer = setInterval(() => {
    tick++;
    if (tick >= 3*n+5) { clearInterval(timer); typed.textContent = original; }
    else render();
  }, Math.min(65, 1000 / Math.max(1,n)));
  cleanup.push(() => clearInterval(timer));
});
```

### TA-03 — Scramble Decode (`scramble-decode`)

Use a short monospaced identifier. Reserve final glyph widths and progressively lock the resolved prefix.

**Archetype fit** · Lusion-Style 3D Narrative · Dense SaaS / Dev Tool

**Reduced motion** · Decoded label via the shared `prefers-reduced-motion` guard.

```js
recipe("scramble-decode", ({ split, cleanup }) => {
  const chars = split();
  const final = chars.map(el => el.textContent);
  const alphabet = "ABCDEF0123456789";
  let step = 0;
  const timer = setInterval(() => {
    step++;
    chars.forEach((el, i) => {
      el.textContent = i < step ? final[i] : alphabet[Math.floor(Math.random() * alphabet.length)];
    });
    if (step >= chars.length) clearInterval(timer);
  }, 40);
  cleanup.push(() => clearInterval(timer));
});
```

### TA-04 — Masked Rise (`masked-rise`)

A stationary word box clips its moving baseline. Preserve spaces between boxes so the heading still wraps.

**Archetype fit** · Premium Product Launch · Classy Editorial Luxury

**Reduced motion** · Unmasked title via the shared `prefers-reduced-motion` guard.

```js
recipe("masked-rise", ({ split, span, animate }) => {
  split("word").forEach((mask, i) => {
    mask.style.overflow = "hidden";
    mask.style.verticalAlign = "bottom";
    const word = mask.textContent;
    mask.textContent = "";
    animate(span(mask, word), [{ transform: "translateY(105%)" }, { transform: "none" }],
      { delay: Math.min(i * 45, 240), fill: "backwards" });
  });
});
```

### TA-06 — Word Stagger (`word-stagger`)

Lift each word on a shared ease-out curve. Cap the accumulated delay to keep the sentence readable.

**Archetype fit** · Funky Marketing Landing · Athletic / Consumer Bento

**Reduced motion** · Full sentence via the shared `prefers-reduced-motion` guard.

```js
recipe("word-stagger", ({ split, animate }) => {
  split("word").forEach((word, i) => animate(word,
    [{ opacity: 0, transform: "translateY(.45em)" }, { opacity: 1, transform: "none" }],
    { delay: Math.min(i * 55, 275), fill: "backwards", easing: "cubic-bezier(.18,.8,.24,1)" }));
});
```

### TA-19 — Blur-In Focus Reveal (`blur-in-reveal`)

Rack focus once on a short collection name. Keep blur small enough that the title stays recognizable.

**Archetype fit** · Premium Product Launch · Classy Editorial Luxury

**Reduced motion** · Crisp title via the shared `prefers-reduced-motion` guard.

```js
recipe("blur-in-reveal", ({ v, animate }) => {
  animate(v, [{filter: "blur(4px)", opacity: .65}, {filter: "blur(0)", opacity: 1}],
    {duration: 360});
});
```

## Interactive & Hover

### TA-07 — Variable Weight (`variable-weight`)

Use a locally loaded variable face with the indicated wght and wdth ranges. Reserve space for maximum width. A pressure wave follows the pointer across a short single-line specimen.

**Archetype fit** · Funky Marketing Landing · Classy Editorial Luxury

**Reduced motion** · Default font axes via the shared `prefers-reduced-motion` guard.

```js
recipe("variable-weight", ({ split, pointer }) => {
  const chars = split();
  const reset = () => chars.forEach(el => el.style.removeProperty("font-variation-settings"));
  pointer(x => chars.forEach((el, i) => {
    const near = Math.max(0, 1 - 4 * Math.abs(x - (i + .5) / chars.length));
    el.style.fontVariationSettings = `"wght" ${400 + 350 * near}, "wdth" ${100 + 12 * near}`;
  }), reset);
});
```

### TA-21 — Rolling Slot / Twin-Layer Hover Swap (`slot-roll-hover`)

Roll matching character pairs through clipped windows on a real CTA. Focus and hover share one state.

**Archetype fit** · Funky Marketing Landing · Athletic / Consumer Bento

**Reduced motion** · Single label via the shared `prefers-reduced-motion` guard.

```js
recipe("slot-roll-hover", ({ split, span, hover }) => {
  const tracks = split().map(box => {
    const c = box.textContent;
    box.textContent = "";
    Object.assign(box.style, {overflow: "hidden", height: "1.2em", lineHeight: "1.2", verticalAlign: "bottom"});
    const track = span(box);
    for (let i = 0; i < 2; i++) span(track, c).style.display = "block";
    track.style.transition = "transform 180ms ease-out";
    return track;
  });
  hover(active => tracks.forEach(el => el.style.transform = `translateY(${active ? -50 : 0}%)`));
});
```

### TA-22 — Magnetic Scatter & Repel (`magnetic-scatter`)

Repel characters near the cursor and spring them home on exit. Use a single, approximately monospaced word for this normalized distance model.

**Archetype fit** · Lusion-Style 3D Narrative · Funky Marketing Landing

**Reduced motion** · Fixed characters via the shared `prefers-reduced-motion` guard.

```js
recipe("magnetic-scatter", ({ split, pointer }) => {
  const chars = split();
  chars.forEach(el => el.style.transition = "transform 260ms cubic-bezier(.2,1.5,.4,1)");
  pointer((x,y) => chars.forEach((el,i) => {
    const dx = (i + .5) / chars.length - x;
    const strength = Math.max(0, 1 - Math.abs(dx) * 4);
    el.style.transform = `translate(${Math.sign(dx) * strength * 8}px,${(.5-y) * strength * 18}px)`;
  }), () => chars.forEach(el => el.style.transform = "none"));
});
```

### TA-23 — Spotlight / Torch Cursor Reveal (`spotlight-reveal`)

Illuminate an accent layer through a soft radial mask. Set the base ink to a readable color against the actual ground.

**Archetype fit** · Lusion-Style 3D Narrative · Classy Editorial Luxury

**Reduced motion** · Full ink via the shared `prefers-reduced-motion` guard.

```js
recipe("spotlight-reveal", ({ layer, pointer }) => {
  if (!CSS.supports("mask-image", "radial-gradient(black, transparent)")) return;
  const beam = layer();
  beam.style.color = "var(--accent-1,#905128)";
  beam.style.opacity = "0";
  pointer((x,y) => {
    beam.style.maskImage = `radial-gradient(circle at ${x*100}% ${y*100}%, black 0, transparent 3em)`;
    beam.style.opacity = "1";
  }, () => beam.style.opacity = "0");
});
```

### TA-27 — Kinetic Tracking Breathe (`tracking-breathe`)

Breathe tracking into a short nonwrapping label with a small optical scale correction. Reserve the widest state inside the control.

**Archetype fit** · Classy Editorial Luxury · Premium Product Launch

**Reduced motion** · Default tracking via the shared `prefers-reduced-motion` guard.

```js
recipe("tracking-breathe", ({ v, hover }) => {
  v.style.whiteSpace = "nowrap";
  v.style.transition = "letter-spacing 180ms ease-out, transform 180ms ease-out";
  hover(active => {
    v.style.letterSpacing = active ? ".055em" : "0em";
    v.style.transform = active ? "scale(.985)" : "none";
  });
});
```

### TA-30 — Split-Slice Dual-Tone Hover (`slice-hover`)

Clip two copies at the midline. Offset each in the opposite direction on link hover or focus.

**Archetype fit** · Funky Marketing Landing · Athletic / Consumer Bento

**Reduced motion** · Whole label via the shared `prefers-reduced-motion` guard.

```js
recipe("slice-hover", ({ v, layer, hover }) => {
  const ink = getComputedStyle(v).color;
  const halves = [layer(), layer()];
  v.style.color = "transparent";
  halves.forEach((el,i) => Object.assign(el.style, {
    color: i ? "var(--accent-1," + ink + ")" : ink,
    clipPath: i ? "inset(50% 0 0)" : "inset(0 0 50%)", transition: "transform 160ms ease-out"
  }));
  hover(active => halves.forEach((el,i) => el.style.transform =
    `translateX(${active ? (i ? -2 : 2) : 0}px)`));
});
```

### TA-32 — Elastic Pull / Rubber Stretch (`elastic-stretch`)

Anchor each glyph to its baseline and trade height for width under tension. An overshooting timing curve provides the spring return.

**Archetype fit** · Athletic / Consumer Bento · Funky Marketing Landing

**Reduced motion** · Natural proportions via the shared `prefers-reduced-motion` guard.

```js
recipe("elastic-stretch", ({ split, hover }) => {
  const letters = split();
  letters.forEach((el,i) => {
    el.style.transformOrigin = "center bottom";
    el.style.transition = `transform 280ms cubic-bezier(.22,1.45,.38,1) ${Math.min(i*8,48)}ms`;
  });
  hover(active => letters.forEach(el => el.style.transform = active ? "scale(.94,1.13)" : "none"));
});
```

## Continuous & Ambient

### TA-05 — Gradient Flow (`gradient-flow`)

Flow warm ink through a brushed-metal finish name. Use the contract’s two accents and leave ordinary text solid.

**Archetype fit** · Premium Product Launch · Funky Marketing Landing

**Reduced motion** · Solid ink via the shared `prefers-reduced-motion` guard.

```js
recipe("gradient-flow", ({ v, animate }) => {
  if (!CSS.supports("background-clip", "text")) return;
  Object.assign(v.style, { backgroundImage: "linear-gradient(105deg, #51321d, var(--accent-1,#976335), #61402c, var(--accent-2,#af7843), #51321d)",
    backgroundSize: "220% 100%", backgroundClip: "text", color: "transparent" });
  animate(v, [{backgroundPosition: "0% 50%"}, {backgroundPosition: "100% 50%"}],
    {duration: 1800, direction: "alternate", iterations: 2});
});
```

### TA-10 — Rotating Word (`rotating-word`)

Cross-fade a decorative synonym into a reserved headline slot and back once. Put the synonym in `data-alt`. Keep essential product claims in the static headline.

**Archetype fit** · Funky Marketing Landing · Premium Product Launch

**Reduced motion** · Primary word via the shared `prefers-reduced-motion` guard.

```js
recipe("rotating-word", ({ host, v, span, animate, original }) => {
  v.textContent = "";
  v.style.display = "inline-grid";
  const main = span(v, original);
  const alt = span(v, host.dataset.alt || "precision");
  for (const el of [main, alt]) el.style.gridArea = "1 / 1";
  alt.style.opacity = "0";
  for (const [el, a, b] of [[main, 1, 0], [alt, 0, 1]])
    animate(el, [a,a,b,b,a].map((opacity, i) => ({opacity, offset: [0,.3,.4,.85,1][i]})),
      { duration: 3200 });
});
```

### TA-14 — Text on Path (`text-on-path`)

Bend a short seal inscription along an SVG arc. Animate the start offset within the track’s spare length.

**Archetype fit** · Classy Editorial Luxury · Funky Marketing Landing

**Reduced motion** · Plain label via the shared `prefers-reduced-motion` guard.

```js
recipe("text-on-path", ({ v, original }) => {
  const id = "arc-" + crypto.randomUUID();
  v.innerHTML = `<svg aria-hidden="true" viewBox="0 0 200 90" width="10em" fill="currentColor">
    <defs><path id="${id}" d="M8 80 Q100 -42 192 80"/></defs>
    <text font-size="16"><textPath href="#${id}" startOffset="8%"> <animate attributeName="startOffset"
      from="0%" to="8%" dur=".8s" fill="freeze"/></textPath></text></svg>`;
  v.querySelector("textPath").append(document.createTextNode(original));
});
```

### TA-20 — Kinetic Marquee & Velocity Skew (`kinetic-marquee`)

Tile two equal groups in a clipped ribbon. The sample runs one short preview. Supply a visible toggle button with an ID referenced by `data-toggle` to enable the infinite variant. Scroll velocity briefly alters rate and tilt. Mark the toggle `hidden` in HTML so static mode omits it.

**Archetype fit** · Funky Marketing Landing · Athletic / Consumer Bento

**Reduced motion** · Single phrase via the shared `prefers-reduced-motion` guard.

```js
recipe("kinetic-marquee", ({ host, v, span, original, animate, on, cleanup }) => {
  v.textContent = "";
  Object.assign(v.style, {overflow: "hidden", maxWidth: "100%", verticalAlign: "bottom"});
  const track = span(v);
  track.style.whiteSpace = "nowrap";
  track.style.width = "max-content";
  for (let i = 0; i < 2; i++) span(track, original).style.paddingInlineEnd = "2em";
  const resize = new ResizeObserver(([entry]) => {
    v.style.width = (entry.contentRect.width / 2) + "px";
  });
  resize.observe(track);
  cleanup.push(() => resize.disconnect());
  const button = document.getElementById(host.dataset.toggle || "");
  const motion = animate(track, [{transform: "translateX(0)"}, {transform: "translateX(-50%)"}],
    {duration: 4000, easing: "linear", iterations: button ? Infinity : 1});
  let paused = false, visible = true;
  const sync = () => {
    if (paused || !visible || document.hidden) motion.pause();
    else if (motion.playState !== "finished") motion.play();
  };
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(host);
  cleanup.push(() => observer.disconnect());
  on(document, "visibilitychange", sync);
  if (button) {
    const previous = button.textContent;
    button.hidden = false;
    button.textContent = "Pause ribbon";
    on(button, "click", () => {
      paused = !paused;
      sync();
      button.textContent = paused ? "Resume ribbon" : "Pause ribbon";
    });
    cleanup.push(() => { button.textContent = previous; button.hidden = true; });
  }
  let last = scrollY, time = performance.now(), settle;
  on(window, "scroll", () => {
    const now = performance.now(), y = scrollY;
    const speed = Math.max(-2, Math.min(2, (y - last) / Math.max(16, now - time)));
    last = y; time = now;
    if (motion.playState !== "running") return;
    motion.playbackRate = 1 + Math.abs(speed) * .3;
    v.style.transform = `skewX(${speed * 2}deg)`;
    clearTimeout(settle);
    settle = setTimeout(() => { motion.playbackRate = 1; v.style.transform = "none"; }, 100);
  });
  cleanup.push(() => clearTimeout(settle));
});
```

### TA-29 — Wavy Sine-Bounce Text (`wave-bounce`)

Sample a sine curve at evenly spaced phases. Neighbouring characters crest in sequence and finish on their original baseline.

**Archetype fit** · Funky Marketing Landing · Athletic / Consumer Bento

**Reduced motion** · Still baseline via the shared `prefers-reduced-motion` guard.

```js
recipe("wave-bounce", ({ split, animate }) => {
  split().forEach((el,i) => {
    const wave = Array.from({length: 17}, (_, j) => ({
      transform: `translateY(${-.16 * Math.sin(2 * Math.PI * j / 16)}em)`
    }));
    animate(el, wave, {duration: 650, delay: i*35, iterations: 2, easing: "linear"});
  });
});
```

## Scroll-Choreographed

### TA-11 — Scroll Reveal (`scroll-reveal`)

Tie each word’s ink to its lead paragraph crossing the viewport. A shared view timeline keeps a wrapped paragraph in reading order.

**Archetype fit** · Premium Product Launch · Classy Editorial Luxury

**Reduced motion** · Full ink via the shared `prefers-reduced-motion` guard.

```js
recipe("scroll-reveal", ({ v, split, cleanup }) => {
  if (!CSS.supports("animation-timeline", "view()") || !("ViewTimeline" in window)) return;
  const timeline = new ViewTimeline({subject: v, axis: "block"});
  const words = split("word");
  words.forEach((word, i) => {
    const effect = word.animate([{opacity: .7}, {opacity: 1}], {timeline, fill: "both",
      rangeStart: `cover ${15 + 55 * i / words.length}%`,
      rangeEnd: `cover ${15 + 55 * (i + 1) / words.length}%`});
    cleanup.push(() => effect.cancel());
  });
});
```

### TA-28 — Clip-Path Shutter / Venetian Blind Reveal (`shutter-reveal`)

Open four horizontal slats as the chapter enters view. Each slat clips a full, precisely aligned text layer. Match the shutter direction to the route transition.

**Archetype fit** · Lusion-Style 3D Narrative · Premium Product Launch

**Reduced motion** · Open shutters via the shared `prefers-reduced-motion` guard.

```js
recipe("shutter-reveal", ({ host, v, layer, animate, cleanup }) => {
  const ink = getComputedStyle(v).color;
  const shutters = Array.from({length: 4}, (_, i) => {
    const el = layer();
    el.style.color = ink;
    el.style.clipPath = `inset(${i * 25}% 0 ${100 - i * 25}%)`;
    return el;
  });
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    shutters.forEach((el,i) => animate(el, [{clipPath: el.style.clipPath},
      {clipPath: `inset(${i*25}% 0 ${75-i*25}%)`}], {duration: 320, delay: i*40, fill: "forwards"}));
  });
  observer.observe(host);
  v.style.color = "transparent";
  cleanup.push(() => observer.disconnect());
});
```

## Editorial & Emphasis

### TA-08 — Marker Highlight (`marker-highlight`)

Sweep a translucent marker behind the phrase, with a static underline as the print-like baseline.

**Archetype fit** · Classy Editorial Luxury · Funky Marketing Landing

**Reduced motion** · Static mark via the shared `prefers-reduced-motion` guard.

```js
recipe("marker-highlight", ({ v, layer, animate }) => {
  v.style.isolation = "isolate";
  const mark = layer("");
  Object.assign(mark.style, { inset: "58% 0 4%", zIndex: "-1", opacity: ".45",
    background: "var(--accent-1,goldenrod)", transformOrigin: "left" });
  animate(mark, [{transform: "scaleX(0)"}, {transform: "scaleX(1)"}]);
});
```

### TA-12 — Outline to Fill (`outline-to-fill`)

Put an ink copy directly over a stroked outline. Wipe the solid layer across its own letterforms.

**Archetype fit** · Classy Editorial Luxury · Athletic / Consumer Bento

**Reduced motion** · Solid lettering via the shared `prefers-reduced-motion` guard.

```js
recipe("outline-to-fill", ({ v, layer, animate }) => {
  if (!CSS.supports("-webkit-text-stroke", "1px black")) return;
  const ink = getComputedStyle(v).color;
  const fill = layer();
  fill.style.color = ink;
  v.style.webkitTextStroke = "1px " + ink;
  v.style.color = "transparent";
  animate(fill, [{clipPath: "inset(0 100% 0 0)"}, {clipPath: "inset(0)"}]);
});
```

### TA-13 — RGB Glitch (`rgb-glitch`)

Offset two narrow red/cyan signal slices for a single short burst. Keep the underlying ident stable.

**Archetype fit** · Lusion-Style 3D Narrative · Funky Marketing Landing

**Reduced motion** · Single ink layer via the shared `prefers-reduced-motion` guard.

```js
recipe("rgb-glitch", ({ layer, animate }) => {
  for (const [color, band, x] of [["#c33139","18% 0 58%",3], ["#07838a","59% 0 19%",-3]]) {
    const slice = layer();
    Object.assign(slice.style, {color, clipPath: "inset(" + band + ")", opacity: "0"});
    animate(slice, [{opacity: .8, transform: `translateX(${x}px)`}, {opacity: 0, transform: "none"}],
      {duration: 140});
  }
});
```

### TA-15 — Squiggle Underline (`squiggle-underline`)

March one vector wave beneath a short phrase. The viewBox scales to the label width.

**Archetype fit** · Classy Editorial Luxury · Funky Marketing Landing

**Reduced motion** · Static underline via the shared `prefers-reduced-motion` guard.

```js
recipe("squiggle-underline", ({ v, layer, animate }) => {
  const line = layer("");
  line.style.inset = "auto 0 -.12em";
  line.innerHTML = '<svg aria-hidden="true" width="100%" height="6" viewBox="0 0 80 6" preserveAspectRatio="none"><path d="M0 3 q5 -4 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" pathLength="1" fill="none" stroke="currentColor" stroke-dasharray="1"/></svg>';
  animate(line.querySelector("path"), [{strokeDashoffset: "1"}, {strokeDashoffset: "0"}]);
});
```

### TA-18 — Strike and Replace (`strike-and-replace`)

Strike the previous claim, dim it, then expose the final punchline. Set `data-from` on the heading. Grid overlap reserves the longer phrase’s width.

**Archetype fit** · Funky Marketing Landing

**Reduced motion** · Final punchline via the shared `prefers-reduced-motion` guard.

```js
recipe("strike-and-replace", ({ host, v, span, original, animate }) => {
  if (!host.dataset.from) return;
  v.textContent = "";
  v.style.display = "inline-grid";
  const old = span(v, host.dataset.from);
  const next = span(v, original);
  for (const el of [old, next]) el.style.gridArea = "1 / 1";
  old.style.position = "relative";
  const bar = span(old);
  Object.assign(bar.style, {position: "absolute", inset: "50% 0 auto", height: "2px",
    background: "currentColor", transformOrigin: "left"});
  animate(bar, [{transform: "scaleX(0)"}, {transform: "scaleX(1)"}]);
  animate(old, [{opacity: 1}, {opacity: 0}], {duration: 180, delay: 500, fill: "forwards"});
  animate(next, [{opacity: 0}, {opacity: 1}], {duration: 180, delay: 680, fill: "backwards"});
});
```

### TA-25 — Handwriting SVG Stroke Draw (`stroke-draw`)

Draw a supplied monoline signature along its pen centreline. This sample traces an ‘M’. Use `M` as the host text or replace the path and label together.

**Archetype fit** · Classy Editorial Luxury

**Reduced motion** · Typeset signature via the shared `prefers-reduced-motion` guard.

```js
recipe("stroke-draw", ({ v, animate }) => {
  v.innerHTML = '<svg aria-hidden="true" width="2.4em" viewBox="0 0 72 48"><path d="M3 40 Q9 39 19 7 Q17 25 17 36 Q27 13 40 7 Q33 27 33 37 Q43 15 55 8 Q45 43 68 32" pathLength="1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="1"/></svg>';
  animate(v.querySelector("path"), [{strokeDashoffset: "1"}, {strokeDashoffset: "0"}],
    {duration: 850, easing: "ease-in-out"});
});
```

### TA-31 — Specular Shimmer / Linear Sheen (`specular-shimmer`)

Move one narrow reflection across an otherwise flat edition badge. Place the beam on a clipped duplicate so the base stays legible.

**Archetype fit** · Premium Product Launch · Classy Editorial Luxury

**Reduced motion** · Solid badge ink via the shared `prefers-reduced-motion` guard.

```js
recipe("specular-shimmer", ({ layer, animate }) => {
  if (!CSS.supports("background-clip", "text")) return;
  const shine = layer();
  Object.assign(shine.style, { color: "transparent", backgroundClip: "text", backgroundSize: "250% 100%",
    backgroundImage: "linear-gradient(105deg, transparent 45%, #d9ae77 50%, transparent 55%)" });
  animate(shine, [{backgroundPosition: "100% 0"}, {backgroundPosition: "0% 0"}], {duration: 850});
});
```

## 3D / Shader / Mask

### TA-16 — 3D Extrude (`3d-extrude`)

Stack shallow shadows behind the face, then tilt the complete word around its centre. An existing R3F scene can use beveled text geometry for the same slot.

**Archetype fit** · Lusion-Style 3D Narrative · Athletic / Consumer Bento

**Reduced motion** · Flat wordmark via the shared `prefers-reduced-motion` guard.

```js
recipe("3d-extrude", ({ v, pointer }) => {
  v.style.textShadow = "1px 1px #695848, 2px 2px #695848, 3px 3px #534638";
  pointer((x, y) => {
    v.style.transform = `perspective(18em) rotateY(${(x - .5) * 18}deg) rotateX(${(.5 - y) * 12}deg)`;
  }, () => v.style.transform = "none");
});
```

### TA-17 — Text Mask (`text-mask`)

Clip a material image to display glyphs. This self-contained engraved pattern can be replaced with a local product photograph. Keep a solid backing under transparent pixels.

**Archetype fit** · Lusion-Style 3D Narrative · Premium Product Launch

**Reduced motion** · Solid lettering via the shared `prefers-reduced-motion` guard.

```js
recipe("text-mask", ({ v, animate }) => {
  if (!CSS.supports("background-clip", "text")) return;
  const engraving = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="M-6 6L6 -6M0 24L24 0M18 30L30 18" stroke="#a26a40" stroke-width="4"/></svg>';
  Object.assign(v.style, {backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(engraving)}")`,
    backgroundColor: "#443329", backgroundClip: "text", color: "transparent"});
  animate(v, [{backgroundPosition: "0 0"}, {backgroundPosition: "24px 0"}], {duration: 1100});
});
```

### TA-24 — Liquid / Gooey SVG Morph (`gooey-morph`)

Blur two overlapping heavy words and threshold their combined alpha. Isolate the filter on the word pair. Set `data-from` to the outgoing word.

**Archetype fit** · Lusion-Style 3D Narrative · Funky Marketing Landing

**Reduced motion** · Final word via the shared `prefers-reduced-motion` guard.

```js
recipe("gooey-morph", ({ host, v, span, original, animate }) => {
  if (!host.dataset.from) return;
  const id = "goo-" + crypto.randomUUID();
  v.innerHTML = `<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
    <filter id="${id}" x="-20%" width="140%" y="-40%" height="180%">
    <feGaussianBlur stdDeviation="2"/><feColorMatrix type="matrix"
    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -6"/></filter></defs></svg>`;
  const pair = span(v);
  pair.style.display = "inline-grid";
  const old = span(pair, host.dataset.from), next = span(pair, original);
  for (const el of [old,next]) el.style.gridArea = "1 / 1";
  animate(pair, [{filter: `url(#${id})`}, {filter: `url(#${id})`}], {duration: 600});
  old.style.opacity = "0";
  animate(old, [{opacity: 1}, {opacity: 0}], {duration: 600});
  animate(next, [{opacity: 0}, {opacity: 1}], {duration: 600});
});
```

### TA-26 — 3D Perspective Flip / Cylinder Roll (`perspective-flip`)

Rotate the billboard around its bottom edge. Keep the final text in normal layout throughout.

**Archetype fit** · Lusion-Style 3D Narrative · Athletic / Consumer Bento

**Reduced motion** · Front-facing line via the shared `prefers-reduced-motion` guard.

```js
recipe("perspective-flip", ({ v, animate }) => {
  v.style.transformOrigin = "center bottom";
  animate(v, [{transform: "perspective(12em) rotateX(-90deg)", opacity: .2},
    {transform: "perspective(12em) rotateX(0deg)", opacity: 1}], {duration: 480});
});
```

## Numeric & Data

### TA-01 — Split-Flap (`split-flap`)

Use one fixed tile per board position. A hinged top flap drops over the new glyph and exposes the seam. Supply the previous same-width board in `data-from`.

**Archetype fit** · Athletic / Consumer Bento · Dense SaaS / Dev Tool

**Reduced motion** · Final board via the shared `prefers-reduced-motion` guard.

```js
recipe("split-flap", ({ host, split, span, animate }) => {
  const previous = Array.from((host.dataset.from || "").replace(/\s/g, ""));
  split().forEach((tile, i) => {
    if (tile.textContent === previous[i]) return;
    Object.assign(tile.style, { width: "1ch", textAlign: "center", background: "#252525", color: "ivory" });
    const flap = span(tile, previous[i] || "0");
    Object.assign(flap.style, { position: "absolute", inset: "0 0 50%", overflow: "hidden",
      background: "#303030", borderBottom: "1px solid #111", transformOrigin: "bottom" });
    animate(flap, [{ transform: "perspective(5em) rotateX(0deg)" },
      { transform: "perspective(5em) rotateX(-90deg)" }], { fill: "forwards", duration: 240 });
  });
});
```

### TA-09 — Number Count-Up (`number-count-up`)

Roll changed digits into fixed tabular slots. Set `data-from` to the previous formatted KPI. Render separators and units in place and keep the final localized value on the output.

**Archetype fit** · Dense SaaS / Dev Tool · Athletic / Consumer Bento

**Reduced motion** · Final value via the shared `prefers-reduced-motion` guard.

```js
recipe("number-count-up", ({ host, split, span, animate }) => {
  const old = Array.from((host.dataset.from || "").replace(/\s/g, ""));
  const digits = split();
  digits.forEach((box, i) => {
    const next = box.textContent;
    const prior = old[old.length - digits.length + i] || "0";
    if (!/\p{Nd}/u.test(next) || prior === next) return;
    Object.assign(box.style, { overflow: "hidden", verticalAlign: "bottom", height: "1em", lineHeight: "1" });
    box.textContent = "";
    const stack = span(box);
    for (const value of [prior, next]) span(stack, value).style.display = "block";
    animate(stack, [{transform: "translateY(0)"}, {transform: "translateY(-50%)"}],
      {duration: 380, fill: "forwards", easing: "cubic-bezier(.22,.85,.34,1)"});
  });
});
```

## Archetype → Text Animation Pairing Matrix

Choose one candidate per occupied slot. A product page can use fewer slots, especially above the fold.

| Archetype | Hero | Scroll/Section | Micro/Numeric |
|---|---|---|---|
| Premium Product Launch | TA-04 or TA-17 | TA-11 | TA-31 |
| Lusion-Style 3D Narrative | TA-16 or TA-24 | TA-28 | TA-22 |
| Funky Marketing Landing | TA-10 or TA-20 | TA-06 | TA-21 |
| Classy Editorial Luxury | TA-19 or TA-25 | TA-04 | TA-15 |
| Dense SaaS / Dev Tool | TA-02 | TA-04 | TA-09 or TA-01 |
| Athletic / Consumer Bento | TA-26 or TA-06 | TA-12 | TA-09 or TA-32 |

## Accessibility & Performance Contract

- Author the final text in HTML. A split run requires an `aria-label` on its semantic parent and `aria-hidden="true"` on **every** visual word or character span. The split helper sets both layers. Keep the label synchronized with meaningful data changes. Preserve links, language changes and emphasis inside rich prose by enhancing only a plain-text run with suitable semantics.
- Under `prefers-reduced-motion: reduce`, render the registry fallback immediately. On a live preference change, cancel animations, timers, frame requests and observers. Restore final text and keep the control usable. In React, return the mount disposer from the effect. Never announce intermediate glyphs, counter ticks or decorative synonyms.
- Give TA-01 and TA-09 a Tabular Mono with `font-variant-numeric: tabular-nums` (OpenType `tnum`). Reserve enough digits for the largest formatted value, including signs and separators. Verify the visual number and accessible value agree after updates.
- Use the compositor-friendly set of `transform`, `opacity` and simple `clip-path: inset()` for moving layers. Verify compositing in DevTools. Masks, background-position, blur, SVG filters and font axes can paint, while tracking and font width can lay out text. Confine those named effects to small, isolated display runs. If profiling shows missed frames, use the recipe’s static fallback.
- Require zero layout thrashing. Reserve the outer line or slot before enhancement. Batch geometry reads before writes within each frame. Never measure every character inside a pointer or scroll loop. Keep frame-by-frame state outside React renders. For a continuous ribbon, pause offscreen and on page hide, and preserve a user-requested pause when returning.
- Check narrow widths, 200% zoom, font loading, focus-visible, touch, forced colors and a live switch to reduced motion. A split may break ligatures, cursive joining or bidi shaping. Keep those runs intact and animate at the word or line level. Use readable ink in every scroll position and a stable hit area for every action.

## Anti-Slop Text Animation Guardrails

- Allow **one hero kinetic effect** and **at most one or two micro/scroll effects per viewport**. A pinned hero and its HUD share that budget.
- Forbid RGB Glitch + Gradient Flow + 3D Extrude on the same node. Avoid a second text treatment competing with the main 3D silhouette or route shutter.
- Match the palette to the domain. Matte obsidian with volt lime works for athletics. Sumi ink on washi ivory suits editorial copy. Copper on warm alabaster fits tools. Reject default violet/cyan AI-slop gradients. Sample each shimmer stop on the actual ground.
- Keep operational copy available on first paint. A decode belongs on a chapter ident, a flap on a board, and a count-up on a measured result. Replaying an entrance on every keystroke or table rerender interferes with reading.

## Open-Source Kinetic Typography Ecosystem Reference

Use the existing project stack first. Check each component’s source and license before reuse, including terms for commercial use or redistribution. This list includes source-available tools and tutorial collections alongside open-source libraries.

| Resource | Where it fits |
|---|---|
| GSAP SplitText | Split responsive lines for TA-04 and synchronize reveals with a GSAP timeline. [Plugin documentation](https://gsap.com/docs/v3/Plugins/SplitText/) |
| React Bits | Compare display-scale pressure, blur and cursor-driven typography for TA-07, TA-19 and TA-22. [Component gallery](https://reactbits.dev/) |
| Motion Primitives | Adapt React text transitions to the project’s Motion timing for TA-06 and TA-10. [Primitive collection](https://motion-primitives.com/) |
| Magic UI | Reference ribbon composition and headline sheen for TA-20 and TA-31. [Component collection](https://magicui.design/) |
| Aceternity UI | Reference a typewriter or cycling headline slot for TA-02 and TA-10. [Component library](https://ui.aceternity.com/) |
| NumberFlow | Animate formatted numeric changes for TA-09 when grouping, signs and locale-aware updates matter. [NumberFlow for React](https://number-flow.barvian.me/) |
| SplitType | Prepare line, word and character wrappers for TA-04 or TA-06. Revert splits during teardown. [Source and usage](https://github.com/lukePeavey/SplitType) |
| Splitting.js | Use indexed word and character spans to drive stagger and wave phases in CSS. [Splitting guide](https://splitting.js.org/) |
| Codrops | Study individual kinetic type, SVG and WebGL demos for TA-16, TA-17 and TA-28. Check the demo’s own assets and attribution. [Tutorials and demos](https://tympanus.net/codrops/) |
