# TTT Gameplay UI 2.3 / Cinematic 2.1 — Release Candidate

## Deploy (from Master CRS1 + UI 2.2 / Cinematic 2.0)
1. Back up or commit current game root.
2. Unzip and merge into the SAME game root (the one with index.html). Overwrite same names. All runtime paths remain unchanged.
3. No new required file deletions. If the 13 deprecated 2.2 files still exist, delete only those listed in config/ui23-delete-list.json, relative to the game root. Do not delete assets or any other project directories.
4. Commit together; ensure index.html script/style URLs end with v=ui23. Reload Safari. Roll back by reverting this commit.
5. This is an incremental pack; does not replace the entire repository.

## System ownership
- Combat Forecast Rules and Match Lifecycle remain byte-for-byte unchanged.
- MetricDisplay in decision-ui-header.js is the sole display/reference model; menu-input-routing.js uses the same snapshot and value/delta semantics. Main = selected final estimate. Delta = selected minus preset, based on displayed precision. Response preset is tied to the chosen shot index; custom serve is compared with the entry shot preset, even if the serve technique is changed. Same player, ball, US state. ACC difference in percentage points. Lower STA cost and REC burden are favorable. No gameplay rule change.
- BroadcastScore in decision-ui-header.js draws three SVG rows. Canvas actual ink metrics place each glyph on the shared row optical center; SVG bounds fallback. Name clipping handled in component.
- layout-system.css owns HUD, Nagi coach tile, selection cards, decision rhythm, metric cells, navigation, status and gauge geometry. Rival STA aligned right, player STA left; opponent US stays beside opponent STA when present. Nagi above rival STA. Racket increased ~13%. Stable ivory dialogue with semantic edge, no rainbow skin.
- cinematic-system.css owns full-screen shell, intro, result/action/US bands and score roll. Title SVG has bounded intrinsic-free sizing. narrative-layout.css owns court-relative reaction/scenario. Linn lacks dedicated cinematic action art: single face layout, no gameplay sprite upscale.
- gameplay-base.css owns remaining common primitives, court/motion, menus, audio; legacy rules removed from replaced components. Non-target active legacy motion remains to reduce regression risk.

## Tests and limitations
- 237 original asset hashes unchanged, static dependencies and JS syntax verified.
- Three Chromium mobile viewport harness tests, all serve customization pages, option cards >=44px, no measured clipping or scroll; measured section gaps 7/8/5px; action/result title within band; rolling score, Nagi placement, metric modal, back, scenario, Linn fallback.
- One full 6-point match completed in skip/reduced-motion harness (18 player confirms, match end shown, no page errors).
- Harness inlines JS/CSS and remaps local images to data URLs only for testing because local HTTP navigation is blocked. No live iPhone Safari verification, full normal-speed exhaustive cinematic/audio regression, or GitHub live tree inspection. RC only.

## Pack file manifest
- config/release.json
- config/ui23-delete-list.json
- css/cinematic-system.css
- css/gameplay-base.css
- css/layout-system.css
- css/narrative-layout.css
- index.html
- js/battle-presentation.js
- js/character-hud-narrative.js
- js/cinematic-assets.js
- js/decision-ui-header.js
- js/menu-input-routing.js
- js/presentation-controllers.js
- js/presentation-state-adapters.js
- tests/ui23-match-regression.json
- tests/ui23-qa.json
