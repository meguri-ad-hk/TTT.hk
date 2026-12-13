# Table Tennis Tamashii — Master Combat — UI 2.2 / Cinematic 2.0 (refactor candidate)

Static GitHub Pages site. `index.html` is the only game shell. No equipment UI. No build or npm needed. All JS/CSS/assets are external files, loaded via relative paths.

- Default: Haru vs Lena (`./` or `index.html`).
- Internal character test: `index.html?opponent=linn`. **This is not access control.** Anyone with a public Pages URL can access the LINN test and its files. Do not publish this combined pack if LINN must stay private; no separate public-only package is included.
- Local test: `python3 -m http.server 8000` in this directory, then open `http://localhost:8000/`. Do not double-click index.html; audio fetch requires HTTP(S).
- 6 points, single game, 3 player shots charge US, attributes 70. Approved Beta2R battle calculation and match lifecycle retained.
- BGM disabled by default, optional at opening/menu, default 25% gain; original locally available v0.64 files included, not the later user-uploaded GitHub track.

## Directory contract
- `js/`: source and runtime are identical files; no bundled copy.
- `css/`: four active stylesheets: gameplay-base, narrative-layout, layout-system and cinematic-system. Retired numbered sheets must not be loaded.
- `assets/`: images, icons, audio, character materials; SHA-256 registry in `config/asset-registry.json`.
- `config/`: release and asset inventory; registry JSON is a generated audit record, JS registry provides runtime paths.
- `docs/`: migration, material use and known limitations.
- `tests/`: static integrity test and actual recorded offline browser QA.

Do not delete old repository content until it is backed up and you have verified this candidate at the actual GitHub URL and Safari. No remote changes were made.

## CRS 1.0
30 approved transparent chapter portraits in `assets/characters/{id}/chapter/`, explicit story-event routing via `js/chapter-reaction-system.js`. The match screen does not use this library; no new story UI or battle changes. See `docs/CHAPTER_REACTIONS.md`.

## UI 2.2 deployment
See `docs/UI22_DEPLOYMENT.md` and `config/ui22-delete-list.json`. Browser candidate, not physical Safari acceptance.
