# games

Built output only (each game's `dist/`), one folder per game, plus a generated landing page.
Don't edit game folders by hand: each source repo pushes its own on merge to `main`
(see `.forgejo/workflows/publish-dist.yml` in that repo). Manual: `make add ...`, then `make publish`.
