Review: PASS

I read the brief, `js/carousel.js`, `tests/carousel.test.js` and the diffs of `index.html`, `css/style.css` and `tests/landing.test.js`. I did not run `npm test`, since I'm read-only. The report's "25 pass" is unchecked by me.

**Criteria**
1. **Slides:** `#gallery` keeps its `<h2>` and 4 slides with captions. Only the first has `is-active` in the markup, so it also shows without JS.
2. **Prev/next:** these are `<button type="button">` elements labelled "Previous slide" and "Next slide". `next()` wraps both ways, and the carousel tests cover it.
3. **Dots:** there are 4 dot buttons labelled "Slide 1" to "Slide 4". A click activates that slide, and `aria-current="true"` is set only on the active dot. The carousel tests check both.
4. **Autoplay:** `setInterval` runs at 4000 ms. Test 4 checks that nothing moves at 3999 ms and that it advances at 4000 ms and again after another 4000 ms.
5. **Pause button:** it toggles autoplay, switches the label between Pause and Play, and sets `aria-pressed`.
6. **Hover:** `mouseenter` stops autoplay and `mouseleave` resumes it only if the user has not paused. Test 6 covers both cases.
7. **Keys:** ArrowLeft and ArrowRight move between slides. Other keys return early. The `.carousel` container has `tabindex="0"` and carries the handler.
8. **Reduced motion:** autoplay does not start, the button shows "Play" with `aria-pressed="true"`, and manual navigation still works. The CSS has an `@media (prefers-reduced-motion: reduce)` block with `.slide { transition: none; }`.
9. **CSS:** `.strip` no longer combines `overflow-x: auto` with `scroll-snap-type`. The new rules use only `var(--…)` colours, and there is no fixed width.
10. **HTML:** the only script tag is `<script src="js/carousel.js" defer>`, with no inline script and no `<img>`. `tests/landing.test.js` is updated as the spec describes, and `package.json` and `tests/site.test.js` are untouched.

**Scope**
- The diff stat lists `Docs/Tasks/002-….md` and `Docs/Reports/002.md`. The Tasks change is only the "Feedback after the last run" lines, which come from the workflow, not from the builder. The Reports file is the report itself.
- The extra `.carousel` wrapper is a reasonable way to make hover and key handling cover all the controls, and it is disclosed in the report.
- The exports are guarded by `typeof module`, and the DOM bootstrap is guarded by `typeof document`.

**Open for the owner (not a FAIL reason)**
- The report asks for eyes on the cross-fade, button and dot styling, focus outline, 360 px layout, and real hover, keyboard and `matchMedia` behaviour in a browser. The tests use a fake DOM, so none of that has been exercised.
