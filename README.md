# site-demo

A small static site (plain HTML and CSS, one vanilla JS file) built **entirely by spec-forge through specdesk**.
It exists to show the loop on a real repository, not to be a good website:
a sentence in the specdesk chat becomes a spec, spec-forge builds it on a `task/NNN` branch, a reviewer model checks it,
and the change is merged in the Git tab.

Everything that happened is kept in this repository so you can follow it:

| Where | What |
|---|---|
| `Docs/Chats/` | The specdesk conversations, one file per chat, with the draft spec each one produced |
| `spec-desk/data/` | The same conversations as stored by specdesk (SQLite) and the screenshot that was pasted into chat 1 |
| `Docs/Tasks/` | The specs that were queued |
| `Docs/Reports/` | One report per task: verdict, timings, changed files, review |
| `git log --graph` | One `task/NNN` branch per spec, then a merge commit |

## What was asked, and what came out

| Task | Asked for | Build time | Review time | Verdict |
|---|---|---|---|---|
| 001 | A dark landing page matching a screenshot (header, hero, gallery, cards, CTA box, footer) | 63 s | 22 s | needs-eyes, merged |
| 002 | The gallery as a carousel with autoplay, arrows, dots, pause, keyboard | 72 s | 22 s | needs-eyes, merged |
| 003 | Hover and focus styles, layout down to 360 px | 43 s | 20 s | needs-eyes, merged |

Verdict needs-eyes means the tests passed and the reviewer found nothing blocking, but a person has to look at the result
before it is merged. Every task here was looked at and merged by hand.

One honest failure is part of the record. Task 002 first ran **red**: its spec assumed the gallery from task 001,
but 001 was not merged yet, so the agent found no `#gallery` on its branch and refused to invent one instead of guessing.
The fix was to merge 001 and rerun. Lesson: tasks that build on each other must be merged in order and say so in `Depends on`.

## Run it

- Open `index.html` in a browser.
- `npm test` runs the page, carousel and interaction tests (Node's built-in test runner).
- `start.bat` starts the spec-forge watcher and the specdesk server and client for this project. It needs a clone of spec-forge next to this folder (or set `SPEC_FORGE_DIR`).
- `spec-forge.json` tells spec-forge how to verify a change (`npm test`).

Two tools did the work. [specdesk](https://github.com/SlimFastBart/specdesk) is the chat that writes the specs: it is installed in this repository as `spec-desk/`, so to use it on your own project you clone the repo and copy that folder in. [spec-forge](https://github.com/SlimFastBart/spec-forge) is the agent that builds, tests and reviews each spec.


