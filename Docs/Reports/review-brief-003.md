# Review brief for task 003
You are read-only: Read, Grep, Glob and git diff / log / show only; no edits, no build, no verify.
Base commit: 960fef61777222c8981f802600d8ab9bc28fbe55 (git diff 960fef61777222c8981f802600d8ab9bc28fbe55...HEAD).
Do not write any file. Return the whole review as your final message, first line exactly `Review: PASS` or `Review: FAIL`; the watcher saves it as Docs/Reports/review-003.md.
Owner-only criteria (spec text starting `Owner:` or `Evidence: owner`, audit level open) are OPEN for the owner's eyes: never a FAIL reason, also not when the report has no proof for them. A criterion asking for a screenshot or HTML dump passes when the file exists.

## Audit (scripted, no model; input, not the verdict)
Audit: no findings.
## Diff stat
```
 Docs/Reports/003.md                                | 24 +++++++++
 ...003-hover-and-focus-styles-layout-down-to-36.md | 40 ++++++++++++++
 css/style.css                                      | 16 ++++--
 tests/interaction.test.js                          | 62 ++++++++++++++++++++++
 4 files changed, 137 insertions(+), 5 deletions(-)
```

## Spec
```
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

```

## Report
```
Status: NEEDS-EYES
Verdict: NEEDS-EYES
Timing: build 43s, verify 0s

Changed files: `css/style.css`, `tests/interaction.test.js` (new), `Docs/Reports/003.md`.

Test result: `npm test` passed, 33 of 33 (8 new, the existing tests unchanged).

| N | criterion | test |
|---|-----------|------|
| 1 | `.btn:hover` has translateY(-1px) and border-color | interaction 1 |
| 2 | `.card:hover` has translateY(-3px) and accent border | interaction 2 |
| 3 | `nav a:hover` has a var() background | interaction 3 |
| 4 | focus-visible outlines for links, buttons and nav links; carousel rule unchanged | interaction 4 |
| 5 | transition on base `.btn` and `.card`; reduced-motion block disables transition and transform | interaction 5 |
| 6 | no raw colours outside `:root` | interaction 6 |
| 7 | no fixed width above 360px; 600px single-column block still exists | interaction 7 |
| 8 | viewport meta with width=device-width | interaction 8 |
| 9 | `npm test` passes | full run, 33 of 33 |

What is left to do:
- Nobody has checked `index.html` at 360px wide in a browser, and no browser was available here. Only one overflow fix was made, by reading the CSS: `nav` now wraps. Please check for a horizontal scrollbar.
- The shortened nav padding and gap are a guess at the layout.
Stats: build 43s, verify 0s

```
