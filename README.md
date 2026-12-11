# Table Tennis Tamashii v0.64 — Tactical Command Deck
Full integrated beta deployment from v0.63.

## Deploy
Extract this ZIP directly into the existing Git working tree, keeping `.git`, custom domain CNAME and unrelated repository configuration. Replace game files, including assets, CSS, JS, docs and tests in one commit. Do not deploy the separate asset packs or `review-only/`. Clean replacement is recommended to remove obsolete v0.63 WAV paths. Push to existing main branch, verify BUILD 0.64 · CINEMATIC 0.64 in Settings.

## Changes
- Five serving / four response command slides, no numbered navigation or top text, back arrow and close, auto-advance, direct dot navigation, fixed panel size, all prior legal options retained.
- 35 option illustrations plus one generic fallback, no baked text. Live typography/selection overlay. Five metrics and five mutually exclusive two-shot outcome percentages. On-demand baseline comparison.
- Four serve techniques, explicit hand/method and side direction; modest provisional directional receive adjustment. No other balance-parameter changes.
- 28 active Haru core cut-ins (including 15 newly generated candidates) plus existing shared art. New techniques routed by semantic role. Four review-only core images live in the separate pack. Existing US timelines unchanged. Custom character profiles can supply their own command thumbnails/cinematics; no universal DNA compositor.
- Corrected paddle/table sample assignments, 23 synthesized Foley and 5 retained voice/reaction samples, 2 original AAC BGM loops. Third-party extracted recording excluded pending rights clearance.

## Verification
See docs/qa-results.json and docs/qa/. 21 showcase endpoints, complete normal five-point match, 36 screen/page checks, real-time cinematic controls, corrected contact counts, BGM playback state checks, 10,000 headless matches. Run `python tests/verify_deployment.py` and browser scripts (Playwright Chromium). Run `N=100 node tests/balance-simulate.mjs` with Node 22+. Simulation is a deterministic policy comparison, not human validation; Custom lookahead remains strong and opponent AI still needs balancing. Exact browser visual/audio device quality and live GitHub/iPhone not tested. New art/audio are candidates requiring approval.
