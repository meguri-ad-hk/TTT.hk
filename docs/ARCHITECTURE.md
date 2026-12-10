# Runtime architecture — v0.54 deployment

## Startup order

`index.html` loads `css/game.css`, then `css/refinements.css`. The original HTML game shell is retained. Classic scripts load in sequence: `assets.js` → `audio-bank.js` → `cinematic.js` → `bootstrap.js` → `game.js`. The bootstrap waits for all WAV fetches to settle; if an audio file cannot be loaded, the original game can still start with the remaining samples. No absolute site-root paths are used.

## Existing subsystem map

The production-shaped package separates assets, styles and audio loading, but does not claim a full rewrite into ES modules. `game.js` retains the order of the original cumulative implementation.

| System | Main existing identifiers / locations |
| --- | --- |
| Battle state and actions | `st`, `moves`, `forecast`, `play`, `shot`, `point` |
| Character presentation | `battleCharacters`, `TTTCharacterPresentation`, `nearStroke`, `readyPlayer` |
| Play styles and tactical computation | `actualStyle`, `tacAttrs`, `tacticalProfiles` |
| Stage presentation | `TTTStageEnvironment`, `stageRegistry`, `setScene` |
| Cinematic plans and execution | `cutPlan48`, `plan50`, `illustrated43`, `run53`, `frame53`, `playPlan53`, `alternate50` |
| Narrative and referee | `narrative40`, `narrativeCut46`, `referee40`, `showNagi39` |
| Audio playback | `playSfx51`, `impact40`, `context40`, `TTTAssets51` |
| Ultimate skill | `US52`, `eligible52`, `buff52`, `update52`, `TTTUS52` |
| Showcase and controls | `scenes43`, `choose43`, `pauseGame`, `resumeGame` |
| Results and growth | `postMatch`, `advancePost` |

These identifiers refer to the existing runtime, not new API contracts. In particular, Haru remains the test presentation and is not established as the final player avatar.

## Asset replacement workflow

1. Replace the intended image in `assets/` or add a versioned file.
2. Update its entry in `js/assets.js` if the path changes. For venue art, the existing registration in `js/game.js` holds the venue path.
3. Keep semantic IDs (e.g. `P04-A`) assigned to the correct technique. Do not reuse a celebration image for a defensive stroke.
4. Update `assets/manifest.json` to reflect the new file and metadata.
5. Test the relevant showcase event and the original flow before promoting a release.

For later code modularization, establish regression tests and an explicit state/interface contract before extracting battle, cinematic and progression modules. Do not split the cumulative wrappers blindly; classic script ordering and function reassignment are significant.

## v0.54 stabilisation

`normalizePlan54` removes repeated source images; `run53` rejects overlapping sessions on the same token; `pointSerial54`/`scoredSerial54` guard repeated score commits. The existing runtime remains cumulative, not a complete event-director rewrite.

## v0.55
The cinematic clock controls incoming/outgoing opacity and start/end fades. Duplicate completed events are tracked by match token, point serial, rally and event category. Point results use the point serial captured before the shot. Runtime build marker and bootstrap handshake identify mixed releases.
