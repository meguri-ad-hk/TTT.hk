# Asset lifecycle — v0.63

- Active: referenced by the current image registry or audio bank.
- Fallback: explicitly selected if a character lacks a pose; preserve exact bytes.
- Candidate / archived: not selected by the current runtime; stored separately from deployment, not discarded from source history.
- Deprecated: old duplicate paths and retired media; remove from the published tree after upload.

`js/assets.js` owns runtime image URLs. `js/audio-bank.js` owns audio URLs and PCM metadata. `assets/manifest.json` inventories deployed media with SHA-256. `tests/verify_deployment.py` checks exact equality between runtime references, inventory and files, plus module dependencies and nested HTTP delivery. Do not add unused placeholders to production. Update registry, inventory, and tests together whenever a new asset becomes active. Candidate art can return later with an explicit semantic role and tests.

See `asset-cleanup.json` for exact retired v0.61 paths (historical 0.61→0.62 migration). v0.63 keeps the 59 active media paths, with three revised original synthesized Foley samples; 56 other files are unchanged. GitHub uploads overwrite but do not delete absent files. Use the separate cleanup instructions after deploying.
