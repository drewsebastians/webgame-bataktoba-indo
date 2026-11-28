## Latest execution checkpoint — 2026-11-28 23:16 WIB (A3 320px cross-route short session merged)

- PUBLIC `main` is 3cf2fab094bfb268180926a410e1de0e4b9927a0 / tree 0cf770640a0e3e8a17056fefc19a79105b63de3c. PR [#242](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/242) adds a touch-driven synthetic 320px session across lesson, five-question quiz, mistake review, spaced review and dictionary. CI exposed dictionary detail text widening the document to 344px; `overflow-wrap:anywhere` now keeps unbroken context inside the viewport. No learning content was changed.
- Exact-head Verify [#46163464140](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/46163464140) and post-main Verify [#46163909879](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/46163909879) succeeded. Post-main passed 247 unit tests, 98 Playwright browser tests, build, smoke, performance budget, axe, synthetic-fixture isolation and committed-dist parity. Twelve Lighthouse profiles passed: Accessibility 100 throughout, mobile Performance 96–99, desktop 100.
- Main CI artifact `verified-public-site-dist-46163909879` is available at 119,620 bytes (archive SHA-256 `aae93928c8795e46bcf13381ab6155dcd2f902df15aa75b98c01dc6599aacebb`). Cloudflare Workers Builds reported production build success: Build ID `540db057-720f-49b1-8e9f-d8f17963671b`, Version ID `ae6ab1e1-074e-45a3-a361-cbffc7abc303`.
- Direct reads of the Pages homepage and dictionary route returned “not accessible via this tool.” Provider build success and a CI artifact do not verify which bytes are currently served; live served-artifact identity remains NOT_VERIFIED.
- Published learner data remains empty (0 records); thin topic routes remain noindex; synthetic fixtures are absent from the release artifact. No private Engine metadata or content was added to the public repository. Readiness remains ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Continue A3 with remaining offline/browser privacy and security checks using isolated synthetic fixtures. Keep the public catalog empty/noindex until the separate quality and rights gates pass; retry live readback through a supported route when available.

---

## Latest execution checkpoint — 2026-11-28 22:40 WIB (A3 320px flashcard flow merged)

- PUBLIC main is `9b21d8a8aa63612811a04712960ffd2292ed1296` / tree `f59e5502c4d95e087ff6327e78398c745fcf6be4`. PR [#240](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/240) adds synthetic-only 320px coverage for topic/deck filters, zero-result and restored states, keyboard focus, due review, touch targets, shuffle and horizontal overflow.
- Exact-head Verify [#46160127651](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/46160127651) and post-main Verify [#46160528495](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/46160528495) succeeded. The main run reports 247 unit tests, 97 Playwright tests, build/smoke, performance budget, accessibility/Lighthouse, synthetic fixture and artifact isolation, and committed-dist parity all passed.
- The verified public-site CI artifact `verified-public-site-dist-46160528495` exists at 119,592 bytes (SHA-256 `9c6fd972fec9e21b9de794d818319e5d822d0c3374f54d137071336e3aee6c1a`). This batch changed a test only; runtime code and published data did not change.
- Published learner records remain 0 and topic routes remain noindex; synthetic fixtures remain outside the release artifact. No private source metadata or content was added to the public repository, and no Git history was rewritten.
- Cloudflare provider status and live served-artifact identity remain NOT_VERIFIED. The available commit-status endpoint returned no provider check; the web reader reported the Pages URL inaccessible, and the browser reader could not inspect it under its URL policy. Do not infer a live deployment from the CI artifact.
- Readiness remains ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Resume with a synthetic 320px cross-route short-session pass (lesson, quiz, mistake review, spaced review and dictionary), then the remaining offline/security checks. Keep content empty/noindex until all quality and rights gates pass.

---

## Latest execution checkpoint — 2026-11-19 02:22:49 UTC (PWA install prompt merged)

- PUBLIC main is 80d0937f1d1aa7f2c581e9df62abdc352127fb8c / tree 5d29e627c6f6b2237cf6c89f2b257bbb5893c5a6. Web PR #238 merged; it adds a browser-native install action shown only when supported by the browser, activated explicitly by the learner, and reports accepted, dismissed, or installed status without adding tracking or content.
- Exact-head Verify #44318964873 and post-merge Verify #44321094591 succeeded. The exact-head run passed 247 unit tests (0 failed or skipped), 97 Playwright checks, smoke/build, performance budget, synthetic-fixture isolation, committed-dist parity, and 12 Lighthouse profiles. Accessibility scored 100 on all profiles; mobile Performance scored 97–99 and desktop 100.
- The post-merge CI artifact verified-public-site-dist-44321094591 was uploaded (119,592 bytes). Cloudflare Workers Builds production check succeeded for build 972a54b9-678b-4c0d-8809-48308ee150cb. Technical provider build is verified; a direct readback of https://webgame-bataktoba-indo.pages.dev/ was not accessible through the available reader, so live served-artifact identity remains NOT_VERIFIED.
- Production remains empty/noindex: CI reports no published learning items; topic routes remain noindex. Synthetic fixtures are isolated from the release artifact. No restricted linguistic data was added. Historical source-derived Git objects remain in repository history; current artifact-path gates exclude them and no history rewrite was performed.
- Readiness: ENGINEERING_READY=YES for the verified website/PWA slice; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Session stopped at the user's request after checkpointing. On resume, continue the responsive 320px flashcard filter/action path and the remaining accessibility, privacy/security, short-session, and offline-browser checks. Keep live artifact identity NOT_VERIFIED until a served response is observed.

---

## Latest execution checkpoint — 2026-11-18 10:13 UTC (A3 security response regression merged)

- GitHub confirms this PUBLIC repository's main is 8e40692b232f73a94d60f125b518305f95c87ae9 / tree 791fac304b545c0680d9bf29349a854d68d9dad1. PR #235 merged at that main commit.
- Exact-head Verify #44278302025 and post-merge Verify #44281381267 succeeded. The merged workflow reports 244 unit tests (0 skipped), 95 Playwright checks, E2E smoke, build, performance budget, synthetic-fixture/artifact isolation, committed-dist parity, and 12 Lighthouse profiles. Accessibility scored 100 on every profile; mobile Performance scored 97–99 and desktop 100.
- Cloudflare Workers Builds check #134722994420 succeeded for provider build b374533b-001b-4223-b4dd-c8fe59547592. This confirms the provider build. A direct canonical Pages readback returned no HTTP response through the available reader, so served artifact identity remains NOT_VERIFIED.
- This batch changes regression coverage only; no application runtime or learning data changed. The published catalog remains empty and topic pages remain noindex. Synthetic test fixtures and private data are absent from the production catalog/artifact.
- Readiness: ENGINEERING_READY=YES for the verified site and test harness; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 with the narrow 320px flashcard touch/filter/action flow, plus responsive/accessibility/PWA checks using isolated synthetic fixtures. Keep A5 live artifact identity NOT_VERIFIED until an actual served response is observed.

---

## Previous checkpoint — 2026-11-18 07:06 UTC (A3 reduced-motion coverage merged)

- Historical note: this entry describes an earlier Webgame baseline; the current Webgame main ref is recorded above. PRIVATE Engine refs and collection metadata are maintained in that repository and are omitted from this public checkpoint.
- Web PR [#233](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/233) merged as `0fe0e7a031e39501341b4ae39d067e0bef7d327b`. It adds isolated browser coverage that the interface respects the reduced-motion preference.
- Exact-head Verify [#44247377315](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44247377315) and post-main Verify [#44250653383](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44250653383) succeeded. Post-main checks passed 244 unit tests, 95 Playwright browser tests, build, smoke, accessibility, performance budget, synthetic-fixture isolation, committed-dist drift, and 12 Lighthouse profiles. Accessibility scored 100/100 on all profiles; mobile Performance scored 96–99/100 and desktop 100/100.
- Post-main public artifact [#14403119578](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44250653383) `verified-public-site-dist-44250653383` is 118,596 bytes (SHA-256 `cc72bd94b187fefdaad9e27647fde664beae5a1dc5d3c188e69fa5c76cb1b646`). Lighthouse reports artifact #14403174374 is also available. These are CI artifacts, not a live byte-for-byte comparison.
- Cloudflare Workers Builds reported success for the merged main production build. A direct readback of the site's canonical Pages URL (`https://webgame-bataktoba-indo.pages.dev/`) was attempted, but the available web reader returned “not accessible via this tool” without an HTTP response. Live served content and artifact identity therefore remain NOT_VERIFIED.
- The public catalog remains empty: CI reported 0 published words, genuine phrases, and sentences. Topic pages remain noindex, synthetic fixtures stay isolated from production, and no restricted or private linguistic data was transferred.
- Upstream collection and rights status remain private to the Alignment Engine repository; no current private ref or collection metadata is mirrored into this public checkpoint.
- Readiness remains separate: ENGINEERING_READY=YES for the verified browser and release slice; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Historical public Git objects remain intact; prior approval-gated exposure work was not rewritten or hidden.
- Next: continue A3 responsive, accessibility, short-session and PWA/browser work with synthetic fixtures isolated from production. Keep A5 live verification open until a supported live response can be matched to the current CI artifact; preserve noindex/empty-state behavior until authorized content passes its independent gates.

---

## Latest execution checkpoint — 2026-11-18 04:38 UTC (Web A13 merged; paired repo state verified)

- Reverified GitHub visibility and main refs: Webgame is PUBLIC at `77e8969d9921351afae75e26eaa13e2562445f7b` / tree `9fb4055aa9bbe75380bb39716a50345b29ace9c7`; Alignment Engine is PRIVATE at `9dfe3467e13fba13dc5e6f2ae102cd3e98c15994` / tree `03af045ec55ecc990599cbcbf917f7269f2ad096`. This public checkpoint records only the private revision pointer and aggregate readiness.
- Web PR [#231](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/231) is merged. Daily Practice now gives a focused, polite empty-queue status when no published questions exist; its regression uses the real empty public catalog and no synthetic fixture.
- Exact-head Verify [#44234764258](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44234764258) and post-main Verify [#44236186559](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44236186559) succeeded. Each passed 244 unit and 94 browser tests (0 skipped), smoke, performance budget, synthetic-fixture isolation, committed-dist drift, and Lighthouse checks. Post-main public dist artifact #14397477603 is 118,596 bytes. Isolated local check, build, unit, and performance-budget commands also passed.
- Cloudflare Workers Builds reported main build success for `77e8969` (build `59ef9851-1912-46f4-9b4e-982fe4a08810`; version `b2350d13-13e0-4b64-b463-90e8e0654a37`). This confirms provider build status only; directly served page and asset identity remain NOT_VERIFIED.
- The public learning catalog remains empty and thin topic pages remain noindex. CI artifact checks passed; no synthetic or private linguistic data was published.
- Private B24 aggregate remains metadata-only: 153 frontier rows; 0 permitted/acquired learner records, evidence, lessons, topic mappings, or game-eligible records. Private-processing authorization and outward transfer gates remain unresolved/blocked. B17–B22 were not replayed.
- Readiness remains separate: ENGINEERING_READY=YES for the verified browser work; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Keep historical Git objects intact; do not edit `PROGRESS_LOG.md` while its approval gate is unresolved.
- Next: continue independent A3 responsive/browser UX, accessibility, PWA/offline, privacy/security and performance work with isolated synthetic fixtures. Keep A5 blocked until a supported live readback can match served assets to a current main artifact; A9/A12 remain approval-gated.

---

## Latest execution checkpoint — 2026-11-17 10:15 UTC (PR #224 merged; cross-repository state rechecked)

- Reverified visibility and refs: Webgame is PUBLIC at main `f0d35541fd8a7dccc25b432b95824bce3f9e9890` / tree `11f3e7da6c3b03053249c2339a43b962af497509`; Alignment Engine is PRIVATE at main `399b1956022c4c8ab32ad258b10572f7997a4885` / tree `bc7aeda2c14ade8edfc33cbf504e505bdca6d576`. Public docs carry only the private revision pointer and aggregate readiness.
- Web PR [#223](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/223) merged as the documentation checkpoint. Web PR [#224](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/224) added synthetic mobile-browser assertions for due-card position and the final review-complete announcement; it did not change production content or code.
- Exact-head Verify [#44058784948](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44058784948) for PR #223 and [#44060965356](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44060965356) for PR #224 succeeded. The latter passed 244/244 unit/data tests, 92/92 Playwright tests, 0 skips, E2E smoke, build, performance budget, synthetic-fixture and artifact-integrity gates, and 12 Lighthouse profiles (Accessibility 100 on every profile; mobile Performance 97–99; desktop 100).
- CI artifact `verified-public-site-dist-44060965356` (#14318307455; 118,517 bytes) and Lighthouse reports (#14318875669) are available. Public learning arrays remain empty, topic routes noindex, and synthetic markers absent from the artifact. This artifact is CI evidence, not a live production readback.
- No post-merge main run/status for #223 or #224 was confirmed in the available Actions view; the exact-head PR validations passed. Cloudflare production deployment and live served-artifact identity remain NOT_VERIFIED.
- Readiness remains separate: ENGINEERING_READY=YES for the verified browser work; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. No private language records or learner data were transferred.
- Continue A3 responsive and short-session browser improvements with isolated synthetic fixtures. Keep A5 blocked until a supported production route and served assets can be matched to a current main artifact. Preserve A1/A9/A12 approval gates and historical Git objects.

---

## Latest execution checkpoint — 2026-11-17 09:43 UTC (Web PR #222 merged; paired repository state rechecked)

- Reverified visibility and main refs: Webgame is PUBLIC at `ec2370e728dada3dc59477a42f01522d9895c226` / tree `21f55d200ffe2f09e076c0eed746ed8e7ab508a6`; Alignment Engine is PRIVATE at `030a7b1d61a62a832daae6bb0dfca6a1217a979b` / tree `c800fdbd9aba68c07436703a753b0d65ce68e7c8`. This public checkpoint includes only the private revision pointer and aggregate readiness.
- Web PR [#222](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/222) added polite screen-reader announcements for flashcard ratings, current deck position, and deck completion. Exact-head Verify [#44049840241](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44049840241) and post-merge main Verify [#44051743237](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44051743237) passed: 244/244 unit/data tests, 92/92 browser tests, 0 skips, E2E smoke, build, performance budget, artifact-integrity and synthetic-fixture-isolation checks.
- All 12 Lighthouse profiles passed; Accessibility was 100 on every profile, desktop Performance was 100, and mobile Performance ranged from 96 to 99. The main workflow produced verified public artifact `verified-public-site-dist-44051743237` (118,517 bytes; artifact ID 14313369419). Published learning arrays remain empty and topic routes noindex; no synthetic markers or private linguistic records are present in the production artifact.
- Cloudflare's PR-triggered build signal succeeded for the PR head. This is not evidence of a merged-main production deployment or live artifact identity: production/live readback remains NOT_VERIFIED.
- Current readiness: ENGINEERING_READY=YES for browser/product engineering; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. No private corpus or learner data was transferred.
- Continue A3 responsive, accessibility, and short-session browser improvements with isolated synthetic fixtures. Keep A5 blocked until a supported live route and its served assets can be matched to a current main artifact. Preserve A1/A9/A12 approval gates and leave historical Git objects untouched.

---

## Latest execution checkpoint — 2026-11-17 07:47 UTC (cross-repository state after private metadata checkpoint)

- Reverified GitHub visibility and refs: Webgame is PUBLIC at main `e3434ba752b28c8bba0c48a52cd05e2d5f533212` / tree `d419a0cd3849986bd0fdd502e834b8f6c6ef34e0`; Alignment Engine is PRIVATE at main `6be9d5d407d4634d9717956d4eb391151293e0c0` / tree `2e6f0007dc5b6f1c496115a9b3d242320f88b32c`. This public checkpoint records only the private revision pointer and aggregate readiness.
- Web PR [#219](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/219) shipped the flashcard shortcut guard for modified key combinations and IME composition, covered by isolated synthetic Playwright fixtures. Exact-head Verify [#44032398426](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44032398426) passed 244 unit/data tests and 91 browser tests with 0 skips, plus build, smoke, accessibility, budget, artifact-integrity and fixture-isolation checks.
- Public checkpoint PR [#220](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/220) merged; its exact-head and post-merge Verify runs [#44036195142](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44036195142) and [#44037017105](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44037017105) succeeded.
- Readiness stays separate: ENGINEERING_READY=YES for validated browser and synthetic-data flows; DATA_READY=NO, PUBLICATION_READY=NO, LEARNING_READY=NO, and MONETIZATION_READY=DEFERRED. No private corpus or learner data was transferred.
- The published catalog remains empty and noindex. A PR preview and CI artifacts do not establish production deployment; merged-main production artifact and live readback remain NOT_VERIFIED.
- Continue A3 browser UX, accessibility, offline/PWA, privacy/security and performance improvements independently of the data gate. Keep A5 blocked until a current production artifact can be matched through live readback; preserve A1/A9/A12 approval gates and do not rewrite history.

---

## Latest execution checkpoint — 2026-11-17 06:57 UTC (Web PR #219 merged; cross-repository gates rechecked)

- Reverified GitHub visibility and current main refs/tree: Webgame is PUBLIC at `3a5dcd63a734c641b0db9b4313a5188c42faaf75` / `2fd3bde68c24340c061905cd0ad97d92a2e407bc`; Alignment Engine is PRIVATE at `a03313f558b425afa2a8ca80d7cba4262e09483f` / `ad670fc37bc2929524b935d3bfb3f185a07dddba`. The public checkpoint records only the private revision and readiness gates.
- Web PR [#219](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/219) fixes flashcard keyboard shortcuts so modified key combinations and IME composition are left to the browser/input method. An isolated synthetic Playwright regression covers the behavior. It merged at main commit `3a5dcd63a734c641b0db9b4313a5188c42faaf75`.
- Exact-head Verify [#44032398426](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44032398426) passed: 244/244 unit/data tests and 91/91 Playwright tests, 0 skipped; build, smoke, axe, budgets, committed-dist drift, artifact integrity and synthetic-fixture isolation passed. Twelve Lighthouse profiles passed with Accessibility 100 throughout, mobile Performance 97–99 and desktop Performance 100. The verified CI artifact was 118,345 bytes with archive SHA-256 `d3c08060622b781d820d47f4301c5b99d989ea4b0570f8b50c83ed899e27bfba`.
- Cloudflare Workers Builds reported a successful PR preview for head `070eff359aaf0006b3cd217c2ecc622ac691c3db` (build `7d30fe9e-6241-4a15-9a6d-35723447b13c`). This is preview evidence only. Available live reads of the homepage and `/flashcards/` were inaccessible, so merged-main production deployment and served-artifact identity remain NOT_VERIFIED; keep A5 `blocked_external`.
- Production content remains empty/noindex (0 published learning items); synthetic fixtures stay test-only. No private linguistic data was transferred. Readiness: ENGINEERING_READY=YES for this verified code slice; DATA_READY=NO, PUBLICATION_READY=NO, LEARNING_READY=NO, MONETIZATION_READY=DEFERRED.
- The private Engine checkpoint is current at the revision above; aggregate DATA_READY and PUBLICATION_READY remain NO. No private source details are copied into this repository.
- Resume with the next independent A3 browser UX/lesson-flow task using isolated synthetic fixtures, while keeping production data empty/noindex and the adapter fail-closed. Keep A5 blocked until main deployment and a live artifact readback can be matched.

---

## Latest execution checkpoint — 2026-11-17 05:56 UTC (Web PR #217 merged; cross-repo gates rechecked)

- PUBLIC Webgame main is `2ca1f0a3200434620b54a9c76f2d511b823ff195` / tree `146a43de4d83dc7f7c9909e0731b287409148899`; PRIVATE Alignment Engine main is `83da066a3d49e6b91ae5bbe31a8307d4cfb1e995` / tree `282b56a36004ce3e5f296738acc3bc052516de22`. Repository visibility was reverified. Public documentation records only the private revision and aggregate readiness, with no private source details.
- Web PR [#217](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/217) fixes daily practice so a normalized Batak prompt is not repeated with conflicting Indonesian meanings; a synthetic regression covers competing senses. The published catalog remains empty/noindex.
- Exact-head Verify [#44022422887](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/44022422887) passed 244 unit/data tests, 90 browser tests, smoke, committed-dist drift, budgets, artifact integrity, fixture isolation, and 12 Lighthouse profiles. Accessibility was 100 on every profile; mobile Performance 96–99 and desktop Performance 100.
- Cloudflare Workers Builds reported success for the PR preview [#133834602547](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/133834602547). Merged-main production deployment and live readback remain NOT_VERIFIED; provider preview success is not production verification.
- Readiness: ENGINEERING_READY=YES for this website change; DATA_READY=NO, PUBLICATION_READY=NO, LEARNING_READY=NO, MONETIZATION_READY=DEFERRED. No private linguistic content was transferred. Synthetic fixtures remain isolated to tests; public learning data remains empty/noindex.
- Continue website UX, lesson-flow, PWA, accessibility, performance, and security work independently of corpus progress. Keep the upstream adapter fail-closed and public content empty until rights and quality gates clear.

---
## Latest execution checkpoint — 2026-11-16 01:03 UTC (Web PR #210 and Engine PR #278 verified)

- Reverified repository visibility and cross-repository refs: Webgame is PUBLIC at main `aeda5750179cc76032ef40c1d2aed87ad9aa21a4` / tree `49bbaf3a7d7ee175412c136116e241cf1819dc4f`; Alignment Engine is PRIVATE at main `e0d4f847a0bf6c3aa6a483972a81c9af93cd6783` / tree `32c93f1699186df3dce4cbc88242fd2d01c0a5e9`. No private linguistic content was transferred to Webgame.
- Webgame PR [#210](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/210) merged with the 320px flashcard touch regression. Post-main Verify [#43781849726](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43781849726) passed 243/243 unit/data tests and 89/89 browser tests (0 skipped), build/smoke, performance budget, committed-dist drift, artifact integrity, and synthetic-fixture isolation. All 12 Lighthouse profiles passed: Accessibility 100, mobile Performance 97–100, desktop 100. Public dist artifact: 118,155 bytes, SHA-256 `bdfafec3c97159636049906c37221da0ded87da81da263bea409200626c6142c`.
- Production catalog remains empty/noindex and test fixtures remain synthetic-only. Cloudflare reported a successful PR preview for #210 head `37c8b670`; merged-main deployment and live Pages readback remain NOT_VERIFIED. Keep A5 `blocked_external`.
- PRIVATE Engine PR [#278](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/278) merged at `e0d4f847a0bf6c3aa6a483972a81c9af93cd6783`. Exact-head Verify [#43783226576](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43783226576) and post-main Verify [#43783341702](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43783341702) passed 26 contract and 119 isolated discovery tests. B24 remains 142 metadata-only rows (116 candidates, 26 scope checks); processing permissions are UNVERIFIED and public transfer blocked for all 142. Source/item/evidence/lesson templates have zero rows, with zero learner or game-eligible records. `latest.json` remains B23 / DEGRADED / next B24; B17–B23 were not replayed. No source details are included here.
- Readiness remains separate: ENGINEERING_READY=YES for verified browser and registry engineering; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Continue A3 browser UX and DATA-138 official non-Bible metadata discovery plus DATA-024 rights/approved-storage checks independently. Preserve historical public Git refs; do not rewrite history without authorization.

## Latest execution checkpoint — 2026-11-15 12:04 UTC (Webgame PR #207 and Engine DATA-137 merged; post-main verification passed)

- Reverified visibility and Git refs: Webgame is PUBLIC at main `16002e3c248653194390a5bcfc9fb0013cf99059` / tree `b701cc269307b1250e8483a9948ebd3542dfa958`; Alignment Engine is PRIVATE at main `c765a366128699753393885cd2954b99f40054c` / tree `a4105dfbb80dd0768ef5c04cd473952a472bb9a9`. No private source details or linguistic records were transferred into Webgame.
- Webgame PR [#207](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/207) fixes progress backup downloads by attaching the link before click and delaying object URL cleanup. Its synthetic browser regression checks the downloaded filename, normalized/sanitized payload, and delayed cleanup. It merged from expected head `7e72ce427cd74221e27169582752a0fbd7d744c6` as `16002e3c248653194390a5bcfc9fb0013cf99059`; exact-head Verify [#43711072463](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43711072463) and post-main Verify [#43711444795](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43711444795) passed.
- Post-main CI passed 243/243 unit/data tests, 88/88 browser tests, smoke, performance budget, committed-dist drift, production artifact integrity, and synthetic-fixture isolation; 0 skipped. All 12 Lighthouse route/device audits passed: mobile Performance 97–99, desktop Performance 100, Accessibility 100. Main artifact `verified-public-site-dist-43711444795` is 118,155 bytes; archive SHA-256 `82d19982073be17c83369bf508b0af7207d4995795c9173b8e68ba05b42c8e36`.
- Site checks report 0 published learning items, words, genuine phrases, sentences, or warnings. Production pools remain empty/noindex and test fixtures isolated. Cloudflare’s bot reported a successful build for PR head `7e72ce42`; this is not direct verification of the artifact served from merged main. Direct Pages readback was inaccessible through the web reader and no connected browser session was available. Keep A5 `blocked_external`.
- PRIVATE Engine DATA-137 PR [#276](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/276) added one conservative metadata-only scope check. It merged from expected head `1026a0bdf8e5a4248a60f56a1ec4f1f3d1353221`; exact-head Verify [#43711333500](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43711333500) and post-main Verify [#43711543940](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43711543940) passed (26 contract tests + 119 isolated discovery tests). B24 now has 142 metadata-only rows (116 candidates + 26 scope checks); processing permissions and approved storage remain UNVERIFIED, outward transfer is blocked for all 142, and there are no learner/evidence/lesson/game-eligible rows. `latest.json` remains B23 / DEGRADED / next B24. No private source details are copied here.
- Readiness remains separate: ENGINEERING_READY=YES for the verified browser build; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Historical public Git refs remain approval-gated; no history rewrite or `PROGRESS_LOG.md` edit was performed.
- Resume with the next independent A3 responsive/accessibility/game-flow task using isolated synthetic fixtures. Continue Engine discovery and rights/storage checks independently. Keep production content empty/noindex and A5 blocked until a supported direct readback can be matched to a current main artifact.

---

## Latest execution checkpoint — 2026-11-15 11:24 UTC (PR #205 merged; post-merge Verify passed)

- Reverified repository visibility and refs: PUBLIC Webgame main is `1694d14ca58d63ab0224438ac3b42689114b40f9` / tree `9c901f8163983afa9ded9071c3ab2a33af5ec8b7`; PRIVATE Alignment Engine main is `53ac591e65ca2225fd68e0ac2e62b2f84c5a0407` / tree `3c145b974155dc968723bb5fe19c238fb8ea33f9`. No private source metadata, linguistic records, or text were transferred.
- Webgame PR [#205](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/205) bounds imported correct answers by imported total answers, preventing impossible accuracy above 100%; it adds a regression test and rebuilds committed dist. It merged from expected head `b98ca9fe8a64aca4e1c4f680d51e225cc424c100` as `1694d14ca58d63ab0224438ac3b42689114b40f9`. Exact-head Verify [#43706984841](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43706984841) and post-main Verify [#43707481250](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43707481250) passed.
- Post-main verification passed 243/243 unit/data tests (0 skipped), 87/87 browser tests, smoke, performance budget, committed-dist drift, artifact integrity, and synthetic-fixture isolation. All 12 Lighthouse audits passed: mobile Performance 97–99, desktop Performance 100, Accessibility 100 on every route/profile. Main artifact `verified-public-site-dist-43707481250` is 118,129 bytes; archive SHA-256 `7c452314dfdd8c6183cff5116e5fb122e1eb9c41b37fd0f855e9d5af516e0b92`.
- Main CI site check reports 0 published learning items, 0 words, 0 genuine phrases, 0 sentences, and 0 warnings; published pools remain empty/noindex and synthetic fixtures remain test-only. Cloudflare’s bot reported successful build status for PR head `b98ca9fe`; this does not verify the artifact served from merged main. Direct readback of the configured Pages hostname was attempted and the available reader returned inaccessible. Keep A5 `blocked_external`.
- PRIVATE Engine PR [#274](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/274) added one metadata-only DATA-136 scope check and merged from expected head `adefcfb63be7b510458db9458948183b434b9cf2`. Exact-head Verify [#43708457094](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43708457094) and post-main Verify [#43708645285](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43708645285) passed (26 contract tests + 118 discovery tests). B24 has 141 metadata-only rows: 116 candidates and 25 scope checks. Processing permissions remain UNVERIFIED and outward transfer is blocked for all 141; no learner, evidence, lesson, or game-eligible rows are established. `latest.json` remains B23 / DEGRADED / next B24. No private source details are copied here.
- Readiness remains separate: ENGINEERING_READY=YES for the verified browser build; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Preserve empty/noindex publication and public Git history. A1/A12 historical exposure disposition remains approval-gated; no history rewrite or `PROGRESS_LOG.md` edit.
- Resume with the next independent A3 responsive/accessibility/game-flow task, including progress export/import browser coverage. Continue private discovery and source-rights/approved-storage checks independently. Keep A5 blocked until a production host can be read back and the served artifact matched to the current main build.

---

## Latest execution checkpoint — 2026-11-15 10:00 UTC (PR #203 verified; Engine DATA-125 metadata checkpoint)

- Reverified refs and visibility: PUBLIC Webgame main is `0378750c815e699ac422552cc9fe494056cb6599` / tree `046d3b58a6a7c1fa112fe5a90be31c28a36afc46`; PRIVATE Alignment Engine main is `a8dda2b3e65c4bf8849f17b21e82fadd18871f6d` / tree `ecc00b20c842aa4dbad6456e1c2cb2a5cb10a8d2`. No private linguistic records or source text were transferred to Webgame.
- PUBLIC PR [#202](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/202) fixed Map-backed daily-review statistics and added regression coverage. It merged as `ad43c274c421b8310b5221a9f47167cca13ecc2d`; exact-head Verify [#43697751964](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43697751964) and post-main Verify [#43698151193](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43698151193) passed.
- Checkpoint PR [#203](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/203) refreshed A3/C1/A5 and merged at `0378750c815e699ac422552cc9fe494056cb6599`. Its exact-head Verify [#43699497025](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43699497025) and post-main Verify [#43699812908](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43699812908) passed. Main verification: 242/242 unit (0 skipped), 87/87 browser, E2E smoke, performance budget, committed-dist drift, artifact integrity and synthetic isolation. Twelve Lighthouse audits passed (mobile performance 97–100, desktop 100, accessibility 100). Main artifact `verified-public-site-dist-43699812908`: 118,057 bytes; SHA-256 `69ca6e257e549c4613385284c5e321ecb03d0cd4850d87979ef32bf3d9ad8d39`.
- Published item, phrase, sentence, lesson and learning-item arrays remain empty; all six topic pools are 0/noindex. Cloudflare Workers Builds check [#132768377227](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/132768377227) succeeded for the latest main checkpoint. Direct Pages readback remains NOT_VERIFIED because the available reader cannot access the configured host; build success does not prove the artifact currently served.
- PRIVATE Engine main `a97716484660cabeeb6583c8c19168bfd90fa878` / tree `e3cf0ddfae010b9f23a6b04301cde7d7002e63b0`. Metadata-only PR [#268](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/268) merged from expected head `360ab468cd83b9219b0d5d8df6a19710e6225028`; exact-head Verify [#43700415775](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43700415775) and post-main Verify [#43700758372](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43700758372) passed, with 116 isolated discovery tests. Docs checkpoint PR [#269](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/269) merged from expected head `1c9c0771ab2699c06289a2eee63e92a04a636c14`; exact-head Verify [#43701562411](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43701562411) and post-main Verify [#43701786224](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43701786224) passed. B24 remains 139 metadata-only rows (117 candidates: 87 direct, 21 concept, 9 sentence; plus 22 scope checks); processing permissions are UNVERIFIED and outward transfer blocked for all 139. There are no assigned source families, learner/evidence/lesson records or game-eligible rows. `latest.json` remains B23 / DEGRADED / next B24; B17–B22 were not replayed. Continue metadata-only discovery and DATA-024 rights/approved-storage checks without transferring private records.
- Readiness remains distinct: ENGINEERING_READY=YES for the verified browser build; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Preserve empty/noindex publication and historical Git refs. No history rewrite or `PROGRESS_LOG.md` edit.
- Resume with the next measurable A3 responsive/accessibility/game-flow task using isolated synthetic fixtures. A5 remains blocked_external until a supported live host readback can be matched to a current main artifact. Continue Engine discovery independently.

---

## Latest execution checkpoint — 2026-11-15 09:26 UTC (PR #202 merged; main verification passed)

- Reverified visibility and refs: PUBLIC Webgame main is `ad43c274c421b8310b5221a9f47167cca13ecc2d` / tree `457023e153dfcc6a5c7c555431080068021ea9f6`; PRIVATE Alignment Engine main is `c145f21c6cc9cdbe3eef1af7f25a706b185a6380` / tree `2cf4967b0c0887a5b5fe6a188a37a86259961663`. No private linguistic records or source text were transferred to the public repository.
- PUBLIC PR [#202](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/202) fixed `buildDailyQueue` so Map-backed item statistics are read correctly alongside plain objects, with regression coverage for matching ordering. It merged from expected head `cff15557983216aa96739df65cf3a42dfd6bd2d5` as `ad43c274c421b8310b5221a9f47167cca13ecc2d`. Exact-head Verify [#43697751964](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43697751964) and post-main Verify [#43698151193](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43698151193) passed.
- Main verification passed 242/242 unit tests (0 skipped), 87/87 browser tests, E2E smoke, performance budget, committed-dist drift, artifact integrity and synthetic-fixture isolation. Twelve Lighthouse audits passed: mobile performance 97–100, desktop performance 100, accessibility 100 on all routes. Artifact `verified-public-site-dist-43698151193`: 118,057 bytes, SHA-256 `ac91b56e240de2cb787ecd2e5c99c08748219d0a1c39a2f27de7cccdf7b84fc2`.
- The merged public catalog has 0 word pairs, 0 phrases, 0 sentences, 0 learning items and 0 lessons; all six topic pools are empty and `noindex,follow`. Tests use isolated synthetic fixtures only. Cloudflare Workers Builds check [#132763280924](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/132763280924) succeeded for this main commit. Direct Pages readback remains NOT_VERIFIED because the available reader could not access the configured host; provider/build success does not identify the content currently served.
- Engine remains PRIVATE at main `0e5038a06f4d9ddf9ccad7006ecaa0dd441e5e69` / tree `85886084037c718dd68ad7e51393a7098624beee`. Checkpoint PR [#265](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/265) exact-head Verify [#43698032772](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43698032772) and post-main Verify [#43698141336](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43698141336) passed. PRIVATE PR [#266](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/266) merged from expected head `b0ab7725c0dc1496d2f248d0de73217698591173`; exact-head Verify [#43698892374](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43698892374) and post-main Verify [#43699063420](https://github.com/drewsebastians/batak-indo-alignment-engine/actions/runs/43699063420) passed, with 116 isolated synthetic discovery tests. B24 now has 139 metadata-only rows (117 candidates: 87 direct, 21 concept, 9 sentence; plus 22 scope checks); processing permissions are UNVERIFIED and outward transfer is blocked for all 139. No source families, learner/evidence/lesson records or game-eligible rows. `latest.json` remains B23 / DEGRADED / next B24; B17–B22 were not replayed. Continue DATA-125 discovery and DATA-024 rights/approved-storage checks without transferring private records.
- Readiness remains separate: ENGINEERING_READY=YES for this verified website build; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Preserve empty/noindex publication and historical Git refs. No history rewrite or `PROGRESS_LOG.md` edit.
- Resume with the next measurable A3 responsive/accessibility/game-flow task using isolated synthetic fixtures. A5 remains blocked_external until a supported live host readback can be matched to a current main artifact. Continue Engine discovery independently.

---

## Latest execution checkpoint — 2026-11-15 08:21 UTC (PR #200 keyboard coverage merged; DATA-130 metadata-only)

- Reverified visibility and refs before this docs batch: Webgame is PUBLIC at main f5c4e5c254602efc7af177aab1cf764d1101e2ab / tree 4b1a35688cb2258a028dfdb5a08d4e660b3ed598; Alignment Engine is PRIVATE at main 7b1acad2b892582665672b98fe1191cd540ce2ec / tree 0113814593b311687553df9e6b22a9344e66e33f. No private language records were transferred to the public repository.
- PUBLIC PR [#199](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/199) fixed quiz numeric shortcuts so modifiers, IME composition, prehandled events, and editable controls are respected. It merged from expected head 04f007d527bbd8d85fddccbd853d8ae79e546670. Exact-head Verify #43599610560 and post-main Verify #43600042876 passed. PR [#200](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/200) expanded isolated browser regression coverage for Alt/Meta/Shift, IME, already-prevented events, and contenteditable; it merged from expected head 62aa6aa50f236b9317dbfd2a51725c5dc5145854. Exact-head Verify #43601800722 and post-main Verify #43692935303 passed.
- Latest full verification: 241/241 unit tests (0 skipped), 87 browser tests, performance budget and E2E smoke passed; committed-dist drift, Lighthouse, artifact integrity and synthetic isolation gates passed. Twelve Lighthouse route/device audits scored 97–100 performance and 100 accessibility. Main artifact verified-public-site-dist-43692935303: 118,037 bytes, SHA-256 0055946ce78db4bd7ebfba00676cde2e5660ef700f4eb449af19b9d917181caa. The earlier post-main artifact for PR #199 was downloaded and independently scanned: all published item/lesson arrays empty, six topics zero-pool/noindex, no test fixture files or SYNTHETIC_TEST_ONLY marker. PR #200 changes tests only.
- Cloudflare’s bot reported success for PR head 04f007d5. Direct production readback remains NOT_VERIFIED: web reader could not fetch the pages.dev hostname and no connected browser surface was available. CI/provider state does not prove the current served artifact.
- Engine PRIVATE main is 7b1acad2b892582665672b98fe1191cd540ce2ec / tree 0113814593b311687553df9e6b22a9344e66e33f. PR #260 (DATA-130) merged from expected head f7b9d67804e2599b7d89b1c174a56de17add940d; exact-head #43601496554 and post-main #43601649927 passed. Docs-only PR #261 merged at this main from expected head c0ead33c3c24f2f1bd974dbd9df9c8b97bd8c7fe; exact-head #43693679397 and post-main #43693801731 passed, with no readiness/data change. B24 now has 138 metadata-only rows: 116 candidates (87 direct, 21 concept, 8 sentence) and 22 scope checks; 0 duplicate URLs, assigned families, learner/evidence/lesson/game-ready rows. All 138 remain processing-permission UNVERIFIED and outward-transfer blocked. The new Toba OPAC adjunct is bibliographic metadata only; source text was not accessed. latest.json remains B23 / DEGRADED / next B24; B17–B22 were not replayed.
- Readiness remains distinct: ENGINEERING_READY=YES for the verified public build and isolated test suite; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Historical public Git refs remain preserved; no history rewrite or PROGRESS_LOG.md edit was performed.
- Resume with next independent Webgame mobile/accessibility/game-flow work and Engine DATA-125 discovery plus DATA-024 rights/storage checks. Keep publication empty/noindex until separate quality, rights, and publication gates pass. Keep A5 blocked until live host readback can be matched to a current main artifact.

---

## Latest execution checkpoint — 2026-11-14 12:18 UTC (PR #197 and post-merge verification confirmed)

- Reverified that Webgame is PUBLIC. At this checkpoint, main is `e510f811b594924e48a4d572f99cd4916ba2ee8f` / tree `34f1c367441c47599613864abcdfc7693c335ec6`; the checkpoint branch started from the same exact head. PRIVATE Alignment Engine main was rechecked at `779d5c34a5c56c979fdd48d6c836f7c29763e7ae` / tree `1c4913dae0a641dbb0e4015be24b25304ea3b8e9`. The private track remains metadata-only/rightsgated at this point; no data was transferred to this public repository.
- Docs PR [#197](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/197) merged at `e510f811b594924e48a4d572f99cd4916ba2ee8f`. Its exact-head Verify run [#43422127399](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43422127399) completed successfully on PR head `4175730cc874834d5f5f3de01d6b34343d862bbc`. Post-merge main Verify [#43586550390](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43586550390) completed successfully on the merged main commit; the verify job passed.
- Post-merge artifact verified-public-site-dist-43586550390 is 117,983 bytes, SHA-256 `80d325622aa7540bb1649bf0137ab6744cec11fc49f9af3d84d3b9365f618839`. Lighthouse artifact digest: `b7d4fbbddb03a2da1902493692c617caf61921b8be035b6c21d1b4758f259e33`. The run verifies the main build and artifact checks; the artifact is not proof of what a live hostname serves.
- Earlier product PR [#194](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/194) release checks passed 241/241 unit tests and 86/86 browser tests (0 skipped), smoke, axe, performance budget, artifact integrity, synthetic-fixture isolation and 12 Lighthouse route/device audits. The public catalog remains empty/noindex with zero published learning items; synthetic fixtures are test-only.
- Cloudflare reported a successful deployment for PR #197 head 4175730 (Nov 13). A direct readback of https://webgame-bataktoba-indo.pages.dev/ was attempted at this checkpoint, but the available reader reported the URL inaccessible. Live production route and served content therefore remain NOT_VERIFIED; provider status and CI artifacts do not establish live artifact identity.
- Readiness remains separate: ENGINEERING_READY=YES for the verified engineering and release pipeline; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. No real linguistic content is being published. A1 remains approval-gated; no history rewrite and no PROGRESS_LOG.md edit.
- Resume with the next independent A3 responsive/accessibility/browser-flow priority using isolated synthetic fixtures. Keep A5 blocked_external until a confirmed production hostname can be read back and matched to the current main artifact. Continue Engine discovery and rights work independently.

## Latest execution checkpoint — 2026-11-13 11:58 UTC (PR #196 merged; post-merge verification passed)

- Reverified PUBLIC Webgame main at `b72f4bae7e88b4af750779aed868db399eb522af` / tree `9c06c96b6d52c5c65f0934ef2deadecace90bfa8`. Alignment Engine remains PRIVATE at `e2d8281ed833ce7a27f4ea82ee3a4944edb6c68e` / tree `356634b7aa00bf6e70538733c82764eb71665f81`; no Engine source content was transferred.
- Product PR [#194](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/194) added current-page navigation accessibility and route regressions. Docs checkpoints [#195](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/195) and [#196](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/196) are merged. PR #196 exact-head Verify [#43419964153](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43419964153) and post-merge main Verify [#43420814150](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43420814150) succeeded. The main job passed full verification, committed-dist drift, and public artifact upload.
- Main artifact `verified-public-site-dist-43420814150` is 117,983 bytes (archive SHA-256 `bc4839522943b25a6b579442a6ad18cda91ada8db9ec9bc98662a213537e9fd0`), tied to the verified main commit. PR #194 release verification passed 241/241 unit and 86/86 browser tests (0 skipped), smoke, axe, performance budget, artifact integrity, synthetic-fixture isolation, and 12 Lighthouse route/device audits; published catalog remains empty with zero warnings.
- Cloudflare reported a successful deployment for the earlier PR head `973a4e9`. Direct readback of the expected pages.dev route remains NOT_VERIFIED because the web reader cannot access it; provider status and CI artifacts do not identify the live-served content.
- Public catalog remains empty/noindex; synthetic fixtures remain test-only. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A1 remains approval-gated; no history rewrite and no `PROGRESS_LOG.md` edit.
- Resume with the next independent A3 responsive/keyboard flow gap and keep A5 `blocked_external` until the production hostname and served assets can be read back and matched. Continue private Engine discovery and rights work independently.

## Latest execution checkpoint — 2026-11-13 11:45 UTC (PR #195 merged; post-merge main Verify completed)

- Reverified PUBLIC Webgame main at `75fb5dc98ca25b962e8fc1d6ec195bd56f4763eb` / tree `fec8d37ace3e9e1234933004f2dd3f2ff98e96cd`. PRIVATE Alignment Engine main is `e2d8281ed833ce7a27f4ea82ee3a4944edb6c68e` / tree `356634b7aa00bf6e70538733c82764eb71665f81`; no private Engine content moved to Webgame.
- Product PR [#194](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/194) merged as `afd19f38820bc4d84a30c28002097bbf37e945df`. It marks the current top-level navigation link with `aria-current="page"` and adds route-level browser regression coverage. Exact-head Verify [#43413123930](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43413123930) and main Verify [#43415038919](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43415038919) passed.
- Docs checkpoint PR [#195](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/195) merged as `75fb5dc98ca25b962e8fc1d6ec195bd56f4763eb`. Its exact-head Verify [#43416481620](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43416481620) and post-merge main Verify [#43418795474](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43418795474) both passed, including full verification, committed-dist drift, and public-artifact upload. Main artifact `verified-public-site-dist-43418795474` is 117,983 bytes; artifact archive SHA-256 `b4d0814647e8fa1e0a8947eed8ea22d5d88ba12d7977af5439f6e9fc77e571c2`.
- PR #194 local release verification passed 241/241 unit and 86/86 browser tests (0 skipped), smoke, axe, performance budget, committed-dist drift, artifact integrity, synthetic-fixture isolation, and 12 Lighthouse route/device audits. The release check reported zero published learning items and zero warnings. The public catalog remains empty and noindex; synthetic fixtures remain test-only.
- Cloudflare's bot reported successful deployment for PR head `973a4e9`. The expected pages.dev route is still inaccessible through the web reader, so the served live route/content remains NOT_VERIFIED. CI artifact and provider status verify technical build results, not live-route identity.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A1 remains approval-gated; no history rewrite or `PROGRESS_LOG.md` edit.
- Resume with the next independent A3 responsive/keyboard game-flow gap. Keep A5 `blocked_external` until a confirmed production hostname can be read back and matched to the current main artifact; continue private Engine discovery and rights work independently.

## Latest execution checkpoint — 2026-11-13 11:18 UTC (PR #194 merged; primary navigation announces the current page)

- Reverified PUBLIC Webgame main at `afd19f38820bc4d84a30c28002097bbf37e945df` / tree `927ade3b583aba0397d6ce204d84e9894e72cf64`. Alignment Engine remains PRIVATE at `e6b69620af87351b8aa5d68bc54ecf441fa70580` / tree `0793668de8150cbc1554600420b57052f94fbaca`; no private Engine material moved to Webgame.
- Webgame PR [#194](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/194) merged as `afd19f38820bc4d84a30c28002097bbf37e945df`. The primary navigation now sets `aria-current="page"` for the matching top-level route, leaves topic lessons unmarked, and has browser regressions for all main routes.
- Exact-head Verify [#43413123930](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43413123930) and merged-main Verify [#43415038919](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43415038919) succeeded. Local release verification passed 241/241 unit tests and 86/86 browser tests (0 skipped), smoke, axe, performance budget, committed-dist drift, artifact integrity, synthetic-fixture isolation, and all 12 Lighthouse route/device audits. The release check reported zero published learning items and zero warnings.
- Main run uploaded `verified-public-site-dist-43415038919` (117,983 bytes; artifact archive SHA-256 `fd5cb03b1db774c132329cdb04c89ad3a06d06c781da1f495ff33a3689ce209b`). The artifact is tied to the merged main commit. Cloudflare's bot reported successful deployment for PR head `973a4e9`; this is provider status for that PR commit, not a direct live-route readback.
- Direct readback of the expected pages.dev URL is still NOT_VERIFIED: the web reader reports the route is inaccessible. Keep A5 `blocked_external` until the production hostname serves HTML/assets that can be matched to the main artifact. Do not claim production content is verified.
- The public catalog remains empty and noindex; synthetic fixtures remain test-only. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- No historical public Git refs were rewritten. A1 remains approval-gated; do not modify `PROGRESS_LOG.md` while that gate is unresolved.
- Resume with the next independent A3 browser-flow/accessibility priority, retry direct live readback only through a supported hostname, and continue private metadata/rights work independently in the Engine.

## Latest execution checkpoint — 2026-11-13 09:50 UTC (PR #192 merged; dictionary disclosure accessible)

- Reverified PUBLIC Webgame main at `daeeaff5d78b91b41bd12f21c4605a2e5f754d55` / tree `5155813a2b6cd64380a2e2a7fe03216f63e4e524`. PRIVATE Alignment Engine main was `a938d6a58f5a5067aa016a70af427b7f5c9bba8f` at this checkpoint; private PR [#252](https://github.com/drewsebastians/batak-indo-alignment-engine/pull/252) adds one rights-gated, metadata-only B24 record. Its exact-head CI is running as run `43404502700`; no Engine data has moved to Webgame.
- Webgame PR [#192](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/192) merged at `daeeaff5d78b91b41bd12f21c4605a2e5f754d55`. Dictionary results now use a native disclosure button, preserve keyboard focus during rerender, and keep action buttons as separate controls. Added isolated synthetic browser checks for keyboard activation, focus restoration, axe, 44px targets, and no horizontal overflow at 320px.
- Exact-head Verify [#43398893946](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43398893946) and post-merge main Verify [#43399961053](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43399961053) both succeeded. Local verification recorded 241/241 unit and 85/85 Playwright browser tests (0 skipped); smoke, axe, Lighthouse, performance budget, artifact integrity, synthetic-fixture isolation, and committed-dist drift gates passed.
- Main run uploaded `verified-public-site-dist-43399961053`, 117,853 bytes, SHA-256 `63f91af76e505cab172413ecd0d4f320782a3833174933b653abf4e3150956b5`. All 12 Lighthouse route/device audits passed; dictionary scored performance 99 mobile / 100 desktop and accessibility 100 on both. The published catalog remains empty; test-only synthetic language records remain isolated from production artifacts.
- Cloudflare's bot reported a successful build/deployment for PR commit `cfa0f3b`. A direct production readback is still NOT_VERIFIED: the expected `webgame-bataktoba-indo.pages.dev` URL was inaccessible through the web reader, no browser surface was available, and a read-only network request returned a DNS “no such host” error. The artifact and provider status verify technical build results, not the content served at a live route.
- A5 remains `blocked_external`; A1/A9/A12 remain approval-gated. No history rewrite or destructive ref operation was done. The requested live artifact identity still requires a confirmed hostname and direct readback.
- Readiness: ENGINEERING_READY=YES for the merged dictionary work and verified CI artifact; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Resume: check Engine PR #252 exact-head CI and its rights-gated metadata change; continue the next independent A3 mobile/desktop lesson-flow priority; keep A5 blocked until live route contents can be checked directly. `PROGRESS_LOG.md` remains unchanged while queue item A1's approval gate is open.

## Latest execution checkpoint — 2026-11-13 07:56 UTC (PR #190 merged; A3 continues)

- Webgame is PUBLIC. Current main HEAD is `50bb4549eb98d7b79c7ba69055f704e8c7e9de42` after PR #190. The GitHub connector returns commit SHA but not the associated tree object SHA, so this checkpoint records the verified head only.
- PR [#190](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/190) adds 44px touch-target assertions to the isolated synthetic 320px due-flashcard review. It measures mobile navigation, deck/topic filters, shuffle, card flip, and review/navigation controls. It changes tests only; the published catalog and production behavior are unchanged.
- Exact-head Verify [#43380226941](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43380226941) passed 241/241 unit tests and 84/84 Playwright tests (0 skipped), build/smoke/performance/dist-drift/artifact checks, and 12 Lighthouse audits. Accessibility scored 100 on all routes; mobile performance ranged 97–100 and desktop was 100.
- Cloudflare PR preview build `4e5195f1-d45b-485f-a694-0796e54d2ef5` succeeded for PR head `ffbc8e5b`. A Cloudflare production build for merged main `50bb4549` is not verified. A direct live readback was attempted but browser access was unavailable; do not claim the served production artifact was inspected.
- Production catalog remains empty/noindex; synthetic fixture data remains isolated from public artifacts; no private Engine source metadata or learner data was copied here. Issue #2's synthetic-adapter acceptance is closed; A3 responsive accessibility and browser engineering remain active. A5 remains `blocked_external`; A1/A9/A12 stay approval-gated with no Git-history rewrite.
- Readiness: `ENGINEERING_READY=YES` for the validated browser test batch; `DATA_READY=NO`; `PUBLICATION_READY=NO`; `LEARNING_READY=NO`; `MONETIZATION_READY=DEFERRED`.
- Next: continue independent responsive desktop/mobile UX, keyboard/touch, PWA/offline, privacy/security and game-flow work. Select the next measured browser gap, preserve isolated synthetic fixtures and noindex empty states, and verify production only when provider/live evidence is available.

## Latest checkpoint — 2026-11-13 06:19 UTC (PR #188 post-merge verified)

- PUBLIC main is de9722a394f529150b93cefed609fca24c329417 / tree 642109b391acef7b3f75880a3dfb66a7610dd5f2. PR #188 merged from expected head 3a4e27eeb2d19b910e7c8026dc65bceee11702e2. It adds a synthetic-only browser regression for focused-card 1/2/3 rating keys, local progress/scheduling semantics, and focus as the next card appears; no runtime or published data changed.
- Exact-head Verify #43376001221 and post-main Verify #43377158957 passed: 241/241 unit tests, 84/84 browser tests, 0 skipped; build, site/governance, smoke, performance budget, committed-dist drift and artifact upload passed. All 12 Lighthouse route/device audits passed: Accessibility 100; mobile Performance 97–99; desktop Performance 100. Exact-head Workers preview and production-main Workers build succeeded.
- Cloudflare merged-main build 3b0e8833-339c-487d-96fb-0acae2f0447d / version 28b4dddd-feea-492f-ba95-cd66135d43dd succeeded. This confirms provider build/deployment status only. Direct live-page readback was attempted and the available web reader cannot access the host; A5 remains blocked_external and served content NOT_VERIFIED.
- Public catalog remains empty/noindex (0 published items); synthetic test data and private Engine records are absent from production artifacts. A1/A9/A12 remain blocked_approval; no Git history was rewritten. Webgame issue #2 is closed; the live Data Engine issue #2 remains its separate work queue.
- Readiness: ENGINEERING_READY=YES for the keyboard-rating regression and release pipeline; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Continue A3 desktop/mobile browser work independently of the corpus.

## Latest checkpoint — 2026-11-13 05:45 UTC (PR #186 post-merge verified)

- PUBLIC GitHub main is 44eb4c5d02b551a2f509afa90e01e9745e390e6e / tree fb8c4dcfc9bfe972cf3adf4586fcb28dabb23412. PR #186 merged from expected head e0a5b51dbc6ce092ba7468a58a77fe92e20bca5d after exact-head Verify #43371041780 passed. Post-main Verify #43372080816 also passed. No open Webgame PRs remain at this checkpoint; issue #2 is closed.
- PR #185's flashcard keyboard interaction keeps Space/rating/arrow shortcuts within the focused card, declares ARIA shortcuts and gives focus-aware instructions. Its isolated synthetic browser regression passed in exact-head and post-main CI. No learner data or fixture was added to the published catalog.
- Cloudflare Workers reported successful merged-main production build 762a5b23-6aa1-4cca-b838-86855f273940, version 52c3f077-3682-473d-801a-88ccc497cdc7. This verifies provider build/deployment status. Direct live-page readback was attempted through the available web reader and is inaccessible, so A5 remains blocked_external and live delivery is NOT_VERIFIED.
- The production catalog remains empty/noindex (0 published items); synthetic test fixtures and private Alignment Engine data are absent from the public build. A1/A9/A12 history and exposure decisions remain blocked_approval; preserve Git history and continue prospective artifact containment. Do not edit PROGRESS_LOG.md while its approval gate remains unresolved.
- Readiness: ENGINEERING_READY=YES for the tested keyboard-accessibility slice; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Continue A3 desktop/mobile browser UX, testing, PWA, accessibility, privacy and security independently of the private-data blockers.

## A3 flashcard keyboard-scope checkpoint — 2026-11-13 (PR #185 post-merge verified)

- PR [#185](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/185) merged from expected head `72b9b817340265ec2b62f5d7448f5a0da257afb2`; PUBLIC `main` is `91772a49aaeaa2d7ca468242dd468e8d72717fd4` / tree `f6ed3c23fa0796b146eff5b5ba8d2491e469bab7`.
- The change scopes flashcard shortcuts to the focused card, adds `aria-keyshortcuts` and focus-aware instructions, and adds an isolated synthetic browser regression. No published or synthetic learning content changed.
- Exact-head Verify [#43368222846](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43368222846) and post-main Verify [#43369390245](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43369390245) passed; both report 241/241 unit tests, 83/83 browser tests, build, e2e smoke, performance, Lighthouse and committed-dist drift.
- The post-main Cloudflare Workers Build [#131701535446](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/131701535446) succeeded with production build `a4ea855f-5818-4bcb-a200-927bf80e1c7e`. Production catalog stays empty/noindex (0 items); fixtures, private Engine data and unpublished learning content are absent from the verified artifact.
- Live Pages readback remains NOT_VERIFIED: the web reader could not access the host and the desktop browser connection was unavailable. Provider build success confirms technical deployment only; A5 remains `blocked_external`. Readiness: `ENGINEERING_READY=YES` for this accessibility slice; `DATA_READY=NO`; `PUBLICATION_READY=NO`; `LEARNING_READY=NO`; `MONETIZATION_READY=DEFERRED`.

## A3 responsive-navigation checkpoint — 2026-11-13 (post-merge verified)

- PR [#183](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/183) merged from expected head `1de408e4cc34d979af831aca6c9ca7db660ae4b4`; PUBLIC `main` is `b95afbe2c3f02d12baf34653264ffee1d975c716` / tree `b71a9681d142f048bf362aa7fbdb410ccb68d1ad`.
- Exact-head Verify [#43354679799](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43354679799) and post-main Verify [#43355754075](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43355754075) passed. Post-main CI reports 241/241 unit tests and 82/82 browser tests, successful build, smoke, performance budget, axe, Lighthouse, artifact upload and committed-dist drift. All 12 Lighthouse route/device profiles passed (Accessibility 100; mobile Performance 97–100; desktop 100).
- The mobile menu now dismisses on outside pointer/focus, Escape returns focus to the toggle, and crossing back to desktop clears expanded state. Production catalog remains empty/noindex (0 learning items); no synthetic fixture or private Engine data is in `dist`.
- Cloudflare Workers Builds succeeded on merged `main` with provider build `8cfb70e5-9fb6-48f2-8889-95a15f890605`. This confirms provider build/deployment status; direct live Pages readback remains NOT_VERIFIED. Keep A5 `blocked_external` until live routes can be read directly.
- `ENGINEERING_READY=YES` for this responsive slice; `DATA_READY=NO`; `PUBLICATION_READY=NO`; `LEARNING_READY=NO`; `MONETIZATION_READY=DEFERRED`. Continue A3 browser/PWA/security work independently of the private data track.

## A3/C1 revocation-safe adapter checkpoint — 2026-11-13 (post-merge verified)

- PR [#181](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/181) merged from expected head `4a36b17e92ee988f0657da717c70ba51427e8e53`; PUBLIC `main` is `2711f14dcc4b0187f18a9270e332583e0db8adf7` / tree `b5e7a8b33b95ce8791eec3f37c48ac76acee15bc`.
- Exact-head Verify [#43346625392](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43346625392) and post-main Verify [#43347364976](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43347364976) passed. Both include full verification, Lighthouse, artifact upload and committed-dist drift. Cloudflare Workers Builds succeeded for main production build `da3b97f8-069a-441d-adc5-226a6837fbbb`.
- The adapter removes descendants of revoked primary/secondary evidence sources; unrelated items survive, input is immutable, and unknown rights still block release. Synthetic regressions cover those cases. The adapter is source/test-only and excluded from `dist/` until separately authorized runtime integration; artifact test enforces its absence.
- Local full verification passed: 241 unit, 81 browser, site/governance, build, performance, smoke and committed-dist drift. All 12 Lighthouse profiles passed (accessibility 100; mobile performance 95–99; desktop 98–100). Bundle budget is 181,658/196,608 JS and 16,342/49,152 CSS.
- Production catalog remains empty/noindex (0 learning items); no fixtures or Engine data are in the production artifact. Provider build is verified, but direct Pages readback of root, robots, manifest, service worker, dictionary and lesson routes remains NOT_VERIFIED because the available read-only web reader cannot access the host. A5 remains `blocked_external`.
- `ENGINEERING_READY=YES` for this safety slice; `DATA_READY=NO`; `PUBLICATION_READY=NO`; `LEARNING_READY=NO`; `MONETIZATION_READY=DEFERRED`. Continue A3/C1 browser work independently; preserve empty/noindex publication and private Engine boundaries.

## Latest checkpoint — 2026-11-12 UTC / 2026-11-12 WIB (PR #177 merged; post-main verified)

- PR #177 merged from expected head 039f499e206115a9f0b3b5ab0e2bfa7a4505731c; PUBLIC main is 69175e03b1aade0fe83c3181a017f69332251252 / tree 1ed0fc469808bda76072192dd088515b6dcb24b2.
- Exact-head Verify #43178037133 passed; post-main Verify #43178728951 passed. Cloudflare Workers Builds for the merged main also passed as check #131049554319. This verifies technical provider build/deployment status only.
- The adapter now explicitly maps all six current public topic slugs, rejects unknown upstream slugs, and blocks topic-less public release. Synthetic-only tests enforce map parity and the publication gate. Local verification passed 237 unit, 80 browser, E2E smoke, performance, drift, governance and build checks; all 12 Lighthouse profiles passed with accessibility 100 throughout (mobile performance 95–99; desktop 99–100).
- Production catalog remains empty/noindex with 0 learning items; test fixtures and internal/source material are absent from dist, and no Engine data was transferred.
- Direct live Pages readback remains NOT_VERIFIED: the web reader cannot access the Pages host, and the available browser session does not expose Chrome or IAB. A5 remains blocked_external. ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 UX/accessibility/PWA work and C1 synthetic adapter compatibility independently. Retry direct live readback only through an available supported surface; keep real-content publication gates closed.

## Latest checkpoint — 2026-11-12 UTC / 2026-11-12 WIB (PR #175 merged)

- PUBLIC `main`: `9e9fbe98b6f2fa0a7ee33632c5f77b839ed30458` / tree `1e649fd3ad5de97fb3de0fa26b28dd30de7b5ccf`; PR #175 merged from expected head `351fbe7669d1078ac6f0bee39e0e3db5aea831fa`.
- Exact-head Verify #43169061877 and post-main Verify #43169933728 passed; post-main tests: 235 unit and 80 browser, with E2E smoke, performance, drift and 12 Lighthouse profiles passing. All accessibility scores were 100; mobile performance 97–100; desktop 100.
- Cloudflare Workers Builds check #131020695666 passed. Direct production readback is unavailable, so the served artifact remains NOT_VERIFIED and A5 remains blocked_external.
- Catalog remains empty/noindex (0 items, 0 warnings); fixtures/private Engine data are not in the public artifact. ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

## Latest checkpoint — 2026-11-12 UTC / 2026-11-12 WIB (A3 progress-reset privacy)

- PUBLIC main at batch start: `838e09c586441f399ee54d42017836c78fccebc2` / tree `396325b6138bc2caec2f896e40765c60300f0ac5`; implementation commit `545ded234809126f3046cbac49024910b4499848`.
- Reset deletes the legacy progress key and corrupt backup while persisting an empty v3 payload. New unit/browser checks prove no old progress survives reload. Playwright uses four workers for stable local browser coverage.
- `npm run verify:core` passed (235 unit, smoke E2E, performance budget and 80/80 browser tests); `npm run verify:drift` passed; all 12 Lighthouse mobile/desktop profiles passed (a11y 100; mobile perf 96–99; desktop 100).
- Production catalog remains empty/noindex, zero records/warnings; no fixtures/private Engine data in `dist`. Current main's Cloudflare Workers Builds check passed, but new branch has not deployed; direct live readback remains NOT_VERIFIED and A5 stays `blocked_external`.
- ENGINEERING_READY=YES locally; exact-head Actions/merge pending; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Next: open PR, validate exact head, merge only when green, then record main/deployment checkpoint.

## Latest checkpoint — 2026-11-12 UTC / 2026-11-12 WIB (PR #173 merged; PWA cache privacy hardening)

- PUBLIC `main`: `296b88f03cb238b1e7ecfb57fdf408eb4c102f61` / tree `46642799f77caa23de7f00ef354885d6e1873d03`. PR [#173](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/173) is merged.
- Service worker does not persist query-bearing navigations or responses marked `private`/`no-store`; matching old cache entries are evicted. Runtime private/no-store responses are rejected and evicted; cache namespace and generated `dist/sw.js` are synchronized. Lighthouse route IDs are allowlisted for safe restart.
- Exact-head Verify [#43140475505](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43140475505) and post-main Verify [#43143336157](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43143336157) succeeded. Local: 234 unit tests; site/governance, build, performance budgets, E2E smoke and dist drift passed; 80/80 browser tests on the four-worker rerun; all 12 Lighthouse profiles passed (a11y 100 throughout, mobile performance 91–99, desktop 99–100).
- Cloudflare Workers Builds succeeded for production build `6f57a635-b7d4-4f52-95c2-d4b61179fcf6`, version `5b2e9fa1-f024-45df-8abe-2e1399bba1a1`. Attempted direct readback of root, robots, manifest, service worker and lesson URLs was inaccessible in this environment; served production content remains NOT_VERIFIED and A5 is `blocked_external`.
- Public learning catalog is empty/noindex (0 published records, 0 warnings); fixture markers and private Engine data are absent from `dist`. ENGINEERING_READY=YES for this engineering checkpoint; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. No history rewrite or `PROGRESS_LOG.md` edit; A1/A9 approval gates remain intact. Continue A3 and retry readback via a supported direct path.

## Latest checkpoint — 2026-11-11 UTC / 2026-11-12 WIB (PR #171 merged; dictionary filter accessibility)

- PUBLIC `main` is `505a95856f35acfe40a9caed7b6253aaeecfad95` / tree `50671a8d23561ecd02a42019fa1d4682905eb863`. PR [#171](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/171) gives dictionary filters a 44px touch target and adds an isolated synthetic browser test for touch, keyboard focus, selection and 320px overflow.
- Local validation on exact feature head `e72e39d6087f1b3d1dd7d4d8ce2f375a2f8ebbba` passed: `npm run check` (0 published items/words/phrases/sentences, 0 warnings), 232 unit tests, performance budgets (JavaScript 194,964/196,608 bytes; CSS 16,342/49,152), E2E smoke and 79 browser tests. Dist drift check passed; synthetic fixture markers are absent from public `dist/`.
- Exact-head GitHub Verify run [#43053452315](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43053452315) failed before application tests at Playwright browser system-dependency installation: Ubuntu mirror DNS resolution failed. The retry failed at the same setup step; the full verification steps were skipped. This is an infrastructure failure, not a test pass. The available post-merge status/workflow query returned no run evidence.
- The public catalog remains empty and noindex; no restricted Engine data or synthetic learning records were published. Post-merge Cloudflare production build and direct live readback of root, robots, manifest, service worker and a lesson route are NOT_VERIFIED. Keep ENGINEERING_READY=YES for this UI change; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- A3 continues with independent responsive, keyboard/touch, privacy/security and PWA work. A5 remains blocked until provider deployment and direct served-page evidence are available. No Git history rewrite or `PROGRESS_LOG.md` change was made; the separate A1/A9 approval gates remain intact.


## Latest checkpoint — 2026-11-11 14:00 UTC / 2026-11-11 21:00 WIB (PR #169 merged; 320px mobile navigation targets)

- PUBLIC main: `9a54ea2d3240bb24208e985c2d69aa4e8d246086` / tree `852964270ed699dd9425159131eca86cf93509e2`. PR [#169](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/169) raises mobile navigation targets to at least 44px and adds the 320px touch-viewport check across primary routes.
- Post-main Verify [#43031642857](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43031642857) on this exact main SHA passed: 232/232 unit tests, 78/78 Playwright tests (0 skipped), E2E smoke, fixture/publication gates, performance budget (194,964 / 196,608 JavaScript bytes), and committed-dist drift.
- All 12 Lighthouse route/profile checks passed. Accessibility was 100/100 in every profile; mobile performance was 97, 97, 97, 99, 99 and 100; desktop performance was 100 in all six routes. Verified artifact [#13860224540](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43031642857/artifacts/13860224540) is 121,455 bytes (SHA-256 `7e72e8d366dc808a7741e47b888ced70a2048d9d04d99405321afc8e619e9f0b`). Lighthouse reports are artifact [#13860814389](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/43031642857/artifacts/13860814389).
- Cloudflare Workers Builds check reports production build `a6a847b8-098d-4f23-88f6-549f0c31eacb` successful for this main SHA. This is provider build success only: direct readback of root, robots.txt, manifest, service worker and a lesson route remains NOT_VERIFIED; the available live reader cannot access the Pages host.
- CI found 0 published learning items, words, phrases or sentences and 0 warnings; synthetic fixture markers are absent from public dist. The catalog remains empty/noindex and no private Engine records were transferred.
- Readiness: ENGINEERING_READY=YES for this mobile navigation checkpoint; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A1/A9 remain approval-gated; no history rewrite or `PROGRESS_LOG.md` change was made.
- Next: continue A3 on remaining responsive, keyboard/touch, privacy/security and PWA states with isolated synthetic fixtures. Keep A5 blocked_external until the live Pages artifact can be read directly.

---

## Latest checkpoint — 2026-11-10 10:31:34 UTC / 2026-11-10 17:31 WIB (PR #167 merged; keyboard-accessible mobile navigation)

- PUBLIC main: `8e7621ba187228c4da3bd5182315b279c4ec5ff0` / tree `0af84b5cd6b180d8fc857f417e99f0f94a7cc1b5`. PR [#167](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/167) adds shared Escape-to-close navigation handling for the main, dictionary, flashcards and progress entrypoints; aria-expanded stays synchronized and focus returns to the menu toggle. The responsive browser test exercises this keyboard flow on all eight primary routes.
- Exact PR Verify [#42797899806](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42797899806) and post-main Verify [#42798608420](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42798608420) passed: 232/232 unit tests, 77/77 Playwright tests (0 skipped), E2E smoke, performance budget, fixture-isolation/publication checks and committed-dist drift.
- All 12 Lighthouse route/profile checks passed. Accessibility was 100 throughout; mobile performance was 97–100 and desktop 100. The verified post-main dist artifact [#13754854136](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42798608420/artifacts/13754854136) is 121,457 bytes (SHA-256 `d5c1a74d587db23fe4ff1a297f4a671f0c9275bd3e42b2b9d8f62efdaa51d1c5`).
- Cloudflare Workers Builds reports production build `5f74bbd9-49d7-43a9-bbc8-4278b4772e9c` successful for this main commit. This is provider technical success only: direct live-page readback remains NOT_VERIFIED; A5 stays blocked_external.
- The site check found 0 published items/words/phrases/sentences and 0 warnings; test-fixture markers are absent from public dist. No private Engine data moved to the public repository. Readiness: ENGINEERING_READY=YES for this navigation/browser checkpoint; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- A3 remains active for further responsive, keyboard/touch, privacy/security and PWA work. A1/A9 remain approval-gated: historical corpus-derived Git objects stay untouched; no history rewrite or `PROGRESS_LOG.md` edit.
- Next: continue A3 from the current main, preserve empty/noindex publication, and retry A5 only through a supported direct live-readback surface.

---

## Latest checkpoint — 2026-11-10 08:39:28 UTC / 2026-11-10 15:39 WIB (PR #165 merged; first-visit core-route offline accessibility)

- PUBLIC main: b173698833b0ded49108a99b0120914c4ca3d677 / tree 44d249b022db146706a1c355be4299eb230fd6c8. PR #165 adds first-visit offline fallback coverage and serious/critical Axe scans for /flashcards/, /progres/, /learn/sapaan/, and /learn/keluarga/.
- Exact-head Verify #42779964755 and post-main Verify #42782076001 passed 232 unit tests and 77 Playwright browser tests, with 0 failures/skips. Site governance, fixture isolation, build, smoke, committed-dist drift and performance budgets passed; the site check found 0 published learning items, words, phrases or sentences and 0 warnings.
- All 12 Lighthouse profiles passed: accessibility 100/100 throughout, mobile performance 97–100/100 and desktop performance 100/100. Main artifact #13745298538 is 121,155 bytes; Lighthouse reports #13745533655 are 1,304,129 bytes.
- Cloudflare Workers Builds succeeded for main (build 99d7fdb7-3d62-4408-81a7-8d37a039285b). This confirms provider build status only. Direct live root, manifest, robots and critical-route readback remains NOT_VERIFIED; A5 stays blocked_external.
- Production learning data remains empty/noindex and synthetic fixtures are absent from the public artifact. No private Engine content was transferred. Historical Git objects remain unchanged; no history rewrite or PROGRESS_LOG.md edit.
- Readiness: ENGINEERING_READY=YES for the tested browser/offline flows; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 across remaining keyboard/touch, responsive, privacy/security and PWA states with isolated fixtures. Keep A5 blocked until a supported live readback can verify the served pages.

---

## Latest checkpoint — 2026-11-10 07:48 UTC / 14:48 WIB (A3 first-visit lesson offline accessibility merged; post-main checks passed)

- PUBLIC main: `53809ffc97013924dd2977dacccd4d78b594ed33` / tree `4a6de6b6452b7a37f409c53f66913db39a72d970`. PR [#163](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/163) adds a real-service-worker browser check and serious/critical Axe scan for the first-visit offline fallback on `/learn/angka/`, complementing the dictionary and games fallback scans.
- Exact-head Verify [#42776384728](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42776384728) and post-main Verify [#42777162766](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42777162766) passed 232 unit tests and 76 browser tests, with 0 failures/skips; smoke, site governance, fixture isolation, committed-dist drift and performance-budget checks passed. The site check reported 0 published learning items, words, phrases or sentences.
- All 12 Lighthouse profiles passed: accessibility 100/100 throughout; mobile performance 96–99/100; desktop 100/100. Mobile scores: home 97, angka 97, games 96, flashcards 99, dictionary 99, progress 99. Verified main artifact [#13744995217](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42777162766/artifacts/13744995217) is 121,155 bytes (SHA-256 `e11704e1e5c9cfeaae7fa6a3f7169cd70d964e5f7a3201768ed1e46f24097e38`); Lighthouse reports [#13743914093](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42777162766/artifacts/13743914093) are 1,291,071 bytes.
- Cloudflare Workers Builds main check succeeded for this commit (build `c437a2d0-d069-459f-b61d-86704b803655`). This confirms provider build status; direct live root/manifest/robots/critical-route readback remains NOT_VERIFIED and A5 remains `blocked_external`.
- Production data remains empty/noindex and synthetic fixtures are absent from the artifact. No private Engine data was transferred. Historical Git objects remain unchanged; no history rewrite or `PROGRESS_LOG.md` edit.
- Readiness: ENGINEERING_READY=YES for tested offline fallback/browser flows; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 through remaining service-worker routes, responsive keyboard/touch interaction states, privacy/security and PWA coverage using isolated synthetic fixtures. Keep published catalog empty/noindex. Retry A5 only through a supported live browser/network readback; do not infer live content from CI artifacts or provider builds.

## Latest checkpoint — 2026-11-10 07:21 UTC / 14:21 WIB (A3 offline fallback accessibility merged; main verification passed)

- PUBLIC main: `35e900dcb1963e8afc830d31a751a978afca97e9` / tree `3e5279b5c40b184d77c54a6b70dfe7fc6e4ecaa2`. PR [#160](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/160) added Axe coverage for the first-visit offline dictionary fallback; [#161](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/161) added the corresponding `/games/` fallback scan. Exact-head Verify [#42772243676](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42772243676) and post-main Verify [#42772826748](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42772826748) passed.
- Post-main run passed 232 unit tests and 75 Playwright browser tests, with 0 failures and 0 skips; smoke, site governance, fixture-isolation, committed-dist drift, and performance-budget gates passed. The site check reported 0 published items, words, genuine phrases, or sentences.
- All 12 Lighthouse profiles passed: accessibility 100/100 throughout; mobile performance 97–100/100; desktop 100/100. Mobile scores: home 97, angka 97, games 97, flashcards 99, dictionary 99, progress 100. Verified site artifact [#13743285138](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42772826748/artifacts/13743285138) is 121,155 bytes (SHA-256 `090f3c3869a93418a20e53f4588686db603b5632508311dd42bd24dda57ffaf1`); Lighthouse report artifact [#13742557992](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42772826748/artifacts/13742557992) is 1,291,565 bytes.
- Cloudflare Workers Builds main check completed successfully for this commit (build `c597270e-9eda-41e9-a382-209464daa53c`). This is provider build evidence. Direct live root, manifest, robots, and critical-route readback remain NOT_VERIFIED; A5 remains `blocked_external`.
- Published data remains empty/noindex and synthetic fixtures are absent from the public artifact. No private Engine data was transferred. Historical Git objects remain unchanged; no history rewrite or `PROGRESS_LOG.md` edit.
- Readiness: ENGINEERING_READY=YES for these tested offline fallback and browser flows; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 through remaining interactive states and responsive keyboard/touch, offline, privacy/security coverage using isolated synthetic fixtures. Keep the published catalog empty/noindex. Retry A5 only when a supported client can read the live deployment; do not infer live content from a build or CI artifact.

## Latest checkpoint — 2026-11-10 05:48 UTC / 12:48 WIB (PR #156 merged and post-main Verify passed)

- PUBLIC main: 79c9283b7bec42f1c986143de0faf87e9e94bb7d / tree ba9ec9bd51bb5f2e0afac9b66a59d90ad991c189. PR [#155](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/155) added synthetic Axe scans after quiz wrong-answer feedback, quiz summary and mistake-review summary. PR [#156](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/156) added Axe scans for the Memory game board and keyboard-selected card, with focus/pressed-state assertions.
- Exact-head Verify #42759824285 and post-main Verify #42760997193 passed for PR #155. Exact-head Verify [#42762034672](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42762034672) and post-main Verify [#42763579131](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42763579131) passed for PR #156. The latest browser suite has 75 passed and 0 skipped; unit, build, smoke, governance, fixture-isolation, dist-drift and release checks passed.
- All 12 Lighthouse profiles passed: accessibility 100/100 throughout, mobile performance 97–100/100, desktop performance 100/100. Verified main artifact [#13739355819](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42763579131/artifacts/13739355819) is 121,155 bytes.
- Site and governance checks report 0 published items, words, genuine phrases and sentences. Synthetic fixtures are absent from public output. The catalog remains empty/noindex and no private Engine content has moved to this repository.
- Main production deployment and live root/manifest/critical-route readback remain NOT_VERIFIED; A5 stays blocked_external. A CI artifact is not live deployment proof.
- Readiness: ENGINEERING_READY=YES for the checked browser flows; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Historical Git objects remain unchanged; no history rewrite or PROGRESS_LOG edit.
- Next: continue A3 across remaining game states and responsive keyboard/touch, offline, privacy and security work. Keep production data empty/noindex until separate publication gates pass.

## Latest checkpoint — 2026-11-10 04:49 UTC / 11:49 WIB (A3 lesson feedback/review accessibility merged and verified)

- PUBLIC Webgame main is bb6037fdd8d417f93f3532ae4ac81921e6735ee8 / tree 162ce5660496a2abc995276c0e252a5c0c3d8f59. PR [#153](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/153) adds serious/critical Axe scans after synthetic wrong/correct lesson feedback, during mistake review, and at lesson summary.
- Exact-head Verify [#42756530178](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42756530178) and post-merge main Verify [#42757505048](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42757505048) passed 232 unit tests and 74 Playwright tests, 0 failures/skips. Smoke, governance, fixture isolation, dist drift and performance budgets passed.
- All 12 Lighthouse profiles passed: accessibility 100 throughout; mobile performance 96–99; desktop performance 100. Verified public-site artifact [#13736890072](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42757505048/artifacts/13736890072) is 121,155 bytes (archive SHA-256 c53d4620d939bec9ffc6a7601867edd2431e9d0e217a1c68ec499adea766c08b).
- Site and governance checks confirm 0 published learning items, words, genuine phrases or sentences; synthetic fixtures remain isolated. Published catalog remains empty/noindex and no Engine/private material was transferred.
- Cloudflare PR build 40d4548f-f93a-4ce7-83fa-e2ab43e6b603 succeeded for PR head 72eddd80. This is provider build evidence only. Main production deployment and live root/critical-route readback remain NOT_VERIFIED; A5 stays blocked_external.
- A1/A9 remain approval-gated. No history rewrite or PROGRESS_LOG.md edit was made. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue independent synthetic lesson/game work for accessibility, responsive keyboard/touch, PWA/offline and security; preserve empty/noindex production data.

## Latest checkpoint — 2026-11-10 04:11 UTC / 11:11 WIB (A3 flashcard accessibility states; PR #151 merged)

- PUBLIC Webgame remains PUBLIC. Main is 127658d6204261d81424ede7464ac7633b923166 / tree 10f54ee4b19b495f1679cc59da4eb2d01e27a925. PR [#151](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/151) adds serious/critical axe checks after a keyboard flip and after a correct rating advances an isolated synthetic flashcard.
- Exact-head Verify [#42752976771](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42752976771) and post-merge main Verify [#42753671717](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42753671717) passed 232 unit tests and 73 Playwright tests, 0 failures and 0 skips; smoke, governance, fixture-isolation, dist-drift, and performance-budget checks passed.
- All 12 Lighthouse profiles passed. Accessibility was 100/100 throughout; mobile performance ranged 97–99 and desktop was 100. Verified production artifact [#13735165426](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42753671717/artifacts/13735165426) is 121,155 bytes with SHA-256 ed0009e1e0c1342198f5adaed9103fdf033fb092ba7792d46dca4f597eadd302. Cloudflare production build b3365297-54ea-42a0-97d7-c7589bf682bc succeeded (version 2cbdefb8-52c8-43e4-b9b8-4a3e237ba3d4). This verifies provider build/artifact only; live-page content remains NOT_VERIFIED.
- The production catalog is still empty/noindex: 0 published learning items, 0 words, 0 genuine phrases and 0 sentences; CI confirms synthetic fixtures are absent from public artifacts. No private Engine material was transferred. Historical corpus-like objects remain in public Git history; current tree/artifact are contained. A1 and A9 remain approval-gated, and PROGRESS_LOG.md remains untouched.
- Readiness: ENGINEERING_READY=YES for tested browser flows; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A5 remains blocked_external pending live root/critical-route readback.
- Next A3 step: extend isolated accessibility checks through lesson feedback, mistake-review and summary states while preserving keyboard/touch coverage. Continue independently of corpus readiness.

---

# Execution status — 2026-11-10

## Latest checkpoint — 2026-11-10 03:14 UTC / 10:14 WIB (A3 PR #149 merged; post-merge verification and read-only history audit complete)

- PUBLIC main is `affa89e9df360cfebf03f3c8b02c0318c38cced6` / tree `b507580b220f2c686565dc99e7d12f6605e5d42d`. PR [#149](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/149) adds axe coverage after keyboard answer feedback appears in the active quiz, using an isolated synthetic fixture. Exact-head Verify [#42746142303](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42746142303) and post-merge main Verify [#42746750005](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42746750005) passed: 232 unit tests, 73 Playwright tests, 0 failures/skips, smoke, governance, fixture isolation and dist drift. All 12 Lighthouse profiles passed: accessibility 100 throughout; mobile performance 95–100; desktop 100.
- Main artifact `verified-public-site-dist-42746750005` (#13731647228) is 121,155 bytes, SHA-256 `a43d4adc3170fee28dbd573a1e37b234dd5a2620a8d20131bc445408fccef88f`; CI confirms synthetic markers are absent and 0 published learning items. Cloudflare Workers Builds production build `8c1743cd-de8d-4168-80d2-5df9caf4225f` succeeded (version `f1715455-b3bf-4540-9e8f-8819d3608b6a`). This verifies the CI artifact and provider build, not live-page content.
- Read-only GitHub tree audit found source-derived JSON under historical public snapshots, including `data/raw`, `data/candidates`, and `data/legacy` before containment commit [ed7c3ae](https://github.com/drewsebastians/webgame-bataktoba-indo/commit/ed7c3ae3d22e1685bc31a61b3c027cd21d7254ea). Current main and production artifact exclude those source directories; artifact tests enforce this. Historical commits remain reachable. No historical corpus blobs were opened and no history rewrite was performed.
- The production identifier map remains included for legacy local-progress migration. Published payloads remain empty/noindex. The available reader cannot access live root or critical routes, so A5 remains `blocked_external` and live-content verification remains NOT_VERIFIED.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A1 remains gated for any history rewrite. Continue independent A3 browser accessibility, keyboard/touch, privacy/security, offline and performance work.
## Previous checkpoint — 2026-11-10 01:03 UTC / 2026-11-10 08:03 WIB (A3 PR #145 merged; post-merge verification complete)

- PUBLIC Webgame code main is 69ae2f750b1b5a3eefd28ea1e497ea716bbdc310 / tree e0ee16cdfe48a038f7b20b63738db4402a16af7a; PR #145 adds a synthetic-only regression for two due daily-review items. It checks 320px touch flow, saved spaced-repetition ratings, focus on the continuation control, and focus on the next prompt.
- Exact-head Verify #42727978561 and post-merge main Verify #42728657641 passed: 232/232 unit tests, 73/73 Playwright tests, 0 failures and 0 skips; full build, smoke, performance, fixture-isolation and dist-drift gates passed. All 12 Lighthouse profiles passed with accessibility 100; mobile performance was 97–99 and desktop 100.
- Main-run artifact verified-public-site-dist-42728657641 (artifact #13724310484) is 121,155 bytes, SHA-256 cec66996a6f459f2bddc329db8baf737063ce570f2e260bbb4cf7629f852d2a5. Synthetic fixture markers are absent from the public dist. Cloudflare Workers Builds check #129540944378 succeeded for build 28767e3a-3f8b-4ed3-a201-b99f51271bb5, version c1705694-4a7d-49ec-9c9f-bdebb73914cb. This verifies provider build success; direct live-page readback remains NOT_VERIFIED.
- Published learning data remains empty/noindex. No synthetic or private Engine linguistic data was added to the site. The Alignment Engine remains PRIVATE and no private artifacts were transferred.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Continue A3 with browser accessibility, keyboard/touch, PWA/offline, privacy, security and performance. A5 remains blocked_external: the web reader could not access the Pages root or critical routes, and the available browser inventory had no user browser tab. Retry live readback through a supported network/browser path; do not treat the provider build as live-content verification. Keep A1/A9/A12 approval gates closed and preserve empty/noindex production state.

## Previous checkpoint — 2026-11-09 04:02 UTC / 11:02 WIB (PR #143 merged; post-merge validation complete)

- PUBLIC Webgame main is 2a726809df97295214257dd8771fb7cf370f7ede / tree 46cbec83ce3b7871ad7ff9fb2450c6569f4c0ec1; PR #143 merged. Exact-head Verify #42556253864 and post-merge Verify [#42556776418](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42556776418) passed 232 unit + 73 Playwright tests (0 skipped), all 12 Lighthouse profiles, and the artifact-integrity gates. Lighthouse accessibility was 100 across profiles; mobile performance was 97–100 and desktop 100. Cloudflare production build [cb0dcca1-9ecb-40f0-81c1-4948ed28cc79](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/cb0dcca1-9ecb-40f0-81c1-4948ed28cc79) succeeded; Actions artifact #13648310452 is 121,155 bytes. Live root/key-route readback remains NOT_VERIFIED. Published learning data remains empty/noindex.
- Exact-head Verify #42556253864 also passed before merge. The previous offline-reconnect assertion race is covered by waiting for `navigator.onLine` before the test revisits the route.
- No synthetic or private linguistic data appears in the production artifact. Production continues to show empty learning data and noindex states while the corpus remains unpublished.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Next: continue A3 mobile accessibility/keyboard/touch, PWA/offline, privacy and security work. Verify live page readback when provider access returns; do not equate successful provider build with live content inspection.


## Previous checkpoint — 2026-11-09 02:11:09 UTC / 2026-11-09 09:11 WIB (A3 responsive reflow coverage / PR validation pending)

- PUBLIC main is `4346a3e31b2bacad677dc2614f886701bb683928` / tree `b0975b2dc029ff877a39c6d9e02cc5861bc59b50`. Docs-only PR #141 merged at this checkpoint. Its post-merge Verify [#42546542052](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42546542052) passed 232 unit + 72 Playwright tests (0 skipped), build/smoke/governance/performance/isolation/dist-drift checks, and 12 Lighthouse profiles (accessibility 100 throughout; mobile performance 97–100, desktop 100). Cloudflare production build [242f40a6-aceb-405e-8b60-b0917f8aeac4](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/242f40a6-aceb-405e-8b60-b0917f8aeac4) succeeded (version `950c3057-9119-417d-bde3-14cc00536f36`); verified site artifact [#13643697658](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42546542052/artifacts/13643697658) is 121,155 bytes (SHA-256 `88d8180c9233696c67624d1bf2ea4d1529ef02f2f428e3acd6abf73e9bb08364`).
- Direct live root/key-route readback remains NOT_VERIFIED because the supported web reader/DNS path has not returned the Pages artifact. Provider build success is recorded separately; live content is not claimed as inspected.
- The current A3 batch adds a Playwright reflow regression at 640 CSS px, the layout width a 1280 CSS px viewport presents under 200% browser zoom. It checks the main content and mobile navigation across home, games, flashcards, dictionary, progress, and the angka/sapaan/keluarga topic routes, with no injected linguistic fixtures. Exact-head validation is pending.
- Published learning data remains empty/noindex; checks confirm 0 published items and synthetic fixtures absent from public artifacts. No private Engine data is present. Readiness: ENGINEERING_READY = YES; DATA_READY = NO; PUBLICATION_READY = NO; LEARNING_READY = NO; MONETIZATION_READY = DEFERRED.
- Next: finish exact-head tests and fix any route that overflows or loses navigation. Then merge after all required checks pass, verify the main build/artifact, and continue A3 accessibility, PWA/offline, privacy, and security work. A5 remains blocked_external; A1/A9/A12 remain approval-gated for destructive public-history operations.


## Latest checkpoint — 2026-11-07 17:01 UTC / 2026-11-08 00:01 WIB (post-merge A3 320px flashcard review / PR #138)

- PUBLIC main is `5ac2f4ab151773f654f6a1c76aaaa6d269a83c67` / tree `9b9d7092a905a0f7a7f9d6bc425fa67e58c1d501`. [PR #138](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/138) adds a synthetic-only 320px touch flow for due flashcards, checks horizontal overflow across flipping, rating and the final empty state, and verifies spaced-repetition scheduling.
- Exact-head Verify [#42392468903](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42392468903) and post-merge main Verify [#42393448090](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42393448090) passed 232 unit tests and 71 Playwright tests (0 skipped), smoke, synthetic isolation, governance, performance budget, committed-dist drift and all 12 Lighthouse profiles. Accessibility scored 100 throughout; mobile performance was 97–100 and desktop 100.
- Cloudflare Workers Builds production build `84c7b04a-85b9-4339-bd92-8a50cbc2cf52` succeeded (version `72ccea67-68be-4aea-a9ad-87bbd14a1eb0`). Verified CI site artifact [#13583095164](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42393448090/artifacts/13583095164) is 121,155 bytes (SHA-256 `42e2f57921be583e228a76ef961b5fee8aa366b45881827456267c219a7c0530`); Lighthouse reports are [#13583055245](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42393448090/artifacts/13583055245). This confirms build and artifact success; direct live root and key-route readback remains NOT_VERIFIED.
- Published learning data remains empty/noindex (0 items, words, genuine phrases or sentences). Synthetic fixtures stay isolated to Playwright and absent from `dist`; no private-engine or restricted source content was transferred.
- Readiness: ENGINEERING_READY = YES for tested browser flows; DATA_READY = NO; PUBLICATION_READY = NO; LEARNING_READY = NO; MONETIZATION_READY = DEFERRED.
- Next A3 action: extend the service-worker offline suite to exercise the `/games/` route with the empty published catalog, including its uncached offline fallback and cached offline revisit. Keep fixture-bearing tests service-worker-blocked. A5 remains `blocked_external` until a supported client verifies the served routes.

## Latest checkpoint — 2026-11-07 16:02 UTC / 2026-11-07 23:02 WIB (post-merge A3 daily practice / PR #135)

- PUBLIC code checkpoint is `90feca5faec5b9f835bacf7b91e94dc3a5199be0` / tree `aea2277e0063534e722a33244aea2fdbd61670cb`. [PR #135](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/135) merged a synthetic-only 320px touch check for the due-first daily-practice route; it verifies the due item, answer scheduling and horizontal overflow.
- Exact-head Verify [#42387816938](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42387816938) and post-merge main Verify [#42388361535](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42388361535) passed 232 unit tests and 70 Playwright tests (0 skipped), smoke, synthetic isolation, governance, performance budget and committed-dist drift. All 12 Lighthouse profiles passed accessibility at 100; mobile performance was 97–99 and desktop 100.
- Cloudflare Workers Builds main build `234f407e-dfc2-4022-afd6-f1f4c23483b4` succeeded. Main CI artifact [#13580302421](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42388361535/artifacts/13580302421) is 121,155 bytes (SHA-256 `5dd81633e1247b4772aeef0f0d6d9d1696b14c51f9cbec933b36ee2b03fe0aa4`); Lighthouse reports are [#13579619441](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42388361535/artifacts/13579619441). Provider build is verified; direct live root and key-route readback remains NOT_VERIFIED.
- Published learning data remains empty/noindex (0 items, words, genuine phrases or sentences). Synthetic fixtures remain Playwright-only and absent from `dist`; no private-engine or restricted source content was transferred.
- Readiness: ENGINEERING_READY = YES for tested browser flows; DATA_READY = NO; PUBLICATION_READY = NO; LEARNING_READY = NO; MONETIZATION_READY = DEFERRED.
- Next A3 action: assert the 320px progress route has no horizontal overflow before navigation and the due-first touch link meets the 44px target; continue independent PWA, privacy, accessibility and performance work. A5 remains `blocked_external` until direct live route readback is possible.

## Latest checkpoint — 2026-11-07 15:23 UTC / 2026-11-07 22:23 WIB (post-merge A3 touch lesson / PR #133)

- PUBLIC code checkpoint is `721de4ea72def31794de5f1add7345196d6b5c43` / tree `876ea378e24282be51d6d5a6412b4708d67f200c`. [PR #133](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/133) adds a synthetic-only, 320px touch lesson run through recognition, typed recall, deliberate mistake review and summary, checking horizontal overflow at each transition. No runtime content or linguistic data changed.
- Exact-head Verify [#42384762032](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42384762032) and post-merge main Verify [#42385338254](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42385338254) passed 232 unit tests and 69 Playwright tests (0 skipped), smoke, synthetic isolation, performance budget and committed-dist drift. All 12 Lighthouse profiles passed accessibility at 100; mobile performance was 96–99 and desktop 100.
- Cloudflare Workers Builds technical production build `0a1dea42-26d5-47c0-a1ae-5dd53c57cffd` succeeded. Post-merge verified site artifact [#13579079405](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42385338254/artifacts/13579079405) is 121,155 bytes (SHA-256 `2f1c927d8a5abd54b2be8d2bf487bf7612480bef16029a494a474000cd901f62`); Lighthouse reports are [#13579431398](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42385338254/artifacts/13579431398). This verifies the provider build and CI artifact; direct served-root and critical-route readback remains NOT_VERIFIED, so keep A5 `blocked_external`.
- Published learning data remains empty/noindex (0 items, words, genuine phrases or sentences). The synthetic fixture is intercepted inside Playwright and absent from `dist`; no private engine records or restricted source content were transferred.
- Readiness: ENGINEERING_READY = YES for the verified desktop/mobile synthetic flows; DATA_READY = NO; PUBLICATION_READY = NO; LEARNING_READY = NO; MONETIZATION_READY = DEFERRED.
- Next: add a synthetic 320px touch check for the due-first daily-practice link and its first answer/scheduling; retain the existing 375px touch flashcard-review coverage. Continue PWA/privacy/performance work independently and keep live production readback unverified until a supported client can inspect the served routes.


## Latest checkpoint — 2026-11-07 14:44 UTC / 2026-11-07 21:44 WIB (post-merge A3 / PR #131)

- PUBLIC `main` is `dd9ba13f8c95b55eaa4ac62df05a02ef47c82182` / tree `1662e2f4502351d513b12001de0dad634cfe91a9`. [PR #131](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/131) adds a synthetic 320px sentence-mode browser regression covering touch and keyboard input, focus transitions, horizontal overflow, mistake review and saved progress. The same work fixes wrapping of long feedback text on narrow screens. No learning data was added.
- Exact-head Verify [#42381901408](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42381901408) and post-merge main Verify [#42382379021](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42382379021) passed. Both report 232/232 unit tests and 68/68 Playwright tests, with no skips; smoke, synthetic isolation, performance budget and committed-dist drift passed. All 12 Lighthouse profiles passed accessibility at 100/100; mobile performance ranged 97–99/100 and desktop was 100/100.
- Cloudflare Workers Builds reported production build success `a3529cb6-2e7f-4332-babb-273975b1f398`. The verified site artifact [#13577169630](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42382379021/artifacts/13577169630) is 121,155 bytes (SHA-256 `0f1275acc14365b7659e5b15d4258b0a54af6bf495c19804f183ee32f79644e1`); Lighthouse reports are [#13577428869](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42382379021/artifacts/13577428869).
- Live readback remains NOT_VERIFIED: the available reader could not access the site root, robots.txt, manifest, published-sentence endpoint or service worker. The successful build and uploaded artifact are technical evidence, not a direct production readback. Keep A5 `blocked_external`.
- Published learning data remains empty/noindex. The synthetic sentence payload is intercepted by Playwright only and is absent from the production bundle. No private engine records or restricted content were transferred.
- Readiness: ENGINEERING_READY = YES for the verified browser flows; DATA_READY = NO; PUBLICATION_READY = NO; LEARNING_READY = NO; MONETIZATION_READY = DEFERRED.
- Next: continue A3 with responsive keyboard/touch coverage for lesson and review transitions; keep production-data gates fail-closed and all synthetic fixtures out of `dist`.


## Latest checkpoint — 2026-11-07 13:44:34 UTC / 2026-11-07 20:44:34 WIB (post-merge synthetic sentence coverage / PR #129)

- PUBLIC application main is `9a9a9c55268889ee570a1d42a6d38ff3fa9429f6` / tree `4b1c751531d1b59e850e686d90bd44a85d43e107`. [PR #129](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/129) closes the synthetic browser-test gap for sentence mode: a five-question quiz, deliberate mistake, mistake review and progress persistence run through an explicit per-test route override. The default/published sentence dataset stays empty, and the UI remains honest about the unavailable mode. No production runtime code or linguistic data was added.
- Exact-head Verify [#42314086884](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42314086884) and post-merge main Verify [#42315007755](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42315007755) succeeded. Latest logs show 232/232 unit tests, 67/67 Playwright tests (0 skipped), smoke, synthetic isolation, performance budget, committed-dist drift, and 12 Lighthouse profiles. Accessibility is 100/100 in every profile; mobile performance is 96–99/100 and desktop performance is 100/100.
- Cloudflare technical build check succeeded for build `0b01b576-898d-47b6-ad9d-ce1da96c82de`. Main workflow uploaded verified site artifact [#13549583806](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42315007755/artifacts/13549583806) (121,147 bytes) and Lighthouse reports [#13549703818](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42315007755/artifacts/13549703818). Direct live root, robots, manifest, published-data and service-worker readback is still NOT_VERIFIED because the available readers could not access the served URLs. A5 remains blocked_external; a successful build is not treated as live artifact verification.
- Public published learning data remains empty/noindex; test-only sentences are absent from the deployed artifact. The PRIVATE Data Engine remains private and no private source records or content were transferred to PUBLIC.
- PUBLIC readiness: ENGINEERING_READY = YES for the tested browser flows; DATA_READY = NO for published learner content; PUBLICATION_READY = NO; LEARNING_READY = NO; MONETIZATION_READY = DEFERRED.
- Next: continue A3 with isolated 320px touch/keyboard sentence-mode coverage and responsive checks. Retry A5 served-artifact readback with a supported network/browser client. Keep the data adapter fail-closed and fixtures out of production.

## Latest checkpoint — 2026-11-06 22:47:38 UTC (post-merge A3 / PR #127 documentation checkpoint)

- At this checkpoint PUBLIC `main` is `b7fbb164682ed43f13db2168f24150bb99195dca` / tree `bcc33293df9228075931176126175281e4e30d4d`. It includes the keyboard-only synthetic lesson regression from [PR #126](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/126) at code commit `9f76dc3bd7d0d68fe262372a70746df6683a1ac4` and the docs-only checkpoint refresh from [PR #127](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/127). No runtime code, published content or language data changed in PR #127.
- Exact-head Verify [#42301981644](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42301981644), post-merge code Verify [#42302722763](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42302722763), and latest main Verify [#42306591061](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42306591061) succeeded. Latest-main logs report 232/232 unit tests and 66/66 Playwright tests (0 skipped), smoke, governance/data isolation, performance budget, committed-dist drift and all 12 Lighthouse profiles.
- Lighthouse accessibility scored 100/100 in all 12 profiles; mobile performance was 97–99/100 and desktop was 100/100. The latest verified public-site artifact [#13546327900](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42306591061/artifacts/13546327900) is 121,147 bytes; Lighthouse reports [#13546662795](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42306591061/artifacts/13546662795) are 1,302,024 bytes.
- CI reports 0 published learning items and no synthetic fixture markers in public dist. Cloudflare Workers Builds reported a successful technical production build for this checkpoint (build `04af8b72-d709-456c-ade2-20d5fa54991f`, version `fd6e715a-ecb7-4cef-bf37-a762ffcb8b04`). Direct live root, `robots.txt`, manifest and service-worker readback remains NOT_VERIFIED through available browser/web access, so A5 stays `blocked_external`.
- Readiness: ENGINEERING_READY=YES for the verified synthetic browser flow; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. The public catalog remains empty/noindex. No private Engine data was transferred and no public Git history was rewritten.

## Resume actions

1. Continue A3 synthetic keyboard/touch and responsive accessibility coverage across remaining game and lesson flows; keep PWA/offline, privacy, performance and fixture-isolation checks in the release suite.
2. Preserve the empty/noindex public catalog and current containment while real content rights and quality remain unverified.
3. Keep A5 blocked until a supported browser surface can read the live root, robots policy, manifest and service worker and tie the served artifact to the Cloudflare build.
4. Continue the PRIVATE data track independently; do not copy private metadata, language content or synthetic fixtures into this PUBLIC repository.

## Previous checkpoint — 2026-11-06 19:14:33 UTC (post-merge A3 touch coverage / PR #122)

- PUBLIC `main` is `e4ca2e0163a9474caa4f1bcb69846e2b7116ca11` / tree `c7a56df17e2204b7844074fb3376ffbf8935b91d`. [PR #122](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/122) adds isolated Playwright touch coverage at 320px for Matching Pairs selection/matching and Memory reveal, including horizontal-overflow checks. It changes tests only; no application bundle, public data, or linguistic content changed.
- Exact-head Verify [#42272405302](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42272405302) and post-merge main Verify [#42273286017](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42273286017) passed: 232/232 unit tests, 64/64 Playwright tests (0 skipped), smoke, governance/data isolation, performance budget, all 12 Lighthouse profiles, and committed-dist drift. Accessibility scored 100/100 in all profiles; mobile performance was 97–99/100 and desktop was 100/100.
- The verified main run uploaded public-dist artifact [#13532301213](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42273286017/artifacts/13532301213) (121,147 bytes) and Lighthouse reports [#13532741002](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42273286017/artifacts/13532741002). The production catalog remains empty/noindex, and CI's fixture/dist gates passed.
- GitHub check [Workers Builds #128083339947](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/128083339947) reports a successful Cloudflare production build for this main commit (build `4a322c21-4a02-4a3b-b471-5a5bc7516c6f`). This is a technical build result; direct live served-page and manifest readback remains NOT_VERIFIED, so A5 stays `blocked_external`.
- Readiness: ENGINEERING_READY=YES for the synthetic touch/browser slice; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. Data Engine remains PRIVATE, and no private data was transferred.

## Previous checkpoint — 2026-11-06 17:44 UTC (post-merge A3 / PR #120)

- PUBLIC `main` is `23a41d304c233d751205c36b20a5c689babb88d1` / tree `9d25c824c8385108c6c468c79fb40586fd803988`. [PR #120](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/120) fixes the flashcards page entrypoint: changing topic refreshes the visible deck count, and rebuilt topic/filter/shuffle controls retain keyboard focus. The isolated fixture regression now exercises the actual `flashcards-page` bundle.
- Exact-head Verify [#42259978779](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42259978779) and post-merge main Verify [#42262685597](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42262685597) passed 232/232 unit tests and 63/63 Playwright tests (0 skipped), smoke, data/governance and synthetic-isolation checks, the performance budget, all 12 Lighthouse profiles, and committed-dist drift. Lighthouse accessibility scored 100 throughout; mobile performance ranged 97–100 and desktop scored 100. JavaScript is 195,023/196,608 bytes; CSS is 16,235/49,152 bytes.
- The main verified public-dist artifact is [#13525906624](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42262685597/artifacts/13525906624), 121,147 bytes (archive SHA-256 `51c63a5fb9d43fb10b8b534434d1399426a6df9d350f308050c4cb2a45ca8a4e`). CI confirmed 0 published learning items and no synthetic fixture markers in public dist.
- Cloudflare Workers Builds reported a successful production build for this merged main commit, build `9415fe00-d81a-4ca0-8edf-67c8085f0191`. Direct live-page/data/manifest readback is still unavailable through the current browser and web surfaces; therefore live served-artifact identity remains NOT_VERIFIED and A5 stays `blocked_external`. This is a technical deployment success, not content-learning readiness.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. The public catalog stays empty/noindex, and no private or synthetic learning content was transferred.

## Resume actions

1. Continue A3 synthetic keyboard/touch accessibility work across remaining games and lesson flows; keep responsive, PWA/offline, performance and privacy checks in the release suite.
2. Preserve current public containment and the empty/noindex catalog.
3. Retry direct live artifact readback through a supported surface; keep A5 blocked until the served artifact is inspected.
4. Continue the PRIVATE data track independently; do not copy metadata or language content into this PUBLIC repository.

## Previous checkpoint — 2026-11-06 15:39 UTC (post-merge A3 / PR #118)

- PUBLIC main is `b5ec970b2f9eb9dd966a1e7dcb8797622ac2db7c` / tree `2ac18fd8855e9e3bfa96aa2368e78e8b85127c63`. [PR #118](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/118) adds an accessible answer group and wrapping arrow-key navigation for multiple-choice quiz options; users still activate an answer explicitly. The regression uses isolated synthetic fixtures, and hashed `dist`/service-worker assets were rebuilt.
- Exact-head Verify [#42241668236](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42241668236) passed 232/232 unit tests and 62/62 Playwright tests (0 skipped), release/data/isolation/smoke/performance/dist-drift gates, and 12 Lighthouse profiles. Accessibility scored 100/100 throughout; mobile Performance was 97–99 and desktop 100.
- Verified dist artifact [13516426063](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42241668236/artifacts/13516426063) is 121,011 bytes (SHA-256 `d86c5ab24b1eb6b371a86f7f7e22ac85cffc1d2cd7b2fd70931021d8b7919bd9`); Lighthouse artifact [13515966171](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42241668236/artifacts/13515966171) is 1,283,688 bytes. CI confirms 0 published learning items and no synthetic fixture markers in public dist.
- Cloudflare Workers Builds reported success for PR-head commit `1e02c16d159b966b55b7d575534bce1406767d03` (build `1924a5c8-a6e9-48a0-818d-c68219c8d86a`). No Actions run or combined status was returned for merge commit `b5ec970`; direct Pages readback remains inaccessible. This proves PR-branch build success only; A5 stays `blocked_external` until main deployment and served-artifact identity can be verified.
- Historical corpus-shaped objects remain confined to public Git history and are not in the current tree or build; no history rewrite occurred. A1/A9/A12 remain approval-gated. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 synthetic keyboard/touch and accessibility review across remaining game/lesson flows; preserve the empty/noindex public catalog. Retry A5 live verification through a supported surface.

## Previous checkpoint — 2026-11-06 10:26 UTC (post-merge A3 / PR #116)

- PUBLIC main e5b9803b43364b370455e1f0ed65813548146bb9 / tree 7ffb3a7df6b8f32f32bdb71016dd49236a747393 after PR #116: a synthetic-only keyboard due-review regression checks wrong/difficult/correct ratings, progress, focus, queue advancement and empty state. No product data changed.
- Exact-head Verify #42200375587 and post-merge Verify #42201399171 passed 232 unit + 61 Playwright tests (0 skipped), release/data/isolation/smoke/performance/dist-drift gates and 12 Lighthouse profiles (a11y 100; mobile Performance 97–100; desktop 100).
- Verified dist artifact #13495405137 is 120,845 bytes; Lighthouse artifact #13494347357 is 1,291,462 bytes. CI confirms 0 published learning items and no synthetic fixture markers in dist.
- Cloudflare Workers Builds production check succeeded for build ec0db782-d156-43e1-ad00-b64bee5249d4. Direct Pages root, flashcards, manifest, robots and service-worker reads were inaccessible; live route contents and served-artifact identity remain NOT_VERIFIED.
- Historical corpus-shaped Git exposure remains documented; this test-only PR added no source data. No history rewrite; A9/A12 remain approval-gated. ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 synthetic keyboard/touch review of spaced-repetition and other game flows. Keep A5 blocked until direct live artifact readback succeeds.

## Previous checkpoint — 2026-11-06 07:38 UTC (post-merge A3 / PR #112)

- PUBLIC `main` is `2bd0a3be873776592dcec5d95ace24555ee19eed` / tree `7f8fac76a4402e818e7307cd3fca62eb0818dc4a`, after [PR #112](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/112). Due-first flashcard review now rebuilds its queue after a correct rating, removes mastered cards, updates the remaining count, and moves focus to the next card or empty status. Coverage uses isolated synthetic mobile fixtures.
- Exact-head Verify [#42179496857](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42179496857) and post-merge Verify [#42180710200](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42180710200) succeeded: 232/232 unit tests and 60/60 Playwright tests, 0 skipped; release/governance/data gates, build, smoke, performance budget, fixture isolation, committed-dist drift, and all 12 Lighthouse profiles passed. Accessibility scored 100 in every profile; mobile Performance was 97–99 and desktop 100.
- Verified dist artifact [13485810074](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42180710200/artifacts/13485810074) is 120,845 bytes; Lighthouse artifact [13485775134](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42180710200/artifacts/13485775134) is 1,291,919 bytes. The public catalog remains empty (0 learning items/words/phrases/sentences), and synthetic markers are absent from dist.
- Cloudflare Workers Builds production check succeeded for build `17935b84-700b-4b17-a68f-06d4e61ae482`. Direct route and asset reads failed because the Pages host did not resolve from the available surfaces; served content and artifact identity remain NOT_VERIFIED.
- No private/restricted linguistic records or synthetic fixtures were published; thin-topic routes remain noindex and public Git history was not rewritten. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 keyboard/touch and focus review across lesson, quiz, mistake-review, and spaced-repetition answer/advance flows. Keep A5 blocked pending supported direct readback; keep A9/A12 historical-ref actions approval-gated.

## Previous checkpoint — 2026-11-06 02:47 UTC (post-merge A3 / PR #110)

- PUBLIC `main` is `c4b07aa52d86e9a9ce755adb53609edb9bcdc219` / tree `d10cd03bd2f6674291c319bb0cd6e3d0d4f81e7f`, after docs checkpoint [PR #110](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/110). Product code remains from A3 [PR #109](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/109), which focuses the first prompt on quiz-mode, mistake-review, and due-first daily-practice entry.
- Post-merge Verify [#42150659318](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42150659318) passed 232/232 unit tests and 59/59 Playwright tests (0 skipped), release/governance/data gates, build, smoke, performance budget, fixture isolation, committed-dist drift, and 12 Lighthouse profiles. Accessibility scored 100/100 in every profile; mobile performance ranged 97–100 and desktop scored 100.
- The verified public dist artifact is [13471059701](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42150659318/artifacts/13471059701), 120,742 bytes; Lighthouse artifact [13472630074](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42150659318/artifacts/13472630074), 1,289,481 bytes. The release gate reports 0 published learning items/words/phrases/sentences and 0 warnings; synthetic fixture markers are absent from public dist.
- Cloudflare Workers Builds production check succeeded for current `main`, build `df37768e-e6a2-4056-bbfa-01a1b3e61029`. Direct reads of the homepage, manifest, and robots file were attempted via the available web reader and returned “not accessible”; live route contents and served-artifact identity remain NOT_VERIFIED.
- No private/restricted linguistic records or synthetic fixtures were published; thin-topic routes remain noindex and public Git history was not rewritten. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 keyboard/touch focus review through spaced repetition and answer/advance flows using synthetic fixtures. Keep A5 blocked pending direct live readback; keep A9/A12 historical-ref actions approval-gated.

## Previous checkpoint — 2026-11-06 02:10 UTC (post-merge A3 / PR #109)

- PUBLIC `main` is `c277d92214737c99f18c86f6caccbc4fffbaa2ac` / tree `a4092ddf83c1de3d9cf8ce0a3cd43f0fbb044779`, after [PR #109](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/109). Starting a quiz mode, mistake review, or due-first daily practice now focuses the first prompt; a daily-practice route no longer briefly mounts the previously saved mode. Browser regressions use isolated synthetic fixtures.
- Exact-head PR Verify [#42146950672](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42146950672) and post-merge Verify [#42147581255](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42147581255) passed 232/232 unit tests and 59/59 Playwright tests (0 skipped), release/governance/data gates, build, smoke, performance budget, fixture isolation, committed-dist drift, and 12 Lighthouse profiles. Accessibility scored 100/100 in all profiles; mobile performance ranged 97–100 and desktop scored 100.
- The post-merge verified public dist artifact is [13471025613](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42147581255/artifacts/13471025613), 120,742 bytes; Lighthouse artifact [13471040410](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42147581255/artifacts/13471040410), 1,290,770 bytes. The release gate reports 0 published items/words/phrases/sentences and 0 warnings; synthetic fixture markers are absent from public dist.
- Cloudflare Workers Builds reported production build success for this `main` commit, build `dd56e05c-739a-491f-8dd2-1a9e4d7a78ad`. Direct live route/asset readback and served-artifact identity remain NOT_VERIFIED; the available reader/browser surface cannot access the site host.
- No private/restricted linguistic records or synthetic fixtures were published; thin-topic routes remain noindex and public Git history was not rewritten. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 with keyboard/touch focus through spaced repetition and answer/advance flows using synthetic fixtures. Keep A5 blocked pending live readback; keep A9/A12 historical-ref actions approval-gated.

## Previous checkpoint — 2026-11-06 01:28 UTC (post-merge A3 / PR #107)

- PUBLIC main is `e295415176bc975e5fa89ab444760263024b3aa0` / tree `b807e9f615652b497846f57df381465ace0b75c1`, after [PR #107](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/107). Lesson flow now moves focus to the first recognition prompt, then typed recall, then the completed-lesson summary. The isolated synthetic flow asserts recognition, recall, mistake review, and summary focus.
- Exact-head Verify [#42140435349](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42140435349) and post-merge Verify [#42142771367](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42142771367) passed 232/232 unit tests and 58/58 Playwright tests (0 skipped), site/governance checks, build, smoke, performance budget, synthetic isolation/data gates, committed-dist drift, and all 12 Lighthouse profiles. Accessibility scored 100/100 in every profile; mobile performance ranged 96–100 and desktop was 100.
- Main artifacts: `verified-public-site-dist-42142771367`, artifact ID 13469146205 (120,698 bytes); Lighthouse reports artifact ID 13468452733 (1,291,166 bytes). The site gate reports 0 published learning items/words/phrases/sentences and 0 warnings; synthetic markers remain absent from public dist.
- Cloudflare Workers Builds production check succeeded for build `49333f68-771e-4b37-823e-ccfe428186b1`, version `70108076-9780-4522-bb80-fff973f53b6e`. Provider deployment success is verified; direct live page/asset readback and served-artifact identity remain NOT_VERIFIED because the available web reader could not access the Pages host and no supported browser surface was available.
- No private/restricted records or synthetic linguistic fixtures were added to public artifacts; thin-topic routes remain noindex; public Git history was not rewritten. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 with synthetic-only keyboard/touch and focus review for mistake review and spaced repetition. Keep A5 blocked until live readback is possible; keep A9/A12 historical-ref actions approval-gated.

## Previous checkpoint — 2026-11-05 16:16 UTC (post-merge PR #104)

- PUBLIC Webgame main is `81e9cde89197de8687e96fb7d3ebdbe805fec34f` / tree `e1bbc51b5877e58a7264a7c65dc99a9bd1cbd8b4`, after [PR #104](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/104). Starting Matching Pairs now moves keyboard focus to the first playable card. The isolated synthetic browser regression verifies keyboard entry, focus, and playable-card navigation.
- Exact-head Verify [#42057389466](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42057389466) and post-merge Verify [#42060522453](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/42060522453) passed: 232/232 unit tests and 58/58 Playwright tests (0 skipped), site/governance checks, build, smoke, performance budget, synthetic/data gates, committed-dist drift, and all 12 Lighthouse profiles. Accessibility scored 100 in every profile; mobile Performance was 97–100 and desktop was 100.
- Main artifact `verified-public-site-dist-42060522453` (artifact ID 13431657237) is 120,649 bytes; Lighthouse artifact ID 13432136968 is 1,299,644 bytes. The published lesson catalog remains empty and synthetic fixture markers are absent from public dist.
- Cloudflare Workers Builds main check [#127360576746](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/127360576746) and its Cloudflare check [#127360991875](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/127360991875) succeeded for build `81da41df-5156-48f1-b812-33fbfe025bfb`, version `951100a4-4d18-4f88-914a-c6f9336c363e`. Provider deployment success is verified; direct homepage, manifest, service-worker, and robots readback remains NOT_VERIFIED because the available readers could not resolve the Pages host.
- No private/restricted records were added; thin-topic routes remain noindex; historical public refs were not rewritten. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 with synthetic-only keyboard/touch review across the remaining learning flows. Keep A5 blocked until a supported live-readback surface is available; keep A9/A12 historical-ref actions approval-gated.


## Previous checkpoint — 2026-11-05 06:31 UTC

- PUBLIC Webgame main is `6e6bb40ec5f6610c7fc47a1d6ece498eb2148d15` / tree `530476e17f5e822d507a02f2fc80ef69b8c86703`, after [PR #96](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/96). Memory cards expose reveal state with `aria-pressed` and a covered-card label; first selection reveals immediately, duplicate selection is ignored, and mismatch cards hide in place after 700 ms. Focus returns only if the original target is still focused, so moving to another control before the timeout does not steal focus. Initial entry, matches, completion, New Round and board-size changes have deterministic focus behavior. Coverage uses isolated synthetic fixtures only.
- Exact-head Verify [#41979608080](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41979608080) and post-merge main Verify [#41980400093](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41980400093) passed: 232/232 unit tests, 55/55 browser tests (0 skipped), site/governance checks, build, smoke, performance budget, synthetic/data gates, committed-dist drift, and all 12 Lighthouse profiles. Accessibility was 100 in every profile; post-merge mobile Performance was 97–100 and desktop was 100.
- Main verified public artifact `verified-public-site-dist-41980400093` (artifact ID 13393004983) is 120,567 bytes; Lighthouse report artifact 13393847109 is 1,290,341 bytes. The published lesson catalog remains empty and synthetic fixture markers were absent from public dist.
- Cloudflare Workers Builds main check [#127089253525](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/127089253525) succeeded for build `935efce9-a7f4-4aae-828f-9d65d0d99a5c` (version `b7181d63-ccc9-4a09-93a1-ea157d566032`). This confirms the provider build; direct live route and asset readback remains NOT_VERIFIED because the available web reader could not access the Pages route.
- Thin-topic routes remain noindex under the product plan. No private or restricted language records were added to public artifacts; no history refs were rewritten.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 with the highest unmet quiz/session/mistake-review keyboard and touch flow, using isolated synthetic fixtures. Keep publication gates closed while the real published catalog is empty; retain historical public-ref disposition as approval-gated.

## Previous checkpoint — 2026-11-05 05:00 UTC

- PUBLIC Webgame main is `dc16eba74905ecf119b89db16c3416c1f78faec3` / tree `505cbc2803e4ce708330d1f96f2b13fccb1c16df`, after [PR #94](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/94). Matching Pairs now announces selected cards with `aria-pressed`, ignores repeat selection of the same card, and restores focus after wrong/matched pairs, completion, size changes and new-round reset. Its isolated synthetic browser regression covers both wrong and successful pairs, selection state, focus order, completion and reset.
- PR exact-head Verify [#41969849993](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41969849993) and merged-main Verify [#41970641011](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41970641011) passed: 232/232 unit, 54/54 Playwright (0 skipped), site/governance checks, build, smoke, performance budget, synthetic/data gates, committed-dist drift, and all 12 Lighthouse profiles. Accessibility scored 100 in every profile; mobile Performance was 98–99 and desktop 100.
- Main artifact `verified-public-site-dist-41970641011` (artifact ID 13389740872) is 120,154 bytes; Lighthouse report artifact 13390065129 is 1,290,792 bytes. The published lesson list remains empty and synthetic fixture isolation passed; thin-topic routes remain noindex under the product plan.
- Cloudflare Workers Builds main check [#127058123382](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/127058123382) succeeded for build `25d19ff8-dc3b-4770-9110-097b09333d70`. This verifies provider build/deployment success only. Direct live route and asset readback remains NOT_VERIFIED; deployed artifact identity is not independently confirmed.
- The isolated local build and syntax checks passed; the local Playwright runner stalled before reporting a result. Exact-head and post-merge GitHub browser suites passed. No private or restricted language records were moved into public artifacts; no history refs were rewritten.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 with Memory mode keyboard/assistive-state and deterministic focus review using isolated synthetic fixtures. Keep publication gates closed while the real published catalog is empty; retain historical public-ref disposition as approval-gated.


## Previous checkpoint — 2026-11-05 01:16 UTC

- PUBLIC Webgame main is `0d1b48a7e0c646dfdf23989ad54b082b463dc484` / tree `ee727ceefcb7b0d09a81e14a02b50a694cce6512`, merged from PR [#90](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/90). Flashcard Space no longer intercepts native button activation; focus returns to the current flashcard after flip or advance. Regression coverage uses isolated synthetic fixtures.
- Exact-head Verify [#41873033025](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41873033025) and post-merge main Verify [#41946847454](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41946847454) both succeeded: 232 unit tests, 53 browser tests (0 skipped), site/governance checks, build, E2E smoke, performance budget, synthetic fixture isolation and marker scan, committed-dist drift, plus 12 Lighthouse profiles. Main accessibility scored 100/100 throughout; mobile performance was 98/98/98/99/99/99 and desktop was 100/100 throughout.
- Main artifact `verified-public-site-dist-41946847454` (artifact ID 13379520720) is 120,002 bytes with SHA-256 `e61d69bd438702cf2b515ef23e8ae06ed25b57d07563068299ee2afbe3da0554`. The public-data gate reports 0 published items, words, genuine phrases, sentences, and warnings; synthetic markers are absent from dist and the catalog remains empty/noindex.
- Cloudflare Workers Builds main check [#126981587815](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/126981587815) succeeded for build `78b80c69-dde3-4487-823d-30657b204e72` (version `f16790e2-cf93-4dd1-b10d-a2a67b0b903e`). This confirms provider build success only. Direct live route and asset readback remains NOT_VERIFIED; deployed artifact identity is not independently confirmed.
- The focused local Playwright attempt could not reach loopback because local sockets are denied in this execution environment; both exact-head and merged-main GitHub browser runs passed. No private/restricted language records or synthetic fixtures were transferred into production; public Git history was not rewritten.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 keyboard/touch/accessibility review across the remaining browser learning flows, keep content empty/noindex pending rights and quality gates, and retry live readback through a supported surface. Historical public Git exposure remains approval-gated; no history rewrite was performed.

## Previous checkpoint — 2026-11-04 16:28 UTC


- PUBLIC Webgame remains PUBLIC at main HEAD/tree `130f5250f0d7777d2a2f12662a67c0782a1c069a` / `1df03fbadeacc7cccaf191d14d228acf46b99738` after PR [#88](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/88). Lesson multiple-choice quizzes now move keyboard focus to the next question prompt after “Lanjut”; Tab advances to the first answer. The browser regression uses isolated synthetic fixtures.
- Exact-head Verify run [#41861612699](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41861612699) completed successfully: 232/232 unit tests, 52/52 browser tests, build, E2E smoke, performance budget, synthetic-fixture isolation, synthetic marker scan, committed-dist drift, and 12 Lighthouse profiles passed. All profiles scored 100/100 accessibility; mobile performance was 98/98/98/99/99/99 and desktop was 100/100 throughout. The post-merge Verify run [#41866053326](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41866053326) also reports completed/success and its logs show the same checks; one check-run API projection remained queued after the run completed.
- Main data gate reports 0 published items, words, genuine phrases, sentences, and warnings. Synthetic values do not appear in public dist; the catalog remains empty/noindex. Main artifact `verified-public-site-dist-41866053326` (artifact ID 13342297440) is 119,821 bytes.
- Cloudflare Workers Builds main check [#126700673999](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/126700673999) succeeded for production build `c2323137-f0dc-4936-bac6-89f02d4e6633`. This confirms provider build success. Direct live-page readback through the configured reader remains NOT_VERIFIED; it could not access the expected Pages URL, so deployed artifact identity is not independently confirmed.
- No private Engine metadata, restricted corpus, or linguistic records were transferred. Historical public Git objects remain approval-gated; no history rewrite was performed.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue responsive keyboard/touch review across lesson, game, flashcard, and mistake-review flows using synthetic-only fixtures. Keep the public catalog empty/noindex. Retry live route and asset readback through a supported provider/browser surface.

## Previous checkpoint — 2026-11-04 12:44 UTC

- PUBLIC Webgame remains PUBLIC at main HEAD/tree `34aeb41db202c5bc9afbca9db0c3ec926754cd5d` / `87fc181cafb2d92a61277484fc04c029c93a0041` after PR [#84](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/84). It adds accessible native progress values to short quiz, mistake-review, mini-practice, and published-lesson phases, with synthetic-only browser coverage.
- Exact-head Verify [#41812445875](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41812445875) and merged-main Verify [#41828954994](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41828954994) succeeded. The main run passed 51 browser tests, build/smoke, committed-dist drift, synthetic-fixture isolation, and the public-data gate (0 learning items, 0 warnings). All 12 Lighthouse profiles passed: accessibility 100/100; mobile performance 97–100; desktop 100/100.
- Verified main `dist/` artifact `verified-public-site-dist-41828954994` was 119,725 bytes, SHA-256 `23069f7092260b129dbe988744274d3dfc81af01db28db4ea68d488bf2de5238`. It contains no synthetic fixture values; the public catalog remains empty/noindex.
- Production deployment and live site/manifest/service-worker/robots readback are NOT_VERIFIED. The expected `pages.dev` hostname derived from `wrangler.toml` returned a DNS resolution error; the connected tools do not expose Cloudflare Pages deployment status, and the actual custom domain is not identified in the repository. The GitHub artifact confirms the build only, not production serving.
- No private or restricted linguistic records were transferred. The historical public-history review stays open for owner-approved handling; no history rewrite or sensitive inventory expansion was performed.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue responsive browser learning/game engineering and synthetic-only end-to-end coverage; keep publication gates closed while real content is absent. Recheck provider/live deployment when the production URL or provider status is available.

## Previous checkpoint — 2026-11-04 07:05 UTC

- PUBLIC Webgame remains PUBLIC at main HEAD/tree `ee63d4e21568762003c72d636136d8b87d2a78c0` / `26eb36b8b89738c75aa84a7ad9efc48deb32b9e3` after PR [#79](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/79). It hardens progress item IDs at storage read/write boundaries and regenerates the five changed hashed JS bundles, HTML references and service-worker cache version. The change uses synthetic IDs only.
- Exact-head Verify [#41787423023](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41787423023) and merged-main Verify [#41788275173](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41788275173) both passed 231 unit + 48 browser tests, 0 skipped; smoke, performance budget, synthetic isolation, committed-dist drift and all 12 Lighthouse profiles passed. Accessibility was 100/100 for every profile; mobile performance 97–100 and desktop 100.
- Main artifact `verified-public-site-dist-41788275173` uploaded at 119,117 bytes (SHA-256 `107a95a12250ab367c9d533a2afcd83b498327aacba2112663b179742b6c1efd`, expires 2026-11-18). Site check found 0 published items, words, genuine phrases or sentences and 0 warnings; synthetic markers were absent from the public artifact. Catalog remains empty/noindex.
- Cloudflare Workers Builds returned technical success for the main production build `da933b84-195c-46b8-9320-3551adfcf0e0`. Direct live homepage, manifest, service-worker and robots.txt readback could not be accessed through the configured reader; production artifact identity remains NOT_VERIFIED.
- The data track remains PRIVATE with no publication-ready records. No private source metadata or linguistic data was transferred. ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- `PROGRESS_LOG.md` remains unchanged: automatic approval review rejected two attempted updates because a broad rewrite could carry forward restricted historical inventory/technical detail. No history rewrite was performed. A9 historical exposure remains approval-gated; A5 direct live readback remains externally blocked.

## Previous checkpoint — 2026-11-04 05:18:01 UTC

- PUBLIC Webgame main HEAD is `754a49b7a9ff60044f089a028ae1f6c40b3460c4` after checkpoint PR [#77](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/77). GitHub's connected API returns the commit SHA and diff but not its tree SHA; shell Git transport cannot resolve `github.com`, so no previous tree value is reused.
- Exact-head Verify [#41777307830](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41777307830) passed 229 unit tests, 48 browser tests, 0 skipped, smoke, performance budget, synthetic isolation, dist drift and 12 Lighthouse profiles. Accessibility was 100/100 throughout; mobile Performance ranged 97–99 and desktop was 100.
- Verified artifact `verified-public-site-dist-41777307830` (SHA-256 `05f2912be2463f21e07e042b3f21fb3bf7bfb82090de28b4e3bf048d0c0929b4`, expires 2026-11-18). Site check found 0 published items, words, genuine phrases or sentences and 0 warnings; synthetic markers are absent from public `dist/`.
- Cloudflare reported a successful build for PR head `45a5e85c9766131347843d1dfc3d11d0e8d7f14c` (build `fd2d5daa-87ea-4fb0-ae95-86b1fcc5b7d2`). The connected GitHub API returned no post-merge main workflow/status; live homepage/manifest/`sw.js`/`robots.txt` readback remains NOT_VERIFIED.
- The public catalog stays empty/noindex. Operational summaries now keep the repository boundary generic. `PROGRESS_LOG.md` remains unchanged pending an approved safe edit; no Git history rewrite was performed. A1 is blocked_approval, A5 is blocked_external, and A9 remains approval-gated. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: resolve the PROGRESS_LOG editing blocker, retrieve the current tree SHA and post-merge status through a supported GitHub surface, directly read back the live artifacts, and continue independent A3 browser engineering.


## Previous checkpoint — 2026-11-04 04:58:22 UTC

- PUBLIC Webgame main HEAD is `51854a627da65de1a8cf5f60805d7a1280a9953e` after PR [#76](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/76). The available GitHub connector returns commit SHA and diff but not the commit tree SHA; shell Git transport cannot resolve `github.com`. No earlier tree SHA is reused. Current public checkpoint copies summarize private progress generically; Git history is unchanged.
- PR #76 exact-head Verify [#41773526587](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41773526587) passed 229 unit tests, 48 browser tests, 0 skipped, E2E smoke, performance budget, synthetic-fixture isolation, committed-dist drift, and 12 Lighthouse profiles. Accessibility scored 100/100 throughout; mobile performance was 97–99 and desktop 100.
- Verify uploaded `verified-public-site-dist-41773526587` (SHA-256 `be32af07211ce5813b6b4cb1dbd6a9cd1256ed4e20f4959f38d68cb66e10dedb`, expires 2026-11-18). Release checks found 0 published items, words, genuine phrases, or sentences and 0 warnings; synthetic markers are absent from public `dist/`.
- Cloudflare's PR check reported build success for PR head `aafdb368f1d915d01f8ab91da68112a6979b40bc` (build `f6b48884-904e-40f8-883a-f91978cea796`). This is branch-head provider evidence, not a post-merge main artifact readback. Main post-merge status and live homepage/manifest/`sw.js`/`robots.txt` readback remain NOT_VERIFIED.
- The public catalog remains empty/noindex. No private metadata, restricted corpus, or linguistic data was transferred. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A5 remains blocked_external; A9 history review remains approval-gated.
- Next: obtain the current main tree SHA and post-merge workflow/provider status from a supported GitHub surface; read back the live site and assets; continue A3 browser engineering independently of corpus readiness.


## Previous checkpoint — 2026-11-04 03:20 UTC

- PUBLIC Webgame main HEAD/tree is `3c908495f6ef4210aae39567896e1536ba10912b` / `560ac8f9af954769f8e5b85780937d7f56d4a20c` after documentation PR [#73](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/73). The application baseline remains PR #72's verified public artifact upload; the checkpoint change does not alter app code or published data.
- Exact-head Verify [#41763953814](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41763953814) and merged-main Verify [#41764746439](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41764746439) passed 229 unit tests and 46 browser tests (0 skipped), including synthetic-fixture isolation, E2E smoke, performance budget, committed-dist drift, and 12 Lighthouse route/profile audits. Accessibility was 100/100 throughout; mobile performance 98–99 and desktop 100.
- Merged-main CI uploaded `verified-public-site-dist-41764746439` (SHA-256 `63fa40492643a02aa52baceadaba6acf9575b73c564f5ccdca03d420e27041cb`, expires 2026-11-18). Release checks keep the catalog empty/noindex with 0 published items, words, genuine phrases and sentences; synthetic data remains absent from public dist.
- GitHub's Cloudflare Workers Builds check reports technical success for this main commit [build](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/00c22d58-0ac1-4676-8afd-3c5383757e16). Direct live homepage, manifest, `sw.js` and `robots.txt` readback remains NOT_VERIFIED: available page readers could not access the site and no compatible browser surface was available. A5 remains blocked_external.
- No Engine source-level metadata, restricted corpus, or language records entered this PUBLIC repository. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A9 historical Git review remains approval-gated.
- Next: continue A3 responsive browser UX, game/lesson flow, accessibility, PWA/offline, privacy/security and synthetic-only browser coverage while data collection continues separately. Retry direct live readback when a supported browser/network surface becomes available; keep the empty/noindex state.
## Previous checkpoint — 2026-11-03 16:06 UTC

- Webgame remains PUBLIC at main HEAD/tree `110ba77958250ed172c90f452c5bc1a2ac3baae7` / `28d58056166366f797099190646245b2f55663b8`. PR [#69](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/69) adds polite, atomic status live regions to dynamic offline/update banners and browser coverage for offline/reconnect across home, flashcards, dictionary and progress routes. Production published content remains unchanged and empty.
- Main Verify [#41669449187](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41669449187) passed: 229 unit tests, 46 browser tests, 0 skipped; smoke, performance budget, 12 Lighthouse mobile/desktop profiles, and committed-dist drift all passed. Accessibility was 100/100 on all 12 profiles; mobile performance was 97–100, desktop 100. Build cache version is `btp-3c56ddfc5809`.
- Site check: 0 published learning items (0 words, 0 genuine phrases, 0 sentences), 0 warnings; synthetic test fixture markers absent from public dist. No private/restricted linguistic data was added.
- Production deployment for this commit is NOT_VERIFIED from available provider/network evidence. The available live reader returned inaccessible for the homepage, service-worker script, and manifest; served artifact identity remains unverified. A5 stays blocked_external.
- Private data collection remains isolated; no Engine source metadata, restricted rows, or corpus content was copied into this public repository. DATA_READY=NO and PUBLICATION_READY=NO.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A3 remains active; A9 historical Git review remains approval-gated.
- Next: continue the highest-priority desktop/mobile browser UX and PWA work under A3; retry current production readback through a supported surface; preserve the empty/noindex catalog and synthetic-only test boundary.

## Latest checkpoint — 2026-11-03 09:47 UTC

- Webgame main HEAD/tree is cf5ee8f0e3c908c36df6216e9f6297f7e995532a / ac2c7fae66cb5bd6e14ab454c6c460d1f18671f4 after checkpoint-only PR [#67](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/67). The current feature baseline is PR [#66](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/66) at 094e666eb6b7656b0c43c3ef106a907be7b8d41d / b6775c3627e1a811c2af1f3d24323dae4c462f8c; it adds a due-first daily-practice CTA using public published items and local review state. The empty catalog displays no CTA; fixtures remain test-only.
- Main Verify [41613072560](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41613072560) passed 228 unit tests, 45 browser tests (0 skipped), smoke, performance budget, dist drift and 12 Lighthouse profiles. Accessibility was 100/100 throughout, mobile performance 97–100 and desktop 100. The site check reported 0 published items, words, genuine phrases, sentences and warnings; synthetic markers were absent from dist.
- Cloudflare Workers Builds main check [f512dbda-ef5b-428d-9498-38681af76f52](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/f512dbda-ef5b-428d-9498-38681af76f52) succeeded for the current main checkpoint. This confirms provider build/deployment success; direct live Home/Games/manifest/bundle readback remains UNVERIFIED and A5 remains open.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A3 continues; A5 direct readback remains open; A9 historical Git changes remain approval-gated.
- Next: continue 5–10 minute browser UX, accessibility, PWA and synthetic flow improvements under A3. Preserve empty/noindex production content and source separation. Retry direct production readback through a supported browser/network surface.

## Previous checkpoint — 2026-11-03 09:30 UTC

- Webgame is PUBLIC at main/tree 094e666eb6b7656b0c43c3ef106a907be7b8d41d / b6775c3627e1a811c2af1f3d24323dae4c462f8c. PR [#66](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/66) adds a due-first daily-practice action to Progress using only published public items and local review state; the empty catalog still shows no due CTA, and synthetic fixtures remain isolated in tests.
- Main Verify [41608443134](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41608443134) passed 228 unit tests and 45 browser tests (0 skipped), E2E smoke, performance budget, committed-dist drift and 12 Lighthouse route/profile checks. Accessibility was 100/100 throughout; mobile performance was 97–100 and desktop performance 100.
- Site check reported 0 published items, 0 words, 0 genuine phrases, 0 sentences and 0 warnings. Synthetic test markers were absent from public dist. Cloudflare Workers Builds [57813fc9-f60d-4b00-8e88-ecf45ff8f0d7](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/57813fc9-f60d-4b00-8e88-ecf45ff8f0d7) succeeded for commit 094e666eb6b7656b0c43c3ef106a907be7b8d41d. This confirms provider build/deployment success; direct live Home/Games/manifest/bundle readback remains UNVERIFIED, so A5 stays open.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A3 continues; A5 needs direct live readback; A9 remains approval-gated.
- Next: continue short-session UX, accessibility, PWA and synthetic-flow improvements under A3; attempt direct production readback through an available supported browser surface; preserve noindex/empty catalog until publication rights and quality gates pass.

## Previous checkpoint — 2026-11-03 08:26 UTC

- Webgame is PUBLIC at main/tree 7f31d0b366a77c87b492219f6eaac302da0da1be / 1dcff325642f3eabedc8dc83df6b17d6a60ce030. PR [#64](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/64) fixes Matching Pairs timer behavior: elapsed time updates while idle, toggling preserves keyboard focus, and switching mode or completing/resetting a board clears the interval and resets elapsed time as specified.
- Exact-head Verify [41599334104](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41599334104) and merged-main Verify [41600453685](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41600453685) succeeded. Main CI reported 228 unit tests and 44 browser tests passed, performance budget and smoke checks passed, and the committed build matched generated output. Lighthouse passed 12 mobile/desktop route checks: accessibility 100/100 throughout, mobile performance 97–100/100, desktop 100/100.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Cloudflare Workers Builds check [07da192a-2696-4864-a76b-0b278ea4e966](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/07da192a-2696-4864-a76b-0b278ea4e966) succeeded for main commit 7f31d0b366a77c87b492219f6eaac302da0da1be. This verifies technical build/deployment success. Direct live Home/Games/manifest/bundle readback is still unavailable, so served artifact identity remains UNVERIFIED and A5 remains open.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A3 remains active; A5 awaits direct production readback; A9 remains approval-gated.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.

## Previous checkpoint — 2026-11-03 07:02 UTC

- The verified implementation/test baseline is PUBLIC Webgame main/tree 3f014dab861fd8ec80b863d2bdbe90738c4b3857 / ef84f9a8f76894b505d7b11c33021e9108c93792. PR [#62](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/62) adds a synthetic keyboard regression: Enter activates onboarding skip, focus moves to “Buka Games”, and Enter opens Games with the 10-question preference.
- Exact-head Verify [41592447568](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41592447568) and merged-main Verify [41593264058](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41593264058) passed. Main verified 228/228 unit tests, 44/44 browser tests with 0 skipped, release checks and dist-drift. Lighthouse accessibility scored 100/100 in all 12 route/profile checks; mobile performance was 98–100 and desktop 100. Performance budgets passed.
- Cloudflare Workers Builds production check [21b65c3c-dde3-4248-bb56-5e1ae23e8fad](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/21b65c3c-dde3-4248-bb56-5e1ae23e8fad) succeeded for main commit 3f014dab861fd8ec80b863d2bdbe90738c4b3857 (version 7c853194-46ff-4fea-8d87-5690c7c79d60). This is technical build/deployment evidence; direct Home/Games/manifest/bundle readback remains unavailable and served artifact identity remains UNVERIFIED.
- The public catalog is still empty/noindex: main Verify reported 0 published learning items, 0 words, 0 genuine phrases, 0 sentences and 0 warnings. PR #62 changed test code only; no corpus records or synthetic fixtures entered production output.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED. A5 live readback and A9 history-rewrite decision remain open; Engine acquisition remains gated on approved private storage and source-specific processing scope.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.

## Previous checkpoint — 2026-11-03 01:37 UTC

- Webgame remains PUBLIC at main/tree cd9cc8ee8f38b99f18689b7b5af2edd91d03f431 / 6985914176031d0b14062e989d22e7376644d53b. PR [#60](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/60) keeps Home useful when onboarding is skipped and the browser reloads before a lesson; the persisted card explains the default 10-question session and links to Games.
- PR #60 exact-head Verify [41558847216](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41558847216) passed full checks, synthetic browser flow, axe, Lighthouse and committed-dist drift. Merged-main Verify [41559521523](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41559521523) passed on cd9cc8ee8f38b99f18689b7b5af2edd91d03f431. Local check, 228/228 unit tests, syntax checks, build and performance budget passed (JS 183,149/196,608 bytes; CSS 15,766/49,152). Local Playwright did not report a result; exact-head CI browser checks passed.
- Cloudflare Workers Builds production check [9eb0c864-d355-4b89-9601-10c0ab95ff17](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/9eb0c864-d355-4b89-9601-10c0ab95ff17) succeeded for merged main commit cd9cc8ee8f38b99f18689b7b5af2edd91d03f431. Direct live readback of Home, Games, manifest and the versioned bundle remained inaccessible through the available web and browser surfaces; served artifact identity remains UNVERIFIED.
- The PUBLIC catalog remains empty/noindex. PR #60 added no learning content, private records or test fixtures to production assets. Issue #2 remains closed. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.


## Previous checkpoint — 2026-11-03 01:00 UTC

- Webgame remains PUBLIC at main/tree 63f952f5f8fce3e82238f9bc6bb06dbda62eb8c4 / 41700e8faaa78105ae0e3511dd78e7806dcfab22. PR [#58](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/58) fixed the repeated onboarding prompt after a preference is saved and the home page is reloaded; the preference card and selected session size persist locally.
- PR #58 exact-head Verify [41555237413](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41555237413) passed the full release workflow, including unit tests, smoke, browser/axe, Lighthouse and committed-dist drift. Merged-main Verify [41555884624](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41555884624) passed on 63f952f5f8fce3e82238f9bc6bb06dbda62eb8c4. Local checks/governance, 228/228 unit tests, build and performance budget passed (JS 182,961/196,608 bytes; CSS 15,766/49,152); the local Playwright runner stalled before reporting a test result, while exact-head CI completed successfully.
- Cloudflare Workers Builds check [eee79225-1ab3-44bc-ad9a-d3d7ca5d97ae](https://dash.cloudflare.com/2276352cabac46c2c87ee34742cebd6b/workers/services/view/webgame-bataktoba-indo/production/builds/eee79225-1ab3-44bc-ad9a-d3d7ca5d97ae) reports production build success for the merged commit. Direct fetches of the live home, Games and manifest were inaccessible; served artifact identity remains UNVERIFIED.
- The published catalog remains empty/noindex. Synthetic fixtures remain test-only; PR #58 added no published learning items or private data. Web issue #2 is closed as complete. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 responsive/browser UX, lesson flow, touch/keyboard navigation, PWA, accessibility, security and performance. Retry supported live artifact readback for A5. Keep historical Git-history rewrite A9 approval-gated.

## Previous checkpoint — 2026-11-02 10:21 UTC

- Webgame remains PUBLIC at main/tree bfcfe32f919e6cc995fb9db7eb5bedd97101a2d9 / 57bb3c1f1339e9bcbff07fd4c8fc3016d5a1c3ea; PR [#55](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/55) merged the progress-import hardening.
- The migration now bounds legacy IDs scanned and stored, ignores unsafe object keys, and validates imported item slugs. It adds no learner content, source data, or production fixtures.
- Exact-head Verify [41412050042](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41412050042) completed successfully. Local validation passed 226/226 unit tests, checks/governance, build and performance budget (JS 182,940/196,608 bytes; CSS 15,766/49,152). Local smoke did not reach server readiness in 20 seconds and local Playwright did not return within its runner window; CI is the browser release gate.
- Cloudflare reported successful provider build 3e1d1cb9-b3cc-419b-bfe1-3e49cde6916c for PR head 92e061e2a60913cb87ac4e333cb4658609486450. This is PR-head build evidence. The current connector did not return main push-triggered runs, and post-merge live artifact readback remains UNVERIFIED.
- Production catalog remains empty/noindex; the synthetic fixtures remain test-only and no private/restricted linguistic data was transferred. Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.
- Next: continue A3 browser UX and isolated end-to-end coverage independently; retry read-only live home/Games/manifest/asset identity checks for A5. Keep historical Git-history rewrite A9 approval-gated.


## Previous checkpoint — 2026-11-02 07:23 UTC

- Webgame remains PUBLIC at runtime main `4b06c123fd1b409d7731771bc7cfe674381f39bb` / tree `4c44cdb14783b3422f3607ea6803f62816c3adb3`; code PR [#53](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/53) is merged.
- A3 hardening validates imported lesson slugs before accepting untrusted progress backups. The production build now rewrites module dependency paths before calculating immutable asset hashes; committed `dist/` URLs match the final served bytes. No learner content or source adapter data changed.
- Exact-head Verify [41404703403](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41404703403) and exact-main Verify [41405329501](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41405329501) both passed: 223/223 unit tests (0 skipped), check/build, E2E smoke, 41/41 Playwright tests, performance budgets and committed-dist drift. CI reports 0 published items and 0 warnings.
- Budget: JavaScript 181,987/196,608 bytes; CSS 15,766/49,152 bytes. Twelve Lighthouse route/profile audits passed; accessibility was 100 throughout; mobile performance was 97/99/98/99/99/100 and desktop 100 on all six routes.
- Cloudflare Workers bot reported build `1d23f48b-ffe9-4651-8998-1f19da996034` successful for PR head `9775e1e50d1e0dcd29589841e600c67ea27c55cc`. This is provider build evidence. Live artifact readback remains UNVERIFIED; the available network fetch could not access the candidate Pages/Workers hostnames.
- Production learning catalog stays empty/noindex. Synthetic fixtures are isolated to tests; the merged tree adds no synthetic, private or restricted linguistic content. Data/publication/learning gates remain separate from engineering success.
- Readiness: ENGINEERING_READY=YES for the merged A3 hardening and exact-main CI; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

### Resume actions

1. Continue the highest unblocked browser engineering slice; keep production content empty/noindex and all automated linguistic fixtures test-only.
2. Keep A5 live readback UNVERIFIED until a directly accessible production host and served artifact are inspected; retain the successful provider build as technical evidence only.
3. Continue private Data Engine source discovery and rights assessment independently. Do not transfer private/restricted linguistic data into this public repository.
4. Re-fetch both repository refs, visibility, Issues, PRs, Actions and private run pointer before the next batch; use exact expected SHAs and leave historical public Git history unchanged.


## Latest checkpoint — 2026-11-02 05:17 UTC

- At checkpoint start, Webgame is PUBLIC at main/tree 99d5b2069a358c80dbd83648efb6f0182fc3b4dc / f11b1ecd6f9782c2bba149674bdd773f7363441a; PR #51 is merged. Its feature head and its documentation-refreshed head passed exact-head Verify [41390699539](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41390699539) and [41391402350](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41391402350). Exact-main Verify [41391810426](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41391810426) also passed on the main SHA above.
- The homepage “Latihan Harian” CTA now opens games/?practice=daily; Games consumes the parameter and starts the existing due-first queue. The synthetic browser test seeds one due fixture and verifies it appears first. Verified runs passed 221/221 Node tests (0 skipped), smoke, performance budget, 41/41 Playwright tests, committed-dist drift and 12 Lighthouse audits. Accessibility was 100/100 on every audit; mobile Performance was 98/98/98/99/99/100, desktop was 100 on all six routes.
- Cloudflare Workers Builds reported a successful production build 384bacaa-f4ca-4be0-a83a-03387d19f2d2 for PR #51 head 3a2cd29081101e646a5b78335220683d86de4f75. This confirms a provider build, while direct live Pages readback remains UNVERIFIED because this environment cannot resolve the Pages host.
- Production catalog remains empty/noindex: 0 learning items, words, genuine phrases and sentences. Synthetic fixtures are test-only; no private/restricted linguistic data entered public source or dist. Issue #2 is closed.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Readiness: ENGINEERING_READY=YES; DATA_READY=NO; PUBLICATION_READY=NO; LEARNING_READY=NO; MONETIZATION_READY=DEFERRED.

### Resume actions

1. Run exact-head verification for this documentation-only checkpoint PR and merge only if it passes with base 99d5b2069a358c80dbd83648efb6f0182fc3b4dc unchanged.
2. Verify the resulting main SHA/tree and provider build after the docs merge. Keep live Pages readback unverified until the artifact is fetched and checked from a network that resolves the host.
3. Continue A3 responsive UX, lesson/game flow, PWA/offline, accessibility, privacy and security work with synthetic-only fixtures.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.

## Latest checkpoint — 2026-11-02 04:54 UTC

- At checkpoint start, Webgame is **PUBLIC** at main/tree `ca1ec4ad2d0fd28c04109ff1fb587ad3a69c376d` / `c1e4657a57a7868dbd0bb5b3c9d4d1e8faeacbe6`. PR [#50](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/50) is merged; exact-main Verify [41387329437](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41387329437) passed.
- PR [#51](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/51) fixes the homepage daily-practice route: the CTA opens `games/?practice=daily`, Games consumes the query and starts the existing due-first queue, and an isolated synthetic browser test checks the due item. Feature head `c69f6ac272417fe4c583f2d6da7894c89a0acf92` passed exact-head Verify [41390699539](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41390699539): 221/221 Node tests (0 skipped), E2E smoke, performance budget, 41/41 Playwright tests, committed-dist drift, and 12 Lighthouse audits. Accessibility was 100/100 on all audits; mobile Performance was 98/98/98/99/99/100 and desktop was 100 on all six routes.
- This PR includes a checkpoint-only documentation refresh. Its resulting exact head must pass Verify before PR #51 is merged against the unchanged base.
- Cloudflare Workers Builds reported successful build `817a713d-4ac7-4193-ab38-f5b394116313` for PR #50 head `a0a604b60093ab608a1c9a98952c6563d189cb9e`. This is provider-build evidence for that checkpoint; direct live Pages readback remains **UNVERIFIED** because this environment cannot resolve the Pages hostname.
- Production catalog remains empty/noindex (0 learning items, words, genuine phrases and sentences). Synthetic fixtures remain test-only; no private/restricted linguistic data is in the public tree or build artifacts. Issue #2 is closed.
- Readiness: `ENGINEERING_READY=YES`; `DATA_READY=NO`; `PUBLICATION_READY=NO`; `LEARNING_READY=NO`; `MONETIZATION_READY=DEFERRED`.

### Resume actions

1. Wait for exact-head Verify on the documentation-refreshed PR #51 branch; merge only if it passes and the base is still `ca1ec4ad2d0fd28c04109ff1fb587ad3a69c376d`.
2. After merge, verify the new main SHA/tree, exact-main Actions result, and Cloudflare production build; keep live readback unverified until the served artifact is inspected from a resolvable network.
3. Continue A3 responsive UX, lesson/game flow, PWA/offline, accessibility, privacy and security work with synthetic-only fixtures.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.

## Latest checkpoint — 2026-11-02 03:52 UTC

- Webgame remains **PUBLIC** at main/tree `58d45ce5ed7bbb45fd601a0b7189712883ea1a07` / `43e33e64cf5e35f3df40e2492a00054250f50fc7`. PR [#49](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/49) merged as `58d45ce5ed7bbb45fd601a0b7189712883ea1a07`; it makes the local 5/10/20-question onboarding preference apply to Games and migrates v1 local preferences.
- Exact-head Verify [41383644095](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41383644095) and exact-main Verify [41384190761](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41384190761) passed. Main evidence: 221 unit tests (0 skipped), E2E smoke, performance budget, 40 browser tests, committed-dist drift, and 12 Lighthouse route/profile audits. Accessibility scored 100/100 on all audits; mobile Performance scored 98/98/98/99/99/100 and desktop scored 100 on home, angka, games, flashcards, dictionary and progress.
- Cloudflare Workers Builds reported a successful production build `5f510877-edb8-4856-9ee7-7060e68085bd`. This verifies the provider build. Direct live readback is still **UNVERIFIED**: the web connector could not open Pages, and both Node and PowerShell fetches failed because the current environment could not resolve the Pages hostname.
- Production catalog remains empty (0 learning items, words, genuine phrases and sentences); empty topic pages remain noindex. Synthetic browser fixtures are absent from public dist, and no private linguistic data was transferred.
- Readiness: `ENGINEERING_READY=YES`; `DATA_READY=NO`; `PUBLICATION_READY=NO`; `LEARNING_READY=NO`; `MONETIZATION_READY=DEFERRED`.
- Issue [#2](https://github.com/drewsebastians/webgame-bataktoba-indo/issues/2) is closed. No public PR is open at this checkpoint.

### Resume actions

1. Retry a read-only live fetch of the home page, Games, manifest and versioned JS bundle when a network path can resolve `pages.dev`; keep direct readback unverified until served asset identity and public-data isolation are confirmed.
2. Continue A3 responsive UX, game/lesson flow, offline browser, privacy and security engineering with synthetic-only fixtures.
3. Keep the public catalog empty/noindex until item-level rights, provenance, quality and publication gates pass; continue the private data track independently.
4. Do not rewrite public Git history; A9 remains blocked pending explicit approval.


## Previous checkpoint — 2026-11-02 01:26 UTC

- Application main is at `3ff59a4e55213b6031a488d2721301cc3afc4d23` / tree `788eeb94f8a36288d36a7c41eee061dfd3aeb6a4`. PR [#47](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/47) merged the progress-import safety and Windows Lighthouse runner fix. Exact-head Verify [41371579464](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41371579464) and exact-main Verify [41372157370](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41372157370) passed.
- Verification: 221/221 unit tests, E2E smoke, 39/39 Playwright tests, performance budgets (180,368/196,608 JavaScript bytes; 15,766/49,152 CSS bytes), committed-dist drift, and 12 Lighthouse route/profile audits. Accessibility was 100/100 on all audits. Mobile performance: home 98, angka 98, games 98, flashcards 99, dictionary 99, progress 100; desktop 100 on all six routes.
- The progress export/import now shares a 1 MiB cap; imports validate date/mode/count fields and retain only safe session-summary fields. The Lighthouse runner resolves Windows npx paths with Windows path rules and runs without a shell.
- Cloudflare Workers Builds reported successful production build `d70773e9-3943-414c-a941-4d7614dda7f2` for this main commit. This is provider build evidence; direct live Pages readback remains **UNVERIFIED**.
- The public catalog remains empty: 0 published items, words, genuine phrases, and sentences. Pages with no eligible content remain noindex/empty; synthetic fixtures stay isolated from public artifacts. No private linguistic data was transferred.
- Readiness: `ENGINEERING_READY=YES`; `DATA_READY=NO`; `PUBLICATION_READY=NO`; `LEARNING_READY=NO`; `MONETIZATION_READY=DEFERRED`.

### Resume actions

1. Continue responsive browser UX, game/lesson flow, PWA/offline behavior, privacy and security work independently of corpus readiness.
2. Preserve empty/noindex production data and synthetic-only automated coverage.
3. Keep Cloudflare provider build and direct live-page readback as separate checks; retain **UNVERIFIED** until the served artifact is read directly.
4. Keep public and private repositories separated; transfer no source record without an explicit, verified publication gate.


## Previous verified main checkpoint — 2026-11-01 16:41 UTC

- Webgame is PUBLIC at checkpoint code main/tree `efbe05226272d364ca3626ebebe4749523e6ec0b` / `fddeb9720ec43d736085fc3f9f91700d537979b6`; PR [#45](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/45) is merged and Issue [#2](https://github.com/drewsebastians/webgame-bataktoba-indo/issues/2) is closed.
- Exact-PR Verify [41322006701](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41322006701) and exact-main Verify [41322447587](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41322447587) succeeded. Main run: 216 unit tests, 38/38 Playwright tests, smoke, JS/CSS budgets, 12 Lighthouse audits, and committed-dist drift passed. Budgets: 178,856/196,608 JS bytes and 15,766/49,152 CSS bytes.
- Lighthouse Accessibility scored 100/100 across all 12 route/profile audits. Mobile Performance: home 99, angka 98, games 98, flashcards 99, dictionary 99, progress 100; desktop: 100 on all six routes.
- Cloudflare Workers Builds reported successful production build `21a991ee-46bd-4a20-a4e7-004700e04edb`. This verifies provider build status. Direct live-page readback remains UNVERIFIED because the available browser/web surfaces could not inspect the served artifact.
- Current public published catalog remains empty: 0 learning items, words, genuine phrases and sentences. Public source/dist contain no synthetic fixtures or private corpus. Topic pages remain noindex/empty until rights, provenance and quality gates pass.
- Historical exposure audit is corrected in [the public audit](docs/PUBLIC_REPOSITORY_DATA_EXPOSURE_AUDIT_2026-10-31.md): corpus-derived JSON exports were already present in the 2026-07-04 root commit; successful GitHub Pages run 28711125732 uploaded repository root at commit 042681827af650b6f983ffff0a6eefc39115039, so old artifact exposure is possible. Current tree is contained; history and legacy artifact retention were not rewritten or directly verified.

## Readiness gates

| Gate | State | Evidence |
|---|---|---|
| ENGINEERING_READY | YES | Main Verify 41322447587 passed unit, smoke, browser/axe, budgets, 12 Lighthouse audits and committed-dist drift. |
| DATA_READY | NO | Published catalog has 0 learning items, words, genuine phrases and sentences. |
| PUBLICATION_READY | NO | No record-level publication permission or public scope authorization. |
| LEARNING_READY | NO | No real content is published; synthetic tests do not establish learning readiness. |
| MONETIZATION_READY | DEFERRED | Separate future decision; not current work. |

## Resume actions

1. Continue A3 browser UX, PWA/offline, accessibility, privacy and security work independently of data readiness; keep performance regressions below the existing 95 Lighthouse threshold.
2. Preserve the empty/noindex published catalog and synthetic-only browser fixtures.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
4. Keep live production readback UNVERIFIED until a live artifact is directly inspected.
5. A9 historical public Git-history removal is blocked pending explicit owner approval; meanwhile preserve current-tree containment and the evidence-only audit.

## Previous checkpoint (superseded: 2026-11-01 14:31 UTC)

## Latest verified main checkpoint

- Repository is PUBLIC. Main is `00f8ab0049cbff8585cd554438166f4531f04c39` / tree `f4258c919a4377af9faf9d50e65c9adb18fb7c88`. PR #43 is merged; Issue #2 is closed. No other PRs were open at the recheck before this documentation branch.
- PR [#43](https://github.com/drewsebastians/webgame-bataktoba-indo/pull/43) merged as `00f8ab0049cbff8585cd554438166f4531f04c39` (tree `f4258c919a4377af9faf9d50e65c9adb18fb7c88`); Issue #2 is closed. Exact-PR Verify [41313831063](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41313831063) and exact-main Verify [41315341826](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41315341826) both passed. The merged-main run passed 216/216 unit tests (0 failed/skipped), E2E smoke, 37/37 Playwright/axe browser tests, JavaScript/CSS budgets, 12 Lighthouse audits and committed-dist drift. Lighthouse report artifact: [13087012406](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41315341826/artifacts/13087012406).
- Accessibility scored 100 on all 12 route/profile audits. Lighthouse Performance is mobile 98/92/99/99/99/100 and desktop 100/99/100/100/100/100 for home/angka/games/flashcards/dictionary/progress.
- Performance budgets pass: JavaScript 178,590/196,608 bytes across 18 files; CSS 15,766/49,152 bytes.
- Cloudflare Workers Builds check [124874167176](https://github.com/drewsebastians/webgame-bataktoba-indo/runs/124874167176) succeeded for production build `bf5b6270-f706-4df7-a3a8-9112aff78a1f`, version `a070d6b6-7be0-4117-b44a-01acd875d5d3`.
- Production remains empty/noindex: site check reports 0 published learning items (0 words, 0 genuine phrases, 0 sentences) and 0 warnings. Synthetic data remains isolated to browser tests; no private/restricted language data entered public source or dist. Direct live-page readback remains UNVERIFIED.

## Readiness gates

| Gate | State | Evidence |
|---|---|---|
| ENGINEERING_READY | YES | Exact-main Verify 41315341826 passed build, unit, smoke, browser/axe, budget, Lighthouse and dist-drift checks; Cloudflare production build succeeded. |
| DATA_READY | NO | Public learning data remains empty. |
| PUBLICATION_READY | NO | Record-level rights and explicit scope approvals are not established. |
| LEARNING_READY | NO | No real production learning content; synthetic tests do not establish learning readiness. |
| MONETIZATION_READY | DEFERRED | Separate decision; not a current priority. |

## Resume actions

1. Continue A3 route performance work, prioritizing the measured mobile angka CLS (0.145) and its unused JavaScript opportunity (70,418 bytes); preserve synthetic-only game fixtures.
2. Keep public content empty/noindex until data meets rights, provenance, schema and quality gates.
3. Retry direct live readback through an available provider/browser surface; retain UNVERIFIED until the live artifact is inspected.
4. Continue website and private data work independently; transfer no private language content.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.

## Previous checkpoint (superseded: 2026-11-01 10:32 UTC)
## Latest branch checkpoint (PR #39 validation pending)

- Repository is PUBLIC. Verified base main is `3c5d3946c3ef3dd0eea756fbc8235f047ce39c76`, root tree `5f2c37f38e3232967827f52b8da93e91e1937eca`.
- PR #39 adds a unit-tested Lighthouse diagnostics threshold: report route/profile metrics and top measured opportunities whenever Performance is below 95. This includes the current flashcards mobile score of 90 and dictionary mobile score of 93, which the prior below-90 condition did not report.
- Code commits are `e5946caaa0eb898e499b64144c9ed2bc7e0f8498` and `3eeea62d35ad22914e3ab7cbfeaebb381293c421`. Base main Verify run [41296159704](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41296159704) passed 215/215 unit tests, E2E smoke, 36/36 Playwright tests, budgets, 12 Lighthouse audits and committed-dist drift. PR #39 checks are pending at this checkpoint.
- Baseline Lighthouse Accessibility scored 100 on all route/profile audits. Mobile Performance for home/angka/games/flashcards/dictionary/progress was 98/94/98/90/93/100; desktop was 100/99/100/100/100/100. This PR is intended to expose metrics and opportunities for routes below 95.
- Exact-main Workers Build succeeded for base main (build `3f906f04-f715-44c1-8e11-476bf5ed5235`, version `31d30c5e-8144-4fdb-907c-50f651e7df5a`). Direct Pages readback remains UNVERIFIED; provider build success does not verify the live artifact.
- Production remains empty/noindex: 0 published items, words, genuine phrases, sentences and warnings. Synthetic fixtures remain test-only; Git history was not rewritten.

## Readiness gates

| Gate | State | Evidence |
|---|---|---|
| ENGINEERING_READY | YES for current browser flows and exact-main CI; PR #39 diagnostics refinement pending | Base main Verify run 41296159704 passed unit, smoke, browser, budget, Lighthouse and dist-drift checks. |
| DATA_READY | NO | Published learning data remains empty. |
| PUBLICATION_READY | NO | No record-level public rights and upstream scope authorization. |
| LEARNING_READY | NO | No real production learning content; synthetic tests do not establish learning readiness. |
| MONETIZATION_READY | DEFERRED | Separate future gate; not a current priority. |

## Resume actions

1. Await PR #39 checks, inspect its Lighthouse metric/opportunity output for flashcards and dictionary, then implement the highest-value measured mobile fix.
2. Retry direct Pages readback through a targetable provider/browser surface. Keep live production UNVERIFIED until the actual artifact is inspected.
3. Keep content empty/noindex and fixtures synthetic until source rights, provenance, quality and publication gates pass.
4. Keep data and rights evidence in the repository where it is authorized; do not transfer any record before verifying its publication rights.
5. Re-fetch both repositories, visibility, main/tree, Issues, PRs, Actions and checkpoints before the next write batch.


## Previous checkpoint (superseded: 2026-11-01 10:00 UTC)

## Latest branch checkpoint (PR #39 validation pending)

- Repository is PUBLIC. Verified base main is `3c5d3946c3ef3dd0eea756fbc8235f047ce39c76`, root tree `5f2c37f38e3232967827f52b8da93e91e1937eca`.
- PR #39 adds a unit-tested Lighthouse diagnostics threshold: report route/profile metrics and the top three measured opportunities whenever Performance is below 95. This includes the current flashcards mobile score of 90 and dictionary mobile score of 93, which were omitted by the old below-90 condition.
- Code commits are `e5946caaa0eb898e499b64144c9ed2bc7e0f8498` and `3eeea62d35ad22914e3ab7cbfeaebb381293c421`. PR #39's base main Verify run [41296159704](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41296159704) passed 215/215 unit tests, E2E smoke, 36/36 Playwright tests, budgets, 12 Lighthouse audits and committed-dist drift. PR #39 checks are pending at this checkpoint.
- Baseline Lighthouse Accessibility scored 100 on all route/profile audits. Mobile Performance for home/angka/games/flashcards/dictionary/progress was 98/94/98/90/93/100; desktop was 100/99/100/100/100/100. Current diagnostics do not yet include metric or opportunity details; PR #39 is intended to expose them in CI.
- Exact-main Workers Build succeeded for base main (build `3f906f04-f715-44c1-8e11-476bf5ed5235`, version `31d30c5e-8144-4fdb-907c-50f651e7df5a`). Direct Pages readback remains UNVERIFIED; a provider build alone does not verify the live artifact.
- Public production remains empty/noindex: 0 published items, words, genuine phrases, sentences and warnings. Synthetic fixtures remain test-only; no private/restricted linguistic data was transferred. Git history was not rewritten.

## Readiness gates

| Gate | State | Evidence |
|---|---|---|
| ENGINEERING_READY | YES for current browser flows and exact-main CI; PR #39 diagnostics refinement pending | Base main Verify run 41296159704 passed unit, smoke, browser, budget, Lighthouse and dist-drift checks. |
| DATA_READY | NO | Published learning data remains empty. |
| PUBLICATION_READY | NO | No record-level public rights and upstream scope authorization. |
| LEARNING_READY | NO | No real production learning content; synthetic tests do not establish learning readiness. |
| MONETIZATION_READY | DEFERRED | Separate future gate; not a current priority. |

## Resume actions

1. Await PR #39 checks, inspect its Lighthouse metric/opportunity output for flashcards and dictionary, then implement the highest-value measured mobile fix.
2. Retry direct Pages readback through a targetable provider/browser surface. Keep live production UNVERIFIED until the actual artifact is inspected.
3. Keep content empty/noindex and fixtures synthetic until source rights, provenance, quality and publication gates pass.
<!-- Cross-repository details omitted. -->
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.


## Previous checkpoint (superseded: 2026-11-01 10:00 UTC)

## Latest verified merged-main checkpoint

- Repository visibility is PUBLIC. Main HEAD is `84c05624f959f235d16a790d3c479e74f68b9564`; root tree SHA is `e67bd8ecbc0651afb37899a801f3b25195d35028`, fetched from GitHub Git Data.
- PR #35 (README pins), PR #36 (operational checkpoint), and PR #37 (CI step order) are merged; Issue #2 is closed and no PRs were open after the merge.
- Exact-main Verify run [41295166507](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41295166507) passed 215/215 unit tests (0 failed, 0 skipped), E2E smoke, 36/36 Playwright tests, JS/CSS budgets, 12 Lighthouse audits and committed-dist drift. Lighthouse artifact: [13078943622](https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41295166507/artifacts/13078943622).
- Lighthouse Accessibility scored 100 on all route/profile audits. Mobile Performance for home/angka/games/flashcards/dictionary/progress was 98/92/98/90/93/100; desktop was 100/99/100/100/100/100. Budgets: JS 178,003/196,608 bytes across 18 files; CSS 15,698/49,152 bytes.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
- Production remains empty/noindex: 0 published items, words, genuine phrases, sentences and warnings. Synthetic fixtures remain test-only; no private/restricted language data was transferred. Git history was not rewritten.


## Readiness gates

| Gate | State | Evidence |
|---|---|---|
| ENGINEERING_READY | YES for current browser flows, fail-closed adapter, security checks and exact-main CI | Main Verify run 41295166507 passed unit, smoke, browser, budget, Lighthouse and dist-drift checks. |
| DATA_READY | NO | Published learning data remains empty. |
| PUBLICATION_READY | NO | No record-level public rights and upstream scope authorization. |
| LEARNING_READY | NO | No real production learning content; synthetic tests do not establish learning readiness. |
| MONETIZATION_READY | DEFERRED | Separate future gate; not a current priority. |


## Resume actions

1. Continue A3 browser engineering; investigate mobile Performance on flashcards (90) and dictionary (93), then PWA/offline, accessibility, privacy/security and responsive UX.
2. Retry direct Pages readback through a targetable provider/browser surface. Keep live production UNVERIFIED until the actual artifact is inspected.
3. Keep content empty/noindex and fixtures synthetic until source rights, provenance, quality and publication gates pass.
- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.


## Previous checkpoint (superseded: 2026-11-01 00:50 UTC)

## Previous checkpoint (superseded: 2026-11-01 00:50 UTC)

# Execution status — 2026-11-01 00:50 UTC

### Snapshot as of 00:50 UTC (superseded)

- Repository visibility: PUBLIC. Current main/tree: ca7bc9842a57b0765d0b33b5bf517c4b5de485b5 / e6485a749114b9086b5e628270f5e2bb7546c21f. PR #23 (adapter) and PR #24 (checkpoint) are merged.
- Main Verify #108 / run 41257990728 passed on main: 211/211 unit tests (0 failed, 0 skipped), E2E smoke, 36/36 Playwright tests, JS/CSS budgets, committed-dist drift and 12 Lighthouse audits. Report artifact: https://github.com/drewsebastians/webgame-bataktoba-indo/actions/runs/41257990728/artifacts/13063919161.
- Lighthouse accessibility scored 100/100 across every route/profile. Mobile performance: home 99, angka 92, games 98, flashcards 90, dictionary 93, progress 100. Desktop: home 100, angka 99, games 100, flashcards 100, dictionary 100, progress 100.
- The fail-closed adapter preserves part of speech, orthography, example-use reference, context note, alternatives, sense, topics, provenance and per-game eligibility. Adapter tests use synthetic-only fixtures.
- Cloudflare Workers Builds reported success for this exact main SHA in its production service: build 191555d0-5483-4ca9-a0f6-e4fa0d597d5c, version 45ae3539-c79c-49ec-aa83-8041d9d9cb10. This verifies provider build/deployment status. Direct readback of home, dictionary, robots.txt and manifest remains unavailable through connected browser surfaces, so the live artifact is not marked production-verified.
- Main verification measured 0 published learning items, 0 words, 0 genuine phrases, 0 sentences and 0 warnings. Synthetic fixtures remain test-only; no private/restricted text was transferred and public Git history was not rewritten.

## Readiness gates

| Gate | State | Evidence |
|---|---|---|
| ENGINEERING_READY | YES for the merged adapter and synthetic/browser verification scope; wider A3 work continues | Main Verify #108 passed unit, smoke, browser, budget, Lighthouse and drift gates. |
| DATA_READY | NO | No approved learning records are available for public consumption. |
| PUBLICATION_READY | NO | No verified record-level publication rights and upstream scope grant. |
| LEARNING_READY | NO | Production repository data is empty; synthetic tests do not establish real-content readiness. |
| MONETIZATION_READY | DEFERRED | Separate future gate, not a current priority. |

## Resume actions

- Private-track progress and source-level rights remain checkpointed in the private repository. No private metadata, restricted records, or language content is copied into this public repository.
2. Continue A3 browser work independently: responsive UX, PWA/offline, accessibility, privacy/security and route performance.
3. Retry direct live artifact inspection when an available browser surface can reach the configured Pages host.
<!-- Cross-repository details omitted. -->




## 2026-11-05 post-merge public exposure checkpoint

- Audit and CI guards merged as PR #92, commit `a7dbb578ccd7326c82944c7621437a7a76f06152`, tree `51b2f34001248cd8a2118412b72a1e66f84ed6b2`. Report: [docs/PUBLIC_CONTENT_EXPOSURE_AUDIT_2026-11-05.md](docs/PUBLIC_CONTENT_EXPOSURE_AUDIT_2026-11-05.md).
- PR Verify #41959632333 and PR Workers Builds #127022450727 succeeded. Post-merge main Verify #41960577426 and Workers Builds #127026190992 succeeded: 232/232 unit, 53/53 Playwright (0 skipped), smoke and performance budget passed; all 12 Lighthouse profiles passed (Accessibility 100 desktop/mobile, mobile Performance 97–99, desktop Performance 100).
- Verified main artifact #13384727740 is 120,002 bytes. Current source and dist published items and lessons remain 0; raw/candidate/legacy paths remain absent from current main. Thin-topic routes remain noindex; dictionary/data-source routes are indexable by product intent.
- The metadata-only history audit found old content still reachable from main history and merged PR #1 branch head. No ref deletion or history rewrite occurred. A11 is done; A12 remains blocked pending explicit owner authorization for history/ref disposition.
- Direct live Pages readback is NOT_VERIFIED. Local targeted tests could not run in this managed shell; exact-head CI passed the full verification workflow.
