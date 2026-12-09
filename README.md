# site-demo

A small static site (plain HTML and CSS) used to show the specdesk and spec-forge loop on a real repository:
a sentence in the specdesk chat becomes a spec, spec-forge builds it on a `task/NNN` branch, and the change is
reviewed and merged in the Git tab.

- Open `index.html` in a browser.
- `npm test` checks the pages and the stylesheet.
- `spec-desk/` is the specdesk app installed in this repository (its own data stays in `spec-desk/data/`, git-ignored).
- `spec-forge.json` tells spec-forge how to verify a change (`npm test`).