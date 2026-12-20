# games

Built output only (each game's `dist/`), one folder per game, plus a generated landing page.
Don't edit game folders by hand: each source repo pushes its own on merge to `main`
(see `.forgejo/workflows/publish-dist.yml` in that repo). Manual: `make add ...`, then `make publish`.

## Where it's published

This repo is what GitHub Pages serves. Each game's own workflow pushes its build here; Pages changes on `make publish`.

## What a game provides

The landing page (`tools/index.sh`) builds one card per folder from that game's own files:

| File | What | Used for |
| --- | --- | --- |
| `index.html` | `<title>` | card name (falls back to the folder name) |
| `index.html` | `<meta name="description" content="...">` | card text |
| `index.html` | `<meta name="section" content="lab\|games\|kids">` | which section the card goes in |
| `thumb.svg` / `.png` / `.jpg` / `.webp` | 16:10 picture | card picture |

Sections, in page order:

- **Lab** (`lab`): the regular section, and the default when the tag is missing or has any other value.
- **Games** (`games`): the games, e.g. `amoeba-beat`.
- **Kids' Games** (`kids`): things made for small children, e.g. `mem-flash`.

Each tag must sit on one line, with the attributes in the order shown. A section with no games is left out.

`.nojekyll` tells GitHub Pages to serve the folders as they are, without running Jekyll over them.
