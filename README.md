# Table Tennis Tamashii — v0.62 Engineering Foundation

Asset lifecycle refactor of v0.61. No new gameplay features; active art and audio are byte-identical, with explicit semantic paths and unused candidates archived.

## Deploy
Extract the ZIP and upload its contents to the existing GitHub repository root. Keep stable filenames and folders. Commit to the Pages branch. Settings should show **BUILD 0.62 · CINEMATIC 0.62**. No npm build, backend or API key required. For local play, run `python3 -m http.server 8000` from the repository root, then open the served URL. Do not double-click index.html: native ES modules and WAV fetch require HTTP.

## Play
Start in the charged fast-style US fixture. Settings exposes all 21 Showcase fixtures and normal matches. The equally sized tactical/US controls share their typography and geometry. US is its own charge gauge; the fully charged state uses rainbow motion, not READY text. Eligible cards change name, power and frame after activation. Only bosses have enemy US.

## Reproduce tests
Use Python 3, Playwright, Chromium and Node.js. Run `python tests/verify_deployment.py`, `python tests/regression_showcases.py 0 7`, `python tests/regression_showcases.py 7 16`, `python tests/regression_showcases.py 16 21`, `python tests/regression_controls.py` from the repository root. Set CHROMIUM_PATH if not `/usr/bin/chromium`. The browser harness uses import maps and the exact packaged media bytes because browser URL navigation was restricted in the test environment. The independent HTTP verifier checks the unmodified package on a nested repository path. See `docs/qa-results.json` for exact evidence and scope. Normal match test is provided separately; its status is recorded in the same report.

Actual GitHub Pages and physical iPhone testing are external acceptance checks, not claimed here. The character registry supports resolved custom art; it is not a new procedural art generator. The unused refinements stylesheet is removed. See docs/ASSET_LIFECYCLE.md and docs/asset-cleanup.json; upload alone does not delete old paths.

## Retired paths
After copying v0.62 into a local Git checkout, run `python3 docs/cleanup-deployment.py` for a dry run; `python3 docs/cleanup-deployment.py --apply` stages only the listed retired paths. It validates all active media first and does not commit/push. Review changes and commit. Web upload users can use `docs/asset-cleanup.json` to remove the same paths manually. The separate archive is not for deployment.
