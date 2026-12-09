# Chat 1: Create a static website in this repo tha...

Started: 2026-12-09T07:57:09.376499+00:00

## You (2026-12-09T07:57:09.405093+00:00)

Create a static website in this repo that looks like the attached screenshot: header with logo and nav buttons, centered hero with two buttons, a gallery section, three feature cards, a call-to-action box and a footer. Use placeholders for all text and images. Plain HTML and CSS, no framework.

[screenshots: pasted-1.png]

## specdesk (2026-12-09T07:57:40.314750+00:00)

<spec>
# Task 001: Dark landing page matching the screenshot

Status: todo   Depends on: none   Model: sonnet   Turns: 60

## Goal
Replace the current light "Lumen Studio" landing page with a dark placeholder landing page that matches the screenshot `spec-desk/data/attachments/1/a669f999d29a.png`. It is plain HTML and CSS, with no JavaScript, no framework and no build step. All text is generic placeholder copy ("Brand Name", "A headline that says what this page is about", "Feature one", and so on). All images are CSS-drawn placeholders (diagonal-striped boxes), so no image files are added.

Sections, top to bottom, as in the screenshot:
1. Header: a bar with a bottom border. On the left is a square rounded logo mark and the text "Brand Name". On the right are the links Gallery, Features and Contact, followed by two buttons, "Log in" (outlined) and "Sign up" (filled accent).
2. Hero: centered content with a small pill tagline ("Placeholder tagline"), a large two-line h1, a muted supporting paragraph, and two buttons, "Primary action" (filled) and "Secondary action" (outlined).
3. Gallery (`id="gallery"`): an h2, a muted one-line subtitle, and a wide rounded striped slide area. It has a caption card in the middle ("Slide two" with a placeholder caption), round prev and next arrow links at the left and right edges, and a row of 4 dots below.
4. Features (`id="features"`): an h2 and three equal cards in a row. Each card has an icon square, an h3 ("Feature one", "Feature two", "Feature three"), two lines of text, and a small "Learn more" button.
5. Call-to-action box (`id="contact"`): a full-width rounded accent-coloured box. It has a headline and one sentence on the left and a dark "Get in touch" button on the right.
6. Footer: a top border, "© 2026 Brand Name. Placeholder footer." on the left, and "Privacy · Terms · Contact" on the right.

Content is centered in a column of about 68rem, as in the screenshot.

Decisions made without asking:
- The screenshot's gallery is an auto-playing slider with a Pause button. With no JavaScript, it is built as a CSS scroll-snap strip of 4 slides. The arrows and dots are in-page anchor links to the slides, and there is no Pause button and no autoplay.
- The page is dark only, with no light/dark toggle. The dark palette replaces the values of the variables in `:root` in `css/style.css`.

## Scope
- `index.html`: rewrite the body to the structure above. Keep `lang`, `<title>`, the viewport meta and the stylesheet link.
- `css/style.css`: rewrite the rules for the new design.
  - Change the `:root` variable values to a dark palette, and add variables for any new colours (for example a stripe colour).
  - Keep the existing variable names where they still make sense. New rules use `var(--...)` only and never hard-coded colours.
- `tests/landing.test.js` (new): tests for the new page, using `node:test` like `tests/site.test.js`.

## Do not touch
- `spec-desk/`
- `Docs/Tasks/`
- `tests/site.test.js`
- `package.json`
- `CLAUDE.md`
- `README.md`
- `start.bat`
- `spec-forge.json`
- `spec-forge-session.json`

## Acceptance criteria
1. `index.html` contains a `header`, a `main` and a `footer`. The header has a logo element, a nav with links to `#gallery`, `#features` and `#contact`, and two buttons or links with the text "Log in" and "Sign up".
2. The hero has exactly one `h1`, and it is inside `main`. The hero has two buttons or links with the text "Primary action" and "Secondary action".
3. A section with `id="gallery"` contains an `h2` and exactly 4 slides.
   - It has prev and next links and 4 dot links, and every one of them is an in-page `#slide-N` anchor that points to an existing id.
   - No `<img>` tags and no `<script>` tags exist anywhere in `index.html`.
4. A section with `id="features"` contains an `h2` and exactly 3 `.card` elements. Each card has an `h3`, a paragraph and a "Learn more" link or button.
5. An element with `id="contact"` is the call-to-action box. It contains a heading, a paragraph and a "Get in touch" link or button.
6. The footer contains the text "Brand Name" and links with the texts "Privacy", "Terms" and "Contact".
7. All visible text is placeholder copy. No text from the old page remains (no "Lumen", "lamp", "ceramic").
8. `css/style.css` has a dark background. `--bg` is a dark colour (its lightness is below 25%) and the body text colour is lighter than the background.
9. After the `:root` block, `css/style.css` contains no hex, `rgb(` or `hsl(` colour literals. All colours come from variables.
10. The features cards use a 3-column grid on wide screens and collapse to one column at or below 600px wide. The header, the CTA box and the footer wrap or stack at 360px wide, and no element has a fixed width wider than 360px. A media query for the narrow layout exists in the CSS.
11. The gallery strip uses `scroll-snap` and `overflow-x`, so it scrolls inside its own box and never widens the page.
12. `npm test` passes, including the existing tests in `tests/site.test.js` (title, lang, viewport, links to files and anchors, balanced braces, defined variables).

## Tests
- Add `tests/landing.test.js` (new). It reads `index.html` and `css/style.css` as text, with no dependencies and with regex checks like the ones in `tests/site.test.js`.
  - One test per criterion 1–11 where it can be checked from the text: element counts, anchor targets exist, no `<img>` or `<script>`, no old words, no colour literals after `:root`, the presence of the `scroll-snap` rule and of a `max-width` media query.
  - A test that checks `--bg` is dark: parse the hex value and check its lightness.
- Run `npm test`. All tests, old and new, must pass.
- Layout, spacing and look cannot be tested by text checks. Compare with the screenshot by eye, and say so in the final report.
</spec>

## Draft spec (approved, 2026-12-09T07:57:40.327845+00:00)

Saved as `Docs/Tasks/001-dark-landing-page-matching-the-screensho.md`

```markdown
# Task 001: Dark landing page matching the screenshot

Status: todo   Depends on: none   Model: sonnet   Turns: 60

## Goal
Replace the current light "Lumen Studio" landing page with a dark placeholder landing page that matches the screenshot `spec-desk/data/attachments/1/a669f999d29a.png`. It is plain HTML and CSS, with no JavaScript, no framework and no build step. All text is generic placeholder copy ("Brand Name", "A headline that says what this page is about", "Feature one", and so on). All images are CSS-drawn placeholders (diagonal-striped boxes), so no image files are added.

Sections, top to bottom, as in the screenshot:
1. Header: a bar with a bottom border. On the left is a square rounded logo mark and the text "Brand Name". On the right are the links Gallery, Features and Contact, followed by two buttons, "Log in" (outlined) and "Sign up" (filled accent).
2. Hero: centered content with a small pill tagline ("Placeholder tagline"), a large two-line h1, a muted supporting paragraph, and two buttons, "Primary action" (filled) and "Secondary action" (outlined).
3. Gallery (`id="gallery"`): an h2, a muted one-line subtitle, and a wide rounded striped slide area. It has a caption card in the middle ("Slide two" with a placeholder caption), round prev and next arrow links at the left and right edges, and a row of 4 dots below.
4. Features (`id="features"`): an h2 and three equal cards in a row. Each card has an icon square, an h3 ("Feature one", "Feature two", "Feature three"), two lines of text, and a small "Learn more" button.
5. Call-to-action box (`id="contact"`): a full-width rounded accent-coloured box. It has a headline and one sentence on the left and a dark "Get in touch" button on the right.
6. Footer: a top border, "© 2026 Brand Name. Placeholder footer." on the left, and "Privacy · Terms · Contact" on the right.

Content is centered in a column of about 68rem, as in the screenshot.

Decisions made without asking:
- The screenshot's gallery is an auto-playing slider with a Pause button. With no JavaScript, it is built as a CSS scroll-snap strip of 4 slides. The arrows and dots are in-page anchor links to the slides, and there is no Pause button and no autoplay.
- The page is dark only, with no light/dark toggle. The dark palette replaces the values of the variables in `:root` in `css/style.css`.

## Scope
- `index.html`: rewrite the body to the structure above. Keep `lang`, `<title>`, the viewport meta and the stylesheet link.
- `css/style.css`: rewrite the rules for the new design.
  - Change the `:root` variable values to a dark palette, and add variables for any new colours (for example a stripe colour).
  - Keep the existing variable names where they still make sense. New rules use `var(--...)` only and never hard-coded colours.
- `tests/landing.test.js` (new): tests for the new page, using `node:test` like `tests/site.test.js`.

## Do not touch
- `spec-desk/`
- `Docs/Tasks/`
- `tests/site.test.js`
- `package.json`
- `CLAUDE.md`
- `README.md`
- `start.bat`
- `spec-forge.json`
- `spec-forge-session.json`

## Acceptance criteria
1. `index.html` contains a `header`, a `main` and a `footer`. The header has a logo element, a nav with links to `#gallery`, `#features` and `#contact`, and two buttons or links with the text "Log in" and "Sign up".
2. The hero has exactly one `h1`, and it is inside `main`. The hero has two buttons or links with the text "Primary action" and "Secondary action".
3. A section with `id="gallery"` contains an `h2` and exactly 4 slides.
   - It has prev and next links and 4 dot links, and every one of them is an in-page `#slide-N` anchor that points to an existing id.
   - No `<img>` tags and no `<script>` tags exist anywhere in `index.html`.
4. A section with `id="features"` contains an `h2` and exactly 3 `.card` elements. Each card has an `h3`, a paragraph and a "Learn more" link or button.
5. An element with `id="contact"` is the call-to-action box. It contains a heading, a paragraph and a "Get in touch" link or button.
6. The footer contains the text "Brand Name" and links with the texts "Privacy", "Terms" and "Contact".
7. All visible text is placeholder copy. No text from the old page remains (no "Lumen", "lamp", "ceramic").
8. `css/style.css` has a dark background. `--bg` is a dark colour (its lightness is below 25%) and the body text colour is lighter than the background.
9. After the `:root` block, `css/style.css` contains no hex, `rgb(` or `hsl(` colour literals. All colours come from variables.
10. The features cards use a 3-column grid on wide screens and collapse to one column at or below 600px wide. The header, the CTA box and the footer wrap or stack at 360px wide, and no element has a fixed width wider than 360px. A media query for the narrow layout exists in the CSS.
11. The gallery strip uses `scroll-snap` and `overflow-x`, so it scrolls inside its own box and never widens the page.
12. `npm test` passes, including the existing tests in `tests/site.test.js` (title, lang, viewport, links to files and anchors, balanced braces, defined variables).

## Tests
- Add `tests/landing.test.js` (new). It reads `index.html` and `css/style.css` as text, with no dependencies and with regex checks like the ones in `tests/site.test.js`.
  - One test per criterion 1–11 where it can be checked from the text: element counts, anchor targets exist, no `<img>` or `<script>`, no old words, no colour literals after `:root`, the presence of the `scroll-snap` rule and of a `max-width` media query.
  - A test that checks `--bg` is dark: parse the hex value and check its lightness.
- Run `npm test`. All tests, old and new, must pass.
- Layout, spacing and look cannot be tested by text checks. Compare with the screenshot by eye, and say so in the final report.
```
