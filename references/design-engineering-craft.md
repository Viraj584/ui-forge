# Design Engineering Craft — UI Forge

Micro-craft rules, copy discipline, and post-build polish passes for shipping interfaces that feel engineered, not generated. This file owns execution-level craft: spacing, type mechanics, interaction polish, state completeness, copy hygiene, and audit commands. It complements, not duplicates, [`./design-laws.md`](./design-laws.md) (governing principles), [`./design-contract.md`](./design-contract.md) (project decisions), and [`./conversion-and-design-review.md`](./conversion-and-design-review.md) (CTA/trust/first-fold review).

## How to use

1. Apply `CR-01`–`CR-24` during implementation. Treat them as hard craft constraints.
2. Run the UI Copy & Microcopy Unslop Playbook before finalizing any visible string.
3. Execute the relevant `PC-01`–`PC-16` passes before QA sign-off. Record failures and fixes in the contract or PR notes.

---

## 24 Micro-Craft Design Engineering Rules

### CR-01 — Non-Linear Spacing Scale
- **Rule:** Use only this spacing scale: `4 8 12 16 24 32 48 64 96 128 192 256 384 512 640 768` (px or rem equivalent). Adjacent steps must jump by >=25% outside the tight 4–16px control range. Use a fixed opacity scale for overlays/states: `.05 .1 .2 .4 .6 .8`.
- **Anti-pattern:** Linear or ad-hoc spacing (`5, 10, 15, 20`, `13px`, `margin: 37px`) and arbitrary opacities like `.07`, `.33`, `.57`.
- **Verify:** Search styles for spacing/opacity literals outside the allowed scales. Spot-check component padding/margin/gap values against the scale.

### CR-02 — Hand-Picked Type Scale & Unit Discipline
- **Rule:** Use only this type scale: `12 14 16 18 20 24 30 36 48 60 72`. When using Utopia `clamp()` fluid interpolation ([`design-laws.md`](./design-laws.md)), anchor both min and max endpoints to stops in this scale (or document an explicit design-school override such as `DS-03` MD3). Set font sizes in `px` or `rem` only; never use `em` for font-size (nesting drift). Reserve `em`/`ch` for line measure and text-relative layout (`max-width: 65ch`).
- **Anti-pattern:** Computed/nested `em` font sizes, odd sizes (`13px`, `17px`, `22px`), or breakpoint-specific arbitrary type jumps.
- **Verify:** Grep for `font-size:` values not in the scale and for `font-size` declarations using `em`. Confirm body measure uses `ch` or rem-bounded width.

### CR-03 — Weight Restraint & Three-Ink Hierarchy
- **Rule:** Use 400/500 for body and 600/700 for emphasis. Never use weights <400 in UI. Limit text to max 3 ink levels (primary, secondary, tertiary), all >=4.5:1 contrast for body-sized text. Create hierarchy by de-emphasizing secondary content, not by decorating everything.
- **Anti-pattern:** 100–300 UI weights, four-plus gray text ramps, low-contrast "muted" body copy, bold+color+size+caps stacked on the same label.
- **Verify:** Audit `font-weight` values and text color tokens. Measure contrast for each ink level in light/dark modes; count distinct text ink tokens in a view.

### CR-04 — Grayscale-First & Feature-First Workflow
- **Rule:** Design one real feature before the app shell. Solve layout and hierarchy in grayscale before introducing color. Start with generous whitespace, then trim. Validate layout at a ~400px mobile canvas before expanding.
- **Anti-pattern:** Building nav/sidebar/chrome first, picking palette before hierarchy works, starting cramped and adding space later, desktop-only composition.
- **Verify:** Contract/wireframe evidence shows a real feature first. Screenshot grayscale pass (or token audit) proves hierarchy without color. Mobile 400px viewport has no crowding or overflow.

### CR-05 — Five-Step Z-Axis Elevation & Dual-Layer Shadows
- **Rule:** Define exactly 5 elevation levels by z-height (e.g., flat, raised, overlay, dropdown, modal). Use semi-transparent shadows (dual-layer: tight ambient + soft directional) instead of harsh solid borders for depth. In dark mode, add a subtle specular top-edge `1px` inset highlight. Shrink shadow on `:active`; increase/lift shadow while dragging.
- **Anti-pattern:** Random shadow recipes per component, opaque black shadows, dark-mode cards with no edge separation, same shadow at rest/pressed/dragged.
- **Verify:** Inspect elevation tokens (5 levels only). Check pressed/drag states for shadow reduction/lift. In dark mode confirm top-edge highlight or equivalent surface separation.

### CR-06 — Concentric Border Radii
- **Rule:** When a rounded inner element sits inside a rounded outer container, compute `R_outer = R_inner + padding`. Keep radius personality consistent across the interface (same family/scale).
- **Anti-pattern:** Same radius on nested parent and child (creates pinched corners), or mixed sharp/round personalities without intent.
- **Verify:** Measure nested card/button/input radii against padding. Visual check: inner and outer curves share the same center.

### CR-07 — Optical Alignment & Typography Micro-Craft
- **Rule:** Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs. Apply negative tracking `-0.02em` to `-0.04em` on display type (size-dependent). Set line-height inversely to font size (display tight, body looser). Optically center icons/buttons when geometric centering looks off (especially asymmetric glyphs/play triangles).
- **Anti-pattern:** Default tracking on large headlines, uniform line-height across all sizes, orphaned heading words, visually off-center icon buttons.
- **Verify:** Inspect heading/paragraph CSS for `text-wrap`, display `letter-spacing`, and line-height scale. Visual check icon-only buttons and asymmetric glyphs.

### CR-08 — Mobile-Native Interaction Polish
- **Rule:** Gate hover-only affordances behind `@media (hover: hover)`. Use `100dvh` (not `100vh`) for full-height layouts. Set form controls to `>=16px` font-size to prevent iOS Safari zoom. Respect `env(safe-area-inset-*)`. Set `-webkit-tap-highlight-color: transparent` and `touch-action: manipulation` on interactive controls.
- **Anti-pattern:** Hover-dependent UI on touch devices, `100vh` jump on mobile browsers, 14px inputs triggering zoom, controls hidden under notches/home indicator, tap flash/double-tap delay.
- **Verify:** Test with touch emulation and narrow viewport. Confirm no iOS zoom on input focus, no sticky hover, safe-area padding present, full-height sections stable on scroll.

### CR-09 — Tactile Press Feedback & Asymmetric Easing
- **Rule:** Apply `transform: scale(0.97)` (or equivalent subtle scale) on `:active` for tactile controls. Use `ease-out` for enters, faster exits than enters, and origin-aware popovers (`transform-origin` anchored to trigger). Animations must be interruptible (no locked input during transitions).
- **Anti-pattern:** Linear easing for UI motion, exits slower than enters, popovers animating from center regardless of trigger, non-interruptible blocking animations.
- **Verify:** Keyboard/mouse/touch press shows tactile feedback. Measure/inspect transition durations and easing curves. Trigger popover from different anchors; confirm origin.

### CR-10 — Animation Restraint & Removal
- **Rule:** Do not animate keyboard-shortcut-triggered actions, repeated hover tooltips inside the same group, or every scrolling section with a fade-in. Remove animation when it adds delay, noise, or repeats on common actions.
- **Anti-pattern:** Fade-in-on-scroll applied to every block, tooltip animation on each item in a dense list, animated command-palette/shortcut responses.
- **Verify:** Use keyboard shortcuts and repeated hover across lists; motion should be instant or minimal. Scroll a long page: only intentional focal reveals animate.

### CR-11 — Form & Input Craft
- **Rule:** Use explicit visible labels (not placeholder-only). Validate on blur/submit; clear errors on change. Set `inputmode` and `autocomplete` correctly. Link inline errors with `aria-describedby` and `aria-invalid`. Preserve button width during loading (spinner replaces/overlays label without layout shift).
- **Anti-pattern:** Placeholder-as-label, validate-on-every-keystroke noise, generic "Invalid input", missing autocomplete/inputmode, submit button width jumping when loading.
- **Verify:** Tab through form: labels remain visible. Trigger errors, then correct input; error clears on change. Check DOM for `aria-describedby`/`aria-invalid`. Toggle loading state and measure button width.

### CR-12 — Complete 9-State Component Matrix
- **Rule:** Every interactive component defines: default, hover, focus-visible, active, disabled, loading, empty, error, partial/overflow. States must be visually distinct and accessible.
- **Anti-pattern:** Only default/hover styled; missing loading/empty/error; disabled state indistinguishable; overflow truncation with no affordance.
- **Verify:** Render or simulate each state. Confirm focus-visible ring, disabled semantics (`disabled`/`aria-disabled`), loading announcement, empty guidance, error recovery, and overflow handling.

### CR-13 — Worst-Case Data Stress Testing
- **Rule:** Stress-test UI with: 40-char names, 1-char names, unusual emails (`a@b.co`, plus-addressing), 0-item empty states, 999,999+ counts, multi-line wrapping labels, and missing avatars/images.
- **Anti-pattern:** Perfect demo data only, broken layouts on long strings, blank empty states, clipped numbers, avatar fallback crashes.
- **Verify:** Run a `/break-ui` pass with the cases above. No overflow, overlap, or broken alignment; empty states provide next action.

### CR-14 — Zero Layout Shift (CLS) Engineering
- **Rule:** Reserve space for async content: set `aspect-ratio` or explicit dimensions on media, use `tabular-nums` for changing numbers, configure font fallback metrics, reserve space for banners/toolbars/toasts, and stabilize scrollbar gutter (`scrollbar-gutter: stable` where appropriate).
- **Anti-pattern:** Images/embeds without dimensions, numbers pushing layout, late-loading fonts causing reflow, banners inserting above content.
- **Verify:** Load page with throttled network; observe no content jumps. Check media for dimensions/aspect-ratio, numeric UI for `tabular-nums`, and font-display/fallback configuration.

### CR-15 — Token-Only Styling Discipline
- **Rule:** Use CSS custom properties and semantic tokens only in components. Zero hardcoded hex/rgb/hsl literals in component styles (except token definition files). Do not compute colors at runtime with `lighten()`/`darken()`-style drift.
- **Anti-pattern:** Inline hex values, per-component color tweaks, JS color manipulation producing off-palette shades.
- **Verify:** Grep component/style files for color literals outside token definition sources. Confirm state colors derive from semantic tokens.

### CR-16 — Anti-Tell: No Eyebrow Above Every Heading
- **Rule:** Do not place a mechanical uppercase tracked eyebrow pill/label above every section heading. Use eyebrows only when they carry real navigational or taxonomic meaning.
- **Anti-pattern:** Repeated `SMALL CAPS LABEL` + heading + paragraph pattern across every section.
- **Verify:** Scan page sections: eyebrow count is intentional and sparse; headings stand on hierarchy and spacing.

### CR-17 — Anti-Tell: No Icon-in-a-Chip Feature Grids
- **Rule:** Do not default to repetitive 3x2 grids of icons in rounded squares with identical card weight and copy rhythm.
- **Anti-pattern:** Six same-size cards, each with a generic icon chip, one-line title, and one-line description.
- **Verify:** Feature sections show varied hierarchy, evidence, or layout; no generic icon-chip grid unless explicitly justified by content.

### CR-18 — Anti-Tell: No Same-Weight Card Uniformity
- **Rule:** Establish a clear primary focal element. Avoid equal-weight machine grids where every card competes equally.
- **Anti-pattern:** Uniform card mosaic with identical size, contrast, and CTA weight.
- **Verify:** Identify the primary card/element within 3 seconds. Supporting items are visually subordinate.

### CR-19 — Anti-Tell: No Emoji as UI Icons
- **Rule:** Use crisp SVG icon families (Lucide, Phosphor, Tabler) for UI chrome. Never use OS-inconsistent emojis as interface icons.
- **Anti-pattern:** Emoji in buttons, nav, status chips, or feature cards.
- **Verify:** Search UI code/content for emoji used as icons. Confirm iconography comes from a consistent SVG set.

### CR-20 — Anti-Tell: No Single-Colored-Word Headline Gimmick
- **Rule:** Do not highlight one buzzword in an accent gradient inside every hero/section heading. Use typography, layout, and contrast for emphasis.
- **Anti-pattern:** "Build <span class="gradient">Faster</span>" repeated as a formulaic headline pattern.
- **Verify:** Review headings for gradient-word gimmicks; emphasis is structural, not decorative token spam.

### CR-21 — Anti-Tell: Real Interactions Over Fake Forms
- **Rule:** Never ship a signup/contact/modal form that displays a fake "Thanks!" without real state, validation, and handler. If no backend exists, use an explicit mailto, real client-side flow, or remove the form.
- **Anti-pattern:** Static form with simulated success, dead submit button, no error handling.
- **Verify:** Submit empty/invalid/valid values. Confirm validation, pending, success/failure states, and real side effect or explicit no-backend behavior.

### CR-22 — Keyboard-First Focus & Accessible Semantics
- **Rule:** Provide a high-contrast `:focus-visible` ring on all interactive elements. Use roving tabindex for composite widgets (menus, toolbars, tabs). Announce async updates with `aria-live` (`polite` default, `assertive` only for urgent errors). Use real `<button>`/`<a>` semantics.
- **Anti-pattern:** `outline: none` without replacement, div/span click handlers, tab traps, silent dynamic updates.
- **Verify:** Keyboard-only pass: every control reachable/operable, focus always visible. Screen-reader/DOM check for roles, labels, and live regions.

### CR-23 — Safe Image & Asset Attribution Discipline
- **Rule:** Prefer local optimized assets, procedural graphics, or explicitly licensed Wikimedia/CC0 images with attribution. Do not hotlink fragile third-party images.
- **Anti-pattern:** Random remote image URLs, unlicensed screenshots, missing attribution for third-party assets.
- **Verify:** Check asset sources are local or licensed. Confirm attribution is recorded in contract/README where required.

### CR-24 — Surface & Border Craft in Dark Mode
- **Rule:** Avoid flat pure `#000000` backgrounds unless executing a deliberate OLED/Nothing school. Step dark surfaces by lightness for depth. Use subtle translucent hairlines (`rgba(255,255,255,0.08)` or tokenized equivalent) for separation.
- **Anti-pattern:** Pure black slabs with no depth, heavy gray borders, low-contrast dark surfaces that collapse.
- **Verify:** In dark mode, adjacent surfaces have measurable lightness steps; borders/hairlines are subtle but visible; text and UI contrast still pass.

---

## UI Copy & Microcopy Unslop Playbook

### Banned AI Buzzword Table

| Banned term | Use instead (literal) |
|:---|:---|
| delve | examine, read, look at |
| supercharge | speed up, improve, automate |
| unlock | enable, allow, give access to |
| revolutionize | change, replace, improve |
| seamless | smooth, automatic, one-step |
| elevate | improve, raise, refine |
| leverage | use |
| utilize | use |
| vibrant | colorful, bright, active (or remove) |
| pivotal | important, key (only if true) |
| landscape | market, field, area |
| testament | proof, evidence, sign |
| underscore | show, confirm, highlight (sparingly) |
| cutting-edge | new, recent, current |
| next-generation | new, updated, version 2 |
| foster | support, encourage, build |
| additionally | also, and |
| crucial | important, required |
| showcase | show, display, demonstrate |

### Structural Copy Rules

- **No contrast-framing cliches:** Do not write "not just X, but Y" or "more than just...".
- **No trailing -ing fluff:** Cut participle padding like "ensuring reliability...", "highlighting the importance...", "enabling teams to...". State the fact.
- **No abstract metaphor nouns:** Avoid substrate, wedge, vector, nexus, flywheel, north star, paradigm, synergy. Name the concrete thing.
- **Sentence-case headings:** Use sentence case for headings and UI labels unless a proper noun requires capitalization. No Title-Cased AI Testimonials.
- **Active voice + concrete numbers:** Prefer "Reduced build time from 12 min to 4 min" over "Build times were significantly improved."
- **Verb-first CTA labels:** Use specific actions like "Create project", "Download report", "Save changes". Avoid "Get Started", "Learn More", "Submit" when a concrete verb is known.
- **No fake urgency or praise:** Do not invent testimonials, social proof, or "trusted by thousands" claims without evidence.
- **One claim per sentence:** Keep copy scannable. Remove adjectives that do not change meaning.

---

## 16 Named Design Polish & Audit Passes

| ID | Command | Trigger condition | Exact checks/actions | Exit criteria |
|:---|:---|:---|:---|:---|
| PC-01 | `/audit` | Before QA sign-off or after major UI build | Run a full-surface audit for hierarchy, spacing, type, color, states, a11y, responsiveness, and dead controls. Log findings by severity. | No unresolved P0/P1 issues; P2s documented with owner. |
| PC-02 | `/critique` | When a screen feels off but cause is unclear | Evaluate composition, focal point, rhythm, contrast, and information priority. Propose concrete fixes, not taste adjectives. | Top 3 layout/visual problems identified with specific remediations. |
| PC-03 | `/polish` | After feature-complete, before release | Tighten spacing, alignment, radii, shadows, icon/text optical alignment, and state consistency. Remove rough edges. | Visual QA pass shows consistent spacing/type/elevation and no stray misalignments. |
| PC-04 | `/unslop` | Before final copy review or demo | Apply banned-buzzword table and structural copy rules. Replace vague claims with concrete literals. | No banned buzzwords/cliche structures; CTAs are verb-first and specific. |
| PC-05 | `/clarify` | When UI labels, flows, or errors are ambiguous | Rewrite labels, helper text, errors, and empty states for plain language and next action. | Every key action/error/empty state states what happened and what to do next. |
| PC-06 | `/distill` | When screens are dense or noisy | Remove redundant elements, collapse duplicate controls, reduce competing accents, simplify copy. | Primary action is obvious; no decorative or duplicate UI remains. |
| PC-07 | `/harden` | Before shipping interactive flows | Add validation, pending, retry, timeout, offline/empty/error handling, and idempotent actions. | All critical flows handle success, failure, and repeat submission safely. |
| PC-08 | `/break-ui` | Before QA and after data-model changes | Stress test with CR-13 worst-case data, narrow/wide widths, long locale strings, and missing assets. | No overflow, clipping, broken wrapping, or dead-end empty states. |
| PC-09 | `/mobile-native` | Any touch/mobile surface or responsive release | Apply CR-08 checks: hover gating, `100dvh`, 16px inputs, safe-area insets, tap behavior, touch targets. | Mobile viewport has no zoom-on-focus, sticky hover, or clipped controls. |
| PC-10 | `/fix-layout-shift` | When loading causes jumps or CLS risk exists | Apply CR-14: reserve media space, stabilize numbers/fonts, fix async insertion shifts. | No visible layout jump during load/async updates; key dimensions reserved. |
| PC-11 | `/remove-animations` | When motion feels noisy or slows common tasks | Apply CR-10: remove keyboard/tooltip/repeated scroll-fade animation; keep only focal motion. | Common actions feel instant; remaining motion is purposeful and reduced-motion safe. |
| PC-12 | `/typeset` | When typography feels generic or uneven | Apply CR-02/CR-03/CR-07: scale, weights, line-height, tracking, wrapping, measure. | Type scale/weights conform; headings balance; body measure readable. |
| PC-13 | `/colorize` | After grayscale hierarchy is solved | Add color using locked tokens/60-30-10 budget. Map accents to meaning and state. | Color does not carry hierarchy alone; contrast and token discipline pass. |
| PC-14 | `/harden-states` | When components lack full interaction coverage | Apply CR-12 matrix to every interactive component and data surface. | All 9 states implemented or explicitly N/A with rationale. |
| PC-15 | `/learn-taste` | When starting a new direction or calibrating quality | Review approved references/contracts and extract concrete patterns (spacing, type, motion, surfaces), not vague vibes. | A short pattern list is recorded and mapped to CR/PC checks. |
| PC-16 | `/redesign-preserve` | When redesigning an existing product | Preserve working flows, data semantics, URLs, and accessibility while upgrading visuals/craft. | No functional regression; improved UI passes audit and state/shift checks. |

## Execution order (default)

For a new build: `PC-15` -> implement with `CR-01`–`CR-24` -> `PC-12` -> `PC-13` -> `PC-03` -> `PC-14` -> `PC-08` -> `PC-09` -> `PC-10` -> `PC-04` -> `PC-01`.

For a polish pass on existing UI: `PC-01` -> `PC-02` -> targeted `CR` fixes -> `PC-03` -> `PC-11` -> `PC-04` -> `PC-07` -> `PC-08`.

## Links

- Contract and acceptance gates: [`./design-contract.md`](./design-contract.md)
- Governing UX/visual laws: [`./design-laws.md`](./design-laws.md)
- Conversion, trust, and first-fold review: [`./conversion-and-design-review.md`](./conversion-and-design-review.md)
- Quality scorecard and blueprints: [`./quality-and-blueprints.md`](./quality-and-blueprints.md)
