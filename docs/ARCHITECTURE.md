# TTT v0.63 — Architecture

## Runtime ownership
`bootstrap.js` loads the shared native module graph for lab.html; `campaign-bootstrap.js` loads the same graph plus campaign/story modules for index.html. `game.js` composes the application and binds the command dispatch; `state.js` owns the sealed mutable runtime. Imports are explicit and the dependency graph is acyclic. Shared mutable state is intentionally imported, not an implicit classic-script global. Selected window APIs remain deliberate integration/diagnostic interfaces.

| Domain | Owner |
|---|---|
| State and configuration | state.js, game-config.js |
| Gameplay and skill resolution | battle-rules.js, skill-system.js, game.js |
| Presentation identity and resolved assets | character.js, assets.js, cutin-assets.js |
| Arena and venue | arena.js, venue.js |
| Event sequence and invalidation | event-director.js, lifecycle.js |
| Cinematic queue, clock, frame buffers | cinematic.js |
| Narrative and settlement | narrative.js |
| Audio bank and active effects | audio-bank.js, audio-engine.js |
| Input dispatch and display | commands.js, ui.js, dom.js |
| Showcase fixtures | showcase.js |

The director serializes point outcomes; each point is awarded once, the judge is mandatory, and normal feedback chooses one celebration or narrative. Match-ending presentation follows the same cinematic queue. A session token invalidates pending work on restart/quit. The player owns crossfade and timing, preloads frames, deduplicates requests, and preserves the previous frame during a transition. Pause/skip affect presentation, not battle outcome. Audio cancellation follows lifecycle. The character registry selects the active profile's resolved art with safe fallback; no automatic Haru fallback for a different profile.

## CSS
The existing visual baseline was preserved. Removed dead selectors, shadowed same-context declarations and empty rules; legitimate responsive/state cascade rules remain. CTA geometry and states use one contract. No appended refinement stylesheet is active. Prior v0.62 cleanup counts in upstream-v063-css-audit.json; v0.63 replaces tactical metrics/forecast rules. See TACTICAL_ENGINE.md.

## Release policy
Refactoring first: replace superseded owners and code rather than layer overrides. Before extending gameplay, rerun the tests and compare layout, event trace, point count, skill forecast and media integrity. The QA harness tests deterministic Showcase paths using virtual browser time, and the controls test additionally uses real browser time. This is not an exhaustive proof of all stochastic match paths, device rendering, or deployment network conditions.

## Trial integration
`campaign.js` owns stage selection and settlement, `story-player.js` renders a reusable scene graph, `story-data.js` and `story-characters.js` register content. Player and Lab share game.js and the entire engine.
