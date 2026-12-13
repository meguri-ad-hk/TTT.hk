# Gameplay UI System 2.0
- Full-bleed court and single flat control plane; compact square battle controls, square broadcast scoreboard and Nagi strip. Story dialogue is separate and not modified.
- Forecast rows have explicit height and gap; no nested metric/card frames.
- Fixed named stamina lanes, independent of poses.
- State-based idle sweep, selected pulse, rainbow armed confirm; inert/disabled/reduced-motion handling.
- Serve/receive are coaching/phase information; no duplicated cut-in. Other micro calls are compact. Reaction benchmark retained.
- Decode gate before timeline with bounded failure, score reveal follows reaction/title phase; rolling changed digit only, no separate prior-score line or +1, no names or portraits in score card.
- Combat rules, existing assets, audio and chapter registry unchanged.

## Deployment
Merge this incremental archive at the root of the existing Master CRS1 repository, preserving every other file. Replace matching paths; do not delete the repository or its assets. Commit in one operation. The index entry cache version is ui2. This is a combat UI release; future story dialogue may use rounded shapes independently.
