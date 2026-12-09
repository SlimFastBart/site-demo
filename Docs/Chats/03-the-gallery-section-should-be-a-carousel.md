# Chat 3: The gallery section should be a carousel...

Started: 2026-12-09T08:00:37.609473+00:00

## You (2026-12-09T08:00:37.618134+00:00)

The gallery section should be a carousel with 4 slides. It auto-advances every 4 seconds, has previous/next buttons, dots, and a pause button. It pauses on hover and supports the left and right arrow keys. It respects prefers-reduced-motion.

## specdesk (2026-12-09T08:01:04.948172+00:00)

<spec>
# Task 002: Gallery carousel with autoplay

Status: todo   Depends on: none   Model: sonnet   Turns: 60

## Goal
The `#gallery` section in `index.html` is currently a CSS scroll-snap strip with anchor links. Turn it into a working carousel with 4 slides. It auto-advances every 4 seconds. It has previous and next buttons, dot indicators and a pause/play button. It pauses while the pointer is over it. The Left and Right arrow keys move between slides. It respects `prefers-reduced-motion`. The page stays plain HTML, CSS and one small vanilla JS file, with no framework, no build step and no dependencies.

## Scope
- `index.html`: in `#gallery`, keep the 4 `.slide` elements with their captions. Change the prev/next arrows and the dots from `<a href="#slide-N">` links to `<button type="button">` elements with `aria-label`s. Add a pause/play `<button>` with an accessible name. Load `js/carousel.js` with `<script src="js/carousel.js" defer></script>`.
- `js/carousel.js` (new): the carousel logic.
  - Exactly one slide is active at a time. Mark it with an `is-active` class and `aria-current="true"` on its dot.
  - Next and previous wrap around at the ends.
  - Auto-advance every 4000 ms.
  - Pause on `mouseenter` and resume on `mouseleave`, unless the user paused with the button.
  - The pause button toggles autoplay and updates its label (Pause / Play) and `aria-pressed`.
  - On `keydown`, ArrowLeft goes to the previous slide and ArrowRight to the next. The carousel container must be focusable (`tabindex="0"`) and the handler is attached to it.
  - If `matchMedia("(prefers-reduced-motion: reduce)").matches`, do not start autoplay. The pause button starts in the paused state. Slides change without animation.
  - Export the pure logic (for example the `next(index, count, dir)` step function) via `module.exports` guarded by `typeof module !== "undefined"`, so Node tests can load it.
- `css/style.css`:
  - Replace the scroll-snap `.strip` behaviour with a layout where only `.slide.is-active` is shown. Use a short opacity transition.
  - Add styles for the buttons, the active dot and a visible `:focus-visible` outline.
  - Add `@media (prefers-reduced-motion: reduce)` that removes the transitions.
  - Use the existing variables only (`--accent`, `--line`, `--surface` and so on). No colour literals after `:root`.
  - Without JS, the first slide must still show (a no-JS fallback is not required beyond that).
  - Layout must work from 360 px up with no horizontal scroll.
- `tests/landing.test.js`: update test 3 and test 11 as described below.
- `tests/carousel.test.js` (new): behaviour tests for `js/carousel.js`.

## Do not touch
- `spec-desk/`
- `Docs/Tasks/`
- `Docs/Reports/`
- `tests/site.test.js`
- `package.json`. `npm test` must keep working as it is. If it only globs `tests/*.test.js`, the new test file is picked up.
- Features, contact, header and footer markup and styles.

## Acceptance criteria
1. `#gallery` still contains an `<h2>` and exactly 4 `.slide` elements with captions. Exactly one slide has `is-active` initially (the first).
2. The gallery has a previous button and a next button (`<button>`, with `aria-label`s "Previous slide" and "Next slide"). Clicking next shows slide N+1 and clicking previous shows slide N−1. Both wrap around (next on slide 4 gives slide 1, previous on slide 1 gives slide 4).
3. There are 4 dot buttons, each with an `aria-label` ("Slide 1" to "Slide 4"). Clicking dot N activates slide N. The dot of the active slide has `aria-current="true"` and the others do not.
4. With autoplay running, the slide advances after 4000 ms and again after another 4000 ms. It does not advance before 4000 ms.
5. A pause/play button exists. Clicking it stops auto-advance, switches its label to "Play" and sets `aria-pressed="true"`. Clicking it again resumes autoplay.
6. `mouseenter` on the carousel stops auto-advance. `mouseleave` resumes it, but only if the user has not paused with the button.
7. With the carousel focused, ArrowRight shows the next slide and ArrowLeft the previous one. Other keys do nothing.
8. When `prefers-reduced-motion: reduce` matches, autoplay does not start, the pause button shows "Play" and the user can still change slides manually. `css/style.css` contains a `@media (prefers-reduced-motion: reduce)` block that disables the gallery's transitions.
9. `css/style.css` has no `.strip` rule with `overflow-x: auto` or `scroll-snap-type` any more. It has no colour literals after `:root`. The slider has no fixed width above 360 px.
10. `index.html` loads `js/carousel.js` through a `<script src>` that points to an existing file. It has no inline script and no `<img>`. `npm test` passes, including the `site.test.js` link checks.

## Tests
- `tests/landing.test.js`:
  - Test 3: drop the check for `href="#slide-N"` anchors on the arrows and dots. Check for the buttons instead (2 arrow buttons, 4 dot buttons, 1 pause button). Replace `doesNotMatch(html, /<script/)` with a check that the only script is `<script src="js/carousel.js"` and that there is no inline script. Keep the no-`<img>` check.
  - Test 11: replace it with a check that no `overflow-x: auto` + `scroll-snap-type` combination remains on `.strip`. Add a check for the `prefers-reduced-motion` block.
  - Keep test 9 (no colour literals) passing.
- `tests/carousel.test.js` (new), using `node:test` with a minimal fake DOM and `mock.timers` (no new dependencies). If the fake DOM turns out to cost more than it saves, test the exported pure step function and the timer logic directly. Cover criteria 2 to 8:
  - wrap-around of next and previous
  - the dot click
  - the 4000 ms tick
  - pause toggle
  - hover pause and resume
  - arrow keys
  - the reduced-motion start state
</spec>

## Draft spec (approved, 2026-12-09T08:01:25.915819+00:00)

Saved as `Docs/Tasks/002-gallery-carousel-with-autoplay.md`

```markdown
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
```
