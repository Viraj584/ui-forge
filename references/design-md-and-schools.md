# Portable `DESIGN.md`, Cross-Session Design Memory & Signature Design Schools

Standard specification for plain-text `DESIGN.md` files, cross-session drift prevention (`learn-taste`), four complete signature design school blueprints (`DS-01`–`DS-04`), and a structural grammar index of real-world developer and AI products.

This reference complements [`./design-contract.md`](./design-contract.md) (Phase-1 proposal lock and recipe IDs), [`./direction-proposals.md`](./direction-proposals.md) (mandatory 10-direction gate), [`./color-systems.md`](./color-systems.md) (Sanzo Wada 348 and curated palettes), [`./design-engineering-craft.md`](./design-engineering-craft.md) (`CR-01`–`CR-24` craft rules and polish passes), and [`./ai-ui-ecosystem.md`](./ai-ui-ecosystem.md) (external agent skills, component registries, and tooling).

**Distilled from:** [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) · [Curio](https://designbycurio.com/) · [Design Resources for AI Agents](https://styles.refero.design/ai-agents/design-resources) · [Interface Design](https://github.com/Dammyjay93/interface-design) · [Emil Kowalski `learn-taste`](https://github.com/emilkowalski/skills) · [Nothing Design Skill](https://github.com/dominikmartn/nothing-design-skill) · [Scandinavian Design Skill](https://github.com/ericzakariasson/scandinavian-design) · [Material Design 3 Skill](https://github.com/hamen/material-3-skill) · [Swiss Design System](https://swiss.ziki.boo/)

---

## 1. Portable `DESIGN.md` Specification

A project-root `DESIGN.md` gives every coding agent and design tool one plain-text source of truth for visual appearance, component geometry, and learned aesthetic rules. Unlike binary Figma files or framework-specific theme configs, `DESIGN.md` travels with the repository and is directly readable by Antigravity, Claude Code, Codex, Cursor, OpenCode, and Google Stitch.

### Separation of concerns

Keep repository engineering rules, Phase-1 UI Forge contracts, and portable visual specifications distinct so no file bloats or drifts out of its lane:

| File | Default path | Purpose & scope | Consumers | Lifecycle | Contains |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`AGENTS.md`** | Repo root (`/AGENTS.md`) | Engineering workflow: build/test/lint commands, repo layout, commit and safety rules | All coding agents working in the repo | Living operational guide | CLI commands, package scripts, code conventions, PR/test gates |
| **`design-contract.md`** | Project root or `.ui-forge/design-contract.md` | UI Forge Phase-1 gated decision record tying the approved direction to recipe IDs and preflight checks | `ui-forge-*` subagents, `anti-slop-preflight.mjs` | Locked after Phase-1 approval; revised only on explicit re-direction | Approved Option `NN`, `SW-*`/curated palette, `TA-*`, `FX-*`, `MD-*`, `CR-*`, `AI-*`, design laws, stack, reference IDs |
| **`DESIGN.md`** | Project root (`/DESIGN.md`) | Portable plain-text look-and-feel, tokens, component geometry, voice, and cross-session taste memory | Antigravity, Claude Code, Codex, Cursor, OpenCode, Google Stitch | Emitted after Phase-1 lock; updated continuously via `learn-taste` | Visual atmosphere, hex/surface tokens, type scale, spacing grid, exact button/card/input/radius specs, depth/motion, voice, `## Learned Taste Rules` |

**Sync rule:** In a UI Forge build, lock [`./design-contract.md`](./design-contract.md) first (and pass `anti-slop-preflight.mjs`), then emit `/DESIGN.md` at the project root carrying the finalized tokens, geometry, and voice. On every subsequent session—whether run in UI Forge, another coding CLI, or Google Stitch—`/DESIGN.md` is the active visual spec, and new user refinements append to `## Learned Taste Rules` without rerunning Phase 1.

### Copy-ready `DESIGN.md` template

Place this file at `/DESIGN.md` in the target project root and fill every bracketed value with exact, measured tokens (no vague adjectives like "nice rounded corners" or "soft dark gray").

```markdown
# DESIGN.md — [Project Name]

> Portable visual and interaction specification. Read this file before creating or modifying any UI component, page, or stylesheet.

**Design School / Reference Base:** [e.g., DS-02 Scandinavian Restraint | SW-141 | Custom]
**Contract Reference:** [./design-contract.md or N/A]
**Last Updated:** [YYYY-MM-DD]

---

## Visual Direction & Atmosphere

- **Core intent:** [One crisp sentence describing what the product feels like and what visual clutter it refuses.]
- **Primary mode:** [Light-first | Dark-first | Dual mode with explicit token parity]
- **Surface philosophy:** [e.g., Flat paper surfaces separated by 1px stone hairlines, zero drop shadows | Tonal dark surfaces stepped by 4–6% lightness with subtle top-edge inset highlights]
- **Density target:** [Airy editorial | Balanced product | High-density workbench]
- **Hard bans:** [e.g., No glassmorphism blur, no decorative purple/cyan gradients, no pure #000/#fff reading pair]

## Color Tokens & Surface Elevation

Verify all foreground/background pairs against WCAG 2.2 AA (>=4.5:1 normal text, >=3:1 large text and essential UI boundaries; see `./color-systems.md`).

| Token | Role | Light hex | Dark hex | Contrast / usage notes |
| :--- | :--- | :--- | :--- | :--- |
| `--ground` | Page canvas (60% area) | `#______` | `#______` | Base reading canvas |
| `--surface-1` | Default card / sidebar (30% area) | `#______` | `#______` | Subtle step from `--ground` |
| `--surface-2` | Hover / nested well / input fill | `#______` | `#______` | Interactive container state |
| `--surface-3` | Popover / modal / command menu | `#______` | `#______` | Highest elevation layer |
| `--border-subtle` | Structural dividers, table rows | `#______` | `#______` | 1px hairline |
| `--border-strong` | Input outlines, active controls | `#______` | `#______` | >=3:1 against adjacent surface |
| `--ink-primary` | Headings, primary body, active icons | `#______` | `#______` | >=7:1 target on `--ground` |
| `--ink-secondary` | Descriptions, metadata, table labels | `#______` | `#______` | >=4.5:1 on `--ground` and `--surface-1` |
| `--ink-tertiary` | Footnotes, timestamps, disabled hints | `#______` | `#______` | >=4.5:1 for any body-sized text (`CR-03`); muted tones restricted to disabled controls only |
| `--accent-primary` | Primary CTA fill, active focus ring | `#______` | `#______` | Label token: `--on-accent-primary` (`#______`) |
| `--accent-secondary` | Secondary marker, badge, chart series | `#______` | `#______` | Paired with text or shape |
| `--status-success` | Positive state / completed badge | `#______` | `#______` | Never color-only; include icon/text |
| `--status-warning` | Caution / degraded state | `#______` | `#______` | Never color-only; include icon/text |
| `--status-danger` | Destructive action / validation error | `#______` | `#______` | Never color-only; include icon/text |

## Typography Scale & Pairing

- **Display font:** `[Family Name]` — weights `[500, 600, 700]`, tracking `[-0.03em]`, `text-wrap: balance`
- **UI Sans font:** `[Family Name]` — weights `[400, 500, 600]`, `text-wrap: pretty`
- **Tabular Mono font:** `[Family Name]` — weights `[400, 500]`, `font-variant-numeric: tabular-nums` for metrics, timestamps, prices, IDs

| Role | Size (px / rem) | Weight | Line height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display / Hero | `48px` (`3rem`) | `600` | `1.08` | `-0.03em` | Page hero headline only |
| Heading 1 | `30px` (`1.875rem`) | `600` | `1.20` | `-0.02em` | Section / view title |
| Heading 2 | `20px` (`1.25rem`) | `600` | `1.30` | `-0.015em` | Panel / card group heading |
| Body | `16px` (`1rem`) | `400` | `1.55` | `0em` | Standard copy (max measure `65ch`) |
| Body compact / UI | `14px` (`0.875rem`) | `400 / 500` | `1.45` | `0em` | Buttons, table cells, form labels |
| Metadata / Mono | `12px` (`0.75rem`) | `500` | `1.35` | `+0.04em` | Badges, timestamps, table headers |

## Spacing & Layout Grid

- **Allowed spacing scale (px):** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` (no off-scale values like `10px`, `14px`, `20px`, `36px`).
- **Desktop grid:** `12 columns`, max container width `[1280px]`, gutter `[24px]`, outer margin `[32px–64px]`.
- **Mobile grid (`<640px`):** `4 columns`, gutter `[16px]`, outer margin `[16px]`, full-height views use `100dvh`.
- **Section rhythm:** `[64px–96px]` between major sections; `[24px]` between peer cards; `[12px–16px]` inside dense control groups.
- **Touch targets:** All standalone mobile interactive controls >=`44x44px` hit area.

## Component Patterns

Pin exact dimensions here so future sessions never drift.

- **Buttons:**
  - Sizes: `sm = 32px` height (`padding: 0 12px`, `12px` or `14px` text), `md = 40px` height (`padding: 0 16px`, `14px` text), `lg = 44px` height (`padding: 0 24px`, `16px` text).
  - Radius: `[6px]` (or `[9999px]` pill / `[0px]` Swiss — pick one and keep concentric).
  - Variants: Primary (`--accent-primary` fill, `--on-accent-primary` label), Secondary (`--surface-1` fill + `1px solid --border-strong`), Ghost (transparent, `--surface-2` hover).
  - Active state: `transform: scale(0.97)` on `:active`; `2px` focus-visible ring offset by `2px`.
- **Cards & Containers:**
  - Padding: `[24px]` standard card, `[16px]` compact dense card.
  - Border: `1px solid var(--border-subtle)` (zero heavy outer shadows unless elevated modal).
  - Radius: `[12px]` outer container; nested inner control radius obeys `R_outer = R_inner + padding` (or uniform sharp `0px`).
- **Inputs & Form Controls:**
  - Height: `40px` desktop, `44px` touch; font-size >=`16px` on mobile to prevent iOS Safari zoom.
  - Padding: `0 12px`; border `1px solid var(--border-strong)`; radius `[6px]`.
  - Focus state: border swaps to `--accent-primary` + `2px` outer ring.
  - Error state: `--status-danger` border + inline text message below field (never color-only).
- **Tables & Lists:**
  - Row height: `44px` default (`36px` dense workbench); header `12px` medium uppercase/sentence with `1px solid var(--border-subtle)` bottom rule; numeric columns right-aligned with `tabular-nums`.

## Depth & Motion Grammar

- **Elevation strategy:** [Flat tonal + 1px hairlines | 5-step z-axis dual-layer shadows | MD3 tonal surface containers]
- **Hover / Press / Focus states:** Gate hover styles behind `@media (hover: hover)`. Use explicit state tokens rather than random hex adjustments.
- **Timing bands:** Micro feedback `100–150ms`, component enter `180–260ms`, exit `120–180ms` (exits faster than enters), layout/sheet transition `260–360ms`.
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` for enters, `ease-in` for exits; no linear easing on UI transitions except continuous progress/marquee.
- **Reduced motion:** Under `prefers-reduced-motion: reduce`, disable transforms/scroll scrubs, preserve instant opacity/state switches, and cancel active timers/observers.

## Copy Voice

- **Tone:** [Direct, technical, concise — e.g., verb-first labels, plain nouns, zero hype]
- **Button labels:** Action + object (`Save token`, `Export CSV`, `Deploy build`) — never vague (`Submit`, `Click here`, `Proceed`).
- **Empty & error states:** State what happened and give one immediate next action.
- **Forbidden copy:** No exclamation-heavy cheerleading, no filler marketing adjectives, no placeholder Latin (`Lorem ipsum`).

## Learned Taste Rules

Append every user design correction made across sessions here. Rules in this section override generic defaults.

- **[YYYY-MM-DD] [Scope]:** [Exact rule with concrete value/behavior.] *Why:* [User's stated preference or defect prevented.]
```

---

## 2. Cross-Session Design Memory & `learn-taste` Protocol

AI coding sessions degrade UI consistency in predictable ways: Session 1 builds `40px` buttons with `8px` radii and `24px` card padding; Session 2 adds a settings drawer with `36px` buttons, `12px` radii, and `20px` padding; Session 3 introduces a brand-new gray hex. The cross-session memory protocol (distilled from [Interface Design](https://github.com/Dammyjay93/interface-design) and [Emil Kowalski's `learn-taste`](https://github.com/emilkowalski/skills)) prevents drift across sessions and across agents.

### Pre-write load protocol (mandatory on every follow-up session)

Before writing, editing, or scaffolding any UI code in an existing repository:

1. **Locate and read design memory first:**
   - Primary location: project-root `/DESIGN.md`.
   - Fallback location (if the repo stores internal UI Forge memory separately): `/.ui-forge/system.md` or `/.ui-forge/design-contract.md`.
   - If neither exists in an established UI repo, inspect the existing CSS tokens / Tailwind `@theme` block and top 3 components, summarize the observed system, and propose writing `/DESIGN.md` so future sessions stay locked.
2. **Enforce precedence order when instructions overlap:**
   1. Explicit user instruction in the current turn
   2. `DESIGN.md` → `## Learned Taste Rules`
   3. `DESIGN.md` → locked tokens, type scale, and component patterns
   4. `design-contract.md` → Phase-1 recipes (`SW-*`, `TA-*`, `FX-*`, `MD-*`, `CR-*`, `AI-*`)
   5. Generic UI Forge defaults (e.g., [`./design-engineering-craft.md`](./design-engineering-craft.md))
3. **Run the 7-point pre-write parity check** before adding or modifying any component:
   - [ ] **Button heights & horizontal padding** match `## Component Patterns` verbatim.
   - [ ] **Card / container padding & outer radius** match `## Component Patterns`, and nested radii obey concentric math (`R_outer = R_inner + padding`) unless the school uses `0px` sharp corners.
   - [ ] **Border widths & token names** reuse `--border-subtle` / `--border-strong` (zero hardcoded hex borders).
   - [ ] **Surface elevation step** uses the documented surface ramp (`--ground` → `--surface-1` → `--surface-2` → `--surface-3`).
   - [ ] **Spacing values** come strictly from the documented spacing scale.
   - [ ] **Typography family, weight, and `tabular-nums`** match `## Typography Scale & Pairing` (no extra font weights or off-scale sizes).
   - [ ] **Every entry in `## Learned Taste Rules`** whose scope matches the current component is honored.

### Session-end & `/learn-taste` capture protocol

Whenever the user corrects a visual, layout, motion, density, or copy decision during a session—or explicitly invokes `/learn-taste`—record the correction under `## Learned Taste Rules` in `/DESIGN.md` before finishing the turn.

**Capture entry format:**

```markdown
- **[YYYY-MM-DD] [Scope — e.g., Tables, Buttons, Navigation, Dark Mode, Motion]:** [Concrete, testable rule with exact px/ms/hex/layout constraint.] *Why:* [One-sentence rationale from the user's correction.]
```

**Good vs. weak taste rules:**

| Quality | Example | Verdict |
| :--- | :--- | :--- |
| **Actionable & measurable** | `- **[2026-04-12] Modals:** Keep confirmation dialogs at max-width 420px with right-aligned secondary/primary buttons (Cancel left, destructive action right) and zero header icons. *Why:* User found 560px modals with decorative warning circles noisy and slow to scan.` | **Keep** — testable on every future modal. |
| **Actionable & measurable** | `- **[2026-04-14] Data Tables:** Never wrap numeric columns; enforce tabular-nums and 36px row density on desktop with a 1px bottom hairline only (no zebra striping). *Why:* User rejected striped rows as dated and required vertical alignment for latency comparisons.` | **Keep** — eliminates exact recurring drift. |
| **Vague preference** | `- Make cards look cleaner and more modern with nicer spacing.` | **Reject** — unmeasurable; agents cannot enforce it. |
| **Duplicate of base spec** | `- Use Inter font for body text.` (already in `## Typography Scale & Pairing`) | **Reject** — update the typography section directly instead of duplicating. |

**Maintenance rules:**
- **Promote structural changes:** If a taste rule changes a core token (e.g., primary button height moves from `40px` to `36px` across the app), update `## Component Patterns` *and* note the change in `## Learned Taste Rules` with the date so agents understand the deliberate shift.
- **Prune superseded rules:** When a newer user correction reverses an older rule, replace the old entry rather than leaving two contradictory rules in the list.
- **Keep rules concise:** Cap `## Learned Taste Rules` to durable cross-session constraints (typically 5–25 high-signal bullets). One-off copy typos do not belong in design memory.

---

## 3. Four Signature Design School Blueprints (`DS-01`–`DS-04`)

Use these four complete design schools directly inside Phase-1 proposals ([`./direction-proposals.md`](./direction-proposals.md)) or to initialize `/DESIGN.md`. Each school specifies exact tokens, typography, component geometry, motion discipline, domain fit, and anti-patterns. Apply [`./design-engineering-craft.md`](./design-engineering-craft.md) (`CR-01`–`CR-24`) alongside each school unless the blueprint notes an intentional school-specific override.

---

### DS-01 — Nothing Industrial Monochrome

Hardware-grade industrial minimalism distilled from [Nothing Design Skill](https://github.com/dominikmartn/nothing-design-skill): stark OLED darkness, raw technical telemetry, exposed dot-matrix display numerals, strict three-layer typographic discipline, and a single surgical hardware red signal.

#### Color tokens & contrast

> **Deliberate school override:** Unlike general editorial dark themes in [`./color-systems.md`](./color-systems.md), `DS-01` uses pure OLED black `#000000` for recessed hardware bezels and instrument wells, paired with matte `#111111` for primary reading modules to avoid halation on dense copy.

| Token | Role | Hex | Contrast / usage notes |
| :--- | :--- | :--- | :--- |
| `--ground` | OLED chassis / outer canvas | `#000000` | Recessed frame, instrument backdrop |
| `--surface-1` | Matte hardware module / card | `#111111` | Primary reading surface (`#F5F5F5` = `17.32:1`) |
| `--surface-2` | Elevated control / active tile | `#1A1A1A` | Stepped control surface (`#F5F5F5` = `15.96:1`) |
| `--border-subtle` | Module hairline / grid divider | `#262626` | Crisp `1px` structural line |
| `--border-strong` | Active frame / input outline | `#4A4A4A` | High-clarity mechanical edge |
| `--ink-primary` | Display, body, active icons | `#F5F5F5` | Chalk white (`19.26:1` on `#000000`, `17.32:1` on `#111111`) |
| `--ink-muted` | Technical metadata, axis labels | `#9E9E9E` | Passes AAA on `#111111` (`7.05:1`) |
| `--accent-red` | Hardware signal LED, live indicator, primary action fill | `#D71921` | `#F5F5F5` label on `#D71921` = `4.76:1` (AA). `#D71921` on `#111111` = `3.64:1` — reserve for LED dots, icons, active segments, and filled buttons; never small red body text on dark |

*(Optional light hardware sheet variant: `#F5F5F5` ground, `#EAEAEA` module, `#D4D4D4` hairline, `#111111` ink, same `#D71921` signal.)*

#### Typography stack & 3-layer hierarchy

Enforce **strictly 3 text layers only**—Display, Body, and Metadata. Do not introduce intermediate sub-subheadings or 4-tier gray ramps.

| Layer | Family | Weights | Size & tracking | Role |
| :--- | :--- | :--- | :--- | :--- |
| **1. Display** | **Doto** (dot-matrix) for numerals/telemetry/hero callouts; **Space Grotesk** for display titles | `600 / 700` | `36–72px`, tracking `-0.02em` (`+0.02em` on Doto) | Hero titles, primary telemetry counters, section indices |
| **2. Body** | **Space Grotesk** | `400 / 500` | `14–16px`, line-height `1.5` | Functional descriptions, control labels, list items |
| **3. Metadata** | **Space Mono** | `400 / 500` | `12px`, uppercase, tracking `+0.08em`, `tabular-nums` | Coordinates, serial tags (`UNIT // 04`), timestamps, status codes |

#### Component & geometry grammar

- **Zero decorative blur:** Never use `backdrop-filter: blur()`, glass panels, soft ambient shadows, or colored glows. Separation comes strictly from `#000000` / `#111111` / `#1A1A1A` stepping and `1px` crisp hairlines.
- **Segmented progress bars:** Render progress, battery, audio levels, and upload states as discrete `4px–8px` rectangular or dotted segments with `2px–4px` gaps—never smooth gradient progress tracks. Active terminal segment or threshold alert lights up in `#D71921`.
- **Mechanical toggles & controls:** Pill or chamfered-rect track (`44x24px` touch-wrapped) with hard `1px` border, solid `#F5F5F5` thumb on active, and a `4px–6px` `#D71921` status LED dot adjacent to the label when armed/recording.
- **Exposed technical labels:** Anchor panels with small uppercase `Space Mono` indices in corners (`SYS.01`, `48.2 HZ`, `LAT 12MS`) aligned to a tight `8px` grid.
- **Geometry:** Mix tight `4px` technical modules or `16px–24px` concentric hardware bento tiles with `9999px` pill switches and circular `40–44px` hardware action buttons. Keep button heights fixed at `36px` (`sm`) and `44px` (`md`).

#### Motion discipline

- Mechanical detent feel: crisp `100–150ms` cubic-bezier `[0.2, 0, 0, 1]` state snaps.
- Dot-matrix counters step cleanly (`steps()` or discrete frame ticks) rather than rubbery spring overshoots.
- Under `prefers-reduced-motion: reduce`, render final numeric values immediately with instant border/LED state flips.

#### When to choose it

Audio/hardware companion apps, developer telemetry dashboards, robotics/IoT consoles, synth/MIDI interfaces, monochrome product launches, and high-signal CLI-adjacent web tools. Pairs naturally with Proposal Lenses 04 (Tactile Bento) and 06 (High-Density Precision Workbench) in [`./direction-proposals.md`](./direction-proposals.md).

#### Anti-patterns

- Adding neon red outer `box-shadow` glows around `#D71921` buttons or LEDs.
- Using Doto dot-matrix font for paragraphs or multi-sentence UI copy (illegible at small sizes).
- Introducing a second chromatic accent (blue/purple/cyan) alongside `#D71921`.
- Adding translucent frosted-glass cards over dark gradients.

---

### DS-02 — Scandinavian Restraint

Quiet architectural warmth distilled from [Scandinavian Design Skill](https://github.com/ericzakariasson/scandinavian-design): limestone and chalk paper grounds, honest material proportions, unhurried whitespace, purposeful natural-light photography, and a single muted mineral or botanical accent.

#### Color tokens & contrast

| Token | Role | Hex | Contrast / usage notes |
| :--- | :--- | :--- | :--- |
| `--ground` | Warm chalk canvas (65%+ area) | `#FAF9F6` | Soft off-white paper, zero blue cast |
| `--surface-1` | Limestone inset / secondary panel | `#F2F0EC` | Calm tonal separation for cards, drawers, tables |
| `--surface-2` | Active hover / subtle tint | `#EAE7E0` | Quiet interactive state |
| `--border-subtle` | Quiet `1px` hairline rule | `#E2DFD7` | Separates rows, editorial modules, navigation |
| `--border-strong` | Form inputs, focused outlines | `#A8A49B` | Decorative frame edge (`2.36:1` on `#FAF9F6`); boost to `#76736C` (`4.49:1` on `#FAF9F6`) wherever WCAG 3:1 UI component contrast is required |
| `--ink-primary` | Headings, body, primary actions | `#161616` | Deep charcoal (`17.19:1` on `#FAF9F6`, `15.90:1` on `#F2F0EC`) |
| `--ink-secondary` | Captions, metadata, secondary copy | `#595751` | Warm stone slate (`6.86:1` on `#FAF9F6`) |
| `--accent-fjord` | Option A: Muted Nordic fjord slate | `#2F4858` | `9.11:1` on `#FAF9F6`; `#FAF9F6` on `#2F4858` = `9.11:1` |
| `--accent-pine` | Option B: Muted Nordic pine moss | `#3A5A40` | `7.34:1` on `#FAF9F6`; `#FAF9F6` on `#3A5A40` = `7.34:1` |

*(Choose **one** muted accent—either `--accent-fjord` `#2F4858` or `--accent-pine` `#3A5A40`—or keep actions in `#161616` charcoal and reserve the muted accent strictly for links, active indicators, and key states.)*

#### Typography stack

- **Primary Grotesque Sans:** **Söhne**, **Neue Haas Grotesk**, or **Inter** (`400` regular, `500` medium, `600` semibold — never `700/800/900` heavy display shouting).
- **Optional Quiet Serif Pairing (editorial headers only):** **Newsreader** or **Instrument Serif** (`400` regular).
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` in the primary grotesque or **IBM Plex Mono** (`12px` / `14px`) for prices, dimensions, and dates.
- **Type discipline:** Generous body line-height (`1.6`), restrained headline scale (`36–48px` desktop, tracking `-0.02em`), comfortable `55–65ch` reading measure, zero all-caps shouting (use sentence case with `500` medium weight or subtle `12px` tracked labels).

#### Component & geometry grammar

- **Generous breathing space:** Outer desktop container padding `48–64px`; major section spacing `96–128px`; card internal padding `24–32px`. Empty space is an active structural element, not leftover margin to fill with badges.
- **Honest material proportions:** Favor clean `4:3`, `3:2`, or `4:5` aspect ratios for media frames; avoid cramped multi-badge overlays on top of photography.
- **Purposeful product photography:** Natural daylight, matte textures, clear object framing, and zero dark gradient scrims over photos unless legible text sits directly on the image.
- **Quiet `1px` hairline rules:** Structure navigation bars, spec tables, and editorial lists with `1px solid #E2DFD7` dividers rather than boxed cards inside boxed cards.
- **Buttons & inputs:** `40–44px` height, `4px–6px` subtle radius (or architectural `0px`), solid `#161616` or single muted accent fill for the primary action, crisp `1px` outline for secondary actions.

#### Motion discipline

- Calm, unhurried ease-out (`220–320ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) or gentle linear cross-fades (`200ms`) for image and gallery transitions.
- Subtle entrance offsets (`6–10px` vertical translate + opacity `0 → 1`); zero spring bounce, zero kinetic shaking, zero scroll-jacking.
- Respect `prefers-reduced-motion: reduce` by removing positional translates and keeping clean state switches.

#### When to choose it

Design tools, calm productivity software, architecture/furniture/object commerce, wellness and hospitality sites, editorial journals, and SaaS products positioning around durability and clarity. Pairs naturally with Proposal Lenses 01 (Editorial Monograph) and 08 (Luxury Quiet-Craft Lookbook) in [`./direction-proposals.md`](./direction-proposals.md).

#### Anti-patterns

- Packing 4+ cards per row with tight `12px` padding and heavy drop shadows.
- Slapping bright saturated gradients, floating pill tags, or checkmark checklists over every photograph.
- Mixing warm chalk `#FAF9F6` with cool blue-tinted `#F3F4F6` Tailwind grays (temperature mismatch).
- Using bouncy spring animations or flashy hover zoom-and-tilt effects.

---

### DS-03 — Material Design 3 (MD3) Expressive

Adaptive, tonal design system distilled from [Material Design 3 Skill](https://github.com/hamen/material-3-skill): HCT-derived semantic color roles, five-tier tonal surface containers (replacing legacy dark-mode shadow hacks), a strict five-step shape scale, mathematically composited state layers, and canonical adaptive multi-pane layouts.

#### Color tokens & tonal surface container hierarchy

MD3 derives all roles from a source seed color in **HCT (Hue, Chroma, Tone)** color space so tonal elevation works reliably in both light and dark modes. Below is a verified reference light scheme (deep mineral teal seed `#00677D`; invert tones in dark mode so `surfaceContainerLowest` is tone 4 and `surfaceContainerHighest` is tone 22):

| Token | MD3 Role | Light hex | Dark hex (paired) | Usage & contrast notes |
| :--- | :--- | :--- | :--- | :--- |
| `--md-surface` | Base canvas (tone 98 / 6) | `#F7FAF9` | `#0E1415` | Default page backdrop |
| `--md-surface-container-lowest` | Lowest container (tone 100 / 4) | `#FFFFFF` | `#090F10` | Recessed sheet / crisp white card in light mode |
| `--md-surface-container-low` | Low container (tone 96 / 10) | `#F1F4F4` | `#161D1E` | Elevated cards, side lists |
| `--md-surface-container` | Default container (tone 94 / 12) | `#EBEFEF` | `#1A2122` | Navigation rail, standard surfaces |
| `--md-surface-container-high` | High container (tone 92 / 17) | `#E5E9E9` | `#252B2C` | Dialogs, search bars, docked sheets |
| `--md-surface-container-highest` | Highest container (tone 90 / 22) | `#DFE3E3` | `#303637` | Filled text fields, active toggles, chips |
| `--md-primary` | Primary action fill / focus | `#00677D` | `#7BD2EB` | Light: `#FFFFFF` on `#00677D` = `6.49:1` |
| `--md-on-primary` | Label/icon on `--md-primary` | `#FFFFFF` | `#003642` | Guaranteed AA+ pairing |
| `--md-primary-container` | Tonal primary container (FAB, active nav pill) | `#B3EBFF` | `#004E5F` | Soft prominent highlight without heavy saturation |
| `--md-on-primary-container` | Label/icon on primary container | `#001F28` | `#B3EBFF` | Light: `13.24:1` |
| `--md-secondary` | Secondary accent / filter selection | `#4B626B` | `#B2CAD4` | Supporting interactive actions |
| `--md-secondary-container` | Active nav indicator, tonal button fill | `#CEE6F0` | `#344A53` | Light `#071E26` on `#CEE6F0` = `13.25:1` |
| `--md-on-surface` | Primary text & icons | `#191C1D` | `#DFE3E3` | Light: `16.32:1` on `--md-surface` |
| `--md-on-surface-variant` | Secondary text, labels, inactive icons | `#40484B` | `#BFC8CC` | Light: `8.90:1` on `--md-surface` |
| `--md-outline` | Essential control borders (inputs, checkboxes) | `#70787C` | `#899296` | Light: `4.29:1` on `--md-surface` (passes 3:1 UI) |
| `--md-outline-variant` | Decorative dividers, card hairlines | `#BFC8CC` | `#40484B` | Non-essential structural boundaries |
| `--md-error` | Error state fill / label | `#BA1A1A` | `#FFB4AB` | Paired with `--md-on-error` (`#FFFFFF` / `#690005`) |

#### Typography stack

- **Expressive Display & Headline:** **Roboto Flex** (variable optical size/grade/width) or **Plus Jakarta Sans** / **Outfit** (`500–700`) for expressive headers, hero metrics, and sheet titles.
- **UI Body & Label:** **Roboto**, **Inter**, or **DM Sans** (`400 / 500`).
- **Five MD3 scale groups (explicit school override of `CR-02` to match upstream Material Design 3 tokens):** Display (`57 / 45 / 36px`), Headline (`32 / 28 / 24px`), Title (`22 / 16 / 14px`), Body (`16 / 14 / 12px`), Label (`14 / 12 / 11px` — buttons, tabs, badges). Use `tabular-nums` for dashboards and counters.

#### Component & geometry grammar

- **5-step shape scale + `full` pill:**
  - `extraSmall: 4px` — menus, snackbars, filled text-field top corners, tooltips
  - `small: 8px` — filter chips, dense cards, rich tooltips
  - `medium: 12px` — standard cards, small FABs, compact containers
  - `large: 16px` — navigation drawers, large FABs, expanded sheets
  - `extraLarge: 28px` — modal dialogs, bottom sheets, expressive hero containers
  - `full: 9999px` — standard buttons, segmented buttons, search bars, active nav indicator pills, badges
- **State layers (composite, never ad-hoc hexes):** Express interactive states by compositing the component's content color (`onSurface` or `onPrimary`) at exact opacities over its container tone:
  - **Hover:** `8%` (`0.08`)
  - **Focus:** `10%` (`0.10`) + visible `2px` focus ring
  - **Press / Active:** `12%` (`0.12`)
  - **Drag:** `16%` (`0.16`)
- **Canonical adaptive layouts (window size classes):**
  - Breakpoints: **Compact** (`<600px`, 4-col, bottom navigation bar), **Medium** (`600–839px`, 8-col, navigation rail), **Expanded** (`>=840px`, 12-col, navigation rail or persistent drawer).
  - **List-Detail:** Single stack on Compact; persistent list pane (`320–412px`) beside detail pane on Expanded (`24px` pane gap).
  - **Supporting Pane:** Primary workspace (`~65–70%`) paired with contextual inspector/copilot/outline pane (`~30–35%`), collapsing into a bottom sheet on Compact.
  - **Feed:** Responsive multi-column card grid (1 col Compact → 2 col Medium → 3–4 col Expanded) for collections, media, or activity streams.

#### Motion discipline

- MD3 Expressive separates **spatial motion** (position, size, shape morphing) from **effects motion** (opacity, state-layer color):
  - **Spatial transitions:** Crisp spring physics (e.g., stiffness `500–700`, damping `34–42`, slight expressive bounce only on hero container morphs or FAB-to-sheet expands, `250–400ms`).
  - **Effects transitions:** Critically damped, zero-overshoot curves (`100–200ms`) for hover/focus state layers, color swaps, and fades.
- Under `prefers-reduced-motion: reduce`, replace spatial shape/position morphs with `120ms` opacity cross-fades and preserve state-layer contrast changes.

#### When to choose it

Cross-platform web/mobile SaaS apps, multi-pane productivity suites, enterprise workspaces, Android-aligned PWAs, and consumer utility apps needing strong adaptive layout behavior across phone, tablet, and desktop. Pairs well with Proposal Lenses 04 (Tactile Bento), 06 (Precision Workbench), and 10 (Agentic Live-Build Lab) in [`./direction-proposals.md`](./direction-proposals.md).

#### Anti-patterns

- Mixing legacy Material 2 heavy drop shadows (`elevation-8`) on dark surfaces instead of stepping through `surfaceContainerLow` → `surfaceContainerHighest`.
- Hardcoding arbitrary hover colors instead of `8% hover / 10% focus / 12% press` state layers.
- Stretching a mobile single-column list to `1440px` wide instead of switching to a canonical List-Detail or Supporting Pane layout at `>=840px`.
- Rounding every card to `28px` regardless of hierarchy (breaks the 5-step shape scale).

---

### DS-04 — Swiss International Typographic Style

Objective grid discipline distilled from [Swiss Design System](https://swiss.ziki.boo/) and aligned with the Swiss International editorial palette in [`./color-systems.md`](./color-systems.md): strict mathematical column geometry, flush-left grotesque hierarchy, objective hairline rules, disciplined spacing ratios, and zero ornament.

#### Color tokens & contrast

| Token | Role | Hex | Contrast / usage notes |
| :--- | :--- | :--- | :--- |
| `--ground` | Uncoated paper white (65%+ area) | `#F6F3EB` | Primary architectural sheet |
| `--surface-1` | Warm stone section band / inset | `#DAD5CB` | Alternates structural bands without box shadows (`#20201F` = `11.15:1`) |
| `--surface-2` | Subtle hover / table header tint | `#EAE5DB` | Quiet mechanical highlight |
| `--border-rule` | Objective `1px` grid/table hairline | `#20201F` (at 18–25% opacity, or `#BDB7AC` solid) | Defines rows, columns, and index zones |
| `--border-heavy` | Section separator / key rule (`2px`) | `#20201F` | Marks major chapter breaks and masthead |
| `--ink-primary` | Swiss black (display, body, rules) | `#20201F` | `14.71:1` on `#F6F3EB`, `11.15:1` on `#DAD5CB` |
| `--ink-secondary` | Captions, folios, footnotes | `#52504C` | `7.25:1` on `#F6F3EB` (passes AAA) |
| `--accent-signal` | Restrained single Signal Red | `#C83229` | `4.80:1` on `#F6F3EB`; `#F6F3EB` on `#C83229` = `4.80:1` (AA both directions). Keep <=5–8% viewport area |

#### Typography stack

- **Grotesque Primary:** **Neue Haas Grotesk**, **Helvetica Neue**, **Inter**, or **IBM Plex Sans** (`400` regular, `500` medium, `700` bold).
- **Tabular Index / Folio Mono:** **IBM Plex Mono** or **JetBrains Mono** (`400 / 500`, `tabular-nums`) for catalog numbers (`01.04`), coordinates, and specification matrices.
- **Strict flush-left alignment:** All headlines, body blocks, captions, and table text align flush-left, ragged-right. Never center-align multi-line body copy or hero paragraphs.
- **Extreme scale contrast:** Pair oversized display heads (`60–72px`, tight line-height `0.98–1.05`, tracking `-0.035em`) directly against compact body copy (`14–16px`, line-height `1.5`) and `12px` uppercase metadata (`+0.06em`) anchored to the same vertical grid line.

#### Component & geometry grammar

- **Mathematical grid:** Strict **12-column desktop** (`24px` gutter, `32–48px` outer margin) and **4-column mobile** (`16px` gutter, `16px` outer margin). Compose layouts in deliberate asymmetric ratios (`4 + 8`, `3 + 9`, `3 + 6 + 3`, `6 + 6`) so left index columns anchor content columns.
- **Objective hairline rules:** Use `1px` rules between table rows/list entries and `2px solid #20201F` rules above major headings or section headers. Rules replace rounded cards and drop shadows.
- **Disciplined spacing ratios:** Lock vertical rhythm to an `8px` baseline (`8 / 16 / 24 / 32 / 48 / 64 / 96px`). Every element starts cleanly on a grid column edge.
- **Sharp geometry:** `0px` corner radius on cards, containers, tables, buttons, and media frames (`2px` maximum on checkboxes/radio inputs if needed). Zero drop shadows, zero gradients, zero blur, zero decorative icons next to every list item.
- **Buttons & links:** Rectangular `0px`-radius primary button (`40–44px` height, `#20201F` or `#C83229` fill with `#F6F3EB` text), underlined text links (`1px` underline offset `3px`), and crisp `1px solid #20201F` rectangular inputs.

#### Motion discipline

- Direct, mechanical transitions (`120–180ms`, `cubic-bezier(0.2, 0, 0, 1)`): instant ink inversion on hover, crisp `clip-path` reveals aligned to horizontal grid lines, zero bounce, zero parallax float.
- Under `prefers-reduced-motion: reduce`, remove clip-path wipes and render all grid blocks statically.

#### When to choose it

Editorial publications, architectural studios, technical documentation, financial/institutional reports, design-system portals, catalogs, and data-heavy directories where clarity and typographic hierarchy carry the entire brand. Pairs naturally with Proposal Lenses 01 (Editorial Swiss Monograph) and 09 (Kinetic Typographic Poster) in [`./direction-proposals.md`](./direction-proposals.md).

#### Anti-patterns

- Centering hero headings and marketing subtitles over rounded `16px` cards.
- Adding soft drop shadows, glass overlays, or decorative background blobs behind the grid.
- Breaking column alignment with arbitrary centered containers that ignore the 12-column rail.
- Using `#C83229` Signal Red on every heading, icon, and card border (destroys signal value).

---

## 4. Real-World `DESIGN.md` Structural Grammar Index

Repositories such as [Awesome DESIGN.md (`VoltAgent/awesome-design-md`)](https://github.com/VoltAgent/awesome-design-md), [Curio](https://designbycurio.com/), and [Design Resources for AI Agents](https://styles.refero.design/ai-agents/design-resources) document real production interfaces as plain-text specs. Use them to study **structural grammar**—geometry, density, containment, controls, and color restraint—never to clone a company's brand identity.

### Study grammar, never clone brand identity

| Extract (structural grammar) | Never clone (brand identity) |
| :--- | :--- |
| Pane proportions, column rhythm, and vertical density | Brand logos, wordmarks, mascots, or trademarked icons |
| Border strategy (`1px` hairline vs. tonal container vs. ring-shadow) | Signature proprietary brand palettes copied verbatim |
| Button heights, input heights, radius family, and control spacing | Custom licensed brand typefaces you do not hold rights to |
| Information hierarchy, keyboard-first affordances, and state clarity | Marketing copy, taglines, or product-specific metaphors |

### Reference product structural grammar table

| Product | Geometry & radii | Density & layout | Containment & borders | Controls & interaction | Color restraint | Extractable grammar |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Anthropic** | Soft editorial (`8–12px` cards, `6–8px` buttons) | Airy columns (`65–72ch` measure, wide margins) | Warm paper ground + tonal cards, minimal `1px` rules | Calm rectangular buttons, understated inline links | Warm off-white/stone neutrals + single muted terracotta accent | Editorial research calm: generous whitespace, warm reading contrast, zero clutter around long-form prose |
| **Claude** | Concentric (`12–16px` composer & artifact panels, `8px` controls) | Split workspace: narrow `65ch` chat rail + toggleable Artifact canvas | Low-contrast tonal steps on warm neutral ground; hairline split divider | Multi-line composer bar, quiet icon toolbar, subtle hover pills | Near-monochrome warm paper/charcoal + single restrained mark | Chat + Artifact split: keep reading narrow while expanding structured outputs in a dedicated side canvas |
| **Linear** | Tight crisp (`4–6px` controls, `8px` panels/modals) | High-density workbench (`36–40px` rows, compact metadata chips) | `1px` subtle hairlines + dark tonal steps (zero heavy shadows) | Keyboard-first (`⌘K`, single-key shortcuts), inline property menus | Low-chroma dark neutrals; semantic hues only on priority/status dots | Precision workbench ergonomics: tight control geometry, scannable left-aligned rows, visible keyboard affordances |
| **Vercel** | Sharp technical (`6px` controls/cards, `0px` structural grid) | Structured 12-column blueprint grid with hairline crosshairs | `1px` disciplined grid borders replacing floating card shadows | High-contrast monochrome CTAs, tabbed deploy/log panels | Monochrome discipline; color reserved strictly for build status and charts | Deployment & docs clarity: structural hairline grids and monochrome-plus-status restraint |
| **Stripe** | Controlled `6–8px` UI radii + `12px` code/preview frames | Asymmetric 2-column explainers (prose left, live sandbox right) | Dual-layer ring + subtle ambient shadows on light panels | Tactile live widgets, toggleable API snippets, clean tab bars | Crisp white/cool-slate reading ground; color isolated to hero art & syntax | Interactive docs grammar: pair short explanation copy directly beside a runnable, inspectable artifact |
| **Perplexity** | Clean `8–12px` source cards + `9999px` search/citation pills | Centered synthesis column (`~720px`) + compact left rail | Thin `1px` source cards in horizontal strip above answer body | Inline numbered citation chips (`[1]`), scoped source toggles | Neutral paper/dark ground + single restrained teal focus/citation accent | Citation-first synthesis: surface provenance horizontally above body and bind inline references cleanly |
| **Retool** | Tight utilitarian (`4–6px` inputs, tables, inspector controls) | High-density 3-pane IDE (tree, canvas, property inspector) | Crisp `1px` pane dividers and unambiguous input outlines | Dense `32–36px` form controls, inline editable cells, segmented toggles | Utilitarian grays; accent restricted to active selection, save, validation | Admin/IDE ergonomics: compact control heights, clear selection states, zero decorative padding waste |
| **Ollama** | Minimal `6–8px` blocks, `12px` CLI snippet frames | Single-column centered minimal docs & model catalog | Plain `1px` rules and monochrome command boxes; near-zero chrome | One-click copyable CLI command bar, simple parameter tags | Strict black-and-white monochrome with zero decorative accents | CLI-native restraint: strip chrome down to model specs, parameter tags, and copy-ready commands |
| **Runway** | Tight studio (`4–8px` timeline/tools, `9999px` playback pills) | Edge-to-edge dark media canvas + collapsible parameter/timeline rails | Neutral dark charcoal `1px`-divided toolbars keeping 90% focus on media | Scrubbable timeline tracks, compact numeric sliders, aspect toggles | Low-chroma dark-room grays so media colors read accurately | Media studio chrome: zero chromatic cast so user-generated video/3D/image output owns all color |
| **Raycast** | Concentric (`12px` launcher window, `6–8px` rows & keycaps) | Compact centered palette (`~680–750px`) with list + preview + footer | Crisp `1px` outer bevel + subtle dark elevation + action footer bar | Search-first input, highlighted active row, visible `<kbd>` keycaps | Neutral dark charcoal + single sharp crimson/coral accent for key markers | Launcher & command palette grammar: single focus input, arrow-navigable rows, always-visible shortcut hints |

### Four-step structural extraction workflow

When a user says "make it feel as crisp as Linear" or "give it Anthropic's reading calm" (or references a file from `VoltAgent/awesome-design-md`), follow this sequence instead of copying their look:

1. **Isolate the structural grammar:** Identify the 3–4 mechanical traits that actually create the desired feel (e.g., from Linear: `36px` row height, `6px` radii, `1px` hairline borders, `⌘K` command bar; from Anthropic: `65ch` measure, `96px` section spacing, warm paper ground, muted accent).
2. **Swap in an original verified palette:** Pair those structural traits with a verified Sanzo Wada `SW-###` combination or curated system from [`./color-systems.md`](./color-systems.md), or one of `DS-01`–`DS-04` above, checking every WCAG contrast ratio.
3. **Apply execution craft rules:** Lock spacing, type scale, concentric radii, and interaction polish using [`./design-engineering-craft.md`](./design-engineering-craft.md) (`CR-01`–`CR-24`) and record all recipe IDs in [`./design-contract.md`](./design-contract.md).
4. **Emit `/DESIGN.md`:** Write the resulting original specification to `/DESIGN.md` at the project root so every subsequent session and agent maintains exact geometric and visual parity.
