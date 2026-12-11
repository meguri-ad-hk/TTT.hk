TTT v0.65 R17 — Gameplay Regression Restoration Playtest

Deploy: extract ZIP. Replace index.html at the same GitHub Pages path used for R16 Playtest02. Retain existing unrelated assets and files. The HTML includes all required assets. .nojekyll is optional if already present.

Baseline: v065 R16 Gameplay Deployment Pack 02. Restored original v064 Celebration, victory/defeat, action cut-in art, court sprites and result sounds. Global nonoverlapping image/banner layout. Restore lateral/depth movement and strike poses for both players; ball size and flight trail; one-time charge ready sound/burst; enhanced US trail. Points and games auto-advance; match end has dedicated replay screen. Retains six points per game, best of three, 3 own serves to full Tamashii and existing shot formulas.

QA: node syntax and Chromium mobile-size smoke test passed; original art and safe-area separation visually checked, 0 observed JS errors in smoke test, observed third serve 100% and normal points auto-advance. Safari device and complete match/US playback still pending. Point-loss reaction uses focus art (not new dedicated defeat art); match defeat uses original team defeat art. This is a playtest, not a production release.
