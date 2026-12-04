# Craft floor

Read this right before writing UI code. Build to it without announcing it. A pinned
brief overrides anything here except the bans in `tells.md`.

## Verify on the rendered page (one batched look per round)

- **Contrast**: body text 4.5:1 or more, large text 3:1 or more. On coloured surfaces,
  tint secondary text from that hue; never plain grey.
- **Type**: body measure 60–75ch, display at most 6rem, tracking no tighter than
  -0.04em, `text-wrap: balance` on headings, obvious steps in scale and weight. Run the
  real copy at every breakpoint and fix overflow.
- **Spacing**: tight inside groups, generous between them, more space above a heading
  than below it.
- **Depth**: shadows have an offset and a soft blur. A zero-offset coloured halo is
  decoration.
- **Motion**: one authored moment. Exponential ease-out from an already-visible default
  (content must never depend on JS to appear). `prefers-reduced-motion` turns it off.
- **States**: hover, focus-visible, disabled, loading, error, empty, done.
- **Browser surfaces**: `::selection`, caret, `:focus-visible` ring, scrollbar, link
  underline offset, `accent-color` on inputs, tabular numerals in data.
- **Responsive**: no horizontal scroll at 390px, 16px side gutter, tap targets 44px or
  more, wide tables scroll inside their own wrapper.
- **Themes**: tokens on `:root`, dark values under
  `@media (prefers-color-scheme: dark)` guarded by `:root:not([data-theme="light"])`,
  and again under `:root[data-theme="dark"]`. `body` gets an explicit background.
- **Copy**: the product's own words. Controls name their action. Errors name the
  problem and the fix.
- **Coverage**: every requirement in the brief is present and findable within seconds.

## Refuse unless the brief earns it

- Same-size cards as page structure; nested cards (always wrong).
- The hero-metric template: big number, small label, supporting stats, accent.
- A modal for a task that needs no interruption.
- Glass or blur as decoration.
- Progress rings and sparklines standing in for content.
- A system display face as the voice of the page. Embed a real face instead.
- Picking light or dark by category. Pick it from the use scene: who reads it, where,
  and in what light.

## JS hygiene for single-file pages

- Wrap all storage access in try/catch, and keep the page fully usable without it.
- Build DOM text with `textContent`, never `innerHTML`, when the text comes from data.
- Run `node --check` on the extracted script before declaring the page done.
- No `alert()` or `confirm()`. Show inline feedback next to the control.
