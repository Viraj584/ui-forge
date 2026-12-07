# Design laws for UI engineering

Use these references when choosing a layout, resolving an interaction or reviewing a prototype. Put the applicable decision and its acceptance check beside the affected view in the [design contract](./design-contract.md).

## Laws of UX

The index contains 30 entries. Each name links to the author's exact definition. The definitions below restate the concepts in engineering terms. The checks are practical tests for a project. Numerical usability targets in this table are suggested acceptance criteria unless a standard is identified. [Laws of UX index](https://lawsofux.com/)

| Law | Definition | UI application | Measurable check | Common failure |
|---|---|---|---|---|
| [Aesthetic-Usability Effect](https://lawsofux.com/aesthetic-usability-effect/) | Visual appeal can increase perceived ease of use. | Test a polished checkout with a real order task. | Record completion and ease rating separately for every participant. | High satisfaction hides a payment error. |
| [Choice Overload](https://lawsofux.com/choice-overload/) | A large option set can overwhelm a decision maker. | Group plans by the buyer's goal and disclose the detailed comparison on demand. | Measure abandonment and time to choose against the ungrouped list. | Twelve equal cards force a feature-by-feature comparison. |
| [Chunking](https://lawsofux.com/chunking/) | Meaningful groups let several details function as one unit. | Group address fields under a shipping legend. | Each field belongs to one named group, including in the accessibility tree. | Card boundaries split city from postcode. |
| [Cognitive Bias](https://lawsofux.com/cognitive-bias/) | Judgment can deviate systematically under predictable influences. | Give monthly and annual prices a common comparison unit. | Show billing period and total before every purchase confirmation. | A monthly equivalent anchors expectations for an annual charge. |
| [Cognitive Load](https://lawsofux.com/cognitive-load/) | Understanding and operating a screen consumes mental resources. | Show prerequisites beside the current action. | Complete the primary flow with zero lookups on previous screens. | A user memorizes formatting rules from the welcome page. |
| [Doherty Threshold](https://lawsofux.com/doherty-threshold/) | Sub-400 ms exchanges can sustain productive interaction. | Acknowledge input immediately and show pending work for slower requests. | Measure input-to-visible-response at p95 under representative load, target <400 ms. Track completion latency separately. | A click appears lost until the server returns. |
| [Fitts’s Law](https://lawsofux.com/fittss-law/) | Acquisition time grows with distance and shrinks with target width along the approach. | Enlarge the hit box, put frequent mobile actions within thumb reach and extend desktop edge controls to the actual edge. | Target ≥44×44 CSS px for standalone touch controls. Hit-test the outer edges and try one-handed at narrow width. | A 44 px container delegates clicks only to a 16 px glyph. |
| [Flow](https://lawsofux.com/flow/) | An absorbed person can maintain sustained, engaged focus on an activity. | Keep editor commands in context and preserve the insertion point. | Run three consecutive edits with zero unsolicited dialogs or focus jumps. | Autosave opens a blocking success prompt. |
| [Goal-Gradient Effect](https://lawsofux.com/goal-gradient-effect/) | Motivation to finish can rise as the goal draws closer. | Show the remaining required steps in an application. | Reconcile the indicator with the actual remaining steps on every branch. | The last step silently opens another section. |
| [Hick’s Law](https://lawsofux.com/hicks-law/) | Decision time tends to rise with the number and complexity of alternatives. | Give frequent commands a direct route and group specialist commands. | Compare median time to pick the correct command and count selection errors. | Nested menus reduce visible options while slowing routine work. |
| [Jakob’s Law](https://lawsofux.com/jakobs-law/) | Familiar interfaces shape expectations for a new one. | Keep standard navigation and browser history behavior. | Back returns to the prior list with its query and position intact. | Browser Back exits a multistep flow unexpectedly. |
| [Law of Common Region](https://lawsofux.com/law-of-common-region/) | A visible enclosure suggests shared membership. | Put each invoice's actions within its row. | Every row action sits inside exactly one invoice region at each width. | A floating Delete button straddles two rows. |
| [Law of Proximity](https://lawsofux.com/law-of-proximity/) | Shorter spatial distances imply stronger relationships. | Place labels closer to their own input than the next field. | Try 8 px within a group and ≥16 px between groups. Check wrapped errors. | Equal gaps leave ownership ambiguous. |
| [Law of Prägnanz](https://lawsofux.com/law-of-pr%C3%A4gnanz/) | Perception favors the simplest stable reading of an ambiguous form. | Simplify navigation icons to distinct silhouettes. | Identify each critical shape at its smallest rendered size in a recognition test. | Overlapping strokes collapse into a different symbol. |
| [Law of Similarity](https://lawsofux.com/law-of-similarity/) | Similar visual traits invite a common interpretation. | Reuse link styling for equivalent destinations. | All text with the content-link treatment is actionable. | Underlined static labels look clickable. |
| [Law of Uniform Connectedness](https://lawsofux.com/law-of-uniform-connectedness/) | A visible connection signals that elements belong together. | Join workflow steps along their actual dependency path. | Trace each connector to two valid endpoints after responsive reflow. | A crossing line implies the wrong dependency. |
| [Mental Model](https://lawsofux.com/mental-model/) | People act on an internal, simplified account of how a system works. | Describe sharing in terms of people, access and ownership. | Before submit, ask users to predict who will gain access. Count wrong predictions. | “Share folder” also publishes private children unexpectedly. |
| [Miller’s Law](https://lawsofux.com/millers-law/) | The classic immediate-memory estimate is about 7±2 familiar chunks, with capacity depending on task and material. | Group a recovery code into readable blocks and support paste. | Complete recovery with zero chunks held across screens. Use task data to size menus. | Enforcing seven navigation items arbitrarily buries a frequent task. |
| [Occam’s Razor](https://lawsofux.com/occams-razor/) | For equally explanatory accounts, prefer the one requiring fewer assumptions. | Among equally effective flows, choose the simpler interaction model. | Remove one step and rerun normal, error and recovery paths before accepting the change. | Removing a confirmation makes a destructive action ambiguous. |
| [Paradox of the Active User](https://lawsofux.com/paradox-of-the-active-user/) | People tend to start working before learning how a tool works. | Provide an example at first use and help beside the input. | Complete one core task from a fresh account with the tour skipped. | A mandatory tutorial contains the only explanation of required units. |
| [Pareto Principle](https://lawsofux.com/pareto-principle/) | Outcomes often concentrate among a minority of causes, conventionally expressed as 80/20. | Rank commands by actual task frequency. | Calculate the share of sessions using the top 20% of commands and test their access paths. | Assuming an exact 80% share erases rare, critical recovery tasks. |
| [Parkinson’s Law](https://lawsofux.com/parkinsons-law/) | Work tends to expand to occupy the available time. | Bound a setup task with a clear finish and defer optional customization. | Time a first run and confirm zero optional fields block completion. | An open-ended setup wizard delays the first useful result. |
| [Peak-End Rule](https://lawsofux.com/peak-end-rule/) | The most intense moment and the ending disproportionately shape remembered experience. | Invest in error recovery and a clear receipt. | Force one payment failure, retry and verify a single order and retrievable receipt. | A successful retry ends on a stale error screen. |
| [Postel’s Law](https://lawsofux.com/postels-law/) | Accept reasonable input variation and emit a consistent representation. | Parse harmless whitespace and separators before validation. | Test three allowed formats for identical output and reject ambiguous dates explicitly. | Guessing day/month order silently changes a booking. |
| [Selective Attention](https://lawsofux.com/selective-attention/) | People attend to a goal-relevant subset of available stimuli. | Place blocking errors where the user is working. | Every invalid field has a local message reachable by keyboard and associated programmatically. | An offscreen toast is the only error signal. |
| [Serial Position Effect](https://lawsofux.com/serial-position-effect/) | Items near either end of a sequence are often recalled more readily. | Lead a summary with its outcome and close with the next action. | In a recall test, ask for both the outcome and next step after dismissal. | Both facts are buried midway through a receipt. |
| [Tesler’s Law](https://lawsofux.com/teslers-law/) (Conservation of Complexity) | A task retains some irreducible complexity that someone or something must handle. | Compute tax automatically and expose how to correct the jurisdiction. | Run one domestic and one cross-border order through calculation and correction. | A simpler form hides an assumption the customer cannot correct. |
| [Von Restorff Effect](https://lawsofux.com/von-restorff-effect/) (Isolation Effect) | An item that differs from its peers is more likely to be remembered. | Reserve the strongest treatment for the immediate decision. | At most one high-emphasis primary action per decision group. | Every card carries a competing “featured” badge. |
| [Working Memory](https://lawsofux.com/working-memory/) | This system briefly holds and manipulates information during a task. | Pin the selected plans and their totals during comparison. | Compare two plans without memorizing a price or reopening a panel. | A selector hides the current plan as soon as another opens. |
| [Zeigarnik Effect](https://lawsofux.com/zeigarnik-effect/) | Interrupted tasks can remain more salient in memory than finished ones. | Save drafts and expose the next unfinished step on return. | After a reload, restore all saved fields and identify one next action. | A persistent incomplete badge remains after submission. |

## Eight Gestalt principles in visual QA

Inspect grouping on the smallest supported viewport with long labels and at increased text size.

| Principle | Perceptual cue | Inspection |
|---|---|---|
| Proximity | Nearness groups elements. | Compare label-to-input distance with the gap to the preceding field. |
| Similarity | Shared shape, color or texture implies membership. | Read a chart legend in grayscale and match each series by marker or stroke. |
| Common Region | An enclosure gives its contents a shared context. | Collapse a card and verify its footer controls collapse with it. |
| Uniform Connectedness | A continuous link binds its endpoints. | Follow one branch in a dependency graph at narrow width. |
| Closure | Viewers complete an implied contour across gaps. | A segmented progress ring should still read as one ring. Give the value a text equivalent. |
| Figure-Ground | Perception separates the subject from its surrounding field. | Open a dialog over the busiest image and identify its edges and focused control. |
| Prägnanz (Simplicity) | A complex arrangement tends toward a simple overall reading. | Shrink a grouped icon to toolbar size and check its silhouette. |
| Common Fate | Elements moving together appear related. | Drag a selected group and confirm every member moves together. With reduced motion, preserve grouping through outlines. |

## Visual, spatial, color and typography rules

| Rule | Implementation and review |
|---|---|
| 60-30-10 color ratio | Budget roughly 60% for the dominant field, 30% for supporting surfaces and 10% for accents. Estimate area in a representative crop. Document a different balance when content requires it. [Color systems](./color-systems.md) |
| 8pt spatial grid | Use an 8 CSS px base for layout rhythm, e.g. 8, 16, 24, 32 and 48 px. Use 4 px for compact internal spacing and 1 px for hairlines. Compare computed gaps across sibling sections. |
| Modular type scale | From 16 px, a perfect fourth (4/3) yields roughly 21, 28 and 38 px. A golden ratio (1.618) yields 26, 42 and 68 px. Choose a ratio by available space. Utopia-style fluid interpolation can give a heading 24 px at 320 px and 40 px at 1280 px with 16 px root size: `font-size: clamp(1.5rem, calc(1.1667rem + 1.6667vw), 2.5rem)`. Check endpoints, midpoint and zoom. |
| Optimal line measure | Start reading columns at `max-inline-size: 65ch`. Count characters across several full lines in the actual typeface and aim for 45–75 on wide screens. Let narrow text wrap naturally. |
| WCAG 2.2 AA/AAA contrast | AA normal text ≥4.5:1, large ≥3:1. AAA normal ≥7:1, large ≥4.5:1. Large starts at 24 CSS px regular or about 18.67 CSS px bold. Required graphical details and component/state cues need ≥3:1 against adjacent colors at AA. Measure rendered foreground/background pairs without rounding up. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Squint test for hierarchy | Reduce a screenshot to thumbnail size or blur until labels disappear. Ask a reviewer to point to the intended first and second focal areas. Compare to the view's stated reading order. |
| F-pattern and Z-pattern scanning | On dense left-to-right pages, readers may skim early lines and then their leading edges. Front-load meaningful words in headings. On a sparse landing page, test a Z-shaped route from brand to top action, across the image to the final action. Treat both as hypotheses. Mirror for reading direction and check DOM order on mobile. [NN/g eye-tracking findings](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) |
| Swiss grid alignment discipline | Set shared columns, gutters and a baseline. A 12-column desktop layout can become four columns on mobile. Overlay guides and inspect title, image edge, caption and folio. Record any deliberate optical offset. |

### Dieter Rams’ ten principles of good design

Apply the principles to one real workflow during review. [Vitsœ’s account of Rams’ principles](https://www.vitsoe.com/us/about/good-design)

| Principle | Question for the reviewer |
|---|---|
| 1. Innovation | Which new capability improves a real task? |
| 2. Usefulness | Can a user finish that task end to end? |
| 3. Aesthetic quality | Do typography and proportions make the product pleasant to use repeatedly? |
| 4. Understandability | Can a first-time user predict the control's effect? |
| 5. Unobtrusiveness | Does the interface leave the user's work in the foreground? |
| 6. Honesty | Do prices, progress and availability represent actual state? |
| 7. Longevity | Will labels, interactions and formats survive changes in visual fashion? |
| 8. Thoroughness | Have long names, empty results and interrupted submissions been handled? |
| 9. Environmental responsibility | Does an idle view stop unnecessary video, rendering and transfers? |
| 10. Restraint | Can any element be removed while preserving understanding and control? |

### Don Norman’s interaction vocabulary

On a timeline, **affordances** are the actions the interface and the user's abilities make possible, such as moving a playhead by dragging or using arrow keys. **Signifiers** communicate those actions through a visible handle, focus treatment and keyboard hints. **Mapping** connects the control to the result, e.g. moving right advances time on a left-to-right timeline. **Feedback** reports the result as the timestamp and preview update. Test the same seek using pointer and keyboard, then verify that the displayed time matches the actual playback position.

## Design law enforcement checklist

Record the intended tokens and target behaviors in the contract, then capture the result, viewport, state and evidence in Visual QA. Existing contract and scorecard gates are listed first. The additional checks operationalize the laws above for the relevant views. [Design contract](./design-contract.md) · [Anti-slop scorecard](./quality-and-blueprints.md)

| Contract or scorecard gate | Pass condition |
|---|---|
| Palette and reading measure | One ground, one elevated surface, one crisp 1 px border, one or two intentional accents. Body measure 45–75 characters on full-width reading layouts. |
| Fold and flows | Above-the-fold content fits at 1280×800 and 1440×900. Exercise every mapped interaction at desktop and narrow widths with zero dead controls. |
| Motion and reduced motion | ≤1 hero text effect and ≤2 micro/scroll text effects per viewport. Toggle reduced motion during use and verify a working fallback for every occupied slot. |
| Release QA | Typecheck and production build exit 0. Zero console errors and broken asset requests. Anti-slop preflight exits 0 and visual score ≥85/100. |

| Additional Visual QA check | Pass condition |
|---|---|
| Palette contrast | All applicable text and essential UI pairs meet the selected WCAG thresholds above on each supported surface, mode and state. Include muted labels and text over imagery. |
| Touch and keyboard | Standalone touch controls meet the Forge 44×44 CSS px target. Every core action is keyboard operable and has visible focus. WCAG 2.2 AA target size is 24×24 CSS px with specified exceptions. [Target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| Feedback latency | Measure p95 input-to-visible-response on a representative device. Pass below 400 ms, including visible pending feedback for long operations. |
| Hierarchy and grouping | Reviewers identify both intended focal areas in the squint test. Field labels are closer to their own control than to the next. Zero ambiguous attachments after wrapping. |
| Reflow and recovery | At 320 CSS px, reading content has zero horizontal overflow. Allow independently scrollable regions for intrinsically two-dimensional content. Trigger one recoverable error per critical flow and finish without re-entering valid data. |
