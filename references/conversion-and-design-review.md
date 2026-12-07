# Conversion Strategy & Live Design Review — UI Forge

Strategic conversion rules and live QA review procedures for shipping interfaces that convert, hold up under real data, and pass objective visual verification. This reference owns pre-styling conversion strategy, Hallmark quality gating, wiring preservation on redesigns, and the 7-phase live design review loop.

It pairs with, and does not duplicate, [`./design-contract.md`](./design-contract.md) (locked project decisions), [`./design-engineering-craft.md`](./design-engineering-craft.md) (`CR-01`–`CR-24` rules, copy unslop tables, `PC-01`–`PC-16` passes), [`./design-md-and-schools.md`](./design-md-and-schools.md) (`DESIGN.md` project memory and aesthetic schools), [`./design-laws.md`](./design-laws.md) (governing UX and visual laws), [`./ai-ux-patterns.md`](./ai-ux-patterns.md) (`AI-01`–`AI-20` patterns), and [`./quality-and-blueprints.md`](./quality-and-blueprints.md) (Anti-Slop Scorecard and blueprints).

Sources distilled: [YC Web Design Strategy Skill](https://github.com/maxbogo/yc-web-design-strategy-skill), [Claude Code Design Review Workflow](https://github.com/OneRedOak/claude-code-workflows/tree/main/design-review), [Hallmark](https://github.com/nutlope/hallmark), [UI Verify](https://uiverify.ai/), [Vercel Web Interface Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md), and [StyleSeed](https://github.com/bitjaru/styleseed).

---

## 1. YC Web Design & Conversion Strategy

Solve positioning, audience filtering, and page architecture before picking colors, effects, or motion. Strong visual craft cannot rescue a vague hero or a dead-end CTA.

### 1.1 Stage-Aware Design Matrix

Match page scope, navigation depth, and proof density to the product's actual stage. Record the chosen stage in [`./design-contract.md`](./design-contract.md).

| Stage | Primary goal | Page structure & navigation | Visual & palette posture | Proof & conversion path | Anti-pattern to reject |
|:---|:---|:---|:---|:---|:---|
| **Pre-launch / Early** | Validate demand, recruit design partners, capture early users | Focused single page; minimal header (brand + 1–2 links + 1 CTA); no sprawling mega-menu | Tight 2–3 token palette; clean typography; real prototype UI or short capture over decorative art | Founder-written specifics, working interactive preview or waitlist/early-access capture with clear expectation of what happens next | Mimicking mature enterprise bloat (5-tier pricing grid, fake "Enterprise" nav dropdown, invented customer logo strip) |
| **Growth** | Convert self-serve or mid-market buyers quickly | Clear multi-section narrative + dedicated pricing, docs, and changelog routes | One signature accent paired with disciplined surfaces (60-30-10 in [`./design-laws.md`](./design-laws.md)); high-res real product screenshots and live interactive demos | Concrete workflow narratives backed by real UI evidence, verifiable customer metrics, focused primary CTA per scroll band | Abstract 3D blobs replacing real product UI; competing CTAs in every band; vague category slogans |
| **Mature** | Route multiple buyer personas and pass procurement scrutiny | Information-rich architecture with role/use-case paths, full docs, pricing breakdown, security/compliance pages | Restrained, authoritative palette; high typographic clarity; predictable navigation (Jakob's Law) | Audited compliance paths (SOC 2, ISO, SSO/SAML, SLAs), deployment specs, named case studies with measurable deltas, dual self-serve + sales-assisted tracks | Stripping away specs and pricing behind opaque forms; flashy landing theatrics that slow technical evaluation |

### 1.2 The Five-Second Filter

A first-time visitor looking at the hero above the fold (`1440×900` and `390×844`) must answer four questions in **≤5 seconds** without scrolling or hovering:

| # | Question | Pass condition | Fail symptom |
|:---|:---|:---|:---|
| 1 | **What is it?** | Concrete product category or mechanism named plainly in the headline or immediate subhead. | Abstract slogan ("The future of work, reimagined"). |
| 2 | **Who is it for?** | Target role, team, or technical stack is explicit or signaled by accurate domain terms. | Generic "teams of all sizes" or "everyone". |
| 3 | **To what end / outcome?** | Specific workflow result, time/cost/error reduction, or capability gained. | Vague benefit ("work smarter", "move faster"). |
| 4 | **Why care vs. status quo?** | Clear contrast against the current manual workflow, legacy tool, or bottleneck—backed by visible product proof. | Indistinguishable from 20 competitors; no visible proof of how it works. |

**Domain jargon is a high-value filter.** When building for technical, clinical, financial, or specialist buyers, use exact domain terms to qualify the right visitor immediately and let non-buyers bounce quickly.
- Weak: *"A modern data tool that helps teams build faster."*
- Strong: *"Branch Postgres databases in 200ms for every pull request."*

### 1.3 The Pyramid of Clarity

Order every marketing or product landing page from high-compression certainty to deep verification:

1. **Apex (Above the Fold):** Sharp value proposition (passes Five-Second Filter) + primary visual proof (real UI screenshot, live interactive widget, or concrete artifact) + single primary CTA.
2. **Expanding Context (Middle Bands):** Concrete end-to-end workflows showing *how* the product produces the outcome. Every claim pairs with real product UI evidence (actual screens, code/CLI output, live state transitions, real data diffs)—not generic stock art or empty bento cards.
3. **Functional Depth (Lower Bands & Linked Routes):** Transparent pricing, technical specifications, architecture/integration boundaries, documentation links, security/compliance details, migration notes, and honest FAQs.

### 1.4 Conversion Mechanics (Hard Rules)

- **Overcome the Demo Paradox:** Asking a skeptical visitor to "Book a Demo" before they have seen the product work creates high friction. Always provide an immediate low-friction product taste first—an interactive sandbox, a pre-loaded live prompt/workspace, a clickable UI walkthrough, or an unscripted 60-second product recording. Pair "Book a Demo" (when enterprise sales applies) with an inspectable preview so buyers can qualify themselves first.
- **CTA Discipline:** Commit to **one clear goal per scroll band**. Enforce Von Restorff isolation ([`./design-laws.md`](./design-laws.md)): at most one high-emphasis primary button per decision group; subordinate secondary paths visually. Use concrete, verb-first labels (`"Create branch"`, `"Run sandbox"`, `"Inspect API"`) per [`./design-engineering-craft.md`](./design-engineering-craft.md).
- **Real-Outcome Social Proof:** Use real people, verifiable titles/organizations, and concrete, measurable outcomes (*"Cut CI preview provisioning from 14 minutes to 9 seconds"*). Never ship Title-Cased AI Testimonials (*"Game-Changing Tool For Modern Teams"*), anonymous quotes, fabricated metrics, or unverified *"Trusted by 10,000+ companies"* counters. If pre-launch with zero public customers, omit testimonials entirely and lead with product proof instead.
- **Ban Hero "Link Salad":** Do not crowd the hero with competing Discord, GitHub, X, Product Hunt, Docs, Status, and Newsletter pills beside the primary CTA. Every extra competing link splits attention and increases Hick's Law decision latency. Move community and documentation links to header utility slots or the footer.
- **Ban Hiding Critical Info Behind Hover States:** Pricing caveats, plan limits, feature explanations, interactive labels, and comparison details must be visible without hovering. Hover-only disclosure fails touch devices (`CR-08` in [`./design-engineering-craft.md`](./design-engineering-craft.md)), breaks keyboard scanning, and conceals buying criteria.

---

## 2. Hallmark 3-Tier Quality Gate Model

Classify every implementation defect and review finding into one of three tiers so teams never ship broken fundamentals and never stall releases over uncalibrated taste tweaks.

### 2.1 `Floor` / `Reflex` / `Finish`

| Gate tier | Ship rule | What belongs here | Required resolution |
|:---|:---|:---|:---|
| **Floor** | **Hard Fail — Never Ships** | WCAG AA contrast failures (text <4.5:1 normal / <3:1 large, UI boundaries/state cues <3:1); missing `:focus-visible` ring or keyboard trap; broken `prefers-reduced-motion` fallback; horizontal overflow at `320px` or `390px`; runtime console errors, uncaught exceptions, or failed asset/network requests; invented facts, fabricated testimonials, dead buttons, or fake forms (`CR-21`); dropped routes/handlers during a redesign. | Must be fixed and re-verified on the live build before merge or release. Zero waivers. |
| **Reflex** | **Overrulable on Record** | Default AI layout and copy habits: mechanical uppercase eyebrow above every heading (`CR-16`), equal-weight 3×2 icon-in-a-chip feature grids (`CR-17`), newsletter/email footer stapled onto every page, generic centered-headline + gradient-word (`CR-20`) + glowing mockup hero, equal-weight card mosaics (`CR-18`), stock "Get Started / Learn More" CTA pair. | Eliminate by default. If a real product constraint justifies keeping one (for example, a publication genuinely needs a footer email signup), record the exact rationale and owner sign-off in [`./design-contract.md`](./design-contract.md). Unrecorded Reflex patterns fail review as `[High-Priority]`. |
| **Finish** | **Craft Polish** | Optical micro-spacing adjustments, `:active` / drag shadow deltas (`CR-05`), concentric inner/outer border radii (`CR-06`), display tracking and `text-wrap: balance` (`CR-07`), tactile press feedback (`CR-09`), dark-mode top-edge specular hairlines (`CR-24`). | Apply during polish (`PC-03`) to raise craft quality without blocking an urgent ship—unless accumulated Finish gaps violate a locked contract rule or break visual hierarchy. |

### 2.2 Hero-First Cold Review

Never build an entire multi-section page before validating the hero.

1. Build and render the hero section alone at `1440×900`, `1280×800`, and `390×844`.
2. Inspect the rendered screenshots **cold**—evaluate what is on screen without relying on the prompt or source code to fill in missing meaning.
3. Run the cold checklist:
   - Passes the **Five-Second Filter** (all 4 questions answered clearly).
   - Headline, proof artifact, and primary CTA fit above the fold without overlap or clipping.
   - Zero hero link salad; single clear primary CTA.
   - Zero **Floor** failures (contrast, mobile overflow, console/asset errors).
   - Zero unrecorded **Reflex** tells (gradient-word gimmick, decorative badge stack).
4. Fix structural hero issues first, then build sections 2–N against the validated hero rhythm.

### 2.3 Redesign Wiring Preservation (`--before` / `--kept`)

Whenever redesigning an existing page or application (pairs with `PC-16` `/redesign-preserve` in [`./design-engineering-craft.md`](./design-engineering-craft.md)), run a two-pass wiring inventory so visual upgrades never silently delete working functionality:

1. **`--before` Inventory (before touching UI code):** Enumerate every existing interactive contract in a checklist attached to [`./design-contract.md`](./design-contract.md) or PR notes:
   - Every route, anchor `href`, external link target, and query parameter contract.
   - Every form, input `name`, `type`, `autocomplete`, validation rule, and submit action/endpoint.
   - Every click/change/keyboard handler, modal trigger, shortcut, and stateful filter/sort/pagination control.
   - Every analytics/telemetry event hook, ARIA landmark, and skip link.
2. **`--kept` Verification (after redesign, before QA sign-off):** Map each `--before` entry to its live `--kept` counterpart in the redesigned build and test it in the browser:
   - `KEPT`: Present, wired, and verified end-to-end.
   - `REMOVED (APPROVED)`: Explicitly authorized by the user with a recorded note in the contract.
   - `MISSING`: Silent drop → automatic **`[Blocker]` Floor failure**.

```markdown
### Wiring Preservation Manifest (--before / --kept)
| ID | Before (selector / route / handler) | After (--kept verification) | Status |
|:---|:---|:---|:---|
| W-01 | `header a[href="/pricing"]` | `NavBar.tsx:42` -> `/pricing` (200 OK) | KEPT |
| W-02 | `form#waitlist input[name="email"]` -> `POST /api/waitlist` | `HeroCapture.tsx:68` -> `POST /api/waitlist` (tested 201 + 400) | KEPT |
| W-03 | `Cmd+K` opens `CommandPalette` | `AppShell.tsx:19` -> opens + filters + Esc closes | KEPT |
```

---

## 3. 7-Phase Live Design Review & Visual Diff Protocol

Executed by `ui-forge-reviewer` and the `browser` QA subagent against a **live running build**—never by reading source code alone. Each phase produces verifiable artifacts (screenshots, DOM/console telemetry, or line-level citations).

### Phase 1: Scope, Diff & Preservation Inventory

- Load the locked [`./design-contract.md`](./design-contract.md), project `DESIGN.md` (see [`./design-md-and-schools.md`](./design-md-and-schools.md)), and the git diff or changed route list.
- Confirm baseline engineering health: `tsc --noEmit` exits 0, production build exits 0, and `node scripts/anti-slop-preflight.mjs <contract-path>` exits 0.
- For redesigns, load the `--before` wiring inventory (§2.3) and confirm every route, link, form field, and handler is accounted for in `--kept`.

### Phase 2: Multi-Viewport Render & Before/After Visual Diff

Render every changed route live across three mandatory viewports plus two boundary probes:

| Viewport | Size (CSS px) | What to verify |
|:---|:---|:---|
| **Desktop** | `1440×900` | Full layout rhythm, 12-column grid alignment, above-the-fold framing, no orphaned chrome. |
| **Laptop fold probe** | `1280×800` | Hero headline, visual proof, and primary CTA fit above the fold without vertical clipping. |
| **Tablet** | `768×1024` | Grid reflow, sidebar/nav collapse, card proportions, readable line length (45–75ch). |
| **Mobile** | `390×844` | Single-column flow, thumb-zone reach, `100dvh` stability, safe-area padding, zero horizontal scroll. |
| **Narrow overflow probe** | `320×568` | `document.documentElement.scrollWidth <= window.innerWidth` on reading content; zero clipped controls. |

- Capture full-page and above-the-fold screenshots at each viewport and inspect them visually.
- When iterating on a build or redesigning an existing screen, run a **before/after visual diff** using Playwright screenshot comparison or the **UI Verify MCP** ([`https://uiverify.ai/`](https://uiverify.ai/)) to isolate unintended regressions in spacing, typography, alignment, or clipping.
- Verify **0 console errors**, **0 uncaught page errors**, and **0 failed network/asset requests** (`status >= 400`).

### Phase 3: Interaction, Keyboard & Focus-Visible Walkthrough

Exercise every interactive flow live using both pointer and keyboard-only navigation:

- **Full keyboard sweep:** Navigate exclusively with `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, and arrow keys (for tabs, menus, listboxes, toolbars). Confirm every control is reachable, has a high-contrast `:focus-visible` ring (`CR-22`), returns focus predictably when dialogs/popovers close, and has zero keyboard traps.
- **Live state verification:** Click every button, tab, filter, sort, modal, drawer, theme toggle, and 3D/canvas control. Verify real state updates, zero dead controls, and p95 input-to-visible feedback **<400ms** (Doherty Threshold in [`./design-laws.md`](./design-laws.md)).
- **Form validation & real side effects:** Submit empty, malformed, and valid inputs. Confirm visible labels, blur/submit validation, `aria-invalid`/`aria-describedby` wiring, stable loading button width (`CR-11`), and real submit behavior (`CR-21`).
- **Mobile & touch checks (`CR-08`):** Confirm inputs are `>=16px` (no iOS zoom), hover-only affordances are gated behind `@media (hover: hover)`, and standalone touch targets are `>=44×44` CSS px.
- **Live reduced-motion toggle:** Enable `prefers-reduced-motion: reduce` while the page is open. Verify every `TA-*`, `FX-*`, and `MD-*` slot settles immediately to its contract fallback and cancels loops/scroll-jacking.

### Phase 4: Worst-Case Data Stress Test (`break-ui`) & Slow-Network CLS Check

- **Data stress pass (`PC-08` `/break-ui` / `CR-13`):** Inject or simulate all seven edge cases on live components:
  1. 40-character names and long unbroken tokens/URLs
  2. 1-character names/values
  3. Edge-case emails (`a@b.co`, plus-addressing)
  4. 0-item empty states (must render actionable guidance, not blank space)
  5. `999,999+` counters and large currency figures (check `tabular-nums` and overflow)
  6. Multi-line wrapped headings, table headers, and button labels
  7. Missing/404 avatars and images (must fall back cleanly without broken-image icons or collapsed layout)
- **Slow-network CLS check (`PC-10` `/fix-layout-shift` / `CR-14`):** Reload under throttled network (Fast 3G / Slow 3G) with cache disabled. Watch for:
  - Media/cards without `aspect-ratio` or explicit dimensions pushing text down
  - Late webfont swaps shifting heading wrap counts
  - Async banners, alerts, or toolbars inserting above the viewport without reserved height
  - Shifting numeric widths on live timers/counters (missing `font-variant-numeric: tabular-nums`)

### Phase 5: Copy Unslop & YC Five-Second Clarity Audit

- **Cold Five-Second Filter check:** Review the `1440×900` and `390×844` hero captures against §1.2 (What / Who / Outcome / Why vs. status quo). Flag vague slogans or buried product proof.
- **Copy unslop pass (`PC-04` `/unslop`):** Audit every visible headline, subhead, CTA, empty state, and error string against the Banned AI Buzzword Table and Structural Copy Rules in [`./design-engineering-craft.md`](./design-engineering-craft.md) (no contrast-framing cliches, no trailing `-ing` filler, sentence-case headings, verb-first CTAs, active voice with concrete numbers).
- **Conversion mechanics audit (§1.3–§1.4):** Check Pyramid of Clarity progression, Demo Paradox mitigation, one CTA goal per band, real-outcome social proof (zero Title-Cased AI Testimonials), zero hero link salad, and zero critical info hidden behind hover states.

### Phase 6: Design Laws, Craft Rules (`CR-01`–`CR-24`), AI-UX (`AI-01`–`AI-20`) & Floor Gate Audit

Run a systematic cross-reference against every applicable UI Forge rule set:

- **Design Laws ([`./design-laws.md`](./design-laws.md)):** Fitts `>=44×44` CSS px touch targets, WCAG AA/AAA contrast measured on rendered foreground/background pairs in every supported theme mode, 60-30-10 color area balance, 8pt spatial rhythm, 45–75ch reading measure, squint test for focal hierarchy, and Gestalt grouping verified at `390px`.
- **Design Engineering Craft (`CR-01`–`CR-24` in [`./design-engineering-craft.md`](./design-engineering-craft.md)):** Spacing/type scale conformance (`CR-01`–`CR-03`), elevation and concentric radii (`CR-05`–`CR-06`), 9-state component completeness (`CR-12`), token-only styling with zero hardcoded component hex literals (`CR-15`), all anti-tells (`CR-16`–`CR-21`), and dark-mode surface stepping (`CR-24`).
- **AI-Native UX (`AI-01`–`AI-20` in [`./ai-ux-patterns.md`](./ai-ux-patterns.md)):** Required whenever the build includes chat, copilot, agent, or generative UI. Verify all 6 AI-UI anti-slop hard rules (no sparkle/neon slop, no fake typing, no auto-scroll hijacking, mandatory Stop preserving partial output, real error/rate-limit recovery, screen-reader-safe status announcements) and approval gates (`AI-15`) for side-effect actions.
- **Hallmark Gate & Scorecard Classification:** Tag every defect as `Floor`, `Reflex`, or `Finish` (§2.1) and score the build on the Anti-Slop Scorecard (`>=85/100` required in [`./quality-and-blueprints.md`](./quality-and-blueprints.md)).

### Phase 7: Severity-Triaged Report & Render-Score-Revise Loop

#### 7.1 Terse Severity-Triaged Report Format

Emit findings strictly grouped into four severity buckets. Every finding must cite an exact `file:line`, viewport/state, rule or gate ID, observed failure, and concrete fix. Omit praise filler and vague taste adjectives.

| Severity | Criteria | Ship impact |
|:---|:---|:---|
| **`[Blocker]`** | Any **Floor** gate failure, `--kept` wiring regression, build/console/network error, WCAG contrast failure, broken keyboard/reduced-motion path, horizontal overflow at `320px`/`390px`, or dead/fake critical flow. | Blocks merge/release unconditionally. |
| **`[High-Priority]`** | Unrecorded **Reflex** pattern, Five-Second Filter failure, Demo Paradox or hero link salad, violated `CR-*`/`AI-*`/Design Law contract commitment, visible CLS jump, or Anti-Slop Scorecard `<85/100`. | Fix before QA sign-off (or explicitly overrule Reflex on record in `design-contract.md`). |
| **`[Medium-Priority]`** | Incomplete secondary component states (e.g., partial/overflow truncation), copy clarity gaps, minor spacing/grid inconsistency, non-critical `break-ui` roughness. | Fix in current pass or assign tracked follow-up. |
| **`[Nitpick]`** | **Finish**-tier micro-craft (optical kerning, shadow delta refinement, subtle icon alignment). | Optional; batch in final polish pass. |

**Report template:**

```markdown
## Live Design Review Report — <Route / PR>
- **Viewports verified:** 1440×900, 1280×800, 768×1024, 390×844, 320×568
- **Console / Network:** 0 errors / 0 failed requests
- **Anti-Slop Scorecard:** <NN>/100
- **Wiring Preservation (--kept):** <N/N> verified (or N/A for greenfield)
- **Verdict:** PASS | FAIL (<count> Blockers, <count> High-Priority)

### [Blocker]
- `src/components/Hero.tsx:48` (390×844, Floor / CR-08): CTA row overflows horizontally by 24px (`scrollWidth: 414`). Wrap CTA container with `flex-wrap` and full-width mobile button.
- `src/styles/tokens.css:19` (1440×900 dark, Floor / WCAG AA): `--ink-muted` on `--elevated` measures 3.4:1 (<4.5:1). Raise `--ink-muted` lightness to pass >=4.5:1.

### [High-Priority]
- `src/pages/Landing.tsx:112` (1440×900, Reflex / CR-17): Unrecorded 3×2 icon-in-a-chip feature grid. Replace with asymmetric workflow evidence bands or record explicit rationale in `design-contract.md`.
- `src/components/Hero.tsx:22` (1440×900, YC 5-Second Filter): Headline ("Build better software") fails What/Who/Status-Quo test; add domain-specific mechanism and live product proof.

### [Medium-Priority]
- `src/components/UsageTable.tsx:84` (break-ui, CR-13): 40-char workspace name wraps into 3 lines and clips status pill. Apply `min-w-0 truncate` with full text accessible via focusable disclosure.

### [Nitpick]
- `src/components/Card.tsx:15` (1440×900, Finish / CR-06): Outer radius `12px` with `16px` padding around `12px` inner button; adjust outer radius to `28px` or inner radius to `4px` for concentric corners.
```

#### 7.2 Render-Score-Revise Loop (StyleSeed Pattern)

When `Verdict` is `FAIL`, execute a bounded verification loop instead of blind one-shot patching:

1. **Render:** Run the live build and capture screenshots + DOM/console telemetry across all required viewports.
2. **Score:** Evaluate against Floor/Reflex/Finish gates, the Five-Second Filter, and the Anti-Slop Scorecard.
3. **Revise:** Apply minimal, targeted fixes for every `[Blocker]` and `[High-Priority]` finding. Do not rewrite unrelated sections that already passed.
4. **Re-render & Diff:** Capture fresh screenshots and compare before/after visual diffs (Playwright or UI Verify MCP) to confirm each finding is resolved with zero collateral regressions.
5. **Loop Bound:** Cap autonomous iterations at **3 rounds**. If a `[Blocker]` persists after 3 rounds—or requires modifying a locked direction/contract constraint—stop and report the exact conflict to the user.

#### 7.3 Session-End Taste Capture (`learn-taste` → `DESIGN.md`)

After a review passes (or after the user overrides a finding during review), run `PC-15` `/learn-taste` to convert concrete review decisions into durable project memory in `DESIGN.md` (see [`./design-md-and-schools.md`](./design-md-and-schools.md)):

- Record **rejected defaults** with exact reasons (e.g., *"Never place a newsletter form in the footer of `/docs` routes"*).
- Record **approved Reflex exceptions** and the boundary where they apply.
- Record **verified domain copy conventions** (approved technical terms, forbidden vague phrases, CTA verb patterns).
- Record **recurring layout or component invariants** discovered during `break-ui` and visual diff checks so future builds pass on the first render.
