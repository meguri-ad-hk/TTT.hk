# Table Tennis Tamashii (TTT) — v0.55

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

## v0.54 stabilisation

- US button is the player gauge; armed eligible cards have rainbow borders overriding the normal gold ready state.
- Cinematic plans deduplicate repeated images; US uses the available distinct semantic images rather than padding to five shots.
- Single active cinematic session; overlapping requests are blocked, point scoring has a serial guard, and the redundant score overlay is removed.
- Stage image URL resolves against document.baseURI (retains Stage Fix).
- QA: JS syntax, asset hashes, boot, partial charge, arm/cancel, skill names and power, arena click, pause, explicit skip, consumption, mobile viewport passed in content injection. Full event regression and live deployment are unverified. See docs/qa-results.json.

## v0.55 cinematic stabilisation

- Fixed root paths; upload the contents, not a versioned directory. Deploy all changed files in one commit.
- Settings displays BUILD 0.55 · CINEMATIC 0.55 from the running JS. All CSS/JS URLs are versioned; bootstrap rejects mismatched cinematic/runtime versions.
- Three distinct artwork beats for smash US (2.0/2.5/3.5 s); fewer if only fewer appropriate assets are available. Single RAF clock controls crossfade and pause; previous artwork remains visible during transition.
- Event keys and captured point IDs prevent repeated event playback and stale point callbacks. Existing score → judge → one reaction sequence retained.
- Separate US, judge and Nagi typography. Existing assets unchanged.
- QA evidence and limitations in docs/qa-results.json. Live GitHub Pages and iPhone verification remain outstanding.
