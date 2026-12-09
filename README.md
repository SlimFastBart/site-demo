# site-demo

A small static site (plain HTML and CSS, one vanilla JS file) built **entirely by spec-forge through specdesk**.
It exists to show the loop on a real repository, not to be a good website:
a sentence in the specdesk chat becomes a spec, spec-forge builds it on a `task/NNN` branch, a reviewer model checks it,
and the change is merged in the Git tab.

![The specdesk Spec chat: a sentence and a screenshot on the left, the approved spec on the right](Docs/img/specdesk-chat.png)

Everything that happened is kept in this repository so you can follow it:

| Where | What |
|---|---|
| `Docs/Chats/` | The specdesk conversations, one file per chat, with the draft spec each one produced |
| `spec-desk/data/` | The same conversations as stored by specdesk (SQLite) and the screenshot pasted into chat 1 |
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

## Run specdesk on this repo

specdesk is installed in this repository as `spec-desk/`. Windows is what it was built and tested on.

You need:

- `git` and [uv](https://docs.astral.sh/uv/) (it fetches Python 3.11+ itself).
- Node.js 20 or newer, for `npm test`.
- The .NET 9 SDK, for the desktop client.
- A signed-in [Claude Code](https://claude.com/claude-code) command line tool (`claude`). specdesk and spec-forge reach the model only through it,
  on your own account. There is no API key, and every run uses your own usage.
- A clone of [spec-forge](https://github.com/SlimFastBart/spec-forge) next to this folder.

Steps:

1. Clone both repositories into the same parent folder:

       git clone https://github.com/SlimFastBart/site-demo.git
       git clone https://github.com/SlimFastBart/spec-forge.git

2. Run `start.bat` in `site-demo`. It starts the spec-forge agent (a minimised window, close it to stop the agent), the specdesk server at
   `http://127.0.0.1:8731` and the desktop client. The first start builds the client, which takes about a minute.
3. In the window, open **Spec chat**, write one sentence about what you want (Ctrl+V pastes a screenshot), answer the questions,
   open **Show spec** and approve it. The spec is written to `Docs/Tasks/` and the task appears in **Queue**.
4. Press **Run** on the task. The agent builds it on a `task/NNN` branch and ends with a verdict: green, needs-eyes or red.
5. Open **Git**, read the diff of the branch and merge it. Undo is a revert, nothing is ever forced or reset.

The chats you start are saved next to the recorded ones in `spec-desk/data/`. Delete `spec-desk/data/specdesk.db` to start with an empty list.

Only the server, without the desktop window:

    cd spec-desk
    uv run python -m specdesk

To use specdesk on another project, copy the `spec-desk/` folder into that repository (without `data/`) and add a `spec-forge.json` profile for it.

## Run the site

- Open `index.html` in a browser.
- `npm test` runs the page, carousel and interaction tests (Node's built-in test runner).

The tools that did the work have their own repositories: [spec-forge](https://github.com/SlimFastBart/spec-forge) (the agent that builds, tests and reviews each spec)
and [specdesk](https://github.com/SlimFastBart/specdesk) (the chat that writes the specs).