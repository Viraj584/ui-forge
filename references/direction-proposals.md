# Website and UI direction proposals

## The decision gate

Every website or UI design, redesign, or build request starts with a brief and **at least ten distinct proposals**. This gate applies in every design bridge mode, including code-first. The archetypes in [Quality and blueprints](./quality-and-blueprints.md) help identify promising references. A classifier result, an existing brand palette, or a request to build immediately still requires a proposal and an explicit user choice before implementation.

Summarize the product, audience, primary task, content or data available, and stated constraints in two or three sentences. Name the action a visitor must be able to finish. Ask for missing context only if it prevents domain-specific proposals. Use concrete objects from the brief throughout. For a ceramics shop, for example, a monograph might lead from kiln notes to a vessel detail and purchase, while a gallery lets a shopper browse shelf positions and open the same vessel detail. Both preserve the purchase task.

## Ten lenses for the same brief

Use each lens once for Option 01 through Option 10. Give each a product-specific title. Additional directions start at Option 11.

| Option | Lens | Composition, materials, and behavior to adapt |
|---|---|---|
| Option 01 | Editorial Swiss Monograph | Build an asymmetric baseline grid with a running index, marginal captions, and long-form plates. Pair a text serif with a grotesk and assign archival Sanzo Wada pigments to paper, ink, and annotation. Advance the index at chapter boundaries. |
| Option 02 | Real-Time 3D Narrative Stage | Set a Lusion-style fixed WebGL scene behind readable DOM chapters. Give the domain object a shader ground and a spatial walkthrough. Scroll moves the camera between authored viewpoints while the object persists. |
| Option 03 | Apple-Style Scroll-Scrubbed Launch | Pin a product canvas, scrub from silhouette to exploded view, then release to specifications and the primary action. Give each stage one message and a fixed scroll interval. |
| Option 04 | Tactile Athletic / Consumer Bento | Put the recurring task in a modular telemetry bento with a desktop rail and mobile dock. Use weight shifts, a spring-driven shared `layoutId` pill, and a live readout when the user logs or changes something. |
| Option 05 | Risograph Indie Studio / Zine | Arrange a collage of overlapping paper cuts and spot-ink plates around a poster headline. Let a spread turn or ink layer register on navigation. Keep the reading order clear when pieces stack on mobile. |
| Option 06 | High-Density Precision Workbench / Command OS | Use Dieter Rams–style restraint, resizable list/detail panes, tabular figures, and a keyboard-first command palette (⌘K/Ctrl+K). Preserve the selected record and focus as results filter in place. |
| Option 07 | Spatial Walkthrough / Interactive Gallery | Make exploration user-directed with a pannable canvas, cylinder carousel, flythrough, or record wall. Opening an item reveals its detail in context. Provide an ordered list and direct item selection alongside spatial navigation. |
| Option 08 | Luxury Quiet-Craft Lookbook | Alternate widely spaced object studies and close-up material details. Set a fine serif on warm mineral or Sanzo Wada grounds. Draw one fine contour or blur a caption into focus as a spread enters view. |
| Option 09 | Kinetic Brutalist / Typographic Poster | Let oversized variable type establish the grid over flat Bauhaus color planes. Use hard-edged clip-path shutters between sections and a deliberate change of type width at the main action. |
| Option 10 | Agentic Live-Build / Generative Lab | Pair an editable prompt/parameter workspace with a live split-pane artifact canvas (`AI-18`). Stream output cleanly with scroll-lock release (`AI-07`), expose collapsible reasoning/tool traces (`AI-08`/`AI-09`), keep Stop (`AI-13`) and approval gates (`AI-15`) visible, and preserve partial state on cancel or retry (`AI-20`). |

Before presenting, compare every pair across **layout paradigm, aesthetic school, color combination, typography, spatial treatment, and motion choreography**. Rewrite any pair that repeats a treatment across those axes without a meaningful product-specific difference. In particular, distinguish the guided story in 02, the product inspection sequence in 03, and the visitor-directed exploration in 07. Preserve brand requirements by varying the combination and roles of approved colors and the scale, weight, or treatment of approved typefaces.

## Presentation contract

Lead with the brief, followed by a comparison table with one row per option and columns for option number/title, first screen, primary interaction, and principal trade-off. Then give **every option** its own breakdown in the same order. Use these ten fields in every breakdown.

1. **Title & vibe tag** — Use the literal heading “Option NN — [product-specific title]” and a short aesthetic tag. Cite a signature Design School (`DS-01`–`DS-04` in [DESIGN.md & design schools](./design-md-and-schools.md)) when applicable.
2. **Layout & page architecture** — Describe the first viewport, section or pane order, mobile arrangement, and route from entry to the primary action. For landing or SaaS briefs, state how the first fold passes the YC Five-Second Filter ([Conversion & design review](./conversion-and-design-review.md)). For AI/agentic briefs, list the chosen `AI-*` interaction patterns ([AI UX patterns](./ai-ux-patterns.md)).
3. **Color palette** — Name the Sanzo Wada `SW-###` combination, curated system from [Color systems](./color-systems.md), or Design School token base (`DS-01`–`DS-04`). Print exact six-digit hex values for ground, surface, ink, and accent. Verify Wada IDs and pigments against the [348-combination dataset](./data/sanzo-wada-348.json). Label added neutrals or derived tones explicitly and check text contrast on the chosen surfaces.
4. **Typography pairing** — Specify families, weights, and roles for display and UI text, plus tabular numerals where the interface shows metrics. Explain one hierarchy decision visible on the first screen.
5. **Signature text animations** — Give the exact `TA-*` ID and name, target text, trigger, and static reduced-motion state. Budget at most one hero effect and two micro/scroll effects per viewport. [Text animations](./text-animations.md)
6. **Signature visual/spatial effects** — Give the exact `FX-*` ID and name, its surface or subject, and the narrow-screen or static equivalent. [Visual effects](./visual-effects.md)
7. **Motion design language** — Give the exact `MD-*` ID and name, initiating event, sequence, timing or spring behavior, and reduced-motion handling. [Motion design](./motion-design.md)
8. **Governing design laws & micro-craft** — Name the law and the specific decision it governs (such as applying Fitts’s law to the mobile purchase target), plus key `CR-*` craft constraints (e.g. `CR-05` elevation, `CR-06` concentric radii, `CR-12` 9-state matrix, `CR-16`–`CR-21` anti-tells). [Design laws](./design-laws.md) · [Design engineering craft](./design-engineering-craft.md)
9. **Recommended GitHub stack** — Link the smallest set of exact owner/repo URLs needed and assign each a job in this direction. Match the existing framework and asset rights. [Toolkit encyclopedia](./open-source-toolkits.md) · [AI UI ecosystem](./ai-ui-ecosystem.md)
10. **Best for / trade-off** — State which audience task this favors, what it costs in navigation, content, asset preparation, or performance, and the consequence for this product.

Resolve catalog names and IDs from their source files when preparing the proposal. A missing source is a dependency to report before promising a numbered recipe. Keep the summary and breakdown option numbers stable through revisions.

## Selection, remix, and handoff

End the presentation with a single decision prompt: “Which direction should we build? Pick 1–10, combine named elements across options, or request changes to palette, density, light/dark mode, effects, or sections.” Accept a clear selection such as “Build 04” as confirmation. For a remix, an example reply is “Use Option 03’s layout with Option 01’s SW-142 palette and FX-10 Walkthrough Zoom.” Resolve the actual recipe against its catalog.

For a request to explore or revise, return the revised option with its changed fields and ask for confirmation. For a remix, describe the combined layout, tokens, effects, and motion so the user can confirm the resulting direction. If two choices conflict, ask which one takes precedence. While the decision is pending, keep work at proposal stage. Silence and general enthusiasm do not select an option.

After explicit confirmation:

1. Record the approved option or remix and its modifications in the project’s `design-contract.md` using the [contract template](./design-contract.md). Carry over tokens (including ink and border), type roles, interactive surfaces, recipe IDs (`TA-*`/`FX-*`/`MD-*`/`CR-*`/`AI-*`/`DS-*`) and fallbacks, YC Five-Second Filter framing (if applicable), governing laws, stack, trade-off, and 1–3 matching inspiration reference IDs. When cross-session persistence is wanted, also emit a project-root `/DESIGN.md` using [DESIGN.md & design schools](./design-md-and-schools.md).
2. From the skill directory run `node scripts/anti-slop-preflight.mjs /absolute/path/to/project/design-contract.md`. Pass the filled project file explicitly so the checker evaluates the approved design. For a failure, fix the reported issue and rerun. Reconfirm any fix that changes the approved direction.
3. Begin scaffolding, component implementation, or build delegation only after user confirmation and a preflight exit code of 0.
