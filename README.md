# TTT v0.62 — Integrated Master / Beta 02

One repository, one shared engine. `index.html` is the three-stage campaign; `lab.html` is the original v0.62 gameplay showcase. Campaign assets and modules come from Beta 02 (v0.61), ported onto the original v0.62 asset-cleanup baseline. Battle, audio, cinematic, rules and skill modules retain v0.62 logic. Only game initialization and narrative settlement have campaign hooks; module cache revision is 062r1.

## Deploy
Extract this ZIP and upload its contents (not the enclosing folder) to the repository root on the Pages branch. Keep `.nojekyll`. Do not upload the archived assets ZIP. Use the upstream `docs/asset-cleanup.json` and cleanup script to remove retired old v0.61 asset paths; upload alone does not delete them. Remove any obsolete beta02 directory if previously deployed, after backing up/tagging the repository. The existing root URL becomes the campaign. `/lab.html` is the engineering entry point. Use a local HTTP server, not file://.

## Save and scope
Campaign keeps `ttt.ssp.beta01.v1`; existing same-origin records remain readable. Clear progress affects older builds with the same key. NPC art, local scenes and storyline are provisional. No server-side telemetry. The engine version remains 0.62; integration revision is 062r1, not a separate game version.

## QA
See docs/integration-qa.json, docs/campaign-qa.json and docs/lab-controls-qa.json. Upstream reports are labelled as upstream evidence, not new tests. Browser tests use Chromium/import maps and mock storage for campaign. Physical iPhone Safari, public Pages delivery and full natural match balancing remain external acceptance checks.
