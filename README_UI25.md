# TTT Gameplay UI 2.5 / Cinematic 2.3 RC

## Deploy
Incremental upgrade FROM Gameplay UI 2.4 / Cinematic 2.2 on Master CRS1. Back up or commit your game root. Extract, merge into the same folder as the current game index.html, overwrite matching files, commit together, and reload Safari. No new physical runtime deletions; keep the previously retired 13 files deleted (see config/ui25-delete-list.json). Do not delete assets/, registry files, .nojekyll, other website or game folders. Roll back by reverting the upgrade commit. The entry uses v=ui25 for all CSS and JS. Not a standalone game.

## One-owner systems
- Layout: fixed four slots per viewport; explicit line boxes and gaps. Panel does not depend on choice count. 44–56px tactical rows, illustration row spans the selection slot. No nine-option height override, no content-stretched technical cards or horizontal selection entrance motion. Serve remains 5 steps: technique / spin (6) / spin strength + speed (3+3) / placement / summary. Response stays 4 steps. Selection and summary states kept. Fixed panel height includes safe-area bottom padding.
- Metrics: quick selected values are neutral white. Custom entry captures the initial preset index; comparison does not change when switching technique. Both estimates computed using same current match and US state. Display uses only final value; arrow direction follows numerical change, tone follows desirability (STA and REC lower is better). Neutral has no arrow; number centered regardless. Details remain available on tap. No changes to combat formula, charge, odds or audio.
- STA: name-free labels above bars, left aligned to own track. Rival block stays right and player block left; US retained.
- Narrative: retain actual portrait-led reaction cut-ins, including successful return. Use explicit same-actor chapter busts by reaction role (save: relieved then determined), validated natural dimensions >=320x280 and actual decode. Transparent portraits contained instead of cropping face. The Lena side-profile save image is no longer selected for narrative or defensive full-screen actions; missing dedicated full-screen defensive art uses the existing single-face composition. Retain existing full-screen result/US renderer and fallback. No new art. Portrait failure skips optional narrative overlay; no tiny text fallback. Ordinary prompts are owned by Nagi; obsolete right text tier and separate general notice component/callers removed. Highlight mode still scores via scoreboard and audio.

## Tests and limitations
Four Chromium mobile viewports (390x667, 390x844, 375x560, 320x568) in inline harness with local image data URL mapping. All five serve and four response stages checked for identical panel, court, section anchors, no page scroll, no clipped labels, >=44px cards; quick neutral, custom entry reference, nonoverlapping arrows, actual BPE success reaction resolves correct character, no tiny fallback when assets fail, full-screen result dual layout. Shortened/skip presentation completed a 6:2 match, 11 confirmations, no JS errors. Initial visual check found legacy horizontal translation and removed it; final rerun passed. Natural-size threshold applies to narrative busts only; existing full-screen art kept and not certified high-resolution. Exact previous live Safari image load cause unknown. No actual iPhone Safari/HTTP deployment or exhaustive normal-speed audio/cinematic regression; optical spacing still requires real-device acceptance. Changes are limited to audited gameplay presentation and interaction; historical nonruntime docs remain archiveable, assets retained.

## Overwrite/add
- config/release.json
- config/ui25-delete-list.json
- css/gameplay-base.css
- css/layout-system.css
- css/narrative-layout.css
- index.html
- js/battle-presentation.js
- js/cinematic-assets.js
- js/cinematic-controller.js
- js/decision-render-interaction.js
- js/decision-ui-header.js
- js/match-lifecycle.js
- js/menu-input-routing.js
- js/narrative-presentation.js
- tests/ui25-match-regression.json
- tests/ui25-qa.json
- README_UI25.md
- config/ui25-manifest.json
