# site-demo: working rules

A small static website: plain HTML and CSS, no framework, no build step, no dependencies.

- Pages are `*.html` in the root, styles in `css/`, images in `img/`. Keep it that way unless a spec says otherwise.
- `npm test` must pass. It checks every page (title, lang, viewport, working links to files and anchors) and the CSS.
  A spec that adds a page or a section also adds a test for it in `tests/`.
- Use the existing colour and spacing variables in `css/style.css`; do not hard-code colours in new rules.
- Layout must work from 360 px wide to a wide desktop screen. No horizontal scrolling on a phone.
- Images from a spec's screenshot are references to look at, not files to copy into the site.
- Do not touch `spec-desk/` (the tool that writes the specs), `spec-forge/` (the agent) or `Docs/Tasks/`.


