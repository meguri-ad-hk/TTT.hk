# TTT Gameplay UI 2.6 / Cinematic 2.3 — release candidate

## Deploy from UI 2.5
Back up the current repository, unzip and merge into the directory containing the existing `index.html`; overwrite matching files. Commit the changes. No new runtime file needs deletion. The previous 13 retired files must stay deleted (see config/ui26-delete-list.json). Keep all assets and other independent games. Entry CSS and scripts use `v=ui26`.

## Refactoring
- Option C: PERFORMANCE ↑ (POW/ACC) and COST ↓ (STA/REC), different subtle group backgrounds, shared three-level type rhythm. Quick Action remains neutral; custom arrows indicate numerical direction; colors indicate desirability. Existing fixed comparison model and combat formulas unchanged. No delta text in main UI.
- Metric group header fits by reallocating choice-slot and short-screen spacing budgets. Panel height remains 290/274/248 CSS px at the tested viewport classes; all cards retain at least 44 CSS px of height in tested flows. Compact typography at <=600px height. No page-specific height overrides.
- Probability WIN track #008f83/text #45d8c4, ADV #b0e7d8, EQL #91afbf, DIS #dfa16d, LOSE #ef929e. A 1px inset seam between nonzero segments; no artificial minimum width. WIN/ADV bar contrast 2.904:1 (sRGB luminance); WIN track vs dark #102d38 3.614:1; bright WIN text vs #103741 7.218:1. Labels and fixed ordering remain; physical-device visibility pending.
- Scoreboard replaces SVG text measurement and transforms with canvas rows: same raster glyph rendering and ink-bound centering for names, headers, game and point scores. Accessible row labels include server state. Oversampling and width/font refresh. Removed old SVG score selectors. No individual cell offsets. Rolling score data source unchanged.
- STA effect is now on the label row at the right edge of each gauge, 1.5s total animation; holds visible from 8% to 80% of animation. Removed old above/below placement selectors and JS state. STA bars remain left/right aligned as before. The displayed loss is actual state change, not forecast.
- Cinematic 2.3, selection rules, reaction assets, audio and combat engine unchanged. 237 existing assets byte-identical. No new stylesheet or external dependency.

## System ownership
Combat/forecast -> MetricDisplay (reference, numeric delta, semantics) -> decision-ui-header (group markup / probability / scoreboard) -> layout-system.css (geometry + type + color). CharacterStatus -> layout-system.css (STA feedback). Base CSS supplies common gauge animation. ScorePresentation feeds BroadcastScore. No new runtime modules.

## QA
- Chromium inline harness: four viewports 390x667, 390x844, 375x560, 320x568. Five serve steps and four response steps; anchors stable, no scroll, minimum 44px tested cards; metric baseline/arrow semantics and prior narrative fallback tested. Data-URL asset injection, not deployed HTTP.
- Additional typography checks at DPR2: glyph placement audit maximum 0.5 internal canvas pixel spread; group text boxes inside group boundaries; STA feedback visible at 1s with 1.5s animation. These are renderer and DOM measurements, not physical Safari screenshot measurements.
- Reduced cinematic match regression: 5:6, 24 confirmations, normal match-end, zero JavaScript errors. No normal-speed audio or actual iPhone Safari verification. Visual typography and contrast on actual Safari remain acceptance gates.
- Test JSON reports included. Current work is a release candidate, not formal acceptance.
