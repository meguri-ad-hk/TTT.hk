# TTT Trial 01 · v0.63r1 / trial01
Status: INTERNAL REVIEW CANDIDATE — not public-beta approved.

## Product intent
Hong Kong is the acquisition hook, original characters build emotional attachment, table tennis is the playable core. The first stage is a reusable vertical slice. Stage 1-2 and 1-3 remain visible as locked future content; do not market them as playable.

## Reusable systems
- `js/story-player.js`: independent dialogue/choice/discovery/exit renderer, graph traversal, previous line, history, skip-to-battle, resume on actual result. No per-district UI rewrite. `onBattle`, `onDiscovery`, `onExit`, `onBack` are integration hooks. The current campaign adapter supports one battle per story, one selected stage, with registry match settings; multiple battles per stage require extending resume with battle node IDs.
- `js/story-data.js`: authoring graph and semantic asset registry. Copy the graph structure, not the dialogue. Each story supplies chapterLabel, location, entry, fallbackBackground, nodes. Dialogue node: id, type, background, shot, lines, next; line: speaker, characterAsset, emotion, text. Battle node: id, stageId, target, opponentStyle, onWin, onLose. Discovery: image asset ID, fact, source, number and next. Choice: options with next. Exit: destination. All visible text via DOM textContent, no arbitrary HTML.
- `js/story-characters.js`: identity-locked character registry. Story body art, optional emotion-specific full art or portrait; same-identity fallback only. Existing Nagi expression portraits wired. Haru, Taku, uncle need further expression artwork. The uncle portrait is a crop of the earlier concept board, not a new approved asset. Taku's buzz-cut art remains provisional. This is an asset-resolution mechanism, not completed procedural generation, rigging, or a promise of unlimited consistent images.
- `js/character.js`: upstream v0.63 battle character registry retained. Story portrait/pose replacement does not modify battle formulas. New opponent must have ready, attack, defence, head plus mapped poses; no fake missing asset coverage.
- `css/campaign.css`: story-specific mobile presentation layer isolated from native battle layout. Full-screen image, named speaker, dialogue, back, history, skip, discovery card. Wide shot uses smaller actor; detail shot removes actor. Later art must be composed with portrait safe area and actual device review.
- `assets/story/`: one generated four-panel candidate environment render, split into separate WebP files. Its street, stall, radio, room share palette; still too semirealistic for locked premium chibi style. It is not verified street reconstruction. The second generated pitch board is rejected and not used (wrong format/character identity). The existing battle venue remains deliberately unchanged to preserve table/ball projection and occlusion. No new BGM/ambience or voice is claimed; existing battle audio remains.

## Future district workflow
1. Research: select a specific street and cultural object/activity, collect official source and real visual references. Record what is factual, what is fictional, and what cannot be depicted accurately. No invented real shop endorsement.
2. Canon: write an objective, encounter, conflict, discovery, battle reason, win/loss resolutions, next clue. Cultural discovery must affect the story, not read like a tourism plaque.
3. Art: lock one establishing view and one character composite before batching. Maintain consistent stylized geometry, materials, shadows, palette and signage; capture establishing, medium, prop close-up, room, battle projection and reward. Preserve exact approved character design. Record source and approval state per asset.
4. Author graph with stable IDs and referenced art; register character and stage in appropriate registries. Use `docs/story-template.json`. Add to `stories` and extend campaign unlock scope only when approved. Add new assets to manifest, regenerate hash. Keep existing match rules intact.
5. QA: validate references and all graph branches; test skip/history, retry, loss/win, discovery claim, persistence, short/long viewport, reduced motion, audio and actual Safari. Test real full matches, not only score boundary cases. Compare source code against upstream. No public release until visual/canon approval and actual device tests.

## HK source record
- HK Government: https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Apliu+Street+Flea+Market — new/used electronic parts, electrical appliances and video/audio equipment.
- HKTB: https://www.discoverhongkong.com/eng/place-to-go/travel.guide-apliu-street.html — electronics market.
- Film Promotion and Facilitation Section: https://fpf.ccidahk.gov.hk/en/location/detail.php?id=485 — specific market section and stalls selling electronic spare parts, hi-fi equipment, tape recorders.
Radio repair, Taku, uncle, and practice room story are fictional. Narrative is draft and needs canon approval. No commercial or real location likeness claims.

## Trial QA and feedback
`tests/regression_trial.py` uses Chromium 390x844, import map, simulated storage, one actual skill and forced score boundaries. Previous v0.62 test results are historical; see trial-qa-v063r1.json for this integration run. `tests/verify_deployment.py` checks file hashes, syntax, module graph, relative asset paths and HTTP serving. Old campaign regression is historical, not compatible with single-stage trial scope. No Safari real device, public GitHub deployment, complete natural match balance or cross-market participant testing yet.
Feedback is local-only with export; no analytics backend. Trial uses separate save key `ttt.ssp.trial01.v1` to protect previous beta progress. Do not overwrite root deployment before making a rollback commit. Use this as the single candidate master after approval, not a second production branch.
