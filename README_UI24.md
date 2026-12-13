# TTT Gameplay UI 2.4 / Cinematic 2.2 — Release Candidate

## Deploy (from UI 2.3 / Cinematic 2.1 on Master CRS1)
Back up or commit existing game root. Extract and merge into the SAME game root as index.html. Overwrite same names. No additional mandatory deletions from UI 2.3. If the 13 retired files from UI 2.2 still exist, remove only those listed in config/ui24-delete-list.json. Preserve assets/, existing registry files, .nojekyll, and all unrelated directories. Commit together. Reload Safari. index.html uses v=ui24 on all script and stylesheet links. Revert the commit to roll back. This is incremental, not a standalone game.

## System ownership and decisions
- MetricDisplay retains original forecast and fixed comparison semantics; main UI shows only final estimated numbers, green for favorable, coral for unfavorable, warm white for neutral, gray unavailable. STA/REC lower is favorable. Details remain accessible by tapping each metric, including reference and numerical difference; accessible labels also expose the meaning. PWR/ACC/STA/REC no repeated text or delta row. All four use identical row geometry. Probability labels WIN/ADV/EQL/DIS/LOSE represent single-point outcome categories, not match win probability. Chinese definitions remain in accessibility labels and titles. No probability formula or combat rule changes.
- Selection renderer owns explicit card states. Selected standard cards use gold label zone and thin gold border, media surface fixed dark. Illustration cards retain cream label in normal selection state. Existing armed-US special rainbow label remains limited to the label, not media. Summary cards are all neutral dark teal including technique; summary cards remain editable. Ultimate confirm styling retained. Placement keeps left graphic/right label.
- STA compact mirrored inline label, no names in visible gauge, names retained for accessibility. Rival right, own left. Nagi design and racket size from UI 2.3 retained (already revised in UI 2.3); no new unrequested redesign.
- CinematicAssets resolves actual image nodes. Same-character role-safe reaction alternatives tried in parallel, priority primary, bounded by 2.2s deadline per request. Match start prefetches reaction candidates. A failed image cannot produce a blank name panel. Only after resolution does BPE commit a dual, single, or coherent typography-only layout; rolling score still works. No court sprites or thumbnail substitutions. Linn dedicated action art still unavailable. Full screen and court narrative glyphs share black outline tokens. No new art.
- CSS rules replaced in existing owner files rather than appended historical override layers. No additional runtime file removals. Existing combat and audio source retained byte-for-byte.

## Validation and limitations
Three Chromium mobile viewport inline harness runs: 390x667, 390x844, 375x560 (Lena/Linn); production JS/CSS, local images remapped to data URLs. No scrolling measured, no JS page errors. Verify selected art background stable, summary states neutral, actual final values and semantic colors, metric detail, result art and outline, rolling score. Extra response summary and simulated image timeout: 2201 ms and same-role alternative loaded. Simulated invalid-image cases: primary/alternate failure -> validated same-role art, one side missing -> single panel, all missing -> typography with rolling score. 6:4 completed in shortened/skip presentation mode, 21 player confirmations, no JS errors. All original asset hashes unchanged; JavaScript syntax and entry dependencies checked. HTTP navigation blocked by environment, so no actual GitHub network/404 or iPhone Safari confirmation. Normal-speed exhaustive cinematic/audio regression remains pending. Actual source of previous Safari failure not established. Release candidate, not locked.

## Overwrite / add files
- config/release.json
- config/ui24-delete-list.json
- css/cinematic-system.css
- css/layout-system.css
- css/narrative-layout.css
- index.html
- js/battle-presentation.js
- js/bootstrap.js
- js/character-hud-narrative.js
- js/cinematic-assets.js
- js/decision-ui-header.js
- tests/ui24-extra-qa.json
- tests/ui24-match-regression.json
- tests/ui24-qa.json
- README_UI24.md
- config/ui24-manifest.json
