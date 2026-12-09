# Task 003: Hover and focus styles, layout down to 360px

Status: todo   Depends on: none   Model: sonnet   Turns: 60

## Goal
Add interaction styles to the dark landing page. Buttons lift 1px and change border colour on hover. Cards lift 3px and get an accent border. Nav links get a soft background. All interactive elements get visible keyboard focus outlines. The layout works from 360px wide up with no horizontal scrolling. All of this is CSS only, using the existing variables.

## Scope
- `css/style.css`: edit.
  - The existing `.btn:hover` rule already changes the border colour. Add `transform: translateY(-1px)` to it. Add a `transition` to the base button rule.
  - `.card:hover` gets `transform: translateY(-3px)` and `border-color: var(--accent)`. Add a `transition` to the base card rule.
  - `nav a:hover` gets a soft background. Use an existing variable such as `var(--stripe)`. Add a small padding and `border-radius` to `nav a` so the background looks right. Keep the `color: var(--ink)` rule.
  - Add `:focus-visible` outlines (`2px solid var(--accent)`, `outline-offset: 2px`) for `a`, `.btn:focus-visible` and `nav a`. Keep the existing carousel focus rule unchanged.
  - 360px check: fix only what actually overflows. Candidates are the slide padding, the call-to-action block and the header nav wrapping.
  - Extend the existing `prefers-reduced-motion` block so buttons and cards have no transition and no hover transform.
- `tests/interaction.test.js` (new): tests for the criteria below.
- `index.html`: edit only if a 360px problem cannot be fixed in CSS.

## Do not touch
- `spec-desk/`
- `Docs/Tasks/`
- `js/carousel.js`
- `tests/carousel.test.js`, `tests/landing.test.js` and `tests/site.test.js`
- Do not hard-code colours in new rules. Use the variables in `:root`.

## Acceptance criteria
1. `css/style.css` has a `.btn:hover` rule that contains `translateY(-1px)` and sets `border-color`.
2. `css/style.css` has a `.card:hover` rule that contains `translateY(-3px)` and `border-color: var(--accent)`.
3. `css/style.css` has a `nav a:hover` rule that sets a `background` using a `var(--…)` value.
4. `css/style.css` has `:focus-visible` rules with a non-`none` outline that cover links, buttons and nav links. The existing carousel, arrow and dots focus rule is unchanged.
5. The base button rule and the base card rule each define a `transition`. A `prefers-reduced-motion: reduce` block disables the transition and the hover transform for both.
6. No new rule contains a hex or `rgb()` colour. Every colour is a `var(--…)` reference. Only the `:root` block may define raw colours.
7. No rule has a fixed `width` or `min-width` above 360px outside a `max-width` media query. An `@media (max-width: 600px)` block still exists and still makes the card grid a single column.
8. `index.html` still has a viewport meta tag with `width=device-width`.
9. `npm test` passes, including the existing tests.

## Tests
- `tests/interaction.test.js` (new) uses `node:test` and `node:assert`, like `tests/site.test.js`, with no dependencies. It reads `css/style.css` and checks criteria 1–8 by regex on the rule text. Strip the `:root` block before the colour check in criterion 6.
- Run `npm test` and confirm the new and existing tests all pass.
- Manual check, not automated: view `index.html` at 360px wide and confirm there is no horizontal scrollbar.
