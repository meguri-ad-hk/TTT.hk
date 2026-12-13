# TTT Gameplay UI 2.2 / Cinematic 2.0 — refactor candidate

## Installation
Baseline: Master Repository Final CRS1 + Gameplay UI 2.0 + Gameplay UI 2.1 (the three archived packs merged in order). In your existing game directory (the directory with index.html, css, js, assets, config), back up or commit the current version. Unzip the incremental pack into this directory; merge directories and overwrite same-name files. Do not replace the whole repository and do not remove assets. Delete exactly the 13 relative paths in config/ui22-delete-list.json in the same commit. Do not delete other folders on the Pages server. No remote files have been changed by this delivery. UI 2.2 query version is applied to index dependencies. Retain independent audio replacements and existing content. If your deployed baseline differs, compare before applying.

## System graph
```mermaid
graph TD
 A[Match lifecycle / actual event] --> B[Combat + forecast rules unchanged]
 A --> C[Presentation controllers]
 B --> D[Decision interaction and forecast graphic]
 C --> E[HUD shared grid / Nagi semantic tone]
 C --> F[Cinematic controller: typed event]
 F --> G[Role registry: face / action / reaction]
 G --> H[Bounded preload and fallback]
 H --> I[Event composition: action / score / ultimate / scenario]
 I --> J[Score band / animation / audio cues]
 J --> K[Cleanup and next event]
```

## Refactoring
- Numbered CSS sheets 00–10 consolidated in original order for retained non-target rules. Obsolete cinematic layouts (BPE23/BPE24/BPE26/score27), old gauge positioning, and conflicting targeted rules removed rather than overlaid with another historical stylesheet. `layout-system.css` owns HUD and decision spacing; `cinematic-system.css` owns event composition, score band, and focus phase; `narrative-layout.css` owns court-relative scenario/reaction indicators. Remaining gameplay-base rules are not a comprehensive redesign; historical non-target motion and battle styles remain.
- Cinematic renderer receives explicit actor, action and result descriptors. No quick-/move-/thumbnail fallback. Haru uses existing full action illustrations; Lena uses available semantic images; Linn uses its existing poses and reactions (not newly generated dedicated action art). Result template uses rival reaction above and player reaction below, with a dedicated score band. Images decoded or bounded fallback before display. No skip button; existing presentation preferences retained.
- HUD: scoreboard shared row centering; Nagi above rival STA; both STA bars use shared left gutter; player racket aligned to same row at right. Rival racket shown only when actual rival has US capability. Nagi full tile rainbow reflects actual charge. Forecast graphic uses TTT.nextCharge, without text; current rules charge equally for normal shots, so strategy choice does not invent different increments. Armed US does not preview added charge. Back command returns to previous custom step; first step returns to quick selection.
- Combat, progression, audio engine and all 237 registered assets remain unmodified. Existing actual baseline is 6 points, single game, 3 player shots charge US. BGM not bundled in this increment.

## Test limitations
Static validation: asset hashes, literal asset references, script and stylesheet references; node syntax checks. Chromium isolated inline harness (navigation was blocked by environment; character assets mapped to data URIs for testing) at 390x667, 390x844, 375x560; measured scoreboard row centers, Nagi order, no document scroll, forecast element and back button, explicit Haru backhand and point-result composition with Lena/Linn images loaded. These are targeted checks, not full native deployment / Safari QA. The harness bypassed normal HTTP loading and not all background/card assets were loaded. Full live match, audio playback, real Safari geometry, all cinematic event types, and cache behavior still need testing. No production approval claimed.
