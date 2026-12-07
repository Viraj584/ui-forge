# AI-native and agentic interface patterns

Use this reference when the product includes a model-backed conversation, copilot, agent workspace, prompt builder, generative canvas, or streaming tool-use UI. AI output is untrusted, latency is variable, and actions can have side effects; the interface must make state, cost, control, and recovery visible.

These patterns extend, not replace, the existing UI Forge contracts. Record the chosen `AI-*` patterns in [`design-contract.md`](./design-contract.md) beside the affected view. Use [`design-engineering-craft.md`](./design-engineering-craft.md) for implementation quality (states, latency, accessibility, keyboard, reduced motion) and [`open-source-toolkits.md`](./open-source-toolkits.md) for stack selection.

## How to use

1. Identify the AI product type (chat copilot, autonomous coding/research agent, generative visual/canvas studio, inline editor assistant).
2. Pick the smallest set of `AI-*` patterns that make the task legible and controllable. Do not add a pattern because it looks "AI-native."
3. Pair each pattern with the relevant `FX-*`, `MD-*`, and `TA-*` IDs from the registries, staying within the existing budgets (one hero effect, at most two micro/scroll text effects per viewport; one flagship spatial/WebGL effect per viewport).
4. Specify the empty, streaming, partial, complete, cancelled, failed, rate-limited, and retry states in the design contract.
5. Verify the anti-slop hard rules and the accessibility contracts below before implementation.

---

## 1. Wayfinders and cold start

### AI-01 — Starter Prompt Chips & Concrete Examples
- **When to use:** A blank composer or new workspace where users do not know what the system can do or what a good prompt looks like.
- **Interaction mechanics:** Show 3-6 tappable chips/examples grounded in real user jobs, not generic "Ask me anything." Clicking a chip fills the composer (editable before send) or runs a clearly labeled action. Replace or hide chips once the conversation has context.
- **Accessibility & keyboard contract:** Chips are real `<button>` elements in DOM order; `Tab`/`Shift+Tab` moves focus, `Enter`/`Space` activates. The group has a visible label (e.g., "Try an example"). Focus returns to the composer after insertion when appropriate.
- **Reduced-motion behavior:** No animated typing of chip text. If chips dismiss, use an instant or opacity-only transition; no bouncing entrance.
- **Anti-pattern to avoid:** Vague inspirational chips ("Be creative"), auto-sending on click without giving the user a chance to edit, or hiding the only affordance for getting started behind a tooltip.

### AI-02 — Contextual Nudges & Slash Triggers
- **When to use:** The user is mid-task and the system can offer relevant next actions, templates, tools, or mentions based on cursor position or context.
- **Interaction mechanics:** A `/` or `@` trigger opens a scoped command/mention list anchored to the caret. Typing filters; selecting inserts a structured token or action. Nudges are dismissible and never block typing.
- **Accessibility & keyboard contract:** The trigger opens a listbox/combobox pattern with `aria-expanded`, `aria-controls`, and `aria-activedescendant` (or roving focus). `ArrowUp/Down` moves options, `Enter` selects, `Esc` closes and restores caret/focus to the composer. Screen readers announce result count changes politely.
- **Reduced-motion behavior:** Menu opens/closes without sliding or spring overshoot; use instant placement or a short opacity fade only when motion is allowed.
- **Anti-pattern to avoid:** Popovers that steal focus unexpectedly, nudges that reappear after dismissal, or command lists with no keyboard path.

### AI-03 — Capability & Scope Framing
- **When to use:** Before first use or when the product has meaningful limits (data access, freshness, actions it can/cannot take, review requirements).
- **Interaction mechanics:** State capabilities as concrete tasks ("Drafts a reply from this thread") and limits as constraints ("Can't send email without your approval"). Place framing near the composer or at first-run; keep it scannable and dismissible when learned.
- **Accessibility & keyboard contract:** Framing content is in normal reading order, not only in a hover tooltip. Dismiss controls are keyboard operable with visible focus. Icons have text equivalents.
- **Reduced-motion behavior:** Static content; no decorative "scanning" animations to imply intelligence.
- **Anti-pattern to avoid:** Marketing claims ("understands everything"), hiding critical limits in docs, or using only a sparkle icon to imply capability.

## 2. Multimodal input and context

### AI-04 — Multimodal Prompt Composer (Auto-Grow, Attachments, Context Pills)
- **When to use:** Any prompt surface that accepts text plus files/images, mentions, or structured context.
- **Interaction mechanics:** Textarea auto-grows to a max height then scrolls internally. Attachments show previews with filename/type/size and a remove action. `@mention`/context tokens render as removable pills. `Enter` sends; `Shift+Enter` inserts a newline; `Esc` stops an active generation when running, otherwise clears/closes the active popover per local convention (document the choice). Disable send only when empty and no valid attachment is queued.
- **Accessibility & keyboard contract:** Composer has a persistent label. Attachment remove buttons have accessible names ("Remove invoice.pdf"). Pills are focusable and removable via keyboard (`Delete`/`Backspace` when focused, or an explicit remove button). File input is keyboard reachable. Submit state is announced (`Sending`, `Sent`, `Failed`).
- **Reduced-motion behavior:** Auto-grow is instant (no animated height easing). Attachment previews appear without bounce.
- **Anti-pattern to avoid:** A single-line input for complex prompts, losing attachments on error, trapping `Enter` in a way that prevents sending, or making pills mouse-only.

### AI-05 — Parameter & Mode Dials
- **When to use:** Users need to choose model, reasoning effort, verbosity, temperature-like behavior, or a task mode that materially changes output/cost.
- **Interaction mechanics:** Expose controls as explicit selectors/toggles with plain-language labels and short consequences ("Fast: lower latency", "Deep: longer reasoning"). Show the active value near the composer. Persist per workspace when appropriate.
- **Accessibility & keyboard contract:** Use native `<select>`, radio groups, or segmented controls with correct ARIA roles. Changes are confirmed by visible state, not color alone. Provide a description via `aria-describedby` for cost/latency tradeoffs.
- **Reduced-motion behavior:** No animated dial gauges; value changes are immediate.
- **Anti-pattern to avoid:** Hidden "magic" mode switches, unexplained model names, or sliders with no numeric/value label.

### AI-06 — Live Context Window & Token Budget Meter
- **When to use:** Long conversations, large attachments, or agent runs where context limits affect quality/cost and users can manage what is included.
- **Interaction mechanics:** Show a compact budget meter (used/limit) and a breakdown of what consumes context (system, files, messages, tool output). Let users remove/compact items. Warn before truncation; never silently drop context.
- **Accessibility & keyboard contract:** Meter uses text (`12,400 of 32,000 tokens used`) in addition to a visual bar; `progressbar`/meter semantics include `aria-valuenow/min/max` or equivalent text. Item removal controls are keyboard operable.
- **Reduced-motion behavior:** Meter width updates without easing; no pulsing "danger" animation.
- **Anti-pattern to avoid:** A mystery percentage with no unit, silent truncation, or color-only warning states.

## 3. Streaming, reasoning, and transparency

### AI-07 — Jank-Free Progressive Token Stream
- **When to use:** Model output arrives incrementally over >400ms.
- **Interaction mechanics:** Render tokens/chunks as they arrive in a stable container. Auto-scroll to bottom only while the user is already near the bottom; if the user scrolls up, stop auto-scroll immediately and show a "Jump to bottom" button. The button scrolls to the latest content and re-enables sticky-bottom behavior.
- **Accessibility & keyboard contract:** The streaming region has a label and uses `aria-live="polite"` for status changes ("Responding", "Complete", "Stopped"), not per-token announcements. "Jump to bottom" is a focusable button with a clear name. Keyboard users can reach it and continue reading without focus being yanked.
- **Reduced-motion behavior:** No typewriter animation; render received chunks directly. Smooth scrolling is replaced by instant scroll when reduced motion is requested.
- **Anti-pattern to avoid:** Forced scroll hijacking, fake character-by-character delays for local data, or per-token live-region updates that flood screen readers.

### AI-08 — Collapsible Reasoning / Thinking Trace
- **When to use:** The system exposes a reasoning trace, planning notes, or intermediate steps that may help trust/debugging but are secondary to the answer.
- **Interaction mechanics:** Show reasoning in a collapsible panel labeled honestly ("Reasoning" / "Working notes"). While active, show a live elapsed timer in tabular numerals; after completion, collapse by default or show a short summary with an expand control. Preserve the final answer as the primary content.
- **Accessibility & keyboard contract:** Use a button/disclosure with `aria-expanded` and `aria-controls`. Timer text updates are not announced per second; announce state changes only ("Reasoning complete"). Content is keyboard navigable when expanded.
- **Reduced-motion behavior:** Expand/collapse is instant or opacity-only. No shimmering "brain" animation.
- **Anti-pattern to avoid:** Making reasoning the loudest element, leaving a giant raw trace expanded by default, or hiding the answer under the trace.

### AI-09 — Structured Tool-Call & Action Inspector
- **When to use:** An agent calls tools, APIs, file operations, or external systems and users need to understand what happened.
- **Interaction mechanics:** Render each tool call as a structured row/card: tool name, input summary, status badge (`Queued`, `Running`, `Succeeded`, `Failed`, `Cancelled`), elapsed time in ms, and a collapsible raw input/output (JSON or formatted). Keep outputs copyable and scannable.
- **Accessibility & keyboard contract:** Status is conveyed by text and icon, not color alone. Disclosure controls are keyboard operable. JSON/output regions use monospace, horizontal scroll when needed, and are reachable by keyboard. Elapsed time uses `tabular-nums`.
- **Reduced-motion behavior:** Status changes do not rely on pulsing dots alone; provide a static text label. Any spinner has a text equivalent and respects reduced motion.
- **Anti-pattern to avoid:** Dumping unstructured logs, hiding failures behind a green "done" state, or making raw JSON the only view.

### AI-10 — Multi-Step Agent Plan & Progress Tracker
- **When to use:** The agent performs more than one meaningful step or has dependencies the user should monitor.
- **Interaction mechanics:** Show a plan as an ordered checklist with step status, current step, and timestamps/durations where useful. Allow users to inspect completed steps and see what is next. Update in place; do not reorder completed steps unexpectedly.
- **Accessibility & keyboard contract:** Use a list (`ol`/`ul`) with visible status text per item. Progress summary is available as text ("2 of 5 steps complete"). Live updates are announced at step boundaries, not continuously.
- **Reduced-motion behavior:** No animated progress confetti; checkmarks and status changes are instant.
- **Anti-pattern to avoid:** Fake progress bars with no relation to real work, hiding the current step, or marking failed steps as complete.

### AI-11 — Inline Citations & Source Grounding
- **When to use:** The model makes factual claims from retrieved docs, web results, or workspace sources.
- **Interaction mechanics:** Attach numbered citation chips to the relevant claim. Activating a chip opens a source preview (title, snippet, URL/file path, date when available) without losing the reading position. Multiple sources can be inspected.
- **Accessibility & keyboard contract:** Citation chips are buttons/links with accessible names ("Source 2: Pricing policy"). Preview popover/dialog is keyboard dismissible (`Esc`), traps focus only if modal, and returns focus to the triggering chip. Links to external sources are marked.
- **Reduced-motion behavior:** Preview opens without sliding; scroll position remains stable.
- **Anti-pattern to avoid:** Citations that don't map to claims, dead citation numbers, or opening sources in a way that loses the user's place.

### AI-12 — AI Attribution & Confidence Cues
- **When to use:** AI-generated content is mixed with human/system content, or the system can indicate uncertainty/review needs.
- **Interaction mechanics:** Label AI-generated blocks plainly ("AI draft", "Generated from 3 sources"). Use confidence/review cues only when they map to a real signal (source coverage, validation result, policy check). Provide the reason for caution.
- **Accessibility & keyboard contract:** Labels are text, not icon-only. Confidence cues include text equivalents and are not conveyed by color alone.
- **Reduced-motion behavior:** No pulsing "confidence" gauges.
- **Anti-pattern to avoid:** Fake confidence percentages, anthropomorphic certainty claims, or sparkle badges that replace provenance.

## 4. Control, governance, and iteration

### AI-13 — Interrupt / Stop & Partial-Output Preservation
- **When to use:** Any generation or agent run that can take >400ms.
- **Interaction mechanics:** Show a visible Stop/Cancel control while running. On cancel, preserve already-streamed tokens/output and mark the state as stopped/partial. Offer next actions (continue, regenerate, edit prompt).
- **Accessibility & keyboard contract:** Stop is a focusable button available during generation; `Esc` may trigger stop when documented and safe. State change is announced politely ("Generation stopped"). Focus remains stable.
- **Reduced-motion behavior:** Button/state change is instant; no fade-out of existing output.
- **Anti-pattern to avoid:** Wiping partial output on cancel, hiding stop behind a menu, or leaving the UI in a fake "generating" state after cancellation.

### AI-14 — Inline Regenerate, Edit-and-Branch & Variation Strip
- **When to use:** Users need to iterate on a prompt or compare alternatives without losing prior work.
- **Interaction mechanics:** Provide regenerate, edit prompt, and variation controls adjacent to the affected output. Editing creates a branch or clearly versioned follow-up; a variation strip lets users switch among outputs and pick one. Preserve the original.
- **Accessibility & keyboard contract:** Controls have specific names ("Regenerate response", "Edit prompt"). Variation selector is keyboard operable (tabs/arrows as appropriate) and indicates the selected variant.
- **Reduced-motion behavior:** Switching variants swaps content instantly or with minimal opacity change.
- **Anti-pattern to avoid:** Overwriting the only good output, ambiguous "Try again" with no version history, or variant pickers that are mouse-only.

### AI-15 — Human-in-the-Loop Approval Gate
- **When to use:** The agent proposes a destructive, external, or high-impact action (send, delete, purchase, deploy, modify production data).
- **Interaction mechanics:** Pause before execution and show an explicit action summary: what will happen, affected objects, diff/preview when possible, and Approve/Reject controls. Default to reject/cancel. Log the decision.
- **Accessibility & keyboard contract:** Approval UI is a dialog or inline region with clear heading and focus management. Approve/Reject are distinct buttons with specific labels ("Approve sending email", "Reject"). `Esc` rejects/cancels when safe. Keyboard focus lands on the summary.
- **Reduced-motion behavior:** No dramatic warning animation; use clear text and structure.
- **Anti-pattern to avoid:** Auto-executing side effects, burying the action behind "Continue", or using a single ambiguous "OK" button.

### AI-16 — Inline Diff Accept / Reject / Partial Apply
- **When to use:** The AI proposes edits to code, text, or structured data.
- **Interaction mechanics:** Show a diff with enough context to evaluate the change. Provide Accept, Reject, and Partial apply (hunk/line) controls. Keep source and proposed values visible. After apply, show the resulting state and allow undo.
- **Accessibility & keyboard contract:** Diff is navigable by keyboard; each hunk has controls with specific names ("Accept change 2 of 4"). Changes are not color-only (use +/-, labels, or icons with text). Focus moves predictably after accept/reject.
- **Reduced-motion behavior:** No animated diff "typing"; render the diff immediately.
- **Anti-pattern to avoid:** Accept-all as the only path, invisible unchanged context, or color-only red/green diffs.

### AI-17 — Explicit Feedback & Correction Loop
- **When to use:** The product can improve or route follow-up from user feedback, or needs structured correction.
- **Interaction mechanics:** Offer lightweight feedback (helpful/not helpful, issue reason, correction) near the output. Acknowledge receipt with a non-blocking confirmation. When correction is used, let the user provide the right value/instruction and continue.
- **Accessibility & keyboard contract:** Feedback controls are buttons with accessible names. If a form opens, it is keyboard operable and dismissible. Confirmation is announced via `aria-live="polite"`.
- **Reduced-motion behavior:** No celebratory animation; confirmation is a simple text/toast.
- **Anti-pattern to avoid:** Thumbs up/down with no way to give the actual correction, or feedback that interrupts the task with a modal survey.

## 5. Artifacts and spatial AI workspaces

### AI-18 — Split-Pane Live Artifact Canvas
- **When to use:** The user iterates on an artifact (code, document, UI, diagram) while conversing with the model.
- **Interaction mechanics:** Use a split pane: prompt/thread on one side, live preview/code/artifact on the other. Keep versions/history switchable. Changes from chat should map to visible artifact versions. Allow resizing and collapsing panes.
- **Accessibility & keyboard contract:** Panes are landmarked/labelled regions. Resize handle is keyboard operable (arrow keys adjust size) and has an accessible name. Version switcher is a standard list/select control. Focus is not forced between panes on every update.
- **Reduced-motion behavior:** Pane resize and version switches are instant; no animated layout thrash.
- **Anti-pattern to avoid:** Replacing the artifact with no history, forcing users to scroll a chat to find the latest output, or making the preview inaccessible by keyboard.

### AI-19 — Direct-Manipulation Inline Selection Edit
- **When to use:** Users can point to a specific text span, element, or region and ask for a scoped change.
- **Interaction mechanics:** Selecting content reveals a compact local action (e.g., "Edit selection"). The prompt is scoped to the selection; the response previews the scoped change before applying. Preserve surrounding context.
- **Accessibility & keyboard contract:** Selection action is reachable by keyboard (context button, shortcut, or toolbar) and not pointer-only. The selected scope is announced/described. Apply/cancel controls follow the diff/approval contracts.
- **Reduced-motion behavior:** No animated highlight trails; selection state is a clear static outline/background.
- **Anti-pattern to avoid:** Applying edits to the wrong scope, pointer-only selection actions, or losing the original selection context.

### AI-20 — Graceful Fallback, Rate-Limit & Retry Recovery State
- **When to use:** Any networked AI operation can fail, time out, be rate-limited, or be partially unavailable.
- **Interaction mechanics:** Show a specific error state with what happened (timeout, rate limit, tool failure), what was preserved, and a next action (Retry, Edit prompt, View partial output, Try smaller scope). For rate limits, show when retry is possible. Keep the user's input intact.
- **Accessibility & keyboard contract:** Error message is in text, associated with the relevant region, and announced via `aria-live="polite"`/`assertive` as appropriate. Retry is a keyboard-operable button. Focus moves to the error summary only when it blocks progress.
- **Reduced-motion behavior:** No shaking error animations; state change is immediate.
- **Anti-pattern to avoid:** Opaque "Something went wrong", clearing the prompt on failure, automatic infinite retries, or dead-end error screens.

---

## AI-UI anti-slop hard rules

These rules are fail conditions for AI interface work.

| # | Rule | What fails | What passes |
|---|---|---|---|
| 1 | **No generic AI sparkle branding** | Purple/violet neon gradients, glowing `✨` badges, or "magic" particle effects used as the default AI indicator. | Plain labels ("AI draft", "Generating"), clear provenance, and domain-appropriate visual treatment that matches the product palette. |
| 2 | **No fake typing** | Simulated character-by-character delays when the full response or local data is already available. | Render available content immediately; stream only when data is actually arriving incrementally. |
| 3 | **No auto-scroll hijacking** | The viewport snaps to bottom while the user is reading earlier output. | Sticky-bottom only when the user is already near the bottom; show a "Jump to bottom" control when they scroll up (`AI-07`). |
| 4 | **Stop is mandatory** | No visible cancel control during a generation or agent run longer than 400ms. | A persistent Stop/Cancel control, keyboard accessible, that preserves partial output (`AI-13`). |
| 5 | **Real recovery states** | Opaque "Something went wrong", lost prompts, dead ends, or silent failures. | Specific error/timeout/rate-limit states with preserved input, plain-language cause, and a concrete next action (`AI-20`). |
| 6 | **Screen-reader-safe status** | Every token/chunk announced via live regions, or status conveyed only by animation/color. | `aria-live="polite"` announcements at meaningful boundaries (started, complete, stopped, failed), with text labels for all status badges (`AI-07`, `AI-09`, `AI-10`). |

Additional implementation constraints:
- Every action with side effects needs an explicit confirmation or approval gate (`AI-15`).
- Every streamed or generated block needs a stable container to prevent layout jumps.
- Every numeric timer/counter uses `font-variant-numeric: tabular-nums`.
- Every AI-generated region is distinguishable by text/provenance, not only by a decorative icon.

---

## Recommended open-source AI UI stack

Select libraries based on the approved direction and the existing stack in [`open-source-toolkits.md`](./open-source-toolkits.md). Do not add a dependency when a native element or existing project primitive covers the need.

| Need | Recommended library | License / note | Use in AI UI |
|---|---|---|---|
| Prompt composer primitives | [prompt-kit](https://www.prompt-kit.com/) | Check current upstream license before shipping; use as a pattern/reference source even when not installed. | Composer layout, prompt input, message/response patterns, attachment and action affordances for chat UIs. |
| Accessible UI primitives | [shadcn/ui](https://github.com/shadcn-ui/ui) + [Radix UI Primitives](https://github.com/radix-ui/primitives) | MIT | Dialogs, popovers, tabs, switches, selects, tooltips, and scroll areas for approval gates, inspectors, and settings. |
| Streaming/model transport patterns | [Vercel AI SDK UI patterns](https://sdk.vercel.ai/docs/ai-sdk-ui/overview) | Apache-2.0 (AI SDK packages; verify package). | Message state, streaming responses, tool invocation rendering, and stop/reload patterns. Adapt to the project's actual backend. |
| Slash commands / mentions | [cmdk](https://github.com/dip/cmdk) | MIT | `AI-02` command palette/list for `/` actions and `@` mentions with keyboard filtering. |
| Agent/workflow graphs | [XYFlow](https://github.com/xyflow/xyflow) | MIT | Node/edge visualization for agent plans, tool pipelines, and workflow canvases; pair with keyboard-accessible node details. |
| Non-blocking notifications | [Sonner](https://github.com/emilkowalski/sonner) | MIT | Completion, undo, copy, and retry toasts; never the only error channel for critical failures. |
| Streaming code blocks | [Shiki](https://github.com/shikijs/shiki) or [Prism](https://github.com/PrismJS/prism) | MIT | Syntax-highlighted code output with copy button, language label, and stable block layout during streaming. |

Implementation notes:
- Use a monospace/tabular treatment for code, JSON, token counts, timers, and coordinates.
- For long streaming code blocks, prefer incremental block updates over re-highlighting the entire document on every token.
- Keep command/graph/toast components subordinate to the main task; the conversation or artifact remains the primary surface.

---

## Pairing matrix

Choose `AI-*` patterns first, then add `FX-*`/`MD-*`/`TA-*` only where they clarify state or hierarchy. All effect/motion/text choices must respect the budgets and reduced-motion fallbacks in [`design-contract.md`](./design-contract.md).

| AI product type | Recommended `AI-*` | Recommended `FX-*` | Recommended `MD-*` | Recommended `TA-*` | Notes |
|---|---|---|---|---|---|
| **Chat Copilot** | `AI-01`, `AI-02`, `AI-03`, `AI-04`, `AI-07`, `AI-11`, `AI-12`, `AI-13`, `AI-14`, `AI-17`, `AI-20` | `FX-18` clip-path reveal for panels, `FX-35` bento spotlight border for composer/cards (optional), avoid decorative WebGL | `MD-27` skeleton settle, `MD-29` focus glide, `MD-02` pop-in only for explicit confirmation, `MD-24` rubber-band only for drag | `TA-04` masked rise or `TA-19` blur-in focus reveal for headings, `TA-09` number count-up for metrics, `TA-31` specular shimmer / linear sheen for live status badge (text-labeled) | Prioritize reading flow, stable streaming, and recovery. No hero spectacle in the thread. |
| **Autonomous Coding / Research Agent** | `AI-02`, `AI-04`, `AI-05`, `AI-06`, `AI-08`, `AI-09`, `AI-10`, `AI-11`, `AI-13`, `AI-15`, `AI-16`, `AI-20` | `FX-29` infinite canvas for workflow view (optional), `FX-21` magnetic dock for tool palette, `FX-18` clip-path reveal for inspectors | `MD-27` skeleton settle, `MD-28` accordion spring for inspectors, `MD-29` focus glide, `MD-23` capped stagger for step lists | `TA-04` masked rise for view headings, `TA-09` number count-up for elapsed/cost/token counts, `TA-01` split-flap for tabular numeric telemetry | Transparency and control dominate. Tool calls, plans, approvals, and diffs must be inspectable. |
| **Generative Visual / Canvas Studio** | `AI-01`, `AI-04`, `AI-05`, `AI-07`, `AI-12`, `AI-13`, `AI-14`, `AI-18`, `AI-19`, `AI-20` | `FX-22` exploded view, `FX-18` clip-path reveal, `FX-23` curtain wipe for version compares, `FX-31` stacking card deck for variants; one flagship spatial effect max | `MD-06` mask transition, `MD-01` zoom-through, `MD-15` FLIP layout for variant grids, `MD-29` focus glide | `TA-04` masked rise or `TA-28` clip-path shutter for chapter headings, `TA-31` specular shimmer / linear sheen for active render state | Keep the artifact primary. Prompt controls support the canvas; they do not compete with it. |
| **Inline Editor Assistant** | `AI-02`, `AI-04`, `AI-07`, `AI-11`, `AI-12`, `AI-13`, `AI-14`, `AI-16`, `AI-17`, `AI-19`, `AI-20` | `FX-18` clip-path reveal for suggestion panels, `FX-35` bento spotlight border only if the product already uses it; no canvas-scale effects | `MD-27` skeleton settle, `MD-29` focus glide, `MD-28` accordion spring for suggestion details, `MD-02` pop-in only on explicit apply confirmation | `TA-19` blur-in focus reveal for panel headers, `TA-15` squiggle underline for linked/flagged references, `TA-31` specular shimmer / linear sheen for active apply state | Optimize for local context and low disruption. Diffs and scoped edits must be reversible and keyboard operable. |

Pairing rules:
- If a pattern already carries motion (streaming, progress, reveal), prefer a static or `MD-27`/`MD-29` treatment over adding another decorative effect.
- Never use `FX-*` 3D/WebGL effects inside dense chat transcripts or tool logs; reserve them for canvases and hero/marketing surfaces.
- For data-heavy agent UIs, prefer `TA-09`/`TA-01` (tabular, legible) over expressive display animations.
- Every chosen pairing must have a reduced-motion fallback recorded in the design contract.
