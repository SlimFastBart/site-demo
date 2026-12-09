# Review brief for task 002
You are read-only: Read, Grep, Glob and git diff / log / show only; no edits, no build, no verify.
Base commit: 504aa348d23a548d3e1e92d1e0766e48dc28a0cc (git diff 504aa348d23a548d3e1e92d1e0766e48dc28a0cc...HEAD).
Do not write any file. Return the whole review as your final message, first line exactly `Review: PASS` or `Review: FAIL`; the watcher saves it as Docs/Reports/review-002.md.
Owner-only criteria (spec text starting `Owner:` or `Evidence: owner`, audit level open) are OPEN for the owner's eyes: never a FAIL reason, also not when the report has no proof for them. A criterion asking for a screenshot or HTML dump passes when the file exists.

## Audit (scripted, no model; input, not the verdict)
Audit: no findings.
## Diff stat
```
 Docs/Reports/002.md                              |  59 +++++------
 Docs/Tasks/002-gallery-carousel-with-autoplay.md |   3 +
 css/style.css                                    |  29 ++++--
 index.html                                       |  32 +++---
 js/carousel.js                                   |  67 +++++++++++++
 tests/carousel.test.js                           | 121 +++++++++++++++++++++++
 tests/landing.test.js                            |  24 ++---
 7 files changed, 268 insertions(+), 67 deletions(-)
```

## Spec
```
# Task 002: Gallery carousel with autoplay

Status: todo   Depends on: none   Model: sonnet   Turns: 60

## Goal
The `#gallery` section in `index.html` is currently a CSS scroll-snap strip with anchor links. Turn it into a working carousel with 4 slides. It auto-advances every 4 seconds. It has previous and next buttons, dot indicators and a pause/play button. It pauses while the pointer is over it. The Left and Right arrow keys move between slides. It respects `prefers-reduced-motion`. The page stays plain HTML, CSS and one small vanilla JS file, with no framework, no build step and no dependencies.

## Scope
- `index.html`: in `#gallery`, keep the 4 elements with class `slide` and their captions.
  - Change the prev/next arrows and the dots from `<a href="#slide-N">` links to `<button type="button">` elements with `aria-label`s.
  - Add a pause/play `<button>` with an accessible name.
  - Load the script `js/carousel.js` (new) with a deferred script tag whose `src` is `js/carousel.js` (new).
- `js/carousel.js` (new): the carousel logic.
  - Exactly one slide is active at a time. Mark it with the class `is-active` and put `aria-current="true"` on its dot.
  - Next and previous wrap around at the ends.
  - Auto-advance every 4000 ms.
  - Pause on `mouseenter` and resume on `mouseleave`, unless the user paused with the button.
  - The pause button toggles autoplay and updates its label (Pause / Play) and `aria-pressed`.
  - On `keydown`, ArrowLeft goes to the previous slide and ArrowRight to the next. The carousel container must be focusable (`tabindex="0"`) and the handler is attached to it.
  - If `matchMedia("(prefers-reduced-motion: reduce)").matches`, do not start autoplay. The pause button starts in the paused state. Slides change without animation.
  - Export the pure logic (for example a `next(index, count, dir)` step function) via `module.exports` guarded by `typeof module !== "undefined"`, so Node tests can load it.
- `css/style.css`:
  - Replace the scroll-snap behaviour of the strip rule with a layout where only the slide that has class `is-active` is shown. Use a short opacity transition.
  - Add styles for the buttons, the active dot and a visible `:focus-visible` outline.
  - Add an `@media (prefers-reduced-motion: reduce)` block that removes the transitions.
  - Use the existing variables only (`--accent`, `--line`, `--surface` and so on). No colour literals after `:root`.
  - Without JS, the first slide must still show (no other no-JS fallback is required).
  - Layout must work from 360 px up with no horizontal scroll.
- `tests/landing.test.js`: update test 3 and test 11 as described below.
- `tests/carousel.test.js` (new): behaviour tests for `js/carousel.js` (new).

## Do not touch
- `spec-desk/`
- `Docs/Tasks/`
- `Docs/Reports/`
- `tests/site.test.js`
- `package.json`. `npm test` must keep working as it is. If it only globs `tests/*.test.js`, the new test file is picked up.
- Features, contact, header and footer markup and styles.

## Acceptance criteria
1. `#gallery` still contains an `<h2>` and exactly 4 elements with class `slide`, each with a caption. Exactly one slide has `is-active` initially (the first).
2. The gallery has a previous button and a next button (`<button>`, with `aria-label`s "Previous slide" and "Next slide"). Clicking next shows slide N+1 and clicking previous shows slide N−1. Both wrap around (next on slide 4 gives slide 1, previous on slide 1 gives slide 4).
3. There are 4 dot buttons, each with an `aria-label` ("Slide 1" to "Slide 4"). Clicking dot N activates slide N. The dot of the active slide has `aria-current="true"` and the others do not.
4. With autoplay running, the slide advances after 4000 ms and again after another 4000 ms. It does not advance before 4000 ms.
5. A pause/play button exists. Clicking it stops auto-advance, switches its label to "Play" and sets `aria-pressed="true"`. Clicking it again resumes autoplay.
6. `mouseenter` on the carousel stops auto-advance. `mouseleave` resumes it, but only if the user has not paused with the button.
7. With the carousel focused, ArrowRight shows the next slide and ArrowLeft the previous one. Other keys do nothing.
8. When `prefers-reduced-motion: reduce` matches, autoplay does not start, the pause button shows "Play" and the user can still change slides manually. `css/style.css` contains a `@media (prefers-reduced-motion: reduce)` block that disables the gallery's transitions.
9. `css/style.css` no longer combines `overflow-x: auto` with `scroll-snap-type` in the strip rule. It has no colour literals after `:root`. The slider has no fixed width above 360 px.
10. `index.html` loads `js/carousel.js` (new) through a script tag with a `src` attribute that points to an existing file. It has no inline script and no `<img>`. `npm test` passes, including the `tests/site.test.js` link checks.

## Tests
- `tests/landing.test.js`:
  - Test 3: drop the check for `href="#slide-N"` anchors on the arrows and dots. Check for the buttons instead (2 arrow buttons, 4 dot buttons, 1 pause button). Replace the "no script" assertion with a check that the only script tag has `src="js/carousel.js"` and that there is no inline script. Keep the no-`<img>` check.
  - Test 11: replace it with a check that the strip rule no longer combines `overflow-x: auto` and `scroll-snap-type`. Add a check for the `prefers-reduced-motion` block.
  - Keep test 9 (no colour literals) passing.
- `tests/carousel.test.js` (new), using `node:test` with a minimal fake DOM and `mock.timers` (no new dependencies). If the fake DOM turns out to cost more than it saves, test the exported pure step function and the timer logic directly. Cover criteria 2 to 8:
  - wrap-around of next and previous
  - the dot click
  - the 4000 ms tick
  - pause toggle
  - hover pause and resume
  - arrow keys
  - the reduced-motion start state

## Feedback after the last run
Task 001 is merged now, rebase on main

```

## Report
```
Status: NEEDS-EYES
Verdict: NEEDS-EYES
Timing: build 72s, verify 0s

Changed files: `index.html`, `css/style.css`, `js/carousel.js` (new), `tests/landing.test.js`, `tests/carousel.test.js` (new).

Test result: `npm test` → 25 tests, 25 pass, 0 fail.

| N | criterion | test |
|---|-----------|------|
| 1 | h2, 4 slides with captions, first `is-active` | landing "3: gallery has h2, 4 slides, ..." (is-active in markup checked by regex `slide(?: is-active)?`); carousel "2: next/prev buttons wrap" asserts slide 0 active at start |
| 2 | prev/next buttons, wrap | landing "3" (2 arrow buttons); carousel "2: next/prev buttons wrap" |
| 3 | 4 dot buttons, click, aria-current | landing "3" (4 dot buttons); carousel "3: dot click activates slide and sets aria-current" |
| 4 | 4000 ms tick | carousel "4: advances at 4000 ms, not before" |
| 5 | pause/play button | carousel "5: pause button toggles autoplay, label and aria-pressed"; landing "3" (1 pause button) |
| 6 | hover pause/resume | carousel "6: hover pauses, leave resumes unless user paused" |
| 7 | arrow keys | carousel "7: arrow keys move, other keys do nothing" |
| 8 | reduced motion | carousel "8: reduced motion: ..."; landing "11" (reduced-motion block with `transition: none`) |
| 9 | no overflow-x+scroll-snap, no colour literals, no fixed width > 360 px | landing "11", "9", "10" |
| 10 | script tag, no inline script, no img, links ok | landing "3"; site.test.js "files it links to exist" |

Needs eyes (not checked by any test, no browser run):
- Visual result: slide cross-fade, button/dot look, focus outline, layout at 360 px.
- Real `mouseenter`/`mouseleave`, keyboard and `matchMedia` in a browser; tests use a fake DOM.

Notes:
- "Rebase on main": the git log already shows main merged into task/002 (504aa34), so no further rebase was done.
- Added a `<div class="carousel" tabindex="0">` wrapper around slider, dots and pause button, so hover and key handlers cover all controls.
- Manual navigation restarts the 4 s timer.

Left to do: look at the page in a browser.
Stats: build 72s, verify 0s

```
