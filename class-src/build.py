# /// script
# requires-python = ">=3.10"
# dependencies = ["markdown", "segno"]
# ///
"""Build site/class/ from class-src/. Run: uv run class-src/build.py"""
import html
import json
import re
import shutil
import zipfile
from pathlib import Path

import markdown
import segno

SRC = Path(__file__).parent
OUT = SRC.parent / "site" / "class"
LIVE = "jchong.dev"
PREVIEW = "wip-class.jchong-dev.pages.dev"


def md(text):
    return markdown.markdown(text, extensions=["fenced_code", "tables", "sane_lists", "toc", "md_in_html"])


def page(title, body, draft, cls=""):
    robots = '<meta name="robots" content="noindex">\n' if draft else ""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
{robots}<link rel="stylesheet" href="/class/class.css">
<script src="/class/class.js" defer></script>
</head>
<body class="{cls}">
{body}
</body>
</html>
"""


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def qr(name, path):
    for kind, host in (("live", LIVE), ("preview", PREVIEW)):
        f = OUT / "qr" / kind / f"{name}.svg"
        f.parent.mkdir(parents=True, exist_ok=True)
        segno.make(f"https://{host}{path}", error="m", micro=False).save(
            str(f), border=4, dark="#000", light="#fff", omitsize=True, xmldecl=False)
    return f'<img class="qr" src="/class/qr/live/{name}.svg" alt="QR code for {LIVE}{path}">'


def starter_zip(src, dest):
    """Zip the practice files with fixed times, so rebuilding doesn't change the file."""
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(src.rglob("*")):
            if f.is_file():
                info = zipfile.ZipInfo(f"recap-class/{f.relative_to(src).as_posix()}", (2027, 1, 1, 0, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                info.create_system = 3
                info.external_attr = 0o644 << 16
                z.writestr(info, f.read_bytes().replace(b"\r\n", b"\n"))


def main():
    classes = json.loads((SRC / "classes.json").read_text(encoding="utf-8"))
    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir(parents=True)
    for f in ("class.css", "class.js"):
        shutil.copy(SRC / f, OUT / f)
    any_draft = any(c["draft"] for c in classes)
    start_qr = qr("start", "/class/start/")

    write(OUT / "start" / "index.html", page(
        "New here? Start on this page",
        f'<main><p class="top"><a href="/class/">All classes</a></p>{md((SRC / "start.md").read_text(encoding="utf-8"))}</main>',
        any_draft))

    items = []
    for c in classes:
        n, title = c["n"], html.escape(c["title"])
        src, base = SRC / str(n), f"/class/{n}/"
        meta = f'{html.escape(c["date"])} · {html.escape(c["place"])}'
        note = '<p class="draft">Not scheduled yet.</p>' if c["draft"] else ""
        write(OUT / str(n) / "index.html", page(c["title"], f"""<main>
<p class="top"><a href="/class/">All classes</a> <a href="{base}slides/">Slides</a></p>
<h1>{title}</h1>
<p class="meta">{meta}</p>
{note}
<p class="new"><a href="/class/start/">Never used a terminal or a coding agent? Start here first.</a></p>
{md((src / "steps.md").read_text(encoding="utf-8"))}
</main>""", c["draft"]))

        if (src / "starter").is_dir():
            starter_zip(src / "starter", OUT / str(n) / "starter.zip")

        first = f"""<h1>{title}</h1>
<div class="codes">
<a href="{base}">{qr(f"class-{n}", base)}<strong>Follow along</strong><span>{LIVE}{base.rstrip("/")}</span></a>
<a href="/class/start/">{start_qr}<strong>New to this? Catch up here</strong><span>{LIVE}/class/start</span></a>
</div>"""
        parts = re.split(r"^---\s*$", (src / "slides.md").read_text(encoding="utf-8"), flags=re.M)
        slides = [first] + [md(p.strip()) for p in parts]
        body = "\n".join(f"<section>{s}</section>" for s in slides)
        write(OUT / str(n) / "slides" / "index.html", page(f'{c["title"]}: slides', f"""{body}
<footer><span>{LIVE}{base.rstrip("/")}</span><span id="count"></span><span><button id="prev" aria-label="Previous slide">&larr;</button><button id="next" aria-label="Next slide">&rarr;</button></span></footer>""",
            c["draft"], "deck"))
        items.append(f'<li><a href="{base}">{title}</a><p class="meta">{meta}</p>{note}</li>')

    write(OUT / "index.html", page("Classes", f"""<main>
<h1>Build with AI, together</h1>
<p>Bring your laptop. New people get up to speed, and experienced people swap tips.</p>
<p class="new"><a href="/class/start/">New to this? Start here.</a></p>
<h2>Classes</h2>
<ul class="classes">{"".join(items)}</ul>
</main>""", any_draft))
    print(f"built {len(classes)} class(es) into {OUT}")


main()
