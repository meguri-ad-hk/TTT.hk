# Table Tennis Tamashii — v0.63 Tactical Intelligence (review candidate)

Base: exact v0.62 deployment ZIP. Native ES-module architecture and original visual assets are retained. This is a playable beta candidate, not a final game-balance certification.

## Deploy
- Replace the contents of the existing Git working tree with the extracted root (retain `.git`, any CNAME and unrelated repository configuration). Commit and push in one commit. GitHub Pages continues to use its existing branch/root. Do not upload the separate review archive.
- If upgrading from a clean v0.62, no gameplay/asset paths need to be deleted. For older v0.61 installations, the historical `docs/asset-cleanup.json` and `docs/cleanup-deployment.py` can clean retired files after a verified install. No live repository or physical iPhone was tested here.
- Confirm Settings shows `BUILD 0.63 · CINEMATIC 0.63`. Cache-busting query parameters are updated across native imports and CSS.

## Gameplay
- Shared shot model (Quick, Custom Serving, Custom Response, US). Accuracy/conditional win are sampled only once per shot; `WIN` shown in the UI is unconditional direct-point probability.
- All 1,152 legal serve configurations and prior legal response combinations retained; test comparison against v0.62 covers 3,573 state/skill cases.
- `tacticalForecast` computes a two-shot outcome distribution using the same outgoing-ball model and the opponent's actual weighted reply distribution. Next-ball initiative percentages are conditional on a continuing rally. They are not full point or match win probabilities.
- Fixed recovery lookup: read `st.recovery`/`st.enemyRecovery`; recovery now influences next contact. Serve quality, spin, pace, direction, placement, technique and style affinity have separate effects. Stamina costs ×1.8; point recovery 0.35 (provisional calibration).
- AI considers immediate result and outgoing pressure, with tighter choice weights for Boss; opponent serve choice is weighted. US eligibility and gauge mechanics retained. No custom-only buff.
- Three foley candidates (paddle/table/net) use original synthesized audio and pitch/level variation; not real recording replacements. The five old voice/effort samples and crowd synthesis are unchanged. Table/net contacts are driven by the existing flight clock (two table bounces on a successful serve). The review pack provides an A/B audition and licensed recording sources to acquire separately.

## QA
Run `python tests/verify_deployment.py` (Node.js and Python required). Browser harness uses Playwright/Chromium (set `CHROMIUM_PATH` if necessary); run `regression_showcases.py`, `regression_match.py`, `regression_controls.py`, `regression_tactics.py`, `regression_audio_contacts.py` from the root. Results and scope in `docs/qa-results.json` and `docs/TACTICAL_ENGINE.md`.

Headless batch results, simulator, exact tested logic files, production matrices and audio audition are in the separate morning review ZIP. Do not interpret headless simulated match wins as human-user or production difficulty validation.
