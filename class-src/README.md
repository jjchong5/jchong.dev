# Class pages

Markdown in this folder becomes `site/class/`. This repo is public: no attendee names, private notes or keys here.

| Source | Page |
|---|---|
| `<n>/steps.md` | `/class/<n>/`: the steps people follow on their own laptop (first QR code) |
| `<n>/slides.md` | `/class/<n>/slides/`: the projector deck; slides are separated by `---`. Slide 1 (the two QR codes) is automatic |
| `<n>/starter/` | Practice files, zipped to `/class/<n>/starter.zip` (unpacks as `recap-class/`) |
| `start.html` | `/class/start/`: catch-up page for complete beginners (second QR code) |
| `classes.json` | Titles, dates and the list on `/class/` |

Build: `uv run class-src/build.py`, then commit `site/class/` too (Cloudflare serves `site/` as is).
New class: copy `1/` to `2/` and add a line to `classes.json`.

`"draft": true` hides a class from search engines and labels it as not scheduled.
Each QR code is made twice: one for jchong.dev and one for the `wip/class` preview site, chosen by the page's address.
Deck keys: arrows or space to move, `Q` for the QR slide, `F` for full screen.
