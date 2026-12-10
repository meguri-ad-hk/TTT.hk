# Table Tennis Tamashii (TTT) — v0.53

GitHub Pages deployment package for the existing Ultimate Skill Showcase. This is a development/test build, not a final public beta.

## Deploy to GitHub Pages

1. Extract the ZIP. Upload the contents at the repository root, preserving the folders and `.nojekyll` file. `index.html` must be at the selected publishing root.
2. Commit and push to `main` (or upload via GitHub's web interface).
3. Open repository **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. Open the Pages URL supplied by GitHub. A project site can use a repository subpath such as `https://<owner>.github.io/<repository>/`.

No npm, build process, database, API key, or external media service is required. This package is not automatically pushed to GitHub. GitHub Pages availability depends on repository and account settings.

## Local testing

From the extracted folder:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. Do not rely on double-clicking `index.html`: WAV loading uses HTTP fetch, which many browsers block under `file://`. A live local server or GitHub Pages is recommended.

## File structure

| File / folder | Responsibility |
| --- | --- |
| `index.html` | Game shell, DOM structure, static SVG court and controls |
| `css/game.css` | Original global UI, HUD, arena, action cards, modal and cinematic styles |
| `css/refinements.css` | Original late-stage visual overrides, maintained in original cascade order |
| `js/assets.js` | Character, cinematic and legacy media registry |
| `js/audio-bank.js` | Fetch and load the eight original 16-bit mono WAV samples |
| `js/cinematic.js` | Sequential decoded-asset timeline, explicit skip, audit trace |
| `js/bootstrap.js` | Start the gameplay runtime after the audio bank settles |
| `js/game.js` | Battle, US, narrative and showcase logic |
| `assets/characters/` | Character portraits, front/rear poses, umpire art |
| `assets/cutins/` | Haru, Nagi and team result images |
| `assets/stages/` | Venue images |
| `assets/audio/` | Eight extracted WAV files |
| `assets/legacy/` | Two original fallback videos |
| `assets/manifest.json` | Media roles, paths, dimensions, hashes and outstanding assets |
| `docs/` | Architecture notes and QA results |
| `.nojekyll` | Serve as a plain static site |

## Gameplay testing

Event 17 (fast-style US) starts by default with US 100. Open Settings to switch between the 21 original Showcase entries, including four styles and the Boss US fixture (17–21). Normal matches remain accessible through the original settings flow.

## Scope and known limitations

- Original v0.53 gameplay and UI retained. Asset URLs, startup loading, and the old data-URI-only preload filter were adapted for separate files. Document title now correctly reads v0.53.
- Extracted media bytes and PCM samples are unchanged. File names reflect original roles; they do not imply new art approval. Audio is the existing synthesized test bank.
- The cumulative gameplay script remains a single classic script deliberately; earlier version wrappers and function-hoisting dependencies make a deeper runtime refactor a separate task.
- Seven Haru A/B cut-in illustrations remain missing. US cinematic reuses existing imagery; Nagi and umpire art remain provisional. Custom character cinematic engineering, formal RPG balance, and complete Boss gameplay verification are not included.
- Direct browser navigation was blocked by the test environment. Local HTTP responses and Chromium content-injection behavior were verified separately; actual GitHub Pages deployment and iPhone device QA remain unverified. See `docs/qa-results.json`.

## v0.53 changes

- Player US charge is shown in the button; eligible skill names and forecasts change when armed. Boss opponent meter is retained.
- Cinematic beats advance sequentially after asset decoding, rather than selecting a frame based on total elapsed time. Explicit skip only during the new cinematic session.
- Five US beats reuse existing art; not five unique production illustrations.
- QA: one full fast-style US playback verified in Chromium content injection; additional pause/reset/skip regression run timed out and is not certified.
