"""Export the specdesk chats of this project to readable Markdown files.

Reads spec-desk/data/specdesk.db (not committed) and writes one file per
conversation to Docs/Chats/, so a reader can see how each spec was asked for.
Run: spec-desk/.venv/Scripts/python.exe tools/export_chats.py
"""
import re
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DB = ROOT / "spec-desk" / "data" / "specdesk.db"
OUT = ROOT / "Docs" / "Chats"


def slug(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:50] or "chat"


def rel(path: str) -> str:
    try:
        return Path(path).resolve().relative_to(ROOT).as_posix()
    except ValueError:
        return Path(path).name


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(DB)
    for cid, title, created in db.execute("select id, title, created from conversations order by id"):
        lines = [f"# Chat {cid}: {title}", "", f"Started: {created}", ""]
        for role, text, when in db.execute(
            "select role, text, created from messages where conversation_id=? order by id", (cid,)
        ):
            who = "You" if role == "user" else "specdesk"
            lines += [f"## {who} ({when})", "", text.strip(), ""]
        for status, path, markdown, problems, when in db.execute(
            "select status, path, markdown, problems, created from drafts where conversation_id=? order by id", (cid,)
        ):
            lines += [f"## Draft spec ({status}, {when})", ""]
            if path:
                lines += [f"Saved as `{rel(path)}`", ""]
            if problems and problems.strip() not in ("", "[]"):
                lines += [f"Problems found by the checker: {problems}", ""]
            lines += ["```markdown", markdown.strip(), "```", ""]
        (OUT / f"{cid:02d}-{slug(title)}.md").write_text("\n".join(lines), encoding="utf-8")
        print("wrote", cid, title)


if __name__ == "__main__":
    main()

